import crypto from "crypto"
import { getBroadRegionChoices, getPlaybookById } from "../data/index.js"
import { parseConsultText } from "./consultParser.js"
import {
  clearSession,
  getSession,
  upsertSessionFromParsed,
} from "./sessionStore.js"
import { generateVsReport } from "./reportGenerator.js"
import {
  buildConsultCarouselFlex,
  buildDisambiguationQuickReply,
  buildDomainListQuickReply,
  buildHomeMenuFlex,
} from "./flexBuilder.js"
import { ConsultDomain, GeneratedReport, ParsedConsultInput, ConsultPlaybook } from "../types.js"

export interface BotReplyBundle {
  lineMessages: Record<string, unknown>[]
  playbook?: ConsultPlaybook
  parsed?: ParsedConsultInput
  report?: GeneratedReport
}

export function verifyLineSignature(
  rawBody: Buffer,
  signature: string | undefined,
  channelSecret: string,
): boolean {
  if (!signature || !channelSecret) return false
  const expected = crypto
    .createHmac("SHA256", channelSecret)
    .update(rawBody)
    .digest("base64")
  try {
    return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))
  } catch {
    return false
  }
}

export async function replyToLine(
  replyToken: string,
  messages: Record<string, unknown>[],
): Promise<void> {
  const token = process.env.LINE_CHANNEL_ACCESS_TOKEN
  if (!token) return
  const res = await fetch("https://api.line.me/v2/bot/message/reply", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      replyToken,
      messages: messages.slice(0, 5),
    }),
  })
  if (!res.ok) {
    const errText = await res.text()
    console.error("LINE reply API error:", res.status, errText)
  }
}

/**
 * 統一事件處理核心（LINE Webhook 與網頁模擬器共用同一套邏輯）
 */
