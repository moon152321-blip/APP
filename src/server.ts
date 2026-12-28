import express, { Request, Response } from "express"
import path from "path"
import { fileURLToPath } from "url"
import {
  ALL_PLAYBOOKS,
  DOMAIN_META,
  getOrthoNoteUrl,
  getPlaybookById,
} from "./data/index.js"
import { SECONDARY_REGION_GUIDES } from "./data/secondaryRegions.js"
import { UNIVERSAL_ECHO_CHECKLIST } from "./data/medicalWorkup.js"
import {
  generateAlgorithmPng,
  generateAlgorithmSvg,
  generateXrayPng,
  generateXraySvg,
} from "./services/diagramGenerator.js"
import {
  handlePostback,
  handleUserText,
  replyToLine,
  verifyLineSignature,
} from "./services/lineWebhook.js"
import { getSession, updateSessionManual } from "./services/sessionStore.js"
import { generateVsReport } from "./services/reportGenerator.js"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
// Support both tsx/src and compiled dist/ layouts
const PUBLIC_DIR = path.resolve(__dirname, "../src/public")

export function createApp() {
  const app = express()

  // LINE Webhook requires raw body for HMAC-SHA256 signature verification
  app.post(
    "/webhook",
    express.raw({ type: "application/json" }),
    async (req: Request, res: Response) => {
      const secret = process.env.LINE_CHANNEL_SECRET || ""
      const rawBody = Buffer.isBuffer(req.body) ? req.body : Buffer.from(JSON.stringify(req.body || {}))

      if (secret) {
        const sig = req.header("x-line-signature")
        if (!verifyLineSignature(rawBody, sig, secret)) {
          res.status(401).json({ error: "Invalid LINE signature" })
          return
        }
      }

      let payload: { events?: Array<Record<string, unknown>> }
      try {
        payload = JSON.parse(rawBody.toString("utf-8"))
      } catch {
        res.status(400).json({ error: "Invalid JSON" })
        return
      }

      const events = payload.events || []
      await Promise.all(
        events.map(async (ev) => {
          const replyToken = String(ev.replyToken || "")
          const source = (ev.source || {}) as { userId?: string }
          const userId = source.userId || "anonymous"

          if (ev.type === "message") {
            const msg = (ev.message || {}) as { type?: string; text?: string }
            if (msg.type === "text" && msg.text) {
              const bundle = handleUserText(userId, msg.text)
              if (replyToken) await replyToLine(replyToken, bundle.lineMessages)
            }
          } else if (ev.type === "postback") {
            const pb = (ev.postback || {}) as { data?: string }
            if (pb.data) {
              const bundle = handlePostback(userId, pb.data)
              if (replyToken) await replyToLine(replyToken, bundle.lineMessages)
            }
          }
        }),
      )

      res.status(200).json({ ok: true })
    },
  )

  app.use(express.json({ limit: "1mb" }))

  // Health check for Cloud Run
  app.get("/healthz", (_req: Request, res: Response) => {
    res.json({ ok: true, playbooks: ALL_PLAYBOOKS.length })
  })

  // Single-focus X-ray Lines & Angles diagrams (SVG + PNG)
  app.get("/diagrams/:id-xray.svg", (req: Request, res: Response) => {
    const pb = getPlaybookById(String(req.params.id))
    if (!pb) { res.status(404).send("Diagram not found"); return }
    res.setHeader("Content-Type", "image/svg+xml; charset=utf-8")
    res.setHeader("Cache-Control", "public, max-age=3600")
    res.send(generateXraySvg(pb))
  })

  app.get("/diagrams/:id-xray.png", (req: Request, res: Response) => {
    const pb = getPlaybookById(String(req.params.id))
    if (!pb) { res.status(404).send("Diagram not found"); return }
    res.setHeader("Content-Type", "image/png")
    res.setHeader("Cache-Control", "public, max-age=3600")
    res.send(generateXrayPng(pb))
  })

  // Single-focus AO Imaging-to-Treatment diagrams (SVG + PNG)
  app.get("/diagrams/:id-ao.svg", (req: Request, res: Response) => {
    const pb = getPlaybookById(String(req.params.id))
    if (!pb) { res.status(404).send("Diagram not found"); return }
    res.setHeader("Content-Type", "image/svg+xml; charset=utf-8")
    res.setHeader("Cache-Control", "public, max-age=3600")
    res.send(generateAlgorithmSvg(pb))
  })

  app.get("/diagrams/:id-ao.png", (req: Request, res: Response) => {
    const pb = getPlaybookById(String(req.params.id))
    if (!pb) { res.status(404).send("Diagram not found"); return }
    res.setHeader("Content-Type", "image/png")
    res.setHeader("Cache-Control", "public, max-age=3600")
    res.send(generateAlgorithmPng(pb))
  })

  // Backwards-compatible default routes (AO flowchart)
  app.get("/diagrams/:id.svg", (req: Request, res: Response) => {
    const pb = getPlaybookById(String(req.params.id))
    if (!pb) { res.status(404).send("Diagram not found"); return }
    res.setHeader("Content-Type", "image/svg+xml; charset=utf-8")
    res.setHeader("Cache-Control", "public, max-age=3600")
    res.send(generateAlgorithmSvg(pb))
  })

  app.get("/diagrams/:id.png", (req: Request, res: Response) => {
    const pb = getPlaybookById(String(req.params.id))
    if (!pb) { res.status(404).send("Diagram not found"); return }
    try {
      const png = generateAlgorithmPng(pb)
      res.setHeader("Content-Type", "image/png")
      res.setHeader("Cache-Control", "public, max-age=3600")
      res.send(png)
    } catch (err) {
      console.error("PNG render error:", err)
      res.status(500).send("PNG render failed")
    }
  })

  // API: list playbooks & reference metadata
  app.get("/api/playbooks", (_req: Request, res: Response) => {
    res.json({
      domains: DOMAIN_META,
      secondaryRegions: SECONDARY_REGION_GUIDES,
      echoChecklist: UNIVERSAL_ECHO_CHECKLIST,
      playbooks: ALL_PLAYBOOKS.map((pb) => ({
        ...pb,
        orthoNoteUrl: getOrthoNoteUrl(pb.references.orthoNoteSlug),
        diagramSvgUrl: `/diagrams/${pb.id}.svg`,
        diagramPngUrl: `/diagrams/${pb.id}.png`,
        cardUrl: `/card/${pb.id}`,
      })),
    })
  })

  app.get("/api/playbooks/:id", (req: Request, res: Response) => {
    const pb = getPlaybookById(String(req.params.id))
    if (!pb) {
      res.status(404).json({ error: "Not found" })
      return
    }
    res.json({
      ...pb,
      orthoNoteUrl: getOrthoNoteUrl(pb.references.orthoNoteSlug),
      diagramSvgUrl: `/diagrams/${pb.id}.svg`,
      diagramPngUrl: `/diagrams/${pb.id}.png`,
    })
  })

  // API: Interactive LINE Simulator (runs the exact same engine as /webhook)
  app.post("/api/simulate", (req: Request, res: Response) => {
    const { userId = "sim-user", text, postback } = req.body || {}
    const bundle = postback
      ? handlePostback(String(userId), String(postback))
      : handleUserText(String(userId), String(text || ""))
    const session = getSession(String(userId))
    res.json({
      ...bundle,
      session,
      orthoNoteUrl: bundle.playbook
        ? getOrthoNoteUrl(bundle.playbook.references.orthoNoteSlug)
        : undefined,
    })
  })

  // API: LIFF / Web VS Report Builder
  app.post("/api/report", (req: Request, res: Response) => {
    const body = req.body || {}
    const userId = String(body.userId || "sim-user")
    const playbookId = String(body.playbookId || "")
    if (!getPlaybookById(playbookId)) {
      res.status(400).json({ error: "Invalid playbookId" })
      return
    }
    const session = updateSessionManual(userId, {
      playbookId,
      age: body.age !== undefined && body.age !== "" ? Number(body.age) : undefined,
      sex: body.sex === "M" || body.sex === "F" ? body.sex : undefined,
      side: ["Left", "Right", "Bilateral"].includes(body.side) ? body.side : undefined,
      isOpen: typeof body.isOpen === "boolean" ? body.isOpen : undefined,
      mechanism: body.mechanism || undefined,
      classification: body.classification || undefined,
      imagingSummary: body.imagingSummary || undefined,
      peFindings: Array.isArray(body.peFindings) ? body.peFindings.filter(Boolean) : [],
      secondaryRegionIds: Array.isArray(body.secondaryRegionIds) ? body.secondaryRegionIds : [],
      secondaryNotes: Array.isArray(body.secondaryNotes) ? body.secondaryNotes.filter(Boolean) : [],
      chronicConditions: Array.isArray(body.chronicConditions) ? body.chronicConditions : [],
      anticoagulants: Array.isArray(body.anticoagulants) ? body.anticoagulants : [],
      echoStatus: body.echoStatus || undefined,
      preInjuryStatus: body.preInjuryStatus || undefined,
      npoSince: body.npoSince || undefined,
      erManagement: body.erManagement || undefined,
    })
    const report = generateVsReport(session)
    res.json({ session, report })
  })

  // Dedicated mobile AO visual card page (LIFF-compatible)
  app.get("/card/:id", (_req: Request, res: Response) => {
    res.sendFile(path.join(PUBLIC_DIR, "card.html"))
  })

  app.use(express.static(PUBLIC_DIR))

  return app
}

// Start server when run directly
const isMain =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(__filename)

if (isMain) {
  const port = Number(process.env.PORT || 8080)
  const app = createApp()
  app.listen(port, () => {
    console.log(`Ortho Consult LINE Bot running on http://localhost:${port}`)
  })
}
