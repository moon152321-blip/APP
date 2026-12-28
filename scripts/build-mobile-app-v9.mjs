import fs from "fs"
import path from "path"
import { ALL_PLAYBOOKS, BROAD_REGION_CHOICES, DOMAIN_META, getOrthoNoteUrl } from "../dist/data/index.js"
import { SECONDARY_REGION_GUIDES } from "../dist/data/secondaryRegions.js"
import { MAJOR_SURGERY_ECHO_PLAYBOOK_IDS } from "../dist/data/medicalWorkup.js"
import { getBedsidePeForPlaybook, NERVE_EXAM_LIBRARY } from "../dist/data/nerveExams.js"
import { getClassificationUIForPlaybook } from "../dist/data/classificationGrades.js"
import { getAoWizardForPlaybook } from "../dist/data/aoWizard.js"
import { getAoBranchThumbSvg, getAoSubOptionThumbSvg } from "../dist/services/aoThumbGenerator.js"
import { generateAlgorithmSvg, generateXraySvg } from "../dist/services/diagramGenerator.js"
import { getPediatricOverlay, SALTER_HARRIS_CARDS } from "../dist/data/pediatricOverlay.js"
import { SPLINT_GUIDES, TREATMENT_INDICATIONS_BY_PLAYBOOK } from "../dist/data/treatmentAndSplints.js"
import {
  TENDON_EXAM_UPPER,
  TENDON_EXAM_LOWER,
  TENDON_LACERATION_PEARLS,
  HAND_FLEXOR_ZONES,
  HAND_EXTENSOR_ZONES,
} from "../dist/data/playbooks/tendonLaceration.js"

const ARTIFACT_OUT =
  process.argv[2] ||
  "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/4ec367da-44a1-4cf5-bc1b-f3d962d3b936/ortho-er-app-v9.html"

const ROCKWOOD_CH04_IMG_DIR = fs.existsSync(path.resolve(process.cwd(), "assets/rockwood_ch04"))
  ? path.resolve(process.cwd(), "assets/rockwood_ch04")
  : "/home/antigravity/moon152321-blip/ortho-notes-site/content/9.Rockwood Children/Ch.04 Cast and Splint Immobilization/attachments"

const AOOTA_IMG_DIR = path.resolve(process.cwd(), "assets/aoota2018")
const aootaManifestPath = path.join(AOOTA_IMG_DIR, "manifest.json")
const aootaManifest = fs.existsSync(aootaManifestPath)
  ? JSON.parse(fs.readFileSync(aootaManifestPath, "utf-8"))
  : { playbooks: {}, pccfIcons: {} }

const aoPlateImgs = {}
function loadWebpDataUri(filename) {
  if (!filename) return ""
  if (aoPlateImgs[filename]) return aoPlateImgs[filename]
  const fullPath = path.join(AOOTA_IMG_DIR, filename)
  if (!fs.existsSync(fullPath)) return ""
  aoPlateImgs[filename] = `data:image/webp;base64,${fs.readFileSync(fullPath).toString("base64")}`
  return aoPlateImgs[filename]
}

for (const arr of Object.values(aootaManifest.playbooks || {})) {
  for (const item of arr) loadWebpDataUri(item.file)
}
const pccfIcons = {}
for (const [k, item] of Object.entries(aootaManifest.pccfIcons || {})) {
  loadWebpDataUri(item.file)
  pccfIcons[k] = item
}

function loadLocalPhotoDataUri(filename) {
  if (!filename) return ""
  const fullPath = path.join(ROCKWOOD_CH04_IMG_DIR, filename)
  if (!fs.existsSync(fullPath)) return ""
  return `data:image/jpeg;base64,${fs.readFileSync(fullPath).toString("base64")}`
}

const bundledSplints = Object.fromEntries(
  Object.entries(SPLINT_GUIDES).map(([k, g]) => [
    k,
    { ...g, photoDataUri: loadLocalPhotoDataUri(g.localPhotoFile) },
  ]),
)

const bundledPlaybooks = ALL_PLAYBOOKS.map((pb) => {
  const wiz = getAoWizardForPlaybook(pb.id)
  const aoWizWithThumbs = wiz
    ? {
        ...wiz,
        branches: wiz.branches.map((br) => ({
          ...br,
          thumbSvg: getAoBranchThumbSvg(pb.id, br.id),
          subOptions: br.subOptions.map((o) => ({
            ...o,
            thumbSvg: getAoSubOptionThumbSvg(pb.id, br.id, o.aoCode),
          })),
        })),
      }
    : null
  return {
    id: pb.id,
    domain: pb.domain,
    majorEcho: MAJOR_SURGERY_ECHO_PLAYBOOK_IDS.has(pb.id),
    titleZh: pb.titleZh,
    titleEn: pb.titleEn,
    short: pb.shortLabel,
    aliases: pb.aliases,
    urgency: pb.urgency,
    urgencyNote: pb.urgencyNote,
    adj: pb.adjacentJoints,
    features: pb.imaging.keyFeatures,
    ct: pb.imaging.ctOrMriCriteria,
    yts: pb.physicalExam.youtubeLinks.map((y) => ({ t: y.title, u: y.url })),
    bedsidePe: getBedsidePeForPlaybook(pb.id),
    cls: pb.classifications.map((c) => `${c.system}：${c.summary}｜決策：${c.decisionCutoff}`),
    clsUi: getClassificationUIForPlaybook(pb.id),
    aoWiz: aoWizWithThumbs,
    aoPlates: (aootaManifest.playbooks || {})[pb.id] || [],
    peds: getPediatricOverlay(pb.id, pb.titleEn, pb.titleZh, pb.reportTemplate.defaultDxEn),
    tx: TREATMENT_INDICATIONS_BY_PLAYBOOK[pb.id] || null,
    echo: pb.medicalAndEchoNote,
    refs: {
      on: getOrthoNoteUrl(pb.references.orthoNoteSlug),
      ao: pb.references.aoSurgeryRef,
      ob: pb.references.orthobullets,
      rp: pb.references.radiopaedia,
    },
    rep: {
      dx: pb.reportTemplate.defaultDxEn,
      opts: pb.reportTemplate.classificationOptions,
    },
    xraySvg: generateXraySvg(pb),
    aoSvg: generateAlgorithmSvg(pb),
  }
})

const bundledSecondary = SECONDARY_REGION_GUIDES.map((g) => ({
  id: g.id,
  labelZh: g.labelZh,
  kw: g.keywords,
  xray: g.xrayViews[0] || "",
  pe: g.keyPeAndNerve[0] || "",
  yt: g.youtube.url,
}))

const bundledBroad = BROAD_REGION_CHOICES.map((b) => ({
  src: b.pattern.source,
  label: b.label,
  hint: b.triageHint,
  ids: b.playbookIds,
}))

const jsonData = JSON.stringify({
  domains: DOMAIN_META,
  playbooks: bundledPlaybooks,
  secondary: bundledSecondary,
  broad: bundledBroad,
  nerveLib: NERVE_EXAM_LIBRARY,
  salterHarris: SALTER_HARRIS_CARDS,
  splints: bundledSplints,
  tendonUpper: TENDON_EXAM_UPPER,
  tendonLower: TENDON_EXAM_LOWER,
  tendonPearls: TENDON_LACERATION_PEARLS,
  handFlexorZones: HAND_FLEXOR_ZONES,
  handExtensorZones: HAND_EXTENSOR_ZONES,
  aoPlateImgs,
  pccfIcons,
}).replace(/<\/script>/gi, "<\\/script>")