export function handleUserText(userId: string, rawText: string): BotReplyBundle {
  const text = rawText.trim()
  if (!text || /^(menu|選單|首頁|help|說明|開始)$/i.test(text)) {
    return { lineMessages: [buildHomeMenuFlex()] }
  }

  if (/^(reset|清除|重新開始|新會診|new)$/i.test(text)) {
    clearSession(userId)
    return {
      lineMessages: [
        { type: "text", text: "已清除上一筆暫存。請輸入：年紀 / 性別 / 受傷機轉 / 懷疑診斷（例：79y F 浴室滑倒 left femur neck fx）" },
        buildHomeMenuFlex(),
      ],
    }
  }

  const existing = getSession(userId)
  const wantsReportNow = /^(整理|回報|產出|report|vs|整理回報|產生回報)$/i.test(text)
  if (wantsReportNow && existing) {
    const report = generateVsReport(existing)
    const msgs: Record<string, unknown>[] = [
      { type: "text", text: report.vsReportText },
    ]
    if (report.residentCoachingNotes.length > 0) {
      msgs.push({
        type: "text",
        text: `💡【給學弟妹的報告前提醒（免轉傳）】\n${report.residentCoachingNotes.map((n) => `• ${n}`).join("\n")}`,
      })
    }
    return {
      lineMessages: msgs,
      playbook: getPlaybookById(existing.playbookId),
      report,
    }
  }

  // Case 0: Undifferentiated symptom complaint or unspecified long-bone segment -> triage BEFORE jumping to one diagnosis
  const symptomTriage = getBroadRegionChoices(text)
  if (symptomTriage) {
    const parsedSymptom = parseConsultText(text, existing?.playbookId)
    return {
      lineMessages: [
        {
          type: "text",
          text: `【${symptomTriage.label}】\n${symptomTriage.triageHint}\n\n確認機轉與壓痛區後，點選對應流程卡：`,
          quickReply: {
            items: symptomTriage.playbooks.slice(0, 12).map((p) => ({
              type: "action",
              action: {
                type: "postback",
                label: p.shortLabel.slice(0, 20),
                data: `action=select&id=${p.id}`,
                displayText: `${parsedSymptom.side ? parsedSymptom.side + " " : ""}${p.titleEn}`,
              },
            })),
          },
        },
      ],
      parsed: { ...parsedSymptom, primaryPlaybookId: undefined, candidatePlaybookIds: symptomTriage.playbooks.map((p) => p.id) },
    }
  }

  const parsed = parseConsultText(text, existing?.playbookId)

  // Case A: Ambiguous broad region (e.g. just typed "hip" or "knee") without an active session
  if (!parsed.primaryPlaybookId && parsed.candidatePlaybookIds.length > 0) {
    return {
      lineMessages: [buildDisambiguationQuickReply(parsed.candidatePlaybookIds, text)],
      parsed,
    }
  }

  // Case A-2: Trauma Team / Polytrauma activation without specific bones yet -> ATLS / DCO checklist + multi-region quick replies
  if (!parsed.primaryPlaybookId && parsed.isTraumaTeam) {
    const traumaQuickIds = [
      "pelvic-ring",
      "femoral-shaft",
      "tibia-fibula-shaft",
      "acetabulum-fracture",
      "thoracolumbar-fx",
      "cervical-spine-fx",
      "tibial-plateau",
      "humeral-shaft",
      "knee-dislocation",
      "hip-dislocation",
    ]
    const picks = traumaQuickIds
      .map((id) => getPlaybookById(id))
      .filter((p): p is ConsultPlaybook => Boolean(p))
    return {
      lineMessages: [
        {
          type: "text",
          text: [
            "🚨【Trauma Team / 多重外傷骨科快速分流 (ATLS & DCO)】",
            "1. 生命徵象與止血：骨盆不穩立刻上 Pelvic binder（大轉子平面）＋確認 FAST／Pelvic AP／CXR。",
            "2. 肢體危急：查開放性骨折（1h 內 IV Cefazolin ± Gentamicin + Tetanus）、血管（ABI < 0.9 立即 CTA）、腔室 6P（小兒 3A）。",
            "3. DCO vs ETC 判斷：追 Lactate、Base deficit、Coagulopathy、體溫，休克/酸中毒先 Ex-fix 損傷控制。",
            "4. 脊椎保護：意識不清或多重外傷先維持 C-collar + Log-roll 至影像清除。",
            "請輸入所有骨折部位（例：35y M 車禍 pelvic fx + left femoral shaft fx + right distal radius fx）或點選下方常見部位：",
          ].join("\n"),
          quickReply: {
            items: picks.map((p) => ({
              type: "action",
              action: {
                type: "postback",
                label: p.shortLabel.slice(0, 20),
                data: `action=select&id=${p.id}`,
                displayText: p.titleEn,
              },
            })),
          },
        },
      ],
      parsed: { ...parsed, candidatePlaybookIds: traumaQuickIds },
    }
  }

  // Case B: Completely unmatched
  if (!parsed.primaryPlaybookId) {
    return {
      lineMessages: [
        {
          type: "text",
          text: "未辨識到對應診斷。請依格式輸入：年紀 / 性別 / 受傷機轉 / 懷疑診斷（例：79y F 浴室滑倒 left femur neck fx、45y M 車禍 right acetabulum fx），或點下方分類：",
        },
        buildHomeMenuFlex(),
      ],
      parsed,
    }
  }

  const pb = getPlaybookById(parsed.primaryPlaybookId)!
  const isFollowUpReportUpdate =
    Boolean(existing) &&
    existing!.playbookId === pb.id &&
    (Boolean(parsed.npoSince) ||
      Boolean(parsed.classificationMention) ||
      parsed.peNotes.length > 0 ||
      Boolean(parsed.preInjuryStatus) ||
      /回報|整理|vs/i.test(text))

  const session = upsertSessionFromParsed(userId, parsed)!

  // If user is providing post-consult details (NPO, classification, PE, etc.) for an already active consult -> output clean VS Report!
  if (isFollowUpReportUpdate) {
    const report = generateVsReport(session)
    const msgs: Record<string, unknown>[] = [
      { type: "text", text: report.vsReportText },
    ]
    if (report.residentCoachingNotes.length > 0) {
      msgs.push({
        type: "text",
        text: `💡【給學弟妹的報告前提醒（不會混進上方回報文）】\n${report.residentCoachingNotes.map((n) => `• ${n}`).join("\n")}`,
      })
    }
    return {
      lineMessages: msgs,
      playbook: pb,
      parsed,
      report,
    }
  }

  // Phase 1: Pre-Consult Briefing Carousel + Multi-Fracture / Trauma Team banner if applicable
  const flex = buildConsultCarouselFlex(pb, parsed)
  const step3Summary =
    pb.domain === "spine"
      ? "3️⃣ 中柱/椎管 CT・PLC MRI 與 AO Spine/TLICS/SLIC 分級"
      : "3️⃣ 關節面判斷 & 是否做 CT"
  const multiPbs = parsed.matchedPlaybookIds
    .map((id) => getPlaybookById(id))
    .filter((p): p is ConsultPlaybook => Boolean(p))

  const fmtSideLabel = (p: ConsultPlaybook, useShort = true): string => {
    const s = p.domain === "spine" ? undefined : parsed.playbookSides?.[p.id]
    const name = useShort ? p.shortLabel : p.titleEn
    return s ? `${s} ${name}` : name
  }

  const hintLines: string[] = []
  if (parsed.isTraumaTeam || multiPbs.length >= 2) {
    hintLines.push(
      `🚨 Trauma / 多重骨折模式：偵測到 ${multiPbs.map((p) => fmtSideLabel(p, true)).join(" + ")}。優先順序：ATLS／骨盆止血 → 開放傷口/ABI/6P → DCO (Lactate/Ex-fix)。`,
    )
  }
  hintLines.push(
    `✅ 已載入【${fmtSideLabel(pb, false)}（${pb.titleZh}）】5 步引導：1️⃣ 底子/Implant/心超 → 2️⃣ PE/神經/6P → ${step3Summary} → 4️⃣ NPO/VS 一段式回報 → 5️⃣ AO 流程圖`,
  )
  const hintMsg: Record<string, unknown> = {
    type: "text",
    text: hintLines.join("\n"),
  }
  if (multiPbs.length >= 2) {
    hintMsg.quickReply = {
      items: multiPbs.map((p) => ({
        type: "action",
        action: {
          type: "postback",
          label: `切換 ${fmtSideLabel(p, true)}`.slice(0, 20),
          data: `action=select&id=${p.id}`,
          displayText: `切換查看 ${fmtSideLabel(p, false)}`,
        },
      })),
    }
  }
  return {
    lineMessages: [flex, hintMsg],
    playbook: pb,
    parsed,
  }
}

export function handlePostback(userId: string, dataStr: string): BotReplyBundle {
  const params = new URLSearchParams(dataStr)
  const action = params.get("action")

  if (action === "domain") {
    const domain = params.get("domain") as ConsultDomain
    return { lineMessages: [buildDomainListQuickReply(domain)] }
  }

  if (action === "select") {
    const id = params.get("id") || ""
    const pb = getPlaybookById(id)
    if (!pb) return { lineMessages: [buildHomeMenuFlex()] }
    const parsed = parseConsultText(pb.titleEn)
    parsed.primaryPlaybookId = pb.id
    upsertSessionFromParsed(userId, parsed, true)
    return {
      lineMessages: [
        buildConsultCarouselFlex(pb, parsed),
        {
          type: "text",
          text: `已開啟【${pb.titleEn}】會診引導！看完病人後直接輸入「年紀、性別、機轉、分級、PE、慢性病/心超、NPO 時間」即可整理成 VS 回報文字。`,
        },
      ],
      playbook: pb,
      parsed,
    }
  }

  if (action === "report") {
    const id = params.get("id") || ""
    let session = getSession(userId)
    if (!session && id) {
      const parsed = parseConsultText(id)
      parsed.primaryPlaybookId = id
      session = upsertSessionFromParsed(userId, parsed, true)
    }
    if (!session) return { lineMessages: [buildHomeMenuFlex()] }
    const report = generateVsReport(session)
    const msgs: Record<string, unknown>[] = [
      { type: "text", text: report.vsReportText },
    ]
    if (report.residentCoachingNotes.length > 0) {
      msgs.push({
        type: "text",
        text: `💡【給學弟妹的報告前提醒】\n${report.residentCoachingNotes.map((n) => `• ${n}`).join("\n")}`,
      })
    }
    return {
      lineMessages: msgs,
      playbook: getPlaybookById(session.playbookId),
      report,
    }
  }

  return { lineMessages: [buildHomeMenuFlex()] }
}