const html = `<!DOCTYPE html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, viewport-fit=cover" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
  <meta name="theme-color" content="#0b2239" />
  <title>Ortho ER Consult v9.3</title>
  <style>
    :root {
      --bg: #f5f6f8;
      --surface: #ffffff;
      --surface-2: #f8f9fb;
      --text: #18202c;
      --muted: #64748b;
      --border: #e2e6ec;
      --accent: #243b53;
      --accent-soft: #eef2f6;
      --teal: #1d6f6a;
      --teal-soft: #edf7f6;
      --danger: #9b2c2c;
      --danger-bg: #fdf2f2;
      --danger-border: #f1c4c4;
      --warn: #8a5a14;
      --warn-bg: #fbf7ef;
      --warn-border: #ead9b7;
      --ok: #1f6e50;
      --ok-bg: #eef7f3;
      --ok-border: #bfe3d3;
    }
    @media (prefers-color-scheme: dark) {
      :root {
        --bg: #0f1318;
        --surface: #171d24;
        --surface-2: #1d252e;
        --text: #e6ebf1;
        --muted: #8b98a9;
        --border: #2a3340;
        --accent: #9fb3c8;
        --accent-soft: #222d3a;
        --teal: #4db6ac;
        --teal-soft: #162a2a;
        --danger: #e58e8e;
        --danger-bg: #2a181a;
        --danger-border: #4d292d;
        --warn: #dfc084;
        --warn-bg: #282115;
        --warn-border: #4a3b22;
        --ok: #6dc4a0;
        --ok-bg: #152821;
        --ok-border: #264a3d;
      }
    }
    * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
    html, body {
      margin: 0; padding: 0; background: var(--bg); color: var(--text);
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans TC", sans-serif;
      -webkit-font-smoothing: antialiased;
    }
    .app { max-width: 540px; margin: 0 auto; min-height: 100dvh; display: flex; flex-direction: column; padding-bottom: 112px; }

    /* Minimalist Header */
    .hdr {
      position: sticky; top: 0; z-index: 30;
      background: var(--surface); color: var(--text);
      border-bottom: 1px solid var(--border);
      padding: 10px 14px; display: flex; flex-direction: column; gap: 8px;
    }
    .hdr-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .brand { display: flex; align-items: center; gap: 8px; }
    .brand-dot {
      width: 26px; height: 26px; border-radius: 7px;
      background: var(--accent); color: var(--surface);
      font-weight: 800; font-size: 11px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;
    }
    .brand-title { font-size: 14px; font-weight: 800; letter-spacing: -0.01em; }
    .brand-sub { font-size: 11px; color: var(--muted); }
    .hdr-btn {
      border: 1px solid var(--border); background: var(--surface-2); color: var(--muted);
      padding: 5px 10px; border-radius: 7px; font-size: 11.5px; font-weight: 600; cursor: pointer;
    }
    .search-row { display: flex; gap: 6px; }
    .search-row input {
      flex: 1; min-width: 0; border: 1px solid var(--border); border-radius: 9px;
      padding: 9px 11px; font-size: 13.5px; background: var(--surface-2); color: var(--text); outline: none;
    }
    .search-row input:focus { border-color: var(--accent); background: var(--surface); }
    .search-row button {
      border: 1px solid var(--accent); border-radius: 9px; padding: 0 14px;
      background: var(--accent); color: var(--surface); font-weight: 700; font-size: 13px; cursor: pointer; flex-shrink: 0;
    }

    /* Main Container */
    .main { padding: 12px 14px; display: flex; flex-direction: column; gap: 12px; }

    /* Home & Cards */
    .home-card, .card {
      background: var(--surface); border: 1px solid var(--border); border-radius: 13px;
      padding: 14px 15px; display: flex; flex-direction: column; gap: 11px;
      box-shadow: 0 1px 2px rgba(15,23,42,0.03);
    }
    .quick-grid { display: flex; flex-wrap: wrap; gap: 6px; }
    .qchip {
      border: 1px solid var(--border); background: var(--surface-2); color: var(--text);
      padding: 6px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; cursor: pointer;
    }
    .qchip:hover, .qchip.on { background: var(--accent); color: var(--surface); border-color: var(--accent); }

    /* Case Header Strip (Clean & Quiet) */
    .case-strip {
      background: var(--surface); border: 1px solid var(--border); border-radius: 13px;
      padding: 12px 14px; display: flex; flex-direction: column; gap: 6px;
    }
    .case-title { font-size: 15.5px; font-weight: 800; letter-spacing: -0.01em; line-height: 1.3; }
    .case-sub { font-size: 12px; color: var(--muted); }
    .red-line {
      background: var(--danger-bg); border-left: 2.5px solid var(--danger); color: var(--danger);
      padding: 7px 10px; border-radius: 6px; font-size: 12px; font-weight: 600; line-height: 1.45;
    }
    .blue-line {
      background: var(--accent-soft); border-left: 2.5px solid var(--accent); color: var(--text);
      padding: 7px 10px; border-radius: 6px; font-size: 12px; font-weight: 600; line-height: 1.45;
    }

    /* Clean 4-Tab Step Bar (Previous Layout Spirit, Minimalist) */
    .step-bar {
      display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px;
      background: var(--surface-2); padding: 4px; border-radius: 11px; border: 1px solid var(--border);
    }
    .step-tab {
      border: none; background: transparent; color: var(--muted);
      padding: 7px 4px; border-radius: 8px; font-size: 11.5px; font-weight: 700; cursor: pointer;
      text-align: center; transition: background 0.15s, color 0.15s;
    }
    .step-tab.on { background: var(--surface); color: var(--text); box-shadow: 0 1px 3px rgba(15,23,42,0.08); }
    .card-nav {
      display: flex; align-items: center; justify-content: space-between;
      padding-top: 10px; border-top: 1px solid var(--border); margin-top: 2px;
    }
    .nav-btn {
      border: 1px solid var(--border); background: var(--surface-2); color: var(--text);
      padding: 7px 14px; border-radius: 8px; font-size: 12.5px; font-weight: 700; cursor: pointer;
    }
    .nav-btn.next { background: var(--accent); color: var(--surface); border-color: var(--accent); }
    .nav-btn:disabled { opacity: 0.35; cursor: default; }
    .nav-lbl { font-size: 11.5px; color: var(--muted); font-weight: 600; }

    /* Section Header inside Card */
    .sec-hdr { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding-bottom: 6px; border-bottom: 1px solid var(--border); }
    .sec-title { font-size: 14px; font-weight: 800; color: var(--text); }
    .sec-tag { font-size: 11px; font-weight: 600; padding: 2px 8px; border-radius: 999px; background: var(--surface-2); color: var(--muted); border: 1px solid var(--border); }

    /* Spacious Rows */
    .row { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 6px 0; border-top: 1px solid var(--border); }
    .row:first-of-type { border-top: none; padding-top: 0; }
    .row-lbl { font-size: 13px; font-weight: 600; line-height: 1.4; flex: 1; min-width: 0; }
    .row-sub { font-size: 11.5px; color: var(--muted); font-weight: 400; line-height: 1.4; margin-top: 2px; }
    .btns { display: flex; gap: 5px; flex-wrap: wrap; flex-shrink: 0; }
    .pill {
      border: 1px solid var(--border); background: var(--surface-2); color: var(--text);
      padding: 5px 10px; border-radius: 8px; font-size: 12px; font-weight: 600; cursor: pointer;
    }
    .pill.ok { background: var(--ok-bg); color: var(--ok); border-color: var(--ok-border); font-weight: 700; }
    .pill.bad { background: var(--danger-bg); color: var(--danger); border-color: var(--danger-border); font-weight: 700; }
    .pill.mid { background: var(--warn-bg); color: var(--warn); border-color: var(--warn-border); font-weight: 700; }
    .pill.on { background: var(--accent); color: var(--surface); border-color: var(--accent); font-weight: 700; }
    .pill-wrap { display: flex; flex-wrap: wrap; gap: 6px; }
    .inp {
      width: 100%; border: 1px solid var(--border); border-radius: 8px;
      padding: 8px 10px; font-size: 13px; background: var(--surface-2); color: var(--text); outline: none;
    }
    .inp:focus { border-color: var(--accent); background: var(--surface); }
    .inp-sm { width: 84px; text-align: center; padding: 6px 8px; }
    .g2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .g4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }

    /* Minimalist Collapsible Drawers */
    details.drw { border: 1px solid var(--border); border-radius: 10px; background: var(--surface-2); overflow: hidden; }
    details.drw > summary {
      list-style: none; cursor: pointer; padding: 9px 12px;
      font-size: 12.5px; font-weight: 700; color: var(--text);
      display: flex; align-items: center; justify-content: space-between; gap: 6px;
    }
    details.drw > summary::-webkit-details-marker { display: none; }
    details.drw > summary::after { content: "展開 ▾"; font-size: 11px; color: var(--muted); font-weight: 600; }
    details.drw[open] > summary::after { content: "收合 ▴"; }
    .drw-body { padding: 10px 12px; border-top: 1px solid var(--border); background: var(--surface); display: flex; flex-direction: column; gap: 9px; font-size: 12.5px; line-height: 1.5; }

    /* Muted Callout Boxes */
    .amber-box { background: var(--warn-bg); border: 1px solid var(--warn-border); border-radius: 9px; padding: 8px 10px; font-size: 12px; color: var(--warn); display: flex; flex-direction: column; gap: 4px; line-height: 1.45; }
    .ok-box { background: var(--ok-bg); border: 1px solid var(--ok-border); border-radius: 9px; padding: 8px 10px; font-size: 12px; color: var(--ok); display: flex; flex-direction: column; gap: 4px; line-height: 1.45; }
    .bad-box { background: var(--danger-bg); border: 1px solid var(--danger-border); border-radius: 9px; padding: 8px 10px; font-size: 12px; color: var(--danger); display: flex; flex-direction: column; gap: 4px; line-height: 1.45; }
    .pe-item { padding: 8px 10px; border-radius: 8px; background: var(--surface-2); border-left: 2.5px solid var(--accent); font-size: 12.5px; line-height: 1.45; }
    .nerve-item { padding: 8px 10px; border-radius: 8px; background: var(--teal-soft); border-left: 2.5px solid var(--teal); font-size: 12.5px; line-height: 1.45; }

    /* Official AO/OTA 2018 Plates & Visual Pickers */
    .tab-row { display: flex; flex-wrap: wrap; gap: 5px; }
    .tab-btn { border: 1px solid var(--border); background: var(--surface-2); color: var(--muted); padding: 5px 10px; border-radius: 999px; font-size: 11.5px; font-weight: 600; cursor: pointer; }
    .tab-btn.on { background: var(--accent); color: var(--surface); border-color: var(--accent); }
    .plate-img { width: 100%; border-radius: 8px; border: 1px solid var(--border); background: #fff; display: block; cursor: zoom-in; }
    .pic-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .pic-card {
      border: 1px solid var(--border); background: var(--surface-2); color: var(--text);
      border-radius: 10px; padding: 8px; text-align: center; cursor: pointer;
      display: flex; flex-direction: column; align-items: center; gap: 5px;
    }
    .pic-card.on { border-color: var(--accent); background: var(--accent-soft); box-shadow: inset 0 0 0 1px var(--accent); }
    .pic-card img { width: 88px; height: 74px; object-fit: contain; background: #fff; border-radius: 6px; padding: 2px; border: 1px solid var(--border); }
    .pic-card svg { width: 72px; height: 72px; border-radius: 6px; }
    .pic-t { font-size: 12px; font-weight: 700; line-height: 1.25; }
    .pic-d { font-size: 11px; color: var(--muted); line-height: 1.25; }

    /* Spine Neuro Grid */
    .n-grid { display: flex; flex-direction: column; gap: 6px; }
    .n-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 12.5px; }
    .s-btn { border: 1px solid var(--border); border-radius: 7px; padding: 5px 9px; font-size: 12px; font-weight: 700; cursor: pointer; min-width: 56px; }
    .s5 { background: var(--ok-bg); color: var(--ok); border-color: var(--ok-border); }
    .sw { background: var(--warn-bg); color: var(--warn); border-color: var(--warn-border); }
    .s0 { background: var(--danger-bg); color: var(--danger); border-color: var(--danger-border); }

    /* Animated Hand Zone & Tendon SVGs */
    .svg-dark { background: #141b24; border: 1px solid var(--border); border-radius: 9px; padding: 8px; overflow: hidden; }
    .svg-dark svg { width: 100%; height: auto; display: block; }
    .z-band { cursor: pointer; }
    @keyframes zonePulse { 0%, 100% { fill-opacity: 0.45; } 50% { fill-opacity: 0.88; } }
    .z-band.on { animation: zonePulse 1.3s ease-in-out infinite; }
    @keyframes fdpBend { 0%, 15%, 100% { transform: rotate(0deg); } 50%, 65% { transform: rotate(62deg); } }
    @keyframes fdsBend { 0%, 15%, 100% { transform: rotate(0deg); } 50%, 65% { transform: rotate(72deg); } }
    @keyframes fplBend { 0%, 15%, 100% { transform: rotate(0deg); } 50%, 65% { transform: rotate(58deg); } }
    @keyframes eplLift { 0%, 15%, 100% { transform: rotate(0deg); } 50%, 65% { transform: rotate(-34deg); } }
    @keyframes redBlink { 0%, 100% { opacity: 0.45; } 50% { opacity: 1; } }
    @keyframes dropFall { 0% { transform: translateY(0); opacity: 0; } 25% { opacity: 1; } 100% { transform: translateY(16px); opacity: 0; } }
    .anim-fdp { transform-box: fill-box; transform-origin: 0% 50%; animation: fdpBend 2.2s ease-in-out infinite; }
    .anim-fds { transform-box: fill-box; transform-origin: 0% 50%; animation: fdsBend 2.2s ease-in-out infinite; }
    .anim-fpl { transform-box: fill-box; transform-origin: 0% 50%; animation: fplBend 2.2s ease-in-out infinite; }
    .anim-epl { transform-box: fill-box; transform-origin: 0% 100%; animation: eplLift 2.2s ease-in-out infinite; }
    .anim-blink { animation: redBlink 1.3s ease-in-out infinite; }
    .anim-drop { animation: dropFall 1.6s ease-in infinite; }

    /* Muted Action Links */
    .btn-row { display: flex; flex-wrap: wrap; gap: 6px; }
    .ebtn {
      border: 1px solid var(--border); background: var(--surface-2); color: var(--text);
      padding: 6px 11px; border-radius: 8px; font-size: 12px; font-weight: 600; text-decoration: none; cursor: pointer;
    }
    .ebtn.yt { color: var(--danger); border-color: var(--danger-border); background: var(--danger-bg); }
    .ebtn.blue { color: var(--accent); border-color: var(--border); background: var(--accent-soft); }
    .ebtn.green { color: var(--ok); border-color: var(--ok-border); background: var(--ok-bg); }

    /* Minimalist Sticky Bottom VS Bar */
    .vs-bar {
      position: fixed; bottom: 0; left: 50%; transform: translateX(-50%);
      width: 100%; max-width: 540px; z-index: 40;
      background: var(--surface); color: var(--text);
      border-top: 1px solid var(--border);
      padding: 9px 14px calc(9px + env(safe-area-inset-bottom));
      box-shadow: 0 -4px 18px rgba(15,23,42,0.07);
      display: none; flex-direction: column; gap: 7px;
    }
    .vs-bar.on { display: flex; }
    .vs-preview {
      font-size: 12px; line-height: 1.45; color: var(--muted);
      display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
      cursor: pointer;
    }
    .vs-actions { display: flex; gap: 6px; align-items: center; }
    .vs-npo { width: 106px; border: 1px solid var(--border); border-radius: 8px; padding: 7px 8px; font-size: 12px; background: var(--surface-2); color: var(--text); outline: none; }
    .vs-copy { flex: 1; border: 1px solid var(--accent); border-radius: 8px; padding: 8px 10px; background: var(--accent); color: var(--surface); font-weight: 700; font-size: 13px; cursor: pointer; }
    .vs-edit { border: 1px solid var(--border); border-radius: 8px; padding: 8px 11px; background: var(--surface-2); color: var(--text); font-weight: 600; font-size: 12px; cursor: pointer; }

    /* Modal */
    .modal {
      position: fixed; inset: 0; z-index: 60; background: rgba(15,23,42,0.68);
      display: none; align-items: center; justify-content: center; padding: 14px;
    }
    .modal.on { display: flex; }
    .modal-box {
      width: 100%; max-width: 520px; max-height: 88dvh; overflow-y: auto;
      background: var(--surface); color: var(--text); border-radius: 14px; padding: 15px;
      border: 1px solid var(--border); display: flex; flex-direction: column; gap: 10px;
    }
    .modal-hdr { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
    .rep-pre {
      margin: 0; white-space: pre-wrap; word-break: break-word; font-family: inherit;
      font-size: 13.5px; line-height: 1.6; padding: 12px; border-radius: 10px;
      background: var(--surface-2); border: 1px solid var(--border); color: var(--text);
    }
  </style>
</head>
<body>
  <div class="app">
    <header class="hdr">
      <div class="hdr-top">
        <div class="brand">
          <div class="brand-dot">OR</div>
          <div>
            <div class="brand-title">Ortho ER Consult</div>
            <div class="brand-sub">v9.3 極簡版｜30 秒快掃・10 秒報 VS</div>
          </div>
        </div>
        <button type="button" id="btnHome" class="hdr-btn">首頁</button>
      </div>
      <form id="searchForm" class="search-row">
        <input id="qInput" type="text" autocomplete="off" placeholder="輸入年紀、性別、機轉與部位（例：25y F 車禍後 右手腫痛）" />
        <button type="submit">查詢</button>
      </form>
    </header>

    <main id="mainArea" class="main"></main>
  </div>

  <!-- Minimalist Sticky Bottom VS Bar -->
  <div id="vsBar" class="vs-bar">
    <div id="vsPreview" class="vs-preview" title="點擊展開完整編輯"></div>
    <div class="vs-actions">
      <input id="quickNpo" class="vs-npo" type="text" placeholder="NPO 如 12:00" />
      <button type="button" id="btnQuickCopy" class="vs-copy">複製給 VS</button>
      <button type="button" id="btnOpenEditor" class="vs-edit">細修</button>
    </div>
  </div>

  <!-- Full-Screen Modal (Image Zoom / VS Editor) -->
  <div id="modal" class="modal">
    <div class="modal-box">
      <div class="modal-hdr">
        <div id="modalTitle" style="font-weight:900;font-size:14px;"></div>
        <button type="button" id="modalClose" class="pill">關閉</button>
      </div>
      <div id="modalBody" style="display:flex;flex-direction:column;gap:8px;"></div>
    </div>
  </div>

  <script id="app-data" type="application/json">${jsonData}</script>
  <script>
    const DATA = JSON.parse(document.getElementById("app-data").textContent);
    const PLAYBOOKS = DATA.playbooks;
    const SECONDARY = DATA.secondary;

    const PB_PRIMARY_REG = {
      "acetabulum-fracture": "hip_pelvis", "pelvic-ring": "hip_pelvis", "femoral-neck": "hip_pelvis",
      "intertrochanteric": "hip_pelvis", "subtrochanteric-femur": "hip_pelvis", "femoral-shaft": "hip_pelvis",
      "periprosthetic-fracture": "hip_pelvis", "hip-infection": "hip_pelvis", "hip-dislocation": "hip_pelvis",
      "distal-femur": "knee", "patella-extensor": "knee", "tibial-plateau": "knee", "knee-dislocation": "knee",
      "tibia-fibula-shaft": "ankle_foot", "ankle-fracture": "ankle_foot", "pilon-calcaneus": "ankle_foot",
      "talus-fracture": "ankle_foot", "midfoot-forefoot": "ankle_foot",
      "clavicle-ac-joint": "shoulder", "scapula-fracture": "shoulder", "proximal-humerus": "shoulder",
      "humeral-shaft": "shoulder", "shoulder-dislocation": "shoulder",
      "distal-humerus": "elbow", "pediatric-supracondylar": "elbow", "radial-head-olecranon": "elbow", "elbow-dislocation": "elbow",
      "forearm-shaft": "wrist_hand", "distal-radius": "wrist_hand", "carpal-perilunate": "wrist_hand", "hand-metacarpal-phalanx": "wrist_hand",
      "cervical-spine-fx": "spine", "thoracolumbar-fx": "spine",
    };

    const C_MYO = [{k:"C5",l:"C5 屈肘"},{k:"C6",l:"C6 腕背屈"},{k:"C7",l:"C7 伸肘"},{k:"C8",l:"C8 屈指"},{k:"T1",l:"T1 張指"}];
    const TL_MYO = [{k:"L2",l:"L2 屈髖"},{k:"L3",l:"L3 伸膝"},{k:"L4",l:"L4 踝背屈"},{k:"L5",l:"L5 大趾背屈"},{k:"S1",l:"S1 踝蹠屈"}];
    const C_DERM = [{k:"C5",l:"C5 肩外"},{k:"C6",l:"C6 拇指"},{k:"C7",l:"C7 中指"},{k:"C8",l:"C8 小指"},{k:"T1",l:"T1 前臂內"},{k:"T4",l:"T4 乳頭"},{k:"T10",l:"T10 肚臍"}];
    const TL_DERM = [{k:"L2",l:"L2 大腿前"},{k:"L3",l:"L3 膝內"},{k:"L4",l:"L4 小腿內"},{k:"L5",l:"L5 足背"},{k:"S1",l:"S1 足底外"},{k:"S4-5",l:"S4–5 鞍部"}];
    const C_DTR = [{k:"Biceps (C5)",l:"Biceps (C5)"},{k:"Brachiorad (C6)",l:"Brachiorad (C6)"},{k:"Triceps (C7)",l:"Triceps (C7)"},{k:"Knee (L4)",l:"Knee (L4)"},{k:"Ankle (S1)",l:"Ankle (S1)"}];
    const TL_DTR = [{k:"Knee (L4)",l:"Patellar (L4)"},{k:"Ankle (S1)",l:"Achilles (S1)"}];
    const C_UMN = ["Hoffmann (+)","Inverted radial (+)","Finger escape (+)","Babinski (+)","Ankle clonus (≥3)","Lhermitte (+)"];
    const TL_UMN = ["Babinski (+)","Ankle clonus (≥3)"];
    const P6_LIST = ["Pain 被動伸展劇痛","Paresthesia 麻木","Pallor 蒼白","Poikilothermia 冰冷","Paralysis 無力","Pulselessness 無脈"];
    const A3_LIST = ["Anxiety 焦躁","Agitation 躁動","Analgesic↑ 止痛暴增"];
    const CHRONIC_LIST = ["HTN","DM","CAD","CHF","AS 心雜音","AFib","ESRD 洗腎","肝硬化","Syncope"];

    const esc = (s) => String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
    const cleanMd = (s) => String(s || "").replace(/\\*\\*/g, "");
    function normZh(s) {
      const m = { 髋:"髖",锁:"鎖",髌:"髕",胫:"脛",桡:"橈",状:"狀",跖:"蹠",鹰:"鷹",边:"邊",侧:"側",脱:"脫",节:"節",盘:"盤",颈:"頸",转:"轉",远:"遠",脚:"腳",耻:"恥",头:"頭",体:"體",间:"間",干:"幹",围:"圍",脓:"膿",连:"連",岁:"歲" };
      return String(s || "").replace(/[髋锁髌胫桡状跖鹰边侧脱节盘颈转远脚耻头体间干围脓连岁]/g, (c) => m[c] || c);
    }
    function dlDist(a, b) {
      const m = a.length, n = b.length;
      if (Math.abs(m - n) > 2) return 99;
      const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
      for (let i = 0; i <= m; i++) dp[i][0] = i;
      for (let j = 0; j <= n; j++) dp[0][j] = j;
      for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
          const c = a[i - 1] === b[j - 1] ? 0 : 1;
          dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + c);
          if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + 1);
        }
      }
      return dp[m][n];
    }
    function fuzzyWord(words, target) {
      if (target.length < 5) return false;
      const maxD = target.length >= 8 ? 2 : 1;
      return words.some((w) => w.length >= 4 && dlDist(w, target) <= maxD);
    }

    const BROAD = (DATA.broad || []).map((b) => ({ re: new RegExp(b.src, "i"), label: b.label, hint: b.hint, ids: b.ids }));
    function getBroad(raw) {
      const n = normZh(raw.trim());
      for (const b of BROAD) {
        if (b.re.test(n)) return { label: b.label, hint: b.hint, pbs: b.ids.map((id) => PLAYBOOKS.find((p) => p.id === id)).filter(Boolean) };
      }
      const isMulti = /\\+|＋|&|\\band\\b|\\bwith\\b|合併|併/.test(n);
      if (!isMulti && !/infect|septic|pji|disloc|脫位|脫臼|感染|化膿/i.test(n)) {
        const low = n.toLowerCase();
        if (/(?:\\btibia\\b|\\btibial\\b|脛骨)/i.test(low) && !/shaft|diaphys|plateau|pilon|proximal|distal|mid|malleol|ankle|toddler|cozen|fibula|骨幹|中段|平台|近端|遠端|踝|腓骨/i.test(low)) {
          const hasKnee = /knee|膝/i.test(low);
          return {
            label: "Tibia（請先選近端／骨幹／遠端節段）",
            hint: hasKnee
              ? "你提到 knee + tibia 但未指定遠近端：優先確認是否為近端 Tibial Plateau（必測 ABI 與小腿腔室），或骨幹／遠端 Pilon。"
              : "未指定脛骨近端、骨幹或遠端：請依 X-ray 位置點選對應節段。",
            pbs: ["tibial-plateau", "tibia-fibula-shaft", "pilon-calcaneus", "ankle-fracture"].map((id) => PLAYBOOKS.find((p) => p.id === id)).filter(Boolean),
          };
        }
        if (/(?:\\bfemur\\b|\\bfemoral\\b|股骨)/i.test(low) && !/neck|intertroch|subtroch|troch|shaft|diaphys|distal|proximal|head|periprosthetic|aff|atypical|頸|轉子|骨幹|中段|遠端|近端|頭|假體/i.test(low)) {
          return {
            label: "Femur（請先選近端／骨幹／遠端節段）",
            hint: "未指定股骨近端、骨幹或遠端：請依 X-ray 位置點選對應節段。",
            pbs: ["femoral-neck", "intertrochanteric", "subtrochanteric-femur", "femoral-shaft", "distal-femur", "periprosthetic-fracture"].map((id) => PLAYBOOKS.find((p) => p.id === id)).filter(Boolean),
          };
        }
        if (/(?:\\bhumerus\\b|\\bhumeral\\b|肱骨)/i.test(low) && !/proximal|shaft|diaphys|distal|supracondylar|condyle|epicondyle|head|neck|近端|骨幹|中段|遠端|髁上|外髁|內上髁/i.test(low)) {
          return {
            label: "Humerus（請先選近端／骨幹／遠端節段）",
            hint: "未指定肱骨近端、骨幹或遠端：近端查 Axillary N、中段查 Radial N、遠端查 Ulnar/Radial N。",
            pbs: ["proximal-humerus", "humeral-shaft", "distal-humerus", "pediatric-supracondylar"].map((id) => PLAYBOOKS.find((p) => p.id === id)).filter(Boolean),
          };
        }
        if (/(?:\\bradius\\b|\\bradial\\b|橈骨)/i.test(low) && !/distal|proximal|head|neck|shaft|diaphys|colles|smith|barton|torus|buckle|greenstick|monteggia|galeazzi|遠端|近端|頭|頸|骨幹/i.test(low)) {
          return {
            label: "Radius（請先選近端／骨幹／遠端節段）",
            hint: "未指定橈骨近端（頭頸）、骨幹或遠端（手腕）：請依位置點選。",
            pbs: ["distal-radius", "forearm-shaft", "radial-head-olecranon"].map((id) => PLAYBOOKS.find((p) => p.id === id)).filter(Boolean),
          };
        }
      }
      return null;
    }

    function matchPb(raw) {
      const q = normZh(raw.trim()).toLowerCase();
      if (!q) return null;
      const words = q.match(/[a-z]{4,}/g) || [];
      const isInf = /infect|septic|pji|pus|abscess|necrotizing|kanavel|感染|化膿|膿|發炎|筋膜炎|骨髓炎/i.test(q);
      const isDis = /disloc|sublux|脫臼|脫位|terrible\\s*triad|pipkin/i.test(q);
      const isLac = /lacerat|tendon|spaghetti\\s*wrist|achilles|fight\\s*bite|\\bcut\\b|knife|glass|saw|切割傷|割傷|刀傷|菜刀|美工刀|玻璃|電鋸|鋸傷|割草機|切到|割到|劃傷|斷筋|肌腱|跟腱|阿基里斯/i.test(q);
      const hasFx = /\\bfx\\b|fracture|骨折|斷裂|裂開|移位/i.test(q);
      const ageHit = q.match(/\\b(\\d{1,2})\\s*(?:y\\/?o|yo|y\\b|歲|[mf]\\b)/i);
      const isPedsQ = (ageHit !== null && Number(ageHit[1]) <= 15) || /小兒|兒童|小孩|幼童|男童|女童|寶寶|嬰兒|peds|pediatric|salter|physis|physeal|生長板|torus|buckle|greenstick|青枝|扣環|tillaux|triplane|toddler|seymour|lateral\\s*condyle|medial\\s*epicondyle/i.test(q);
      const hasC = /\\bc[1-7](?:\\s*[-–/]\\s*c?[1-7])?\\b/i.test(q);
      const hasTL = /\\b(?:t(?:1[0-2]|[1-9])|l[1-5])(?:\\s*[-–/]\\s*[tl]?(?:1[0-2]|[1-9]))?\\b/i.test(q);
      const hasS = /\\bs[1-5]\\b/i.test(q);
      let best = null, bestS = 0;
      for (const pb of PLAYBOOKS) {
        let s = 0;
        if (q === pb.id || q === pb.titleZh.toLowerCase() || q === pb.titleEn.toLowerCase()) s += 220;
        for (const a0 of pb.aliases) {
          const a = normZh(a0).toLowerCase();
          if (a.length < 2) continue;
          if (/^[a-z0-9-]+$/.test(a) && a.length <= 3) {
            if (new RegExp("(^|[^a-z0-9])" + a.replace(/[.*+?^$()|[\\]\\\\]/g, "\\\\$&") + "([^a-z0-9]|$)", "i").test(q)) s += 75;
          } else if (q.includes(a)) s += 65 + Math.min(a.length * 2, 45);
          else if (/^[a-z]{5,}$/.test(a) && fuzzyWord(words, a)) s += 72;
        }
        if (pb.id === "distal-radius" && /torus|buckle|扣環|壓迫彎曲/i.test(q)) s += 130;
        if (pb.id === "forearm-shaft" && /greenstick|青枝/i.test(q) && !/distal\\s*radius|wrist|遠端橈骨|手腕/i.test(q)) s += 120;
        if (pb.id === "distal-radius" && /greenstick|青枝/i.test(q) && /distal\\s*radius|wrist|遠端橈骨|手腕/i.test(q)) s += 135;
        if (pb.id === "pediatric-supracondylar" && (/lateral\\s*condyle|medial\\s*epicondyle|critoe|外髁|內上髁/i.test(q) || (isPedsQ && /distal\\s*humerus|elbow|遠端肱骨|肘/i.test(q) && !/radial\\s*head|radial\\s*neck|olecranon|disloc|脫臼|脫位|橈骨頸|鷹嘴/i.test(q)))) s += 150;
        if (pb.id === "ankle-fracture" && /tillaux|triplane/i.test(q)) s += 140;
        if (pb.id === "tibia-fibula-shaft" && /toddler|cozen|trampoline|學步兒/i.test(q)) s += 135;
        if (pb.id === "hand-metacarpal-phalanx" && /seymour/i.test(q)) s += 140;
        if (pb.id === "femoral-neck" && /\\bscfe\\b|slipped\\s*capital|delbet|骨骺滑脫/i.test(q)) s += 140;
        if (pb.id === "tendon-laceration" && isLac) s += hasFx ? 45 : 155;
        if (pb.id === "cervical-spine-fx" && hasC) s += 130;
        if (pb.id === "thoracolumbar-fx" && hasTL) s += 130;
        if (pb.id === "pelvic-ring" && hasS) s += 110;
        if (pb.id === "acetabulum-fracture" && (/acetabul|髖臼|letournel|judet|posterior wall/i.test(q) || fuzzyWord(words, "acetabulum"))) s += 120;
        if (pb.id === "pelvic-ring" && (/pelvi|sacr|pubic|pubis|ramus|rami|symphysis|ilium|iliac|ischium|coccyx|骨盆|薦骨|恥骨|坐骨|髂骨|尾椎/i.test(q) || fuzzyWord(words, "pelvis"))) s += 110;
        if (pb.id === "periprosthetic-fracture" && /periprosthetic|vancouver|人工關節周圍|假體周圍/i.test(q)) s += 120;
        if (pb.id === "subtrochanteric-femur" && /subtroch|atypical|轉子下|非典型/i.test(q)) s += 110;
        if (pb.id === "distal-femur" && /distal\\s*femur|hoffa|遠端股骨|股骨遠端/i.test(q)) s += 110;
        if (pb.id === "femoral-shaft" && /\\bfemur\\b|\\bfemoral\\b|股骨/i.test(q) && !/neck|intertroch|subtroch|distal|head|periprosthetic|頸|轉子|遠端|頭|假體/i.test(q)) s += 85;
        if (pb.id === "patella-extensor" && (/patella|quadriceps\\s*tendon|patellar\\s*tendon|髕骨|臏骨|膝蓋骨/i.test(q) || fuzzyWord(words, "patella"))) s += 110;
        if (pb.id === "tibia-fibula-shaft" && /\\btibia\\b|\\btibial\\b|\\bfibula\\b|tib-?\\s*fib|脛骨|腓骨|小腿骨折/i.test(q) && !/plateau|pilon|malleol|ankle|平台|踝/i.test(q)) s += 95;
        if (pb.id === "talus-fracture" && /talus|talar|hawkins|subtalar|距骨|距下/i.test(q)) s += 110;
        if (pb.id === "midfoot-forefoot" && (/lisfranc|metatarsal|jones|navicular|cuboid|cuneiform|toe|hallux|foot|中足|前足|蹠骨|趾骨|腳趾|足部/i.test(q) || fuzzyWord(words, "metatarsal"))) s += (isLac && !hasFx) ? 35 : 105;
        if (pb.id === "clavicle-ac-joint" && (/clavic|collarbone|ac\\s*joint|acj|sc\\s*joint|鎖骨|肩鎖|胸鎖/i.test(q) || fuzzyWord(words, "clavicle"))) s += 110;
        if (pb.id === "scapula-fracture" && (/scapul|glenoid|acromion|coracoid|floating\\s*shoulder|肩胛|肩盂/i.test(q) || fuzzyWord(words, "scapula"))) s += 110;
        if (pb.id === "humeral-shaft" && /\\bhumerus\\b|\\bhumeral\\b|肱骨/i.test(q) && !/proximal|distal|supracondylar|近端|遠端|髁上/i.test(q)) s += 85;
        if (pb.id === "distal-humerus" && /distal\\s*humerus|capitellum|trochlea|遠端肱骨|肱骨遠端/i.test(q)) s += isPedsQ ? 60 : 110;
        if (pb.id === "radial-head-olecranon" && (/radial\\s*head|radial\\s*neck|olecranon|mason|essex|橈骨頭|橈骨頸|鷹嘴/i.test(q) || fuzzyWord(words, "olecranon"))) s += 110;
        if (pb.id === "forearm-shaft" && /forearm|both-?bone|monteggia|galeazzi|nightstick|radius\\s*shaft|ulna\\s*shaft|\\bulna\\b|\\bradius\\b|前臂|孟氏|蓋氏|尺骨|橈骨/i.test(q) && !/distal\\s*radius|colles|smith|barton|radial\\s*head|radial\\s*neck|遠端橈骨|橈骨頭|橈骨頸/i.test(q)) s += 90;
        if (pb.id === "carpal-perilunate" && (/scaphoid|lunate|perilunate|carpal|舟狀骨|月骨|腕骨/i.test(q) || fuzzyWord(words, "scaphoid"))) s += 110;
        if (pb.id === "hand-metacarpal-phalanx" && (/metacarpal|phalan|finger|thumb|hand|boxer|bennett|rolando|mallet|jersey|stener|掌骨|指骨|手指|拇指/i.test(q) || fuzzyWord(words, "metacarpal"))) s += (isLac && !hasFx) ? 40 : 105;
        if (isInf) { if (pb.domain === "infection") s += 45; if (pb.id === "hip-infection" && /hip|髖|tha/i.test(q)) s += 90; }
        if (isDis) {
          if (pb.domain === "dislocation") s += 45;
          if (pb.id === "hip-dislocation" && /hip|髖|tha/i.test(q) && !/acetabul|髖臼/i.test(q)) s += 90;
          if (pb.id === "shoulder-dislocation" && /shoulder|肩/i.test(q) && !/scapul|肩胛|鎖骨|ac\\s*joint/i.test(q)) s += 90;
          if (pb.id === "elbow-dislocation" && /elbow|肘|terrible/i.test(q) && !/radial\\s*head|olecranon|鷹嘴/i.test(q)) s += 90;
          if (pb.id === "knee-dislocation" && /knee|膝/i.test(q) && !/patella|髕骨/i.test(q)) s += 90;
        }
        if (pb.domain === "spine" && /spine|脊椎|頸椎|胸椎|腰椎|胸腰椎/i.test(q)) {
          s += 45;
          if (pb.id === "cervical-spine-fx" && /cervical|c-?spine|odontoid|hangman|jefferson|頸椎/i.test(q)) s += 90;
          if (pb.id === "thoracolumbar-fx" && /thorac|lumbar|t-?spine|l-?spine|tlics|burst|vcf|cauda|胸|腰|壓迫|爆裂|馬尾/i.test(q)) s += 90;
        }
        if (s > bestS) { bestS = s; best = pb; }
      }
      return bestS >= 55 ? best : null;
    }

    const BONE_TOK = "(?:hip|acetabul\\\\w*|pelvi\\\\w*|femur|femoral|knee|patella\\\\w*|ankle|wrist|elbow|shoulder|clavic\\\\w*|scapul\\\\w*|tibia\\\\w*|fibula\\\\w*|humer\\\\w*|radi\\\\w*|ulna\\\\w*|forearm|scaphoid|hand|finger|thumb|foot|talus|calcane\\\\w*|metatarsal|toe)";
    function parseSideClause(c, bare = true) {
      const s = normZh(c || "");
      if (/bilateral|雙側|兩側/i.test(s)) return "Bilateral";
      const lRe = bare ? new RegExp("\\\\bleft\\\\b|\\\\bL['’]?t\\\\b\\\\.?|\\\\bL\\\\s+" + BONE_TOK + "|左(?:側|邊)?", "i") : /\\bleft\\b|\\bL['’]?t\\b\\.?|左(?:側|邊)/i;
      const rRe = bare ? new RegExp("\\\\bright\\\\b|\\\\bR['’]?t\\\\b\\\\.?|\\\\bR\\\\s+" + BONE_TOK + "|右(?:側|邊)?", "i") : /\\bright\\b|\\bR['’]?t\\b\\.?|右(?:側|邊)/i;
      const lm = s.match(lRe), rm = s.match(rRe);
      if (lm && rm) return (lm.index ?? 0) <= (rm.index ?? 0) ? "Left" : "Right";
      if (lm) return "Left";
      if (rm) return "Right";
      return undefined;
    }
    function parseSideFallback(norm) {
      if (/bilateral|雙側|兩側/i.test(norm)) return "Bilateral";
      const primary = norm.split(/[，,；;。]|\\s+(?:with|and)\\s+|\\s*[+＋&]\\s*/i)[0] || norm;
      return parseSideClause(primary, true) || parseSideClause(norm, false);
    }

    function parseInput(raw) {
      const norm = normZh(raw.trim());
      const ageM = norm.match(/\\b(\\d{1,3})\\s*(?:y\\/?o|yo|y\\b|歲)/i) || norm.match(/\\b(\\d{1,3})\\s*[MF]\\b/);
      const age = ageM ? Number(ageM[1]) : undefined;
      const sex = /\\b\\d{1,3}\\s*(?:y\\/?o|yo|y|歲)?\\s*F\\b|\\bfemale\\b|\\bgirl\\b|女性|女子|女童|女孩|妹妹|女(?!兒)|阿嬤/i.test(norm) ? "F"
        : /\\b\\d{1,3}\\s*(?:y\\/?o|yo|y|歲)?\\s*M\\b|\\bmale\\b|\\bboy\\b|男性|男子|男童|男孩|弟弟|男(?!兒)|阿公/i.test(norm) ? "M" : undefined;
      const isPeds = (age !== undefined && age <= 15) || /小兒|兒童|小孩|幼童|男童|女童|寶寶|嬰兒|peds|pediatric|salter|physis|physeal|生長板|torus|buckle|greenstick|青枝|扣環|tillaux|triplane|toddler|seymour|lateral\\s*condyle|medial\\s*epicondyle/i.test(norm);
      const isLac = /lacerat|tendon|spaghetti\\s*wrist|achilles|fight\\s*bite|\\bcut\\b|knife|glass|saw|切割傷|割傷|刀傷|菜刀|美工刀|玻璃|電鋸|鋸傷|割草機|切到|割到|劃傷|斷筋|肌腱|跟腱|阿基里斯/i.test(norm);
      const isTrauma = /trauma\\s*team|major\\s*trauma|polytrauma|多重外傷|多重骨折|重大外傷|創傷小組/i.test(norm);
      const isOpen = /open\\s*(?:fx|fracture)|開放性|Gustilo|Seymour/i.test(norm) ? true : /closed|閉鎖/i.test(norm) ? false : undefined;
      const noPmh = /無慢性病|無過去病史|無病史|denied\\s*pmh|no\\s*pmh/i.test(norm);
      const hasImp = /\\b(?:tka|tha|uka|pji|orif|imn|cmn|implant|prosthes|arthroplasty)\\b|人工關節|假體|鋼板|鋼釘|骨釘|內固定/i.test(norm);

      // Multi-bone matching with per-injury side
      const found = [], pbSides = {};
      const clauses = norm.split(/\\s*(?:\\+|＋|&|(?:\\band\\b)|(?:\\bwith\\b)|合併|併|加上|以及|跟|、|,|，|;|；)\\s*/i).map((c) => c.trim()).filter((c) => c.length >= 2);
      if (clauses.length >= 2) {
        for (const c of clauses) {
          if (/^(?:HTN|DM|CAD|CHF|AFib|ESRD|AS|高血壓|糖尿病|NPO|沒吃抗凝血|無抗凝血)/i.test(c)) continue;
          if (/limited\\s*rom|撞到|也痛|挫傷/i.test(c) && !/fx|fracture|disloc|burst|infect|septic|骨折|脫位|脫臼|感染|割傷|切割|肌腱/i.test(c)) continue;
          const m = matchPb(c);
          if (m) {
            if (!found.some((x) => x.id === m.id)) found.push(m);
            const cs = parseSideClause(c, true);
            if (m.domain !== "spine" && cs && !pbSides[m.id]) pbSides[m.id] = cs;
          }
        }
      }
      const fullPb = matchPb(norm);
      if (fullPb && !found.some((x) => x.id === fullPb.id)) {
        found.unshift(fullPb);
        if (fullPb.domain !== "spine") {
          const s = parseSideFallback(norm);
          if (s) pbSides[fullPb.id] = s;
        }
      }
      const pb = found[0] || null;
      const side = pb ? (pb.domain === "spine" ? undefined : pbSides[pb.id] || (found.length <= 1 ? parseSideFallback(norm) : undefined)) : parseSideFallback(norm);

      const low = norm.toLowerCase();
      const matchedRegs = new Set(found.map((p) => PB_PRIMARY_REG[p.id]).filter(Boolean));
      const secIds = [];
      for (const r of SECONDARY) {
        if (matchedRegs.has(r.id)) continue;
        const t = r.id === "spine" ? low.replace(/femur\\s*neck|femoral\\s*neck|basal\\s*neck|surgical\\s*neck|radial\\s*neck/gi, "") : low;
        if (r.kw.some((k) => (/^[a-z]+$/.test(k) ? new RegExp("\\\\b" + k + "\\\\b", "i").test(t) : t.includes(k)))) secIds.push(r.id);
      }
      const npoM = norm.match(/NPO\\s*(?:since|from|從|自)?\\s*([^\\n,，。;；]+)/i);
      const mech = /玻璃割傷|玻璃切到|玻璃劃傷|glass\\s*cut/i.test(norm) ? "玻璃切割傷" : /電鋸|鋸傷|割草機|saw\\s*injury/i.test(norm) ? "機械／鋸傷" : /菜刀|美工刀|刀傷|knife\\s*cut/i.test(norm) ? "刀具切割傷" : /切割傷|割傷|切到|割到|劃傷|laceration/i.test(norm) ? "切割傷" : /跳樓/.test(norm) ? "跳樓" : /浴室滑倒/.test(norm) ? "浴室滑倒" : /高處墜落|樓梯跌倒|跌落|摔下|墜樓/.test(norm) ? "高處墜落" : /機車車禍|摔車/.test(norm) ? "機車車禍" : /車禍|mva/i.test(norm) ? "車禍" : /手撐地|foosh/i.test(norm) ? "FOOSH" : /重物壓傷|壓傷|crush/i.test(norm) ? "重物壓傷" : /扭傷|腳翻船|sprain|twist/i.test(norm) ? "扭傷" : /無外傷|atraumatic/i.test(norm) ? "無外傷" : /滑倒|slip/i.test(norm) ? "滑倒" : /跌倒|摔倒|fall/i.test(norm) ? "跌倒" : "";
      const chronics = CHRONIC_LIST.filter((c) => {
        if (c === "HTN") return /高血壓|\\bHTN\\b/i.test(norm);
        if (c === "DM") return /\\bDM\\b|糖尿病/i.test(norm);
        if (c.includes("AS")) return /\\bAS\\b|心雜音/i.test(norm);
        if (c.includes("ESRD")) return /洗腎|\\bESRD\\b/i.test(norm);
        if (c === "CHF") return /心衰|\\bCHF\\b/i.test(norm);
        if (c === "Syncope") return /syncope|暈厥/i.test(norm);
        return false;
      });
      return { raw, norm, age, sex, side, isPeds, isLac, isTrauma, isOpen, noPmh, hasImp, pb, matchedPbs: found, pbSides, secIds, npo: npoM ? npoM[1].trim() : "", mech, chronics };
    }

    // Active App State
    let S = null;

    function createState(pb, parsed) {
      const isCSpine = pb.id === "cervical-spine-fx";
      const isPeds = Boolean(parsed?.isPeds) || pb.id === "pediatric-supracondylar" || (parsed?.age !== undefined && parsed.age <= 15);
      const isLac = Boolean(parsed?.isLac) || pb.id === "tendon-laceration";
      const myoList = isCSpine ? C_MYO : TL_MYO;
      const dermList = isCSpine ? C_DERM : TL_DERM;
      const dtrList = isCSpine ? C_DTR : TL_DTR;
      return {
        pb, parsed,
        step: 1,
        age: parsed?.age ?? "",
        sex: parsed?.sex || "",
        side: pb.domain === "spine" ? "" : (parsed?.pbSides?.[pb.id] ?? parsed?.side ?? ""),
        mech: parsed?.mech || "",
        isPeds, isLac,
        isTrauma: Boolean(parsed?.isTrauma),
        noPmh: Boolean(parsed?.noPmh),
        chronics: new Set(parsed?.chronics || []),
        implant: (parsed?.hasImp || pb.id === "periprosthetic-fracture") ? "yes" : "",
        impWhen: "", impWhere: "", impWho: "",
        echo6m: "", anticoag: "", anticoagName: "",
        crp: "", esr: "",
        openWound: parsed?.isOpen === true ? "yes" : parsed?.isOpen === false ? "no" : "",
        gustilo: "",
        pedsWeight: "", pedsContra: "",
        // PE
        vascOk: false, vascFlags: [],
        neuroOk: false, neuroFlags: [], nvNote: "",
        showTendon: isLac, handZoneTab: "flexor", handZoneId: "",
        tendonOk: false, tendonFlags: [], tendonNote: "",
        wrinkle: "", compartment: "", p6: [], a3: [], abi: "",
        aspDone: "", synWbc: "", pmnRatio: "", crystals: "",
        adjState: {},
        // Spine / Sacral Neuro
        dtr: Object.fromEntries(dtrList.map((r) => [r.k, "2+"])),
        umnSigns: [],
        derm: Object.fromEntries(dermList.map((d) => [d.k, "正常"])),
        myo: Object.fromEntries(myoList.map((m) => [m.k, { L: 5, R: 5 }])),
        rectal: "", saddle: "", bcr: "", pvr: "",
        // Imaging / Classification
        articular: "", ctStatus: "", ctFindings: "",
        spineCanal: "", spineMri: "",
        aoPlateIdx: 0,
        lineState: {},
        pedsPick: null, wizBranchId: "", wizSub: null, clsNote: "",
        // NPO
        npo: parsed?.npo || "",
      };
    }

    function fmtSide(s) { return s === "Right" ? "Rt." : s === "Left" ? "Lt." : s === "Bilateral" ? "Bil." : ""; }
    function fmtNpo(raw) {
      const s = String(raw || "").trim().replace(/^since\\s+/i, "");
      if (!s) return "";
      const m4 = s.match(/^([01]?\\d|2[0-3])([0-5]\\d)$/);
      return m4 ? m4[1].padStart(2, "0") + ":" + m4[2] : s;
    }
    function resolveDx(pb, raw, cls) {
      const ctx = (raw || "") + " " + (cls || "");
      if (pb.id === "pilon-calcaneus") {
        if (/calcane|calcen|跟骨|82[A-C]|Sanders|tongue/i.test(ctx) && !/pilon|43[A-C]/i.test(ctx)) return "calcaneus fracture";
        if (/pilon|43[A-C]/i.test(ctx) && !/calcane|跟骨|82[A-C]/i.test(ctx)) return "tibial pilon fracture";
      }
      if (pb.id === "clavicle-ac-joint") {
        if (/ac\\s*joint|rockwood|肩鎖/i.test(ctx) && !/clavic|鎖骨/i.test(ctx)) return "AC joint dislocation";
        if (/clavic|鎖骨/i.test(ctx) && !/ac\\s*joint|rockwood/i.test(ctx)) return "clavicle fracture";
      }
      if (pb.id === "radial-head-olecranon") {
        if (/olecranon|鷹嘴|mayo/i.test(ctx) && !/radial\\s*head|橈骨頭/i.test(ctx)) return "olecranon fracture";
        if (/radial\\s*head|橈骨頭|mason/i.test(ctx) && !/olecranon|鷹嘴/i.test(ctx)) return "radial head fracture";
      }
      if (pb.id === "msk-infection") {
        if (/septic\\s*knee|膝/i.test(ctx)) return "septic knee";
        if (/necrotiz|壞死性筋膜/i.test(ctx)) return "necrotizing fasciitis";
      }
      return pb.rep.dx;
    }

    function getClsText() {
      if (!S) return "";
      const parts = [];
      if (S.pedsPick?.code) parts.push(S.pedsPick.code);
      if (S.wizSub?.aoCode && !parts.includes(S.wizSub.aoCode)) parts.push(S.wizSub.aoCode);
      if (S.gustilo) parts.push("Gustilo " + S.gustilo);
      if (S.clsNote.trim()) parts.push(S.clsNote.trim());
      return parts.join(" / ");
    }

    function buildVsReport() {
      if (!S) return "";
      const pb = S.pb;
      const isSpine = pb.domain === "spine";
      const isCSpine = pb.id === "cervical-spine-fx";
      const myoList = isCSpine ? C_MYO : TL_MYO;
      const dermList = isCSpine ? C_DERM : TL_DERM;
      const dtrList = isCSpine ? C_DTR : TL_DTR;
      const sexLbl = S.isPeds ? (S.sex === "M" ? "男童" : S.sex === "F" ? "女童" : "") : (S.sex === "M" ? "男性" : S.sex === "F" ? "女性" : "");
      const demo = \`\${S.age ? S.age + "y" : ""}\${sexLbl}\` || "病患";
      const cls = getClsText().replace(/\\s*\\((?:SKIN AT RISK!?|STABLE|UNSTABLE|緊急|急迫)\\)/gi, "").replace(/!/g, "").trim();
      let dx = resolveDx(pb, S.parsed?.raw || "", cls);
      if (S.isPeds && !/^pediatric\\b/i.test(dx)) dx = "pediatric " + dx.replace(/^adult\\s+/i, "");
      if (S.openWound === "open" || S.openWound === "yes") dx = dx.replace(/\\bfracture\\b/i, "open fx");
      const sideS = isSpine ? "" : fmtSide(S.side);
      const mainDx = \`\${sideS ? sideS + " " : ""}\${dx}\${cls ? "（" + cls + "）" : ""}\`;
      const extras = (S.parsed?.matchedPbs || []).filter((x) => x.id !== pb.id).map((x) => {
        const xs = x.domain === "spine" ? "" : fmtSide(S.parsed?.pbSides?.[x.id]);
        return (xs ? xs + " " : "") + resolveDx(x, S.parsed?.raw || "", "");
      });
      const fullDx = extras.length ? \`多重骨折：\${mainDx} + \${extras.join(" + ")}\` : mainDx;

      const bg = [];
      const chs = Array.from(S.chronics);
      if (chs.length) bg.push(\`有 \${chs.join("、")}\`);
      else if (S.noPmh || S.anticoag === "no") bg.push("無慢性病或用藥史");
      if (S.anticoag === "yes") bg.push(S.anticoagName ? \`服用 \${S.anticoagName}\` : "有抗凝血藥（待補）");
      if (pb.majorEcho && !S.isPeds) {
        if (S.echo6m === "有") bg.push("有半年內心超");
        else if (S.echo6m === "無/安排中") bg.push("半年內心超安排中");
        else if (Number(S.age) > 75) bg.push("須確認半年內心超");
      }
      if (S.isTrauma) bg.push("Trauma team 啟動");

      const s1 = \`\${[demo, ...bg].join("，")}，\${S.mech ? "因" + S.mech + "造成 " : ""}\${fullDx}。\`;

      const clauses = [];
      if (S.implant === "yes") {
        const det = [S.impWhen ? S.impWhen + "開" : "", S.impWhere ? "於" + S.impWhere : "", S.impWho ? S.impWho + "開" : ""].filter(Boolean).join("、");
        clauses.push(\`原手術史：\${det || "患部有舊 Implant（待補）"}\`);
      }

      const pe = [];
      const getDtrBits = () => {
        const hyper = dtrList.filter((r) => S.dtr[r.k] === "3–4+ (UMN)").map((r) => r.k);
        const hypo = dtrList.filter((r) => S.dtr[r.k] === "0–1+ (LMN)").map((r) => r.k);
        const bits = [];
        if (hyper.length) bits.push(\`DTR 3–4+：\${hyper.join("、")}\`);
        if (S.umnSigns.length) bits.push(\`UMN：\${S.umnSigns.join("、")}\`);
        if (hypo.length) bits.push(\`DTR 0–1+：\${hypo.join("、")}\`);
        return { hasUmn: hyper.length > 0 || S.umnSigns.length > 0, hasLmn: hypo.length > 0, bits };
      };

      if (isSpine) {
        const ds = getDtrBits();
        if (ds.hasUmn) pe.push(\`疑 Myelopathy(UMN)（\${ds.bits.join("；")}）\`);
        else if (ds.hasLmn) pe.push(\`偏向 Radiculopathy(LMN)（\${ds.bits.join("；")}）\`);
        else pe.push("DTR 均 2+、無 UMN 徵象");
        const abD = dermList.filter((d) => S.derm[d.k] !== "正常").map((d) => \`\${d.k}(\${S.derm[d.k]})\`);
        pe.push(abD.length ? \`Dermatome 異常：\${abD.join("、")}\` : "Dermatome 正常");
        const wM = myoList.filter((m) => S.myo[m.k].L !== 5 || S.myo[m.k].R !== 5).map((m) => \`\${m.k}(L:\${S.myo[m.k].L}/R:\${S.myo[m.k].R})\`);
        pe.push(wM.length ? \`Myotome 異常：\${wM.join("、")}\` : \`Myotome (\${myoList[0].k}–\${myoList[myoList.length - 1].k}) 均 5/5\`);
        if (S.rectal === "lax") pe.push("Rectal tone lax"); else if (S.rectal === "intact") pe.push("Rectal tone intact");
        if (S.saddle === "impaired") pe.push("Saddle 麻木"); else if (S.saddle === "intact") pe.push("Saddle intact");
        if (S.bcr === "neg") pe.push("BCR (-)"); else if (S.bcr === "pos") pe.push("BCR (+)");
        if (S.pvr) pe.push(\`PVR \${S.pvr} mL\`);
      } else {
        const allZ = [...(DATA.handFlexorZones || []), ...(DATA.handExtensorZones || [])];
        const z = S.handZoneId ? allZ.find((x) => x.id === S.handZoneId) : null;
        if (z) pe.push(\`切割區位 \${z.zone}（對應：\${z.tendons}）\`);
        if (S.tendonFlags.length) pe.push(\`肌腱異常（\${S.tendonFlags.join("、")}\${S.tendonNote ? "；" + S.tendonNote : ""}）\`);
        else if (S.tendonOk) pe.push("肌腱檢查均正常");
        const nvAb = [...S.vascFlags, ...S.neuroFlags];
        if (nvAb.length) pe.push(\`神經血管異常（\${nvAb.join("、")}\${S.nvNote ? "；" + S.nvNote : ""}）\`);
        else if (S.vascOk && S.neuroOk) pe.push("無神經血管異常 (NV intact)");
        else {
          if (S.vascOk) pe.push("遠端脈搏正常");
          if (S.neuroOk) pe.push("遠端神經正常");
        }
        if (pb.id === "pelvic-ring") {
          const ds = getDtrBits();
          if (ds.bits.length) pe.push(ds.bits.join("；"));
          const abD = dermList.filter((d) => S.derm[d.k] !== "正常").map((d) => \`\${d.k}(\${S.derm[d.k]})\`);
          if (abD.length) pe.push(\`Dermatome 異常：\${abD.join("、")}\`);
          const wM = myoList.filter((m) => S.myo[m.k].L !== 5 || S.myo[m.k].R !== 5).map((m) => \`\${m.k}(L:\${S.myo[m.k].L}/R:\${S.myo[m.k].R})\`);
          if (wM.length) pe.push(\`L2–S1 Myotome 異常：\${wM.join("、")}\`);
          if (S.rectal === "lax") pe.push("Rectal tone lax"); else if (S.rectal === "intact") pe.push("Rectal tone intact");
          if (S.saddle === "impaired") pe.push("Saddle 麻木"); else if (S.saddle === "intact") pe.push("Saddle intact");
          if (S.pvr) pe.push(\`PVR \${S.pvr} mL\`);
        }
        if (S.compartment === "tense" || S.p6.length || S.a3.length) {
          const sg = [...S.p6, ...S.a3];
          pe.push(\`疑似 compartment syndrome\${sg.length ? "（" + sg.join("/") + "）" : ""}\`);
        } else if (S.compartment === "soft") pe.push("Compartment soft");
        if (S.wrinkle === "neg") pe.push("腫脹明顯 (Wrinkle -)"); else if (S.wrinkle === "pos") pe.push("Wrinkle (+)");
        if (S.abi) pe.push(\`ABI = \${S.abi}\`);
        if (S.aspDone === "yes") pe.push(\`關節液 WBC \${S.synWbc || "?"} / PMN \${S.pmnRatio || "?"}%\${S.crystals ? " / " + S.crystals : ""}\`);
        else if (S.aspDone === "no") pe.push("尚未抽關節液");
        const adjN = [];
        (pb.adj || []).slice(0, 3).forEach((t, i) => {
          const st = S.adjState[i];
          if (!st) return;
          const w = cleanMd(t).split(/[：（(]/)[0].trim();
          adjN.push(st === "ok" ? \`補照\${w}無骨折\` : \`\${w}合併傷\`);
        });
        if (adjN.length) pe.push(adjN.join("、"));
        if (S.isPeds && S.pedsContra === "done") pe.push("已加照對側正常 X-ray 比較");
        else if (S.isPeds && S.pedsContra === "needed") pe.push("待補對側正常 X-ray 比較");
        if (S.pedsWeight) pe.push(\`體重 \${S.pedsWeight} kg\`);
      }
      if (S.crp || S.esr) pe.push(\`CRP \${S.crp || "?"} / ESR \${S.esr || "?"}\`);
      if (pe.length) clauses.push(\`PE \${pe.join("，")}\`);

      if (isSpine) {
        const img = [];
        if (S.spineCanal === "yes") img.push(\`CT 已排（\${S.ctFindings.trim() || "____ findings"}）\`);
        if (S.spineMri === "ordered") img.push(\`MRI 已排（\${S.ctFindings.trim() || "____ findings"}）\`);
        if (img.length) clauses.push(img.join("、"));
      } else {
        if (S.ctStatus === "ordered") clauses.push(\`CT 已排（\${S.ctFindings.trim() || "____ findings"}）\`);
        else if (S.articular === "yes") clauses.push("牽涉關節面，擬排 CT");
      }

      const npo = fmtNpo(S.npo);
      return s1 + (clauses.length ? clauses.join("；") + "。" : "") + (npo ? \`NPO \${npo}。\` : "NPO 待補。");
    }

    function updateVsBar() {
      const bar = document.getElementById("vsBar");
      if (!S) { bar.classList.remove("on"); return; }
      bar.classList.add("on");
      document.getElementById("vsPreview").textContent = buildVsReport();
      const qn = document.getElementById("quickNpo");
      if (document.activeElement !== qn) qn.value = S.npo || "";
    }

    function inferFromLines() {
      const s = S.lineState, bad = (k) => s[k] === "bad", ok = (k) => s[k] === "ok", id = S.pb.id;
      if (id === "acetabulum-fracture") {
        const ip = bad("iliopectineal"), is = bad("ilioischial"), cols = (ip ? 1 : 0) + (is ? 1 : 0);
        if (bad("spur")) return { code: "AO 62C (Both-column)", cue: "OO Spur sign (+)＝Both-column，排 CT 3D 規劃入路。" };
        if (cols === 2) {
          if (ok("ct_obturator")) return bad("post_wall") ? { code: "AO 62B1 (Transverse + Post wall)", cue: "雙線斷＋閉孔完整＋後壁斷 → Kocher-Langenbeck。" } : { code: "AO 62B1 (Transverse)", cue: "雙線斷＋閉孔完整 → 純 Transverse。" };
          if (bad("ct_obturator")) {
            if (ok("ilium")) return { code: "AO 62B2 (T-shaped)", cue: "雙線斷＋閉孔斷＋未累及髂骨翼 → T-shaped。" };
            if (bad("ilium") || bad("gull")) return { code: bad("gull") ? "AO 62B3 (AC-PHT / Gull sign)" : "AO 62B3 (AC-PHT)", cue: bad("gull") ? "老人 Gull sign 塌陷 → 評估 Fix & Replace Acute THA。" : "雙線斷＋閉孔斷＋髂骨翼（無 Spur）→ AC-PHT。" };
            return { code: "AO 62B2/B3/C", cue: "查 IO/CT 是否累及髂骨翼，有再查 OO Spur sign。" };
          }
        }
        if (cols === 1) {
          if (ok("ct_obturator")) return { code: "AO 62A3.1 (Anterior wall)", cue: "單線斷＋閉孔完整 → Anterior wall。" };
          if (bad("ct_obturator")) {
            if (bad("post_wall")) return { code: "AO 62A2 + 62A1 (Post col + Post wall)", cue: "Kocher-Langenbeck ORIF。" };
            if (bad("ilium") || (ip && !is && !ok("ilium"))) return { code: "AO 62A3.2 (Anterior column)", cue: "Stoppa / Ilioinguinal ORIF。" };
            return { code: "AO 62A2 (Posterior column)", cue: "後側入路 ORIF。" };
          }
        }
        if (cols === 0 && bad("post_wall")) return { code: "AO 62A1 (Posterior wall)", cue: "排 CT 查游離碎片與缺損比例 (>20–40% ORIF)。" };
      }
      if (id === "pelvic-ring") {
        if (bad("laparotomy_flag")) return { code: "WSES Laparotomy 紅旗!", cue: "FAST-E(+)/腹膜炎/會陰破/Free air → 緊急 Laparotomy (± PPP/TAE)！" };
        if (bad("hemo_unstable")) return { code: "WSES IV (Hemodynamically Unstable)", cue: "MTP 大量輸血 → PPP ± Binder/Ex-fix ± REBOA ± TAE → 穩定補 CT！" };
        if (bad("ct_blush")) return { code: "WSES II–III + CT Blush (+)", cue: "暫時固定 ＋ 緊急 Angioembolization (TAE) → 追蹤後 Definitive Fixation！" };
        if (bad("mech_unstable")) return { code: "WSES II–III (AO 61B/61C)", cue: "CT 排 Blush ＋ Binder/Ex-fix → Definitive ORIF / SI screw。" };
        if (ok("hemo_unstable") && ok("mech_unstable")) return { code: "WSES I (AO 61A)", cue: "穩定 → NOM 非手術止痛早下床。" };
      }
      if (id === "femoral-neck") {
        if (bad("basal")) return { code: "AO 31B3 (Basicervical)", cue: "禁單打平行釘 → SHS+抗旋釘或 CMN。" };
        if (bad("post_tilt_20")) return { code: "AO 31B1.2 (Posterior tilt ≥20°)", cue: "高齡內固定失敗率 >22% → Cemented Hemi。" };
        if (bad("shenton")) return { code: "AO 31B1.3 (Displaced Garden III–IV)", cue: "<60–65y 急診復位固定；高齡 Cemented Hemi / THA。" };
      }
      if (id === "intertrochanteric") {
        if (bad("reverse_obl")) return { code: "AO 31A3 (Reverse Obliquity)", cue: "禁用 DHS → Long CMN。" };
        if (bad("lw_thin")) return { code: "AO 31A2 (LW ≤20.5mm)", cue: "首選 CMN。" };
      }
      return null;
    }

    function getPccfThumb(card) {
      const code = String(card.code || "");
      let k = "";
      if (/^Salter-Harris I\\b/.test(code)) k = "sh1";
      else if (/^Salter-Harris II\\b/.test(code)) k = "sh2";
      else if (/^Salter-Harris III\\b/.test(code)) k = "sh3";
      else if (/^Salter-Harris IV\\b/.test(code)) k = "sh4";
      else if (/Tillaux/i.test(code)) k = "tillaux";
      else if (/Triplane/i.test(code)) k = "triplane";
      else if (/Torus|Greenstick/i.test(code)) k = "torus";
      else if (/Complete/i.test(code)) k = "complete";
      const ic = k && DATA.pccfIcons?.[k];
      const uri = ic && DATA.aoPlateImgs?.[ic.file];
      return uri ? \`<img src="\${uri}" alt="\${esc(code)}" />\` : (card.thumbSvg || "");
    }

    function renderHandZoneSvg(tab, activeId) {
      const outline = \`<path d="M52,135 L32,102 C28,95 36,88 43,94 L62,112 L62,52 C62,45 73,45 73,52 L75,92 L80,32 C80,25 91,25 91,32 L92,90 L98,38 C98,31 109,31 109,38 L109,94 L115,58 C115,51 126,51 126,58 L125,132 L120,168 L58,168 Z" fill="#1e293b" stroke="#94a3b8" stroke-width="1.8"/>\`;
      if (tab === "flexor") {
        const b = (id, y, h, lbl, sub, col) => {
          const on = activeId === id;
          return \`<g class="z-band \${on ? "on" : ""}" data-zone="\${id}"><rect x="58" y="\${y}" width="72" height="\${h}" rx="4" fill="\${col}" fill-opacity="\${on ? "0.78" : "0.28"}" stroke="\${col}" stroke-width="\${on ? "2.4" : "1.2"}"/><text x="136" y="\${y + h/2 + 3.5}" font-size="9.5" font-weight="800" fill="\${on ? "#fde047" : "#e2e8f0"}">\${lbl}</text><text x="204" y="\${y + h/2 + 3.5}" font-size="8.5" fill="#94a3b8">\${sub}</text></g>\`;
        };
        const onT = activeId === "flex_t";
        return \`<div class="svg-dark"><svg viewBox="0 0 320 176">\${outline}\${b("flex_1",24,24,"Zone I","僅 FDP (DIP)","#38bdf8")}\${b("flex_2",50,36,"Zone II","FDS+FDP (No Man's Land)","#ef4444")}\${b("flex_3",88,28,"Zone III","掌心 FDS+FDP+掌弓","#f59e0b")}\${b("flex_4",118,22,"Zone IV","腕隧道 9腱+Median N","#a855f7")}\${b("flex_5",142,26,"Zone V","Spaghetti Wrist!","#ec4899")}<g class="z-band \${onT ? "on" : ""}" data-zone="flex_t"><ellipse cx="44" cy="108" rx="15" ry="20" fill="#10b981" fill-opacity="\${onT ? "0.78" : "0.3"}" stroke="#10b981" stroke-width="\${onT ? "2.4" : "1.2"}"/><text x="12" y="138" font-size="8.5" font-weight="800" fill="\${onT ? "#fde047" : "#34d399"}">T1–T5(FPL)</text></g><text x="136" y="15" font-size="9" font-weight="800" fill="#38bdf8">👆 點色帶定位 Flexor Zone</text></svg></div>\`;
      }
      const b = (id, y, h, lbl, sub, col) => {
        const on = activeId === id;
        return \`<g class="z-band \${on ? "on" : ""}" data-zone="\${id}"><rect x="58" y="\${y}" width="72" height="\${h}" rx="3" fill="\${col}" fill-opacity="\${on ? "0.78" : "0.28"}" stroke="\${col}" stroke-width="\${on ? "2.4" : "1.1"}"/><text x="136" y="\${y + h/2 + 3}" font-size="8.8" font-weight="800" fill="\${on ? "#fde047" : "#e2e8f0"}">\${lbl}</text><text x="200" y="\${y + h/2 + 3}" font-size="8" fill="#94a3b8">\${sub}</text></g>\`;
      };
      return \`<div class="svg-dark"><svg viewBox="0 0 320 180">\${outline}\${b("ext_1",24,15,"Zone I(DIP)","Mallet","#38bdf8")}\${b("ext_2",40,15,"Zone II","Lateral bands","#64748b")}\${b("ext_3",56,16,"Zone III(PIP)","Central slip!","#ef4444")}\${b("ext_4",73,16,"Zone IV","Hood","#64748b")}\${b("ext_5",90,18,"Zone V(MCP)","Fight bite!","#f97316")}\${b("ext_6",109,20,"Zone VI","EDC+Juncturae","#eab308")}\${b("ext_7",130,19,"Zone VII(腕)","6腔室(3:EPL)","#a855f7")}\${b("ext_8",150,22,"Zone VIII","前臂+PIN/SRN","#14b8a6")}<text x="136" y="15" font-size="9" font-weight="800" fill="#fbbf24">👆 單數＝關節，雙數＝骨幹</text></svg></div>\`;
    }

    function renderTendonAnim(id) {
      if (id === "cascade") return \`<div class="svg-dark"><svg viewBox="0 0 300 66"><text x="8" y="13" font-size="9.5" font-weight="800" fill="#34d399">正常 Cascade</text><path d="M22,52 Q44,28 68,36 M34,54 Q58,26 84,38" fill="none" stroke="#34d399" stroke-width="5" stroke-linecap="round"/><text x="148" y="13" font-size="9.5" font-weight="800" fill="#f87171">🚨 異常：單指躺平＝屈肌腱全斷</text><path d="M162,52 Q184,28 208,36" fill="none" stroke="#94a3b8" stroke-width="4.5" stroke-linecap="round"/><line class="anim-blink" x1="186" y1="54" x2="272" y2="48" stroke="#ef4444" stroke-width="6" stroke-linecap="round"/></svg></div>\`;
      if (id === "fdp") return \`<div class="svg-dark"><svg viewBox="0 0 300 66"><text x="8" y="13" font-size="9.5" font-weight="800" fill="#38bdf8">FDP：壓住中節(PIP) → 單彎末節 DIP</text><line x1="20" y1="36" x2="152" y2="36" stroke="#cbd5e1" stroke-width="10" stroke-linecap="round"/><rect x="108" y="18" width="26" height="11" rx="4" fill="#fbbf24"/><text x="121" y="26.5" text-anchor="middle" font-size="8" font-weight="800" fill="#0f172a">固定</text><g class="anim-fdp"><line x1="154" y1="36" x2="196" y2="36" stroke="#22d3ee" stroke-width="9" stroke-linecap="round"/><circle cx="154" cy="36" r="4" fill="#fbbf24"/></g><text x="208" y="42" font-size="9" font-weight="700" fill="#22d3ee">DIP 彎曲</text></svg></div>\`;
      if (id === "fds") return \`<div class="svg-dark"><svg viewBox="0 0 300 66"><text x="8" y="13" font-size="9.5" font-weight="800" fill="#a78bfa">FDS：壓平他指鎖死 FDP → 單彎 PIP</text><line x1="20" y1="52" x2="168" y2="52" stroke="#64748b" stroke-width="7" stroke-linecap="round"/><rect x="92" y="40" width="52" height="11" rx="4" fill="#fbbf24"/><text x="118" y="48.5" text-anchor="middle" font-size="7.8" font-weight="800" fill="#0f172a">壓平他指</text><line x1="20" y1="29" x2="92" y2="29" stroke="#cbd5e1" stroke-width="10" stroke-linecap="round"/><g class="anim-fds"><line x1="94" y1="29" x2="152" y2="29" stroke="#a78bfa" stroke-width="9" stroke-linecap="round"/><circle cx="94" cy="29" r="4" fill="#fbbf24"/></g><text x="198" y="36" font-size="9" font-weight="700" fill="#c4b5fd">PIP 彎・DIP 鬆</text></svg></div>\`;
      if (id === "fpl") return \`<div class="svg-dark"><svg viewBox="0 0 300 64"><text x="8" y="13" font-size="9.5" font-weight="800" fill="#34d399">FPL：固定拇指 MCP → 單彎拇指 IP</text><line x1="26" y1="36" x2="108" y2="36" stroke="#cbd5e1" stroke-width="12" stroke-linecap="round"/><rect x="74" y="18" width="28" height="11" rx="4" fill="#fbbf24"/><text x="88" y="26.5" text-anchor="middle" font-size="8" font-weight="800" fill="#0f172a">固定</text><g class="anim-fpl"><line x1="110" y1="36" x2="158" y2="36" stroke="#34d399" stroke-width="10" stroke-linecap="round"/><circle cx="110" cy="36" r="4.5" fill="#fbbf24"/></g><text x="176" y="42" font-size="9" font-weight="700" fill="#34d399">拇指 IP 彎曲</text></svg></div>\`;
      if (id === "extensor") return \`<div class="svg-dark"><svg viewBox="0 0 300 66"><text x="8" y="13" font-size="9.5" font-weight="800" fill="#fbbf24">EPL：手掌平貼桌 → 拇指上抬 (Retropulsion)</text><line x1="12" y1="54" x2="288" y2="54" stroke="#475569" stroke-width="3"/><rect x="24" y="42" width="96" height="11" rx="5" fill="#cbd5e1"/><g class="anim-epl"><line x1="118" y1="48" x2="176" y2="48" stroke="#fbbf24" stroke-width="9" stroke-linecap="round"/><circle cx="118" cy="48" r="4" fill="#ef4444"/></g><text x="186" y="38" font-size="9" font-weight="700" fill="#fde047">↑ 抬離桌面</text></svg></div>\`;
      if (id === "wrist_spaghetti") return \`<div class="svg-dark"><svg viewBox="0 0 300 66"><text x="8" y="13" font-size="9.5" font-weight="800" fill="#f472b6">🚨 Zone V 切面：雙動脈＋雙神經緊鄰，禁盲夾！</text><rect x="20" y="20" width="160" height="38" rx="15" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5"/><circle class="anim-blink" cx="44" cy="39" r="6.5" fill="#ef4444"/><circle class="anim-blink" cx="156" cy="39" r="6.5" fill="#ef4444"/><circle class="anim-blink" cx="96" cy="32" r="6.5" fill="#facc15"/><circle class="anim-blink" cx="136" cy="34" r="5.5" fill="#facc15"/><text x="192" y="36" font-size="8.8" font-weight="800" fill="#f87171">直接加壓止血</text><text x="192" y="50" font-size="8.5" fill="#e2e8f0">必做 Allen test</text></svg></div>\`;
      if (id === "partial_openjoint") return \`<div class="svg-dark"><svg viewBox="0 0 300 66"><text x="8" y="13" font-size="9.5" font-weight="800" fill="#fb923c">Saline Load Test：遠離傷口打水看是否漏出</text><rect x="64" y="30" width="60" height="20" rx="6" fill="#334155" stroke="#94a3b8"/><line x1="126" y1="28" x2="146" y2="28" stroke="#ef4444" stroke-width="3"/><line x1="26" y1="20" x2="72" y2="38" stroke="#38bdf8" stroke-width="3"/><circle class="anim-drop" cx="136" cy="32" r="4" fill="#38bdf8"/><text x="160" y="36" font-size="9" font-weight="800" fill="#38bdf8">漏出＝Open Joint</text><text x="160" y="49" font-size="8.5" fill="#f87171">禁急診縫合!</text></svg></div>\`;
      return "";
    }

    function openModal(title, bodyHtml) {
      document.getElementById("modalTitle").textContent = title;
      document.getElementById("modalBody").innerHTML = bodyHtml;
      document.getElementById("modal").classList.add("on");
    }
    function closeModal() { document.getElementById("modal").classList.remove("on"); }

    async function copyText(t, btn) {
      try {
        await navigator.clipboard.writeText(t);
        if (btn) { const o = btn.textContent; btn.textContent = "✅ 已複製！"; setTimeout(() => (btn.textContent = o), 1400); }
      } catch { alert("請長按文字複製"); }
    }

    function renderHome() {
      S = null;
      updateVsBar();
      const samples = [
        "79y F 浴室滑倒 left femur neck fx",
        "25y Female 車禍後 右手腫痛",
        "5y distal radius fx",
        "30y M 玻璃割傷右手指",
        "30y M Right acetabulum fx",
        "40y M 車禍 pelvic ring fx",
        "45y M 車禍 C5 burst fx",
        "68y M TKA septic knee",
      ];
      const main = document.getElementById("mainArea");
      main.innerHTML = \`
        <div class="home-card">
          <div style="font-weight:900;font-size:14px;">⚡ 輸入急診會診資訊（勿填姓名／病歷號）</div>
          <div style="font-size:12px;color:var(--muted);line-height:1.45;">
            支援：全身 35 部位骨折・脫位・脊椎・感染・小兒生長板・手部切割傷 Zone・大部位單打「腫痛」鑑別分流。
          </div>
          <div style="font-size:11.5px;font-weight:800;color:var(--blue);margin-top:2px;">點一個常見情境立即試用：</div>
          <div class="quick-grid">
            \${samples.map((s) => \`<button type="button" class="qchip" data-sample="\${esc(s)}">\${esc(s)}</button>\`).join("")}
          </div>
        </div>
        <div class="home-card">
          <div style="font-weight:900;font-size:13px;">📂 或直接依部位進入（35 部位全收錄）</div>
          \${Object.entries(DATA.domains).map(([dk, dm]) => \`
            <details class="drw">
              <summary>\${esc(dm.label)}</summary>
              <div class="drw-body"><div class="quick-grid">
                \${PLAYBOOKS.filter((p) => p.domain === dk).map((p) => \`<button type="button" class="qchip" data-pbid="\${esc(p.id)}">\${esc(p.short)}</button>\`).join("")}
              </div></div>
            </details>
          \`).join("")}
        </div>
      \`;
      main.querySelectorAll("[data-sample]").forEach((b) => b.addEventListener("click", () => {
        document.getElementById("qInput").value = b.dataset.sample;
        runQuery(b.dataset.sample);
      }));
      main.querySelectorAll("[data-pbid]").forEach((b) => b.addEventListener("click", () => {
        const pb = PLAYBOOKS.find((x) => x.id === b.dataset.pbid);
        if (pb) { S = createState(pb, { raw: pb.titleEn, norm: pb.titleEn, matchedPbs: [pb], pbSides: {}, secIds: [], chronics: [] }); renderCase(); }
      }));
    }

    function renderBroad(broad, parsed) {
      S = null;
      updateVsBar();
      const prefix = [parsed.age ? parsed.age + "y" : "", parsed.sex || "", parsed.side || ""].filter(Boolean).join(" ");
      const main = document.getElementById("mainArea");
      main.innerHTML = \`
        <div class="sec">
          <div class="sec-hdr"><span class="sec-title">🧭 \${esc(broad.label)}｜先鑑別再進流程</span><span class="sec-tag amber">防過早定診</span></div>
          <div class="amber-box">\${esc(broad.hint)}</div>
          <div style="font-size:12px;font-weight:800;color:var(--muted);">確認壓痛點／機轉後，點選對應診斷：</div>
          <div class="quick-grid">
            \${broad.pbs.map((p) => \`<button type="button" class="qchip" data-pick="\${esc(p.id)}">\${esc(p.short)} · \${esc(p.titleZh.replace(/（.*$/, ""))}</button>\`).join("")}
          </div>
        </div>
      \`;
      main.querySelectorAll("[data-pick]").forEach((b) => b.addEventListener("click", () => {
        const chosen = PLAYBOOKS.find((x) => x.id === b.dataset.pick);
        if (!chosen) return;
        const nextParsed = { ...parsed, pb: chosen, matchedPbs: [chosen] };
        S = createState(chosen, nextParsed);
        renderCase();
      }));
    }

    function renderCase() {
      if (!S) return renderHome();
      const pb = S.pb, peds = S.isPeds ? pb.peds : null;
      const isSpine = pb.domain === "spine", isCSpine = pb.id === "cervical-spine-fx";
      const isPelvic = pb.id === "pelvic-ring";
      const rawLow = (S.parsed?.norm || "").toLowerCase();
      const isLowerLac = pb.id === "tendon-laceration" && /foot|ankle|achilles|knee|leg|toe|腳|足|踝|跟腱|阿基里斯|膝|小腿/i.test(rawLow) && !/hand|finger|wrist|arm|手|指|腕/i.test(rawLow);
      const isUpperLimb = !isLowerLac && (pb.domain === "upper_peds" || pb.id === "shoulder-dislocation" || pb.id === "elbow-dislocation" || (pb.id === "msk-infection" && /hand|finger|wrist|kanavel|手|指|腕/i.test(rawLow)));
      const mentionsInf = pb.domain === "infection" || /nonunion|骨不連/i.test(rawLow);
      const mentionsSk = pb.id === "msk-infection" || pb.id === "hip-infection" || /septic\\s*knee|膝關節感染/i.test(rawLow);
      const needsEcho = !S.isPeds && pb.majorEcho && (S.age === "" || Number(S.age) > 75 || S.chronics.size > 0);
      const ctxPe = pb.bedsidePe || { highRiskNerves: [], specialTests: [], showWrinkleSign: false };
      const multiPbs = (S.parsed?.matchedPbs || []).length >= 2 ? S.parsed.matchedPbs : [];
      const secGuides = (S.parsed?.secIds || []).map((id) => SECONDARY.find((r) => r.id === id)).filter(Boolean);

      const dispEn = peds ? peds.titleEn : pb.titleEn;
      const dispZh = peds ? peds.titleZh : pb.titleZh;
      const sideS = isSpine ? "" : fmtSide(S.side);
      const isLowEnergyMech = /^(滑倒|浴室滑倒|扭傷|跌倒|無外傷|FOOSH)$/.test(S.mech || "");
      const alertBannerText = (S.isPeds && peds)
        ? peds.alertBanner
        : (isLowEnergyMech && pb.id === "pilon-calcaneus")
          ? "Tongue-type calcaneus 壓迫後方皮膚屬立即急症；Pilon 軟組織極度脆弱需分期外固定（低能量滑倒／扭傷另注意 Anterior process fx 與阿基里斯腱撕脫）"
          : pb.urgencyNote;

      // Build Spine/Sacral Reflex -> Dermatome -> Myotome -> Cauda block
      const dtrList = isCSpine ? C_DTR : TL_DTR;
      const umnList = isCSpine ? C_UMN : TL_UMN;
      const dermList = isCSpine ? C_DERM : TL_DERM;
      const myoList = isCSpine ? C_MYO : TL_MYO;

      function renderSpineNeuroBlock() {
        const hasHyper = dtrList.some((r) => S.dtr[r.k] === "3–4+ (UMN)");
        const hasHypo = dtrList.some((r) => S.dtr[r.k] === "0–1+ (LMN)");
        const hasUmn = hasHyper || S.umnSigns.length > 0;
        const hasCauda = S.rectal === "lax" || S.saddle === "impaired" || Number(S.pvr) >= 200;
        const hasFocal = myoList.some((m) => S.myo[m.k].L < 5 || S.myo[m.k].R < 5) || dermList.some((d) => S.derm[d.k] !== "正常");
        const badge = hasCauda
          ? \`<div class="bad-box"><strong>🚨 馬尾症候群 (Cauda Equina) 紅旗！</strong>立即排急診 Spine MRI ＋ 減壓！</div>\`
          : hasUmn
            ? \`<div class="bad-box"><strong>🚨 UMN 長束徵象 → 高度懷疑 Myelopathy（脊髓病變）！</strong>優先排 Spine MRI 評估減壓！</div>\`
            : (hasHypo || hasFocal)
              ? \`<div class="amber-box"><strong>⚡ LMN / 節段徵象 → 偏向 Radiculopathy（神經根壓迫）</strong>；若近端對稱無力＋感覺正常則鑑別 Myopathy。</div>\`
              : \`<div class="ok-box">Myelopathy(UMN)：DTR↑＋Hoffmann/Babinski(+)｜Radiculopathy(LMN)：DTR↓＋單節麻痛｜Myopathy：近端對稱無力＋感覺正常</div>\`;
        return \`
          <div style="font-size:12px;font-weight:900;color:var(--blue);display:flex;justify-content:space-between;align-items:center;">
            <span>1️⃣ Reflex 深部反射（2+ → 0–1+ LMN → 3–4+ UMN）</span>
            <button type="button" class="pill ok" data-dtr-all="1">全 2+</button>
          </div>
          <div class="n-grid">
            \${dtrList.map((r) => {
              const st = S.dtr[r.k] || "2+";
              const cls = st === "2+" ? "s5" : st.includes("LMN") ? "sw" : "s0";
              return \`<div class="n-row"><span>\${esc(r.l)}</span><button type="button" class="s-btn \${cls}" data-dtr="\${esc(r.k)}">\${esc(st)}</button></div>\`;
            }).join("")}
          </div>
          <div class="pill-wrap">
            \${umnList.map((u) => \`<button type="button" class="pill \${S.umnSigns.includes(u) ? "bad" : ""}" data-umn="\${esc(u)}">\${esc(u)}</button>\`).join("")}
          </div>
          \${badge}
          <details class="drw" open>
            <summary>2️⃣ Dermatome 感覺（點按切換 正常→減退→喪失）</summary>
            <div class="drw-body">
              <div style="text-align:right;"><button type="button" class="pill ok" data-derm-all="1">全正常</button></div>
              <div class="n-grid">
                \${dermList.map((d) => {
                  const st = S.derm[d.k];
                  const cls = st === "正常" ? "s5" : st === "減退" ? "sw" : "s0";
                  return \`<div class="n-row"><span>\${esc(d.l)}</span><button type="button" class="s-btn \${cls}" data-derm="\${esc(d.k)}">\${esc(st)}</button></div>\`;
                }).join("")}
              </div>
            </div>
          </details>
          <details class="drw" open>
            <summary>3️⃣ Myotome 肌力（點按切換 5→4→3→2→1→0）</summary>
            <div class="drw-body">
              <div style="text-align:right;"><button type="button" class="pill ok" data-myo-all="1">全 5/5</button></div>
              <div class="n-grid">
                \${myoList.map((m) => {
                  const v = S.myo[m.k];
                  return \`<div class="n-row"><span>\${esc(m.l)}</span><div class="btns"><button type="button" class="s-btn \${v.L===5?"s5":v.L>=3?"sw":"s0"}" data-myo="\${m.k}" data-sd="L">L:\${v.L}/5</button><button type="button" class="s-btn \${v.R===5?"s5":v.R>=3?"sw":"s0"}" data-myo="\${m.k}" data-sd="R">R:\${v.R}/5</button></div></div>\`;
                }).join("")}
              </div>
            </div>
          </details>
          <div class="row"><span class="row-lbl">Rectal tone</span><div class="btns"><button type="button" class="pill \${S.rectal==="intact"?"ok":""}" data-set="rectal" data-v="intact">Intact</button><button type="button" class="pill \${S.rectal==="lax"?"bad":""}" data-set="rectal" data-v="lax">Lax 鬆弛</button></div></div>
          <div class="row"><span class="row-lbl">Saddle sensation</span><div class="btns"><button type="button" class="pill \${S.saddle==="intact"?"ok":""}" data-set="saddle" data-v="intact">Intact</button><button type="button" class="pill \${S.saddle==="impaired"?"bad":""}" data-set="saddle" data-v="impaired">麻木減退</button></div></div>
          <div class="row"><span class="row-lbl">BCR / PVR (mL)</span><div class="btns"><button type="button" class="pill \${S.bcr==="pos"?"ok":""}" data-set="bcr" data-v="pos">BCR(+)</button><button type="button" class="pill \${S.bcr==="neg"?"bad":""}" data-set="bcr" data-v="neg">BCR(-)</button><input type="text" class="inp inp-sm" data-inp="pvr" value="\${esc(S.pvr)}" placeholder="PVR mL" /></div></div>
        \`;
      }

      // Official AO/OTA 2018 Plates + Pediatric PCCF + Line Decision Tree (inside collapsible drawer!)
      const plates = pb.aoPlates || [];
      const curPlate = plates[Math.min(S.aoPlateIdx || 0, Math.max(0, plates.length - 1))];
      const plateUri = curPlate ? DATA.aoPlateImgs?.[curPlate.file] : "";
      const pedsCards = (S.isPeds && peds) ? [...(peds.extraOptions || []), ...(peds.showSalterHarris ? (DATA.salterHarris || []) : [])] : [];
      const wiz = pb.aoWiz;
      const inferred = inferFromLines();
      const pickedCls = getClsText();

      // Treatment & Splint
      const nonOp = (S.isPeds && peds) ? peds.nonOpIndications : (pb.tx?.nonOp || []);
      const opList = (S.isPeds && peds) ? peds.opIndications : (pb.tx?.op || []);
      const splintKey = (S.isLac || pb.id === "tendon-laceration") && isUpperLimb ? "dorsal_blocking" : ((S.isPeds && peds) ? peds.splintId : pb.tx?.splintId) || "";
      const splint = splintKey ? DATA.splints?.[splintKey] : null;

      // ER Orders summary (2 lines always visible; full details in drawer)
      const openAbxLine = S.openWound === "yes"
        ? "🚨 Open fx Abx (1h 內)：Gustilo I/II → Cefazolin 1–2g IV q8h；III → 加 Gentamicin 3–5mg/kg IV；泥土/污染 → 加 Penicillin G 或 Metronidazole ＋ Tetanus 0.5mL IM！"
        : "";
      const preOpLabs = pb.majorEcho && !S.isPeds
        ? "術前單據：CBC/DC、PT/APTT、Biochem/eGFR/K+、Type & Screen、EKG、CXR" + (Number(S.age) > 75 ? "、半年內 TTE" : "") + "、手術/麻醉同意書"
        : (S.isPeds ? "小兒 NPO：清液 2h / 母乳 4h / 配方與固體 6h｜鎮靜 Ketamine 0.75–2 mg/kg IV" : "基本術前：CBC、PT/APTT、Biochem（依麻醉需求補 EKG/CXR）＋ 急診副木固定");

      // Hand Zone & Tendon Drawer
      const tendonList = isUpperLimb ? (DATA.tendonUpper || []) : (DATA.tendonLower || []);
      const handZones = S.handZoneTab === "extensor" ? (DATA.handExtensorZones || []) : (DATA.handFlexorZones || []);
      const allZones = [...(DATA.handFlexorZones || []), ...(DATA.handExtensorZones || [])];
      const activeZone = S.handZoneId ? allZones.find((z) => z.id === S.handZoneId) : null;

      const vascOpts = isUpperLimb ? ["Radial 弱/無","Ulnar 弱/無","CRT>2s"] : ["DP 弱/無","PT 弱/無","CRT>2s"];
      const neuroOpts = isUpperLimb ? ["Axillary","Radial","PIN","AIN","Median","Ulnar","Digital"] : ["Peroneal","Tibial","Femoral"];

      const step = S.step || 1;
      const tabLabels = [
        "1. 補片/CT",
        isSpine ? "2. Reflex/神經" : "2. PE/神經",
        "3. 底子/醫囑",
        "4. 治療/石膏",
      ];

      let cardBody = "";
      if (step === 1) {
        cardBody = \`
          <div class="sec-hdr">
            <span class="sec-title">補照 X-ray 與 CT / 分級</span>
            <span class="sec-tag">\${pickedCls ? esc(pickedCls.slice(0, 18)) : (isSpine ? "CT / MRI" : "防漏伴隨傷")}</span>
          </div>
          \${S.isPeds ? \`
            <div class="row" style="background:var(--accent-soft);padding:8px 10px;border-radius:8px;">
              <div class="row-lbl">小兒必提醒：加照對側正常 X-ray 比較</div>
              <div class="btns">
                <button type="button" class="pill \${S.pedsContra==="done"?"ok":""}" data-set="pedsContra" data-v="done">已照正常</button>
                <button type="button" class="pill \${S.pedsContra==="needed"?"mid":""}" data-set="pedsContra" data-v="needed">待補對側</button>
              </div>
            </div>
          \` : ""}
          \${(pb.adj || []).slice(0, 3).map((txt, idx) => {
            if (isLowEnergyMech && pb.id === "pilon-calcaneus" && /胸腰椎|Thoracolumbar/i.test(txt)) return "";
            const c = cleanMd(txt), m = c.match(/^([^：（(]+)[：:](.+)$/) || c.match(/^([^（(]+)[（(](.+)[）)]$/);
            const what = m ? m[1].trim() : c, why = m ? m[2].trim() : "";
            const st = S.adjState[idx] || "";
            return \`<div class="row">
              <div class="row-lbl">補照：\${esc(what)}\${why ? \`<div class="row-sub">\${esc(why)}</div>\` : ""}</div>
              <div class="btns">
                <button type="button" class="pill \${st==="ok"?"ok":""}" data-adj="\${idx}:ok">無骨折</button>
                <button type="button" class="pill \${st==="fx"?"bad":""}" data-adj="\${idx}:fx">合併傷</button>
              </div>
            </div>\`;
          }).join("")}
          \${secGuides.map((g) => \`<div class="bad-box">另痛部位【\${esc(g.labelZh)}】必補照：\${esc(g.xray)}</div>\`).join("")}
          <div class="amber-box"><strong>CT 門檻：</strong>\${esc(cleanMd(pb.ct[0] || "牽涉關節面或粉碎排薄切 CT"))}</div>
          \${isSpine ? \`
            <div class="row"><span class="row-lbl">中柱／椎管壓迫 (CT)</span><div class="btns"><button type="button" class="pill \${S.spineCanal==="yes"?"bad":""}" data-set="spineCanal" data-v="yes">已排 CT</button><button type="button" class="pill \${S.spineCanal==="no"?"ok":""}" data-set="spineCanal" data-v="no">免</button></div></div>
            <div class="row"><span class="row-lbl">疑 PLC／脊髓壓迫 (MRI)</span><div class="btns"><button type="button" class="pill \${S.spineMri==="ordered"?"mid":""}" data-set="spineMri" data-v="ordered">已排 MRI</button><button type="button" class="pill \${S.spineMri==="none"?"ok":""}" data-set="spineMri" data-v="none">免</button></div></div>
          \` : \`
            <div class="row"><span class="row-lbl">\${S.isPeds ? "牽涉生長板／關節面 (SH III/IV)？" : "牽涉關節面 / CT 安排"}</span><div class="btns"><button type="button" class="pill \${S.articular==="yes"?"mid":""}" data-set="articular" data-v="yes">牽涉關節面</button><button type="button" class="pill \${S.ctStatus==="ordered"?"ok":""}" data-set="ctStatus" data-v="ordered">已排 CT</button></div></div>
          \`}
          \${(S.ctStatus==="ordered" || S.spineCanal==="yes" || S.spineMri==="ordered") ? \`<input type="text" class="inp" data-inp="ctFindings" value="\${esc(S.ctFindings)}" placeholder="填 CT/MRI findings（留空自動帶入 ____ findings）" />\` : ""}

          <details class="drw" \${(S.isPeds || pb.id==="acetabulum-fracture" || pb.id==="pelvic-ring") ? "open" : ""}>
            <summary>官方 AO/OTA 2018 圖譜與看圖分級\${S.isPeds ? " (Salter-Harris PCCF)" : ""}\${pickedCls ? "（已選）" : ""}</summary>
            <div class="drw-body">
              \${(S.isPeds && peds && pedsCards.length) ? \`
                <div class="row-sub">\${esc(peds.remodelingRule)}</div>
                <div class="pic-grid">
                  \${pedsCards.map((c, ci) => \`<button type="button" class="pic-card \${S.pedsPick?.code===c.code?"on":""}" data-peds="\${ci}">\${getPccfThumb(c)}<div class="pic-t">\${esc(c.label)}</div><div class="pic-d">\${esc(c.sublabel)}</div></button>\`).join("")}
                </div>
                \${S.pedsPick ? \`<div class="ok-box"><strong>\${esc(S.pedsPick.code)}</strong><div>\${esc(S.pedsPick.treatmentCue)}</div></div>\` : ""}
              \` : ""}
              \${plateUri ? \`
                \${plates.length > 1 ? \`<div class="tab-row">\${plates.map((p, i) => \`<button type="button" class="tab-btn \${i===(S.aoPlateIdx||0)?"on":""}" data-ao-tab="\${i}">\${esc(p.label.replace(/^AO\\/OTA\\s*/i,""))}</button>\`).join("")}</div>\` : ""}
                <img class="plate-img" src="\${plateUri}" alt="\${esc(curPlate.label)}" data-zoom-plate="\${esc(curPlate.file)}" data-zoom-title="\${esc(curPlate.label)}" />
                <div class="row-sub">\${esc(curPlate.label)}（點圖全螢幕放大）</div>
              \` : ""}
              \${(wiz && wiz.lineChecks?.length) ? \`
                <div style="font-weight:700;font-size:12.5px;">\${esc(wiz.guideTitle)}</div>
                \${wiz.lineChecks.map((lc) => {
                  const st = S.lineState[lc.id] || "";
                  return \`<div class="row"><div class="row-lbl">\${esc(lc.label)}<div class="row-sub">\${esc(lc.detail)}</div></div><div class="btns"><button type="button" class="pill \${st==="ok"?"ok":""}" data-line="\${esc(lc.id)}:ok">\${isPelvic?"穩定/陰":"完整/無"}</button><button type="button" class="pill \${st==="bad"?"bad":""}" data-line="\${esc(lc.id)}:bad">\${esc(lc.abnormalLabel)}</button></div></div>\`;
                }).join("")}
                \${inferred ? \`<div class="amber-box"><strong>推論：\${esc(inferred.code)}</strong><div>\${esc(inferred.cue)}</div><button type="button" class="ebtn green" data-apply-inf="1">套用至 VS 回報</button></div>\` : ""}
              \` : ""}
              \${(wiz && wiz.branches?.length) ? \`
                <div class="pic-grid">
                  \${wiz.branches.map((b) => \`<button type="button" class="pic-card \${S.wizBranchId===b.id?"on":""}" data-wbr="\${esc(b.id)}">\${b.thumbSvg||""}<div class="pic-t">\${esc(b.label)}</div></button>\`).join("")}
                </div>
                \${(() => {
                  const br = wiz.branches.find((b) => b.id === S.wizBranchId) || (wiz.branches.length===1 ? wiz.branches[0] : null);
                  if (!br) return "";
                  return \`<div class="pic-grid">\${br.subOptions.map((o, oi) => \`<button type="button" class="pic-card \${S.wizSub?.aoCode===o.aoCode?"on":""}" data-wsub="\${esc(br.id)}:\${oi}">\${o.thumbSvg||""}<div class="pic-t">\${esc(o.aoCode)}</div><div class="pic-d">\${esc(o.label)}</div></button>\`).join("")}</div>\`;
                })()}
                \${S.wizSub ? \`<div class="ok-box"><strong>\${esc(S.wizSub.aoCode)}</strong><div>\${esc(S.wizSub.treatmentCue)}</div></div>\` : ""}
              \` : ""}
              <input type="text" class="inp" data-inp="clsNote" value="\${esc(S.clsNote)}" placeholder="自填分級補充（選填）" />
            </div>
          </details>
        \`;
      } else if (step === 2) {
        cardBody = \`
          <div class="sec-hdr">
            <span class="sec-title">床邊 PE 與神經血管檢查</span>
            <span class="sec-tag">\${isSpine ? "Reflex → Derm → Myo" : "勾選即進回報"}</span>
          </div>
          \${isSpine ? renderSpineNeuroBlock() : \`
            \${(ctxPe.specialTests || []).map((t) => \`<div class="pe-item"><strong>\${esc(t.name)}</strong>：\${esc(t.howTo)} <span style="color:var(--danger);font-weight:600;">（\${esc(t.positiveMeaning)}）</span></div>\`).join("")}
            \${ctxPe.highRiskNerves.length ? ctxPe.highRiskNerves.map((n) => \`<div class="nerve-item"><strong>\${esc(n.nerve)}</strong>（\${esc(n.why)}）<div class="row-sub">動作：\${esc(n.motor)}｜感覺：\${esc(n.sensory)}</div></div>\`).join("") : (ctxPe.baselineNvNote ? \`<div class="nerve-item">\${esc(ctxPe.baselineNvNote)}</div>\` : "")}
            \${isPelvic ? renderSpineNeuroBlock() : ""}

            <div class="row"><span class="row-lbl">遠端循環</span><div class="pill-wrap"><button type="button" class="pill \${S.vascOk?"ok":""}" data-vasc="__OK__">正常</button>\${vascOpts.map((o) => \`<button type="button" class="pill \${S.vascFlags.includes(o)?"bad":""}" data-vasc="\${esc(o)}">\${esc(o)}</button>\`).join("")}</div></div>
            <div class="row"><span class="row-lbl">遠端神經</span><div class="pill-wrap"><button type="button" class="pill \${S.neuroOk?"ok":""}" data-neuro="__OK__">正常</button>\${neuroOpts.map((o) => \`<button type="button" class="pill \${S.neuroFlags.includes(o)?"bad":""}" data-neuro="\${esc(o)}">\${esc(o)}</button>\`).join("")}</div></div>
            <div class="row">
              <span class="row-lbl">傷口／切割傷</span>
              <div class="btns">
                <button type="button" class="pill \${S.openWound==="no"?"ok":""}" data-set="openWound" data-v="no">Closed</button>
                <button type="button" class="pill \${S.openWound==="yes"?"bad":""}" data-set="openWound" data-v="yes">Open</button>
                <button type="button" class="pill \${S.showTendon?"bad":""}" data-toggle-tendon="1">Tendon</button>
              </div>
            </div>
            \${S.openWound==="yes" ? \`
              <div class="row"><span class="row-lbl" style="color:var(--danger);">Gustilo 分級</span><div class="btns">\${["I","II","IIIA","IIIB","IIIC"].map((g)=>\`<button type="button" class="pill \${S.gustilo===g?"bad":""}" data-set="gustilo" data-v="\${g}">\${g}</button>\`).join("")}</div></div>
            \` : ""}
            \${ctxPe.showWrinkleSign ? \`<div class="row"><span class="row-lbl">Wrinkle sign</span><div class="btns"><button type="button" class="pill \${S.wrinkle==="pos"?"ok":""}" data-set="wrinkle" data-v="pos">(+) 輕腫</button><button type="button" class="pill \${S.wrinkle==="neg"?"bad":""}" data-set="wrinkle" data-v="neg">(-) 劇腫</button></div></div>\` : ""}
            <div class="row">
              <span class="row-lbl">Compartment</span>
              <div class="btns">
                <button type="button" class="pill \${S.compartment==="soft"?"ok":""}" data-set="compartment" data-v="soft">Soft</button>
                <button type="button" class="pill \${S.compartment==="tense"?"bad":""}" data-set="compartment" data-v="tense">緊繃 (6P/3A)</button>
              </div>
            </div>
            \${(S.compartment==="tense" || S.p6.length || S.a3.length) ? \`
              <div class="pill-wrap">
                \${(S.isPeds ? A3_LIST : P6_LIST).map((x) => \`<button type="button" class="pill \${(S.isPeds?S.a3:S.p6).includes(x)?"bad":""}" data-comp="\${S.isPeds?"a3":"p6"}:\${esc(x)}">\${esc(x)}</button>\`).join("")}
              </div>
            \` : ""}
            \${(pb.id==="knee-dislocation"||pb.id==="tibial-plateau"||pb.id==="distal-femur") ? \`<div class="row"><span class="row-lbl">ABI（&lt;0.9 立即 CTA）</span><input type="text" class="inp inp-sm" data-inp="abi" value="\${esc(S.abi)}" placeholder="如 1.0" /></div>\` : ""}
            \${mentionsSk ? \`
              <div class="row"><span class="row-lbl" style="color:var(--danger);">關節液抽吸</span><div class="btns"><button type="button" class="pill \${S.aspDone==="yes"?"ok":""}" data-set="aspDone" data-v="yes">已抽</button><button type="button" class="pill \${S.aspDone==="no"?"bad":""}" data-set="aspDone" data-v="no">還沒抽</button></div></div>
              \${S.aspDone==="yes" ? \`<div class="g2"><input type="text" class="inp" data-inp="synWbc" value="\${esc(S.synWbc)}" placeholder="WBC (如 42000)" /><input type="text" class="inp" data-inp="pmnRatio" value="\${esc(S.pmnRatio)}" placeholder="PMN % (如 92)" /></div>\` : ""}
            \` : ""}

            \${S.showTendon ? \`
              <details class="drw" open>
                <summary>手部 Zone 定位與肌腱檢查（\${activeZone ? esc(activeZone.zone) : "點開定位"}）</summary>
                <div class="drw-body">
                  \${isUpperLimb ? \`
                    <div class="tab-row">
                      <button type="button" class="tab-btn \${S.handZoneTab==="flexor"?"on":""}" data-ztab="flexor">掌側 Flexor (I–V/拇指)</button>
                      <button type="button" class="tab-btn \${S.handZoneTab==="extensor"?"on":""}" data-ztab="extensor">背側 Extensor (I–VIII)</button>
                    </div>
                    \${renderHandZoneSvg(S.handZoneTab, S.handZoneId)}
                    <div class="pill-wrap">\${handZones.map((z) => \`<button type="button" class="pill \${S.handZoneId===z.id?"bad":""}" data-zone="\${esc(z.id)}">\${esc(z.zone)}</button>\`).join("")}</div>
                    \${activeZone ? \`<div class="amber-box"><strong>\${esc(activeZone.landmark)}</strong><div>必查：\${esc(activeZone.tendons)}</div><div>注意：\${esc(activeZone.trap)}</div></div>\` : ""}
                  \` : ""}
                  <div class="pill-wrap">
                    <button type="button" class="pill \${S.tendonOk?"ok":""}" data-tendon="__OK__">肌腱全正常</button>
                    \${tendonList.map((t) => \`<button type="button" class="pill \${S.tendonFlags.includes(t.abnormalFlag)?"bad":""}" data-tendon="\${esc(t.abnormalFlag)}">\${esc(t.name.split(" ")[0])} 異常</button>\`).join("")}
                  </div>
                  <details class="drw">
                    <summary>逐條肌腱動態測法圖解（7 項）</summary>
                    <div class="drw-body">
                      \${tendonList.map((t) => \`<div><strong>\${esc(t.name)}</strong><div class="row-sub">\${esc(t.howTo)}</div>\${renderTendonAnim(t.id)}</div>\`).join("")}
                    </div>
                  </details>
                </div>
              </details>
            \` : ""}
          \`}
        \`;
      } else if (step === 3) {
        cardBody = \`
          <div class="sec-hdr">
            <span class="sec-title">底子、Implant 與急診醫囑</span>
            <span class="sec-tag">\${S.isPeds ? "小兒免心超" : (needsEcho ? "查半年內 TTE" : "術前檢核")}</span>
          </div>
          <div class="row">
            <span class="row-lbl">患部舊 Implant？</span>
            <div class="btns">
              <button type="button" class="pill \${S.implant==="no"?"ok":""}" data-set="implant" data-v="no">無</button>
              <button type="button" class="pill \${S.implant==="yes"?"bad":""}" data-set="implant" data-v="yes">有 Implant</button>
            </div>
          </div>
          \${S.implant==="yes" ? \`<div class="g2"><input type="text" class="inp" data-inp="impWhen" value="\${esc(S.impWhen)}" placeholder="多久以前開？" /><input type="text" class="inp" data-inp="impWhere" value="\${esc(S.impWhere)}" placeholder="在哪裡／誰開？" /></div>\` : ""}
          \${S.isPeds ? \`
            <div class="row"><span class="row-lbl">小兒體重 (kg)</span><input type="text" class="inp inp-sm" data-inp="pedsWeight" value="\${esc(S.pedsWeight)}" placeholder="如 18" /></div>
          \` : \`
            <div class="row">
              <span class="row-lbl">抗凝血／抗血小板？</span>
              <div class="btns">
                <button type="button" class="pill \${S.anticoag==="no"?"ok":""}" data-set="anticoag" data-v="no">無</button>
                <button type="button" class="pill \${S.anticoag==="yes"?"bad":""}" data-set="anticoag" data-v="yes">有</button>
              </div>
            </div>
            \${S.anticoag==="yes" ? \`<input type="text" class="inp" data-inp="anticoagName" value="\${esc(S.anticoagName)}" placeholder="藥名與最後服藥時間（如 Eliquis 昨早）" />\` : ""}
            \${needsEcho ? \`<div class="row"><span class="row-lbl">&gt;75y / 紅旗：半年內心超 (TTE)</span><div class="btns"><button type="button" class="pill \${S.echo6m==="有"?"ok":""}" data-set="echo6m" data-v="有">有</button><button type="button" class="pill \${S.echo6m==="無/安排中"?"bad":""}" data-set="echo6m" data-v="無/安排中">安排中</button><button type="button" class="pill \${S.echo6m==="免"?"mid":""}" data-set="echo6m" data-v="免">不需</button></div></div>\` : ""}
          \`}
          \${mentionsInf ? \`<div class="g2"><input type="text" class="inp" data-inp="crp" value="\${esc(S.crp)}" placeholder="CRP" /><input type="text" class="inp" data-inp="esr" value="\${esc(S.esr)}" placeholder="ESR" /></div>\` : ""}
          \${openAbxLine ? \`<div class="bad-box">\${esc(openAbxLine)}</div>\` : ""}
          <div class="pe-item"><strong>術前醫囑：</strong>\${esc(preOpLabs)}</div>
          \${pb.tx?.immobilizationNote ? \`<div class="nerve-item"><strong>急診固定重點：</strong>\${esc(pb.tx.immobilizationNote)}</div>\` : ""}
        \`;
      } else {
        cardBody = \`
          <div class="sec-hdr">
            <span class="sec-title">治療適應症與石膏實作</span>
            <span class="sec-tag">\${S.isPeds ? "小兒標準" : "手術 vs 保守"}</span>
          </div>
          \${nonOp.length ? \`<div class="ok-box"><strong>保守／石膏適應症</strong>\${nonOp.map((x)=>\`<div>• \${esc(x)}</div>\`).join("")}</div>\` : ""}
          \${opList.length ? \`<div class="bad-box"><strong>手術適應症</strong>\${opList.map((x)=>\`<div>• \${esc(x)}</div>\`).join("")}</div>\` : ""}

          \${splint ? \`
            <details class="drw" open>
              <summary>石膏／副木實作：\${esc(splint.nameZh)}</summary>
              <div class="drw-body">
                \${splint.photoDataUri ? \`<img class="plate-img" src="\${splint.photoDataUri}" alt="\${esc(splint.nameEn)}" data-zoom-splint="\${esc(splint.id)}" />\` : (splint.fallbackSvg ? \`<div class="svg-dark">\${splint.fallbackSvg}</div>\` : "")}
                <div><strong>角度：</strong>\${esc(splint.position)}</div>
                <div><strong>材料：</strong>\${esc(splint.materials)}</div>
                \${splint.steps.map((st) => \`<div>\${esc(st)}</div>\`).join("")}
                <div class="amber-box"><strong>常見失誤：</strong>\${splint.pitfalls.map((p) => \`<div>• \${esc(p)}</div>\`).join("")}</div>
                <div class="btn-row">
                  <a href="\${esc(splint.videoUrl)}" target="_blank" rel="noopener" class="ebtn yt">石膏實作影片</a>
                  \${splint.articleUrl ? \`<a href="\${esc(splint.articleUrl)}" target="_blank" rel="noopener" class="ebtn blue">AAFP / AO 指引</a>\` : ""}
                </div>
              </div>
            </details>
          \` : ""}

          <details class="drw">
            <summary>X-ray 線條圖、AO 流程圖與參考文獻</summary>
            <div class="drw-body">
              <div class="btn-row">
                <button type="button" class="ebtn blue" data-zoom-svg="xray">X-ray 線條圖</button>
                <button type="button" class="ebtn green" data-zoom-svg="ao">AO 流程圖</button>
                \${(pb.yts || []).slice(0, 2).map((y) => \`<a href="\${esc(y.u)}" target="_blank" rel="noopener" class="ebtn yt">\${esc(y.t.slice(0, 22))}</a>\`).join("")}
              </div>
              <div class="btn-row">
                <a href="\${esc(pb.refs.on)}" target="_blank" rel="noopener" class="ebtn blue">OrthoNote</a>
                <a href="\${esc(S.isPeds && peds ? peds.aoPedsUrl : pb.refs.ao)}" target="_blank" rel="noopener" class="ebtn">AO Ref</a>
                <a href="\${esc(pb.refs.ob)}" target="_blank" rel="noopener" class="ebtn">OrthoBullets</a>
                <a href="\${esc(pb.refs.rp)}" target="_blank" rel="noopener" class="ebtn">Radiopaedia</a>
              </div>
            </div>
          </details>
        \`;
      }

      const main = document.getElementById("mainArea");
      main.innerHTML = \`
        \${(S.isTrauma || multiPbs.length >= 2) ? \`
          <div class="bad-box">
            <strong>Trauma Team / 多重骨折模式（ATLS → Binder → 開放/ABI/6P → DCO）</strong>
            \${multiPbs.length >= 2 ? \`<div class="pill-wrap">\${multiPbs.map((mp) => \`<button type="button" class="pill \${mp.id===pb.id?"bad":""}" data-sw="\${esc(mp.id)}">\${esc((mp.domain!=="spine"&&S.parsed?.pbSides?.[mp.id]?fmtSide(S.parsed.pbSides[mp.id])+" ":"")+mp.short)}</button>\`).join("")}</div>\` : ""}
          </div>
        \` : ""}

        <div class="case-strip">
          <div class="case-title">\${esc((sideS ? sideS + " " : "") + dispEn)}</div>
          <div class="case-sub">\${esc(dispZh)}</div>
          <div class="\${S.isPeds ? "blue-line" : "red-line"}">\${esc(cleanMd(alertBannerText))}</div>
        </div>

        <div class="step-bar">
          \${tabLabels.map((lbl, idx) => \`<button type="button" class="step-tab \${step === idx + 1 ? "on" : ""}" data-step="\${idx + 1}">\${lbl}</button>\`).join("")}
        </div>

        <section class="card">
          \${cardBody}
          <div class="card-nav">
            <button type="button" class="nav-btn" data-prev="1" \${step === 1 ? "disabled" : ""}>上一頁</button>
            <span class="nav-lbl">第 \${step} / 4 頁</span>
            <button type="button" class="nav-btn next" data-next="1" \${step === 4 ? "disabled" : ""}>下一頁</button>
          </div>
        </section>
      \`;

      main.querySelectorAll("[data-step]").forEach((b) => b.addEventListener("click", () => { S.step = Number(b.dataset.step); renderCase(); }));
      main.querySelector("[data-prev]")?.addEventListener("click", () => { if (S.step > 1) { S.step--; renderCase(); } });
      main.querySelector("[data-next]")?.addEventListener("click", () => { if (S.step < 4) { S.step++; renderCase(); } });

      // Bind interactive listeners
      main.querySelectorAll("[data-sw]").forEach((b) => b.addEventListener("click", () => {
        const t = PLAYBOOKS.find((x) => x.id === b.dataset.sw);
        if (t && t.id !== pb.id) { S = createState(t, { ...S.parsed, pb: t, side: t.domain === "spine" ? undefined : S.parsed?.pbSides?.[t.id] }); renderCase(); }
      }));
      main.querySelectorAll("[data-set]").forEach((b) => b.addEventListener("click", () => {
        const k = b.dataset.set, v = b.dataset.v;
        S[k] = S[k] === v ? "" : v;
        if (k === "openWound" && S.openWound === "yes") S.showTendon = true;
        renderCase();
      }));
      main.querySelectorAll("[data-inp]").forEach((inp) => inp.addEventListener("input", () => {
        S[inp.dataset.inp] = inp.value;
        updateVsBar();
      }));
      main.querySelectorAll("[data-adj]").forEach((b) => b.addEventListener("click", () => {
        const [i, v] = b.dataset.adj.split(":");
        S.adjState[i] = S.adjState[i] === v ? "" : v;
        renderCase();
      }));
      main.querySelectorAll("[data-vasc]").forEach((b) => b.addEventListener("click", () => {
        const v = b.dataset.vasc;
        if (v === "__OK__") { S.vascOk = !S.vascOk; if (S.vascOk) S.vascFlags = []; }
        else { S.vascOk = false; S.vascFlags = S.vascFlags.includes(v) ? S.vascFlags.filter((x) => x !== v) : [...S.vascFlags, v]; }
        renderCase();
      }));
      main.querySelectorAll("[data-neuro]").forEach((b) => b.addEventListener("click", () => {
        const v = b.dataset.neuro;
        if (v === "__OK__") { S.neuroOk = !S.neuroOk; if (S.neuroOk) S.neuroFlags = []; }
        else { S.neuroOk = false; S.neuroFlags = S.neuroFlags.includes(v) ? S.neuroFlags.filter((x) => x !== v) : [...S.neuroFlags, v]; }
        renderCase();
      }));
      main.querySelectorAll("[data-comp]").forEach((b) => b.addEventListener("click", () => {
        const [k, v] = b.dataset.comp.split(":");
        S[k] = S[k].includes(v) ? S[k].filter((x) => x !== v) : [...S[k], v];
        renderCase();
      }));
      main.querySelector("[data-toggle-tendon]")?.addEventListener("click", () => { S.showTendon = !S.showTendon; renderCase(); });
      main.querySelectorAll("[data-ztab]").forEach((b) => b.addEventListener("click", () => { S.handZoneTab = b.dataset.ztab; renderCase(); }));
      main.querySelectorAll("[data-zone]").forEach((b) => b.addEventListener("click", () => { S.handZoneId = S.handZoneId === b.dataset.zone ? "" : b.dataset.zone; renderCase(); }));
      main.querySelectorAll("[data-tendon]").forEach((b) => b.addEventListener("click", () => {
        const v = b.dataset.tendon;
        if (v === "__OK__") { S.tendonOk = !S.tendonOk; if (S.tendonOk) S.tendonFlags = []; }
        else { S.tendonOk = false; S.tendonFlags = S.tendonFlags.includes(v) ? S.tendonFlags.filter((x) => x !== v) : [...S.tendonFlags, v]; }
        renderCase();
      }));
      main.querySelectorAll("[data-dtr]").forEach((b) => b.addEventListener("click", () => {
        const k = b.dataset.dtr, ord = ["2+","0–1+ (LMN)","3–4+ (UMN)"];
        S.dtr[k] = ord[(ord.indexOf(S.dtr[k] || "2+") + 1) % 3];
        renderCase();
      }));
      main.querySelector("[data-dtr-all]")?.addEventListener("click", () => { dtrList.forEach((r) => S.dtr[r.k] = "2+"); S.umnSigns = []; renderCase(); });
      main.querySelectorAll("[data-umn]").forEach((b) => b.addEventListener("click", () => {
        const v = b.dataset.umn;
        S.umnSigns = S.umnSigns.includes(v) ? S.umnSigns.filter((x) => x !== v) : [...S.umnSigns, v];
        renderCase();
      }));
      main.querySelectorAll("[data-derm]").forEach((b) => b.addEventListener("click", () => {
        const k = b.dataset.derm, ord = ["正常","減退","喪失"];
        S.derm[k] = ord[(ord.indexOf(S.derm[k]) + 1) % 3];
        renderCase();
      }));
      main.querySelector("[data-derm-all]")?.addEventListener("click", () => { dermList.forEach((d) => S.derm[d.k] = "正常"); renderCase(); });
      main.querySelectorAll("[data-myo]").forEach((b) => b.addEventListener("click", () => {
        const k = b.dataset.myo, sd = b.dataset.sd;
        S.myo[k][sd] = S.myo[k][sd] > 0 ? S.myo[k][sd] - 1 : 5;
        renderCase();
      }));
      main.querySelector("[data-myo-all]")?.addEventListener("click", () => { myoList.forEach((m) => S.myo[m.k] = { L: 5, R: 5 }); renderCase(); });
      main.querySelectorAll("[data-ao-tab]").forEach((b) => b.addEventListener("click", () => { S.aoPlateIdx = Number(b.dataset.aoTab) || 0; renderCase(); }));
      main.querySelectorAll("[data-zoom-plate]").forEach((el) => el.addEventListener("click", () => {
        const uri = DATA.aoPlateImgs?.[el.dataset.zoomPlate];
        if (uri) openModal(el.dataset.zoomTitle || "AO/OTA 2018 圖譜", \`<img src="\${uri}" style="width:100%;height:auto;border-radius:8px;background:#fff;" />\`);
      }));
      main.querySelectorAll("[data-zoom-splint]").forEach((el) => el.addEventListener("click", () => {
        const sp = DATA.splints?.[el.dataset.zoomSplint];
        if (sp?.photoDataUri) openModal(sp.nameZh, \`<img src="\${sp.photoDataUri}" style="width:100%;height:auto;border-radius:8px;" />\`);
      }));
      main.querySelectorAll("[data-zoom-svg]").forEach((b) => b.addEventListener("click", () => {
        const m = b.dataset.zoomSvg;
        openModal(dispEn + (m === "xray" ? "｜X-ray 線條圖" : "｜AO 流程圖"), \`<div class="svg-dark">\${m === "xray" ? pb.xraySvg : pb.aoSvg}</div>\`);
      }));
      main.querySelectorAll("[data-peds]").forEach((b) => b.addEventListener("click", () => {
        const c = pedsCards[Number(b.dataset.peds)];
        if (!c) return;
        S.pedsPick = S.pedsPick?.code === c.code ? null : { code: c.code, treatmentCue: c.treatmentCue };
        renderCase();
      }));
      main.querySelectorAll("[data-line]").forEach((b) => b.addEventListener("click", () => {
        const [k, v] = b.dataset.line.split(":");
        S.lineState[k] = S.lineState[k] === v ? "" : v;
        renderCase();
      }));
      main.querySelector("[data-apply-inf]")?.addEventListener("click", () => {
        const inf = inferFromLines();
        if (inf) { S.wizSub = { aoCode: inf.code, treatmentCue: inf.cue }; renderCase(); }
      });
      main.querySelectorAll("[data-wbr]").forEach((b) => b.addEventListener("click", () => {
        S.wizBranchId = S.wizBranchId === b.dataset.wbr ? "" : b.dataset.wbr;
        renderCase();
      }));
      main.querySelectorAll("[data-wsub]").forEach((b) => b.addEventListener("click", () => {
        const [bid, oi] = b.dataset.wsub.split(":");
        const opt = wiz?.branches?.find((x) => x.id === bid)?.subOptions?.[Number(oi)];
        if (!opt) return;
        S.wizBranchId = bid;
        S.wizSub = S.wizSub?.aoCode === opt.aoCode ? null : opt;
        renderCase();
      }));

      updateVsBar();
    }

    function openVsEditor() {
      if (!S) return;
      const rep = buildVsReport();
      openModal("📋 轉給主治醫師回報（微調＆複製）", \`
        <pre id="modalRepPre" class="rep-pre">\${esc(rep)}</pre>
        <div class="g4">
          <input id="edAge" class="inp" type="number" value="\${esc(S.age)}" placeholder="年齡" />
          <select id="edSex" class="inp"><option value="">性別</option><option value="M" \${S.sex==="M"?"selected":""}>男 M</option><option value="F" \${S.sex==="F"?"selected":""}>女 F</option></select>
          <select id="edSide" class="inp"><option value="">側別</option><option value="Left" \${S.side==="Left"?"selected":""}>Left</option><option value="Right" \${S.side==="Right"?"selected":""}>Right</option><option value="Bilateral" \${S.side==="Bilateral"?"selected":""}>Bil.</option></select>
          <input id="edNpo" class="inp" type="text" value="\${esc(S.npo)}" placeholder="NPO" />
        </div>
        <input id="edMech" class="inp" type="text" value="\${esc(S.mech)}" placeholder="受傷機轉（如：滑倒 / 車禍）" />
        <div class="pill-wrap">
          \${CHRONIC_LIST.map((c) => \`<button type="button" class="pill \${S.chronics.has(c)?"on":""}" data-ch="\${esc(c)}">\${esc(c)}</button>\`).join("")}
        </div>
        <div class="btn-row">
          <button type="button" id="edCopy" class="vs-copy">📋 一鍵複製給 VS</button>
          <a id="edLine" href="https://line.me/R/share?text=\${encodeURIComponent(rep)}" target="_blank" rel="noopener" class="ebtn blue" style="padding:8px 12px;">LINE 分享</a>
        </div>
      \`);
      const syncEd = () => {
        S.age = document.getElementById("edAge").value;
        S.sex = document.getElementById("edSex").value;
        S.side = document.getElementById("edSide").value;
        S.npo = document.getElementById("edNpo").value;
        S.mech = document.getElementById("edMech").value;
        const txt = buildVsReport();
        document.getElementById("modalRepPre").textContent = txt;
        document.getElementById("edLine").href = "https://line.me/R/share?text=" + encodeURIComponent(txt);
        updateVsBar();
      };
      ["edAge","edSex","edSide","edNpo","edMech"].forEach((id) => {
        document.getElementById(id).addEventListener("input", syncEd);
        document.getElementById(id).addEventListener("change", syncEd);
      });
      document.querySelectorAll("[data-ch]").forEach((b) => b.addEventListener("click", () => {
        const v = b.dataset.ch;
        if (S.chronics.has(v)) S.chronics.delete(v); else S.chronics.add(v);
        b.classList.toggle("on");
        syncEd();
      }));
      document.getElementById("edCopy").addEventListener("click", (e) => copyText(buildVsReport(), e.currentTarget));
    }

    function runQuery(raw) {
      const q = (raw || "").trim();
      if (!q) return renderHome();
      const parsed = parseInput(q);
      const broad = getBroad(q);
      if (broad && !parsed.isTrauma && parsed.matchedPbs.length <= 1) return renderBroad(broad, parsed);
      if (parsed.pb) { S = createState(parsed.pb, parsed); return renderCase(); }
      document.getElementById("mainArea").innerHTML = \`
        <div class="sec">
          <div class="bad-box">找不到「\${esc(q)}」對應部位。請輸入部位或症狀（例：<code>25y Female 車禍後 右手腫痛</code>、<code>79y F left femur neck fx</code>）。</div>
          <button type="button" class="ebtn blue" id="btnBackHome">回首頁選部位</button>
        </div>
      \`;
      document.getElementById("btnBackHome").addEventListener("click", renderHome);
    }

    document.getElementById("searchForm").addEventListener("submit", (e) => {
      e.preventDefault();
      runQuery(document.getElementById("qInput").value);
    });
    document.getElementById("btnHome").addEventListener("click", () => { document.getElementById("qInput").value = ""; renderHome(); });
    document.getElementById("quickNpo").addEventListener("input", (e) => { if (S) { S.npo = e.target.value; updateVsBar(); } });
    document.getElementById("btnQuickCopy").addEventListener("click", (e) => copyText(buildVsReport(), e.currentTarget));
    document.getElementById("btnOpenEditor").addEventListener("click", openVsEditor);
    document.getElementById("vsPreview").addEventListener("click", openVsEditor);
    document.getElementById("modalClose").addEventListener("click", closeModal);
    document.getElementById("modal").addEventListener("click", (e) => { if (e.target.id === "modal") closeModal(); });

    renderHome();
  </script>
</body>
</html>`

fs.mkdirSync(path.dirname(ARTIFACT_OUT), { recursive: true })
fs.writeFileSync(ARTIFACT_OUT, html, "utf-8")
console.log(`Built v9.0 Mobile ER App (${bundledPlaybooks.length} playbooks, ${Math.round(html.length / 1024)} KB) -> ${ARTIFACT_OUT}`)
