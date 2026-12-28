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
import {
  getPediatricOverlay,
  SALTER_HARRIS_CARDS,
} from "../dist/data/pediatricOverlay.js"
import {
  SPLINT_GUIDES,
  TREATMENT_INDICATIONS_BY_PLAYBOOK,
} from "../dist/data/treatmentAndSplints.js"
import {
  TENDON_EXAM_UPPER,
  TENDON_EXAM_LOWER,
  TENDON_LACERATION_PEARLS,
  HAND_FLEXOR_ZONES,
  HAND_EXTENSOR_ZONES,
} from "../dist/data/playbooks/tendonLaceration.js"

const ARTIFACT_OUT =
  process.argv[2] ||
  "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/4ec367da-44a1-4cf5-bc1b-f3d962d3b936/ortho-consult-simulator.html"

const ROCKWOOD_CH04_IMG_DIR =
  "/home/antigravity/moon152321-blip/ortho-notes-site/content/9.Rockwood Children/Ch.04 Cast and Splint Immobilization/attachments"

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
  const b64 = fs.readFileSync(fullPath).toString("base64")
  aoPlateImgs[filename] = `data:image/webp;base64,${b64}`
  return aoPlateImgs[filename]
}

// Preload all manifest WebP plates (deduplicated by filename)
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
  const b64 = fs.readFileSync(fullPath).toString("base64")
  return `data:image/jpeg;base64,${b64}`
}

const bundledSplints = Object.fromEntries(
  Object.entries(SPLINT_GUIDES).map(([k, g]) => [
    k,
    {
      ...g,
      photoDataUri: loadLocalPhotoDataUri(g.localPhotoFile),
    },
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
    peSoft:
      pb.physicalExam.softTissueRedFlags[0] ||
      pb.physicalExam.inspectionAndDeformity[0] ||
      "評估腫脹、皮膚完整與腔室軟硬度",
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
      pe: pb.reportTemplate.defaultPeLines,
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
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0" />
  <title>Ortho ER Consult LINE Bot v8.3</title>
  <style>
    :root {
      --bg: #8cabd9;
      --bg-app: #f1f5f9;
      --surface: #ffffff;
      --surface-2: #f8fafc;
      --text: #0f172a;
      --muted: #475569;
      --border: #cbd5e1;
      --line-green: #06c755;
      --user-bubble: #9be870;
      --user-text: #0f172a;
      --primary: #0f766e;
      --danger: #dc2626;
      --danger-bg: #fef2f2;
      --warn: #b45309;
      --warn-bg: #fffbeb;
      --blue: #1e3a8a;
      --navy: #0b2239;
    }
    @media (prefers-color-scheme: dark) {
      :root {
        --bg: #111827;
        --bg-app: #0b1120;
        --surface: #1e293b;
        --surface-2: #0f172a;
        --text: #f1f5f9;
        --muted: #94a3b8;
        --border: #334155;
        --user-bubble: #059669;
        --user-text: #ffffff;
        --primary: #14b8a6;
        --danger: #f87171;
        --danger-bg: #450a0a;
        --warn: #fbbf24;
        --warn-bg: #451a03;
      }
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      min-height: 100%;
      background: var(--bg-app);
      color: var(--text);
      font-family: -apple-system, BlinkMacSystemFont, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif;
      font-size: 14px;
      line-height: 1.5;
    }
    .app {
      width: 100%;
      max-width: 520px;
      min-height: 760px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      background: var(--bg);
      border-left: 1px solid var(--border);
      border-right: 1px solid var(--border);
    }
    .topbar {
      position: sticky; top: 0; z-index: 20;
      background: var(--navy); color: #ffffff;
      padding: 10px 14px; display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-shrink: 0;
    }
    .topbar-left { display: flex; align-items: center; gap: 10px; min-width: 0; }
    .avatar {
      width: 34px; height: 34px; border-radius: 50%;
      background: var(--line-green); color: #fff; font-weight: 800; font-size: 13px;
      display: flex; align-items: center; justify-content: center; flex-shrink: 0;
    }
    .title { font-weight: 800; font-size: 15px; line-height: 1.2; }
    .sub { font-size: 11px; color: #94a3b8; }
    .top-actions { display: flex; gap: 6px; flex-shrink: 0; }
    .top-btn {
      border: 1px solid rgba(255,255,255,0.22); background: rgba(255,255,255,0.1);
      color: #fff; border-radius: 8px; padding: 5px 9px; font-size: 12px; font-weight: 700; cursor: pointer;
    }
    .top-btn.active { background: var(--line-green); border-color: var(--line-green); color: #052e16; }

    .chat-body {
      flex: 1; min-height: 620px; padding: 12px 12px 24px 12px;
      display: flex; flex-direction: column; gap: 12px;
    }
    .row { display: flex; flex-direction: column; gap: 4px; }
    .row.user { align-items: flex-end; }
    .row.bot { align-items: flex-start; }

    .bubble-user {
      background: var(--user-bubble); color: var(--user-text);
      padding: 8px 12px; border-radius: 16px 16px 4px 16px;
      max-width: 85%; font-size: 14px; word-break: break-word; box-shadow: 0 1px 2px rgba(0,0,0,0.12);
    }
    .bubble-bot {
      background: var(--surface); color: var(--text);
      padding: 10px 12px; border-radius: 16px 16px 16px 4px;
      max-width: 96%; font-size: 13px; border: 1px solid var(--border); box-shadow: 0 1px 3px rgba(0,0,0,0.08);
    }

    .flex-wrap { width: 100%; }
    .step-bar { display: flex; gap: 4px; flex-wrap: wrap; margin-bottom: 6px; }
    .step-pill {
      border: 1px solid var(--border); background: var(--surface); color: var(--text);
      border-radius: 999px; padding: 4px 9px; font-size: 11px; font-weight: 700; cursor: pointer;
    }
    .step-pill.on { background: var(--navy); color: #ffffff; border-color: var(--navy); }

    .flex-card {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: 14px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.12);
    }
    .card-hdr { padding: 11px 13px; color: #ffffff; }
    .card-hdr.s1 { background: #991b1b; }
    .card-hdr.s2 { background: #0f766e; }
    .card-hdr.s3 { background: #1e3a8a; }
    .card-hdr.s4 { background: #b45309; }
    .card-hdr.s5 { background: #0b2239; }
    .card-kicker { font-size: 11px; opacity: 0.85; font-weight: 700; }
    .card-title { font-size: 15px; font-weight: 800; margin-top: 2px; }
    .card-sub { font-size: 12px; opacity: 0.9; margin-top: 1px; }

    .card-body { padding: 12px 13px; display: flex; flex-direction: column; gap: 9px; font-size: 13px; }
    .alert-box {
      padding: 8px 10px; border-radius: 8px;
      background: var(--danger-bg); border: 1px solid var(--danger);
      color: var(--danger); font-weight: 700; font-size: 12.5px;
    }
    .warn-box {
      padding: 8px 10px; border-radius: 8px;
      background: var(--warn-bg); border: 1px solid var(--warn);
      color: var(--warn); font-weight: 700; font-size: 12.5px;
    }
    .nerve-box {
      padding: 8px 10px; border-radius: 8px;
      background: var(--surface-2); border: 1px solid var(--primary); font-size: 12.5px;
    }
    .nerve-name { font-weight: 800; color: var(--primary); margin-bottom: 2px; }

    /* Interactive Yes/No & Fill-in Controls */
    .qa-box {
      padding: 8px 10px; border-radius: 10px;
      background: var(--surface-2); border: 1px solid var(--border);
      display: flex; flex-direction: column; gap: 6px;
    }
    .qa-row {
      display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap;
    }
    .qa-lbl { font-size: 12.5px; font-weight: 700; color: var(--text); }
    .yn-group { display: flex; gap: 4px; flex-wrap: wrap; }
    .yn-btn {
      border: 1px solid var(--border); background: var(--surface); color: var(--text);
      border-radius: 7px; padding: 4px 10px; font-size: 12px; font-weight: 700; cursor: pointer;
    }
    .yn-btn.ok { background: #059669; color: #fff; border-color: #059669; }
    .yn-btn.bad { background: #dc2626; color: #fff; border-color: #dc2626; }
    .yn-btn.mid { background: #d97706; color: #fff; border-color: #d97706; }

    .mini-inp {
      padding: 5px 8px; border-radius: 7px; border: 1px solid var(--border);
      background: var(--surface); color: var(--text); font-size: 12.5px; width: 100%;
    }
    .mini-inp-sm { width: 88px; }

    /* Spine Myotome & Dermatome interactive grid */
    .neuro-sec {
      padding: 9px 10px; border-radius: 10px;
      background: var(--surface-2); border: 1px solid var(--primary);
      display: flex; flex-direction: column; gap: 7px;
    }
    .neuro-hdr { display: flex; justify-content: space-between; align-items: center; gap: 6px; }
    .neuro-title { font-size: 12.5px; font-weight: 800; color: var(--primary); }
    .neuro-grid { display: flex; flex-direction: column; gap: 5px; }
    .neuro-row {
      display: flex; align-items: center; justify-content: space-between; gap: 6px;
      padding: 4px 6px; border-radius: 7px; background: var(--surface); border: 1px solid var(--border);
      font-size: 12px;
    }
    .neuro-lvl { font-weight: 800; min-width: 112px; }
    .score-btn {
      border: 1px solid var(--border); border-radius: 6px; padding: 3px 8px;
      font-size: 12px; font-weight: 800; cursor: pointer; min-width: 52px; text-align: center;
      background: var(--surface-2); color: var(--text);
    }
    .score-btn.s5 { background: #059669; color: #fff; border-color: #059669; }
    .score-btn.sw { background: #d97706; color: #fff; border-color: #d97706; }
    .score-btn.s0 { background: #dc2626; color: #fff; border-color: #dc2626; }

    /* Interactive Classification Grade Picker */
    .cls-picker {
      padding: 9px 10px; border-radius: 10px;
      background: var(--surface-2); border: 1px solid var(--blue);
      display: flex; flex-direction: column; gap: 7px;
    }
    .cls-hdr { display: flex; justify-content: space-between; align-items: center; gap: 6px; flex-wrap: wrap; }
    .cls-hdr-title { font-size: 12.5px; font-weight: 800; color: var(--blue); }
    .cls-picked {
      font-size: 11.5px; font-weight: 800; padding: 2px 8px; border-radius: 999px;
      background: #dbeafe; color: #1e3a8a;
    }
    @media (prefers-color-scheme: dark) {
      .cls-hdr-title { color: #93c5fd; }
      .cls-picked { background: #1e3a8a; color: #dbeafe; }
    }
    .cls-sys { font-size: 11.5px; font-weight: 800; color: var(--muted); margin-bottom: 3px; }
    .cls-pills { display: flex; flex-wrap: wrap; gap: 5px; }
    .cls-pill {
      border: 1px solid var(--border); background: var(--surface); color: var(--text);
      border-radius: 8px; padding: 5px 9px; font-size: 12px; font-weight: 700; cursor: pointer;
    }
    .cls-pill.on { background: var(--blue); color: #fff; border-color: var(--blue); }
    .cls-score-box {
      padding: 7px 8px; border-radius: 8px; background: var(--surface); border: 1px dashed var(--primary);
      display: flex; flex-direction: column; gap: 6px;
    }
    .cls-score-row { display: flex; flex-direction: column; gap: 3px; }
    .cls-score-tot {
      font-size: 12px; font-weight: 800; padding: 4px 8px; border-radius: 7px;
    }
    .cls-score-tot.ok { background: #d1fae5; color: #065f46; }
    .cls-score-tot.mid { background: #fef3c7; color: #92400e; }
    .cls-score-tot.bad { background: #fee2e2; color: #991b1b; }

    .chk-row {
      display: flex; align-items: flex-start; gap: 8px;
      padding: 7px 9px; border-radius: 8px;
      background: var(--surface-2); border: 1px solid var(--border);
      cursor: pointer; font-size: 12.5px;
    }
    .chk-row input { margin-top: 3px; accent-color: var(--primary); flex-shrink: 0; }
    .chk-row.done span { text-decoration: line-through; opacity: 0.55; }

    .svg-box {
      border: 1px solid var(--border); border-radius: 10px;
      overflow: hidden; background: #f8fafc; cursor: pointer;
    }
    .svg-box svg { width: 100%; height: auto; display: block; }

    .btn-row { display: flex; flex-wrap: wrap; gap: 6px; }
    .btn {
      display: inline-block; text-decoration: none; text-align: center;
      border-radius: 8px; padding: 7px 10px; font-size: 12px; font-weight: 700;
      cursor: pointer; border: 1px solid var(--border);
      background: var(--surface-2); color: var(--text);
    }
    .btn.primary { background: var(--primary); color: #fff; border-color: var(--primary); }
    .btn.yt { background: #dc2626; color: #fff; border-color: #dc2626; }
    .btn.blue { background: #1e40af; color: #fff; border-color: #1e40af; }
    .btn.full { width: 100%; }

    .card-nav {
      display: flex; align-items: center; justify-content: space-between;
      padding: 8px 12px; border-top: 1px solid var(--border); background: var(--surface-2);
    }
    .nav-btn {
      border: 1px solid var(--border); background: var(--surface); color: var(--text);
      border-radius: 8px; padding: 5px 10px; font-size: 12px; font-weight: 700; cursor: pointer;
    }
    .nav-btn.next { background: var(--primary); color: #fff; border-color: var(--primary); }
    .nav-btn:disabled { opacity: 0.35; cursor: default; }
    .nav-lbl { font-size: 11px; color: var(--muted); font-weight: 700; }

    .chip-bar { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; }
    .chip {
      border: 1px solid var(--primary); background: var(--surface); color: var(--primary);
      border-radius: 999px; padding: 4px 10px; font-size: 12px; font-weight: 700; cursor: pointer;
    }
    .chip.on { background: var(--danger); color: #fff; border-color: var(--danger); }

    .report-view {
      flex: 1; min-height: 620px; padding: 12px;
      background: var(--surface); display: none; flex-direction: column; gap: 10px;
    }
    .report-view.open { display: flex; }
    .chat-body.hidden { display: none; }
    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
    label.fld { display: flex; flex-direction: column; gap: 3px; font-size: 11.5px; color: var(--muted); font-weight: 700; }
    input.inp, select.inp, textarea.inp {
      width: 100%; padding: 6px 8px; border-radius: 8px;
      border: 1px solid var(--border); background: var(--surface-2); color: var(--text);
      font-size: 13px; font-family: inherit;
    }
    pre.report-out {
      background: var(--surface-2); border: 1px solid var(--border); border-radius: 10px;
      padding: 10px; font-size: 12.5px; white-space: pre-wrap; word-break: break-word;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace; line-height: 1.55;
    }

    .composer {
      position: sticky; bottom: 0; z-index: 20;
      background: var(--surface); border-top: 1px solid var(--border);
      padding: 8px 10px; display: flex; gap: 8px; align-items: center; flex-shrink: 0;
    }
    .composer input {
      flex: 1; padding: 9px 12px; border-radius: 20px;
      border: 1px solid var(--border); background: var(--surface-2); color: var(--text);
      font-size: 14px; outline: none;
    }
    .composer input:focus { border-color: var(--primary); }
    .composer button {
      background: var(--line-green); color: #fff; border: none;
      border-radius: 20px; padding: 9px 16px; font-size: 14px; font-weight: 800; cursor: pointer;
    }

    .modal {
      position: fixed; inset: 0; background: rgba(0,0,0,0.82);
      display: none; align-items: center; justify-content: center; padding: 12px; z-index: 50;
    }
    .modal.open { display: flex; }
    .modal-inner {
      background: var(--surface); border-radius: 14px; max-width: 900px; width: 100%;
      max-height: 92vh; overflow-y: auto; padding: 12px; display: flex; flex-direction: column; gap: 10px;
    }
    .modal-hdr { display: flex; justify-content: space-between; align-items: center; gap: 8px; }

    .imp-box {
      padding: 8px 10px; border-radius: 10px;
      background: var(--danger-bg); border: 1.5px solid var(--danger);
      display: flex; flex-direction: column; gap: 6px;
    }
    .p6-box {
      padding: 7px 9px; border-radius: 8px;
      background: var(--warn-bg); border: 1px solid var(--warn);
      display: flex; flex-direction: column; gap: 5px;
    }
    .p6-pills { display: flex; flex-wrap: wrap; gap: 4px; }
    .p6-pill {
      border: 1px solid var(--warn); background: var(--surface); color: var(--text);
      border-radius: 7px; padding: 4px 8px; font-size: 11.5px; font-weight: 700; cursor: pointer;
    }
    .p6-pill.on { background: var(--danger); color: #fff; border-color: var(--danger); }

    .syn-tbl {
      width: 100%; border-collapse: collapse; font-size: 11.5px; background: var(--surface);
      border-radius: 8px; overflow: hidden; border: 1px solid var(--border);
    }
    .syn-tbl th, .syn-tbl td {
      padding: 5px 6px; border-bottom: 1px solid var(--border); text-align: left; vertical-align: top;
    }
    .syn-tbl th { background: var(--surface-2); font-weight: 800; color: var(--muted); }
    .syn-badge {
      padding: 6px 8px; border-radius: 8px; font-size: 12px; font-weight: 800;
    }
    .syn-badge.ok { background: #d1fae5; color: #065f46; }
    .syn-badge.mid { background: #fef3c7; color: #92400e; }
    .syn-badge.bad { background: #fee2e2; color: #991b1b; }

    .trauma-bar {
      padding: 9px 11px; border-radius: 12px;
      background: #7f1d1d; color: #ffffff;
      display: flex; flex-direction: column; gap: 6px; font-size: 12.5px;
      box-shadow: 0 2px 6px rgba(0,0,0,0.18);
    }
    .trauma-chips { display: flex; flex-wrap: wrap; gap: 5px; }
    .trauma-chip {
      border: 1px solid rgba(255,255,255,0.45); background: rgba(255,255,255,0.12); color: #fff;
      border-radius: 999px; padding: 4px 10px; font-size: 12px; font-weight: 700; cursor: pointer;
    }
    .trauma-chip.on { background: #facc15; color: #0f172a; border-color: #facc15; }

    /* 2-Step AO/OTA Interactive Wizard & Radiographic/CT Line Checker */
    .wiz-box {
      padding: 9px 10px; border-radius: 10px;
      background: var(--surface-2); border: 1.5px solid var(--blue);
      display: flex; flex-direction: column; gap: 7px;
    }
    .wiz-guide {
      font-size: 12px; color: var(--text); padding: 6px 8px; border-radius: 7px;
      background: var(--surface); border-left: 3px solid var(--primary);
      display: flex; flex-direction: column; gap: 3px;
    }
    .ao-grid-2 {
      display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 7px;
    }
    .ao-pic-card {
      width: 100%; text-align: center; padding: 7px 6px; border-radius: 10px;
      border: 1.5px solid var(--border); background: var(--surface); color: var(--text);
      cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 4px;
    }
    .ao-pic-card.on { border-color: var(--blue); background: #eff6ff; color: #1e3a8a; box-shadow: 0 0 0 2px rgba(37,99,235,0.2); }
    .ao-pic-card.sub.on { border-color: var(--primary); background: #ecfdf5; color: #065f46; box-shadow: 0 0 0 2px rgba(15,118,110,0.22); }
    .ao-pic-svg {
      width: 82px; height: 82px; border-radius: 9px; overflow: hidden;
      background: #0f172a; border: 1px solid #334155; display: flex; align-items: center; justify-content: center;
    }
    .ao-pic-svg svg { width: 82px; height: 82px; display: block; }
    .ao-pic-title { font-size: 11.5px; font-weight: 800; line-height: 1.25; }
    .ao-pic-desc { font-size: 10.5px; opacity: 0.82; line-height: 1.3; }
    .pe-test-box {
      padding: 8px 10px; border-radius: 9px;
      background: #eff6ff; border: 1.5px solid #2563eb;
      font-size: 12px; color: #0f172a; display: flex; flex-direction: column; gap: 3px;
    }
    .pe-test-name { font-weight: 800; color: #1d4ed8; }
    .nv-box {
      padding: 9px 10px; border-radius: 10px;
      background: var(--surface-2); border: 1.5px solid var(--primary);
      display: flex; flex-direction: column; gap: 6px;
    }
    .nv-pill {
      padding: 5px 9px; border-radius: 999px; font-size: 11.5px; font-weight: 700;
      border: 1px solid var(--border); background: var(--surface); color: var(--text); cursor: pointer;
    }
    .nv-pill.ok { background: #059669; color: #fff; border-color: #059669; }
    .nv-pill.bad { background: #dc2626; color: #fff; border-color: #dc2626; }
    .adj-box {
      padding: 9px 10px; border-radius: 10px;
      background: #fffbeb; border: 1.5px solid #f59e0b;
      display: flex; flex-direction: column; gap: 7px;
    }
    .adj-item {
      display: flex; align-items: center; justify-content: space-between; gap: 8px;
      padding-top: 6px; border-top: 1px dashed #fcd34d; flex-wrap: wrap;
    }
    .wiz-cue {
      padding: 7px 9px; border-radius: 8px; font-size: 12px; font-weight: 700;
      background: #ecfdf5; border: 1px solid #059669; color: #065f46;
    }
    .infer-box {
      padding: 7px 9px; border-radius: 8px; font-size: 12px; font-weight: 800;
      background: #fef3c7; border: 1.5px solid #d97706; color: #92400e;
      display: flex; flex-direction: column; gap: 5px;
    }
    .peds-banner {
      padding: 9px 10px; border-radius: 10px;
      background: #eff6ff; border: 1.5px solid #2563eb; color: #1e3a8a;
      font-size: 12px; font-weight: 700; display: flex; flex-direction: column; gap: 4px;
    }
    .tendon-box {
      padding: 9px 10px; border-radius: 10px;
      background: #fef2f2; border: 1.5px solid #dc2626;
      display: flex; flex-direction: column; gap: 6px; font-size: 12px;
    }
    .tendon-item {
      padding: 5px 7px; border-radius: 7px; background: var(--surface); border: 1px solid var(--border);
      display: flex; flex-direction: column; gap: 2px;
    }
    .tx-box {
      padding: 9px 10px; border-radius: 10px;
      background: var(--surface-2); border: 1.5px solid var(--primary);
      display: flex; flex-direction: column; gap: 7px; font-size: 12px;
    }
    .tx-nonop {
      padding: 7px 9px; border-radius: 8px;
      background: #ecfdf5; border: 1px solid #059669; color: #065f46;
      display: flex; flex-direction: column; gap: 3px;
    }
    .tx-op {
      padding: 7px 9px; border-radius: 8px;
      background: #fef2f2; border: 1px solid #dc2626; color: #991b1b;
      display: flex; flex-direction: column; gap: 3px;
    }
    .splint-box {
      padding: 10px; border-radius: 10px;
      background: var(--surface-2); border: 1.5px solid #0284c7;
      display: flex; flex-direction: column; gap: 7px; font-size: 12px;
    }
    .splint-photo {
      width: 100%; border-radius: 8px; border: 1px solid var(--border);
      display: block; cursor: pointer; background: #0f172a;
    }
    .splint-cap { font-size: 11px; color: var(--muted); font-weight: 700; }
    .ao-plate-box {
      padding: 8px; border-radius: 10px;
      background: var(--surface); border: 1.5px solid var(--blue);
      display: flex; flex-direction: column; gap: 6px;
    }
    .ao-plate-tabs { display: flex; flex-wrap: wrap; gap: 4px; }
    .ao-plate-tab {
      border: 1px solid var(--border); background: var(--surface-2); color: var(--text);
      padding: 4px 8px; border-radius: 999px; font-size: 11px; font-weight: 700; cursor: pointer;
    }
    .ao-plate-tab.on { background: var(--blue); color: #fff; border-color: var(--blue); }
    .ao-plate-img {
      width: 100%; border-radius: 7px; border: 1px solid #cbd5e1;
      background: #ffffff; display: block; cursor: zoom-in;
    }
    .pccf-img {
      width: 100%; max-width: 96px; height: 78px; object-fit: contain;
      background: #ffffff; border-radius: 7px; padding: 3px; border: 1px solid #cbd5e1;
      display: block; margin: 0 auto;
    }
    .zone-box {
      padding: 8px; border-radius: 9px;
      background: var(--surface); border: 1.5px solid #dc2626;
      display: flex; flex-direction: column; gap: 6px; font-size: 12px;
    }
    .zone-detail {
      padding: 7px 9px; border-radius: 7px;
      background: #fffbeb; border: 1px solid #d97706; color: #78350f;
      font-size: 11.5px; line-height: 1.45; display: flex; flex-direction: column; gap: 3px;
    }
    .zone-svg-wrap, .tendon-anim-wrap {
      background: #0f172a; border: 1px solid #334155; border-radius: 8px;
      padding: 6px; margin-top: 4px; overflow: hidden;
    }
    .zone-svg-wrap svg, .tendon-anim-wrap svg { width: 100%; height: auto; display: block; }
    .z-band { cursor: pointer; transition: opacity 0.2s; }
    .z-band:hover { opacity: 0.95; }
    @keyframes zonePulse { 0%, 100% { fill-opacity: 0.45; stroke-width: 2; } 50% { fill-opacity: 0.85; stroke-width: 3; } }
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
    .umn-badge { padding: 7px 9px; border-radius: 8px; font-size: 11.5px; font-weight: 800; line-height: 1.45; }
    .umn-badge.bad { background: var(--danger-bg); border: 1.5px solid var(--danger); color: var(--danger); }
    .umn-badge.mid { background: var(--warn-bg); border: 1.5px solid var(--warn); color: var(--warn); }
    .umn-badge.ok { background: #ecfdf5; border: 1px solid #059669; color: #065f46; }
    @media (prefers-color-scheme: dark) {
      .ao-pic-card.on { background: #1e3a8a; color: #eff6ff; }
      .ao-pic-card.sub.on { background: #064e3b; color: #a7f3d0; }
      .pe-test-box { background: #0f172a; border-color: #3b82f6; color: #e2e8f0; }
      .pe-test-name { color: #93c5fd; }
      .adj-box { background: #451a03; border-color: #d97706; }
      .adj-item div { color: #fde68a !important; }
      .wiz-cue { background: #064e3b; color: #a7f3d0; }
      .infer-box { background: #451a03; color: #fde68a; }
      .peds-banner { background: #172554; border-color: #60a5fa; color: #dbeafe; }
      .tendon-box { background: #450a0a; border-color: #f87171; }
      .tx-nonop { background: #064e3b; border-color: #34d399; color: #d1fae5; }
      .tx-op { background: #450a0a; border-color: #f87171; color: #fecaca; }
      .zone-detail { background: #451a03; border-color: #f59e0b; color: #fde68a; }
      .umn-badge.ok { background: #064e3b; border-color: #34d399; color: #d1fae5; }
    }
  </style>
</head>
<body>
  <div class="app">
    <header class="topbar">
      <div class="topbar-left">
        <div class="avatar">OR</div>
        <div>
          <div class="title">Ortho ER Consult Bot</div>
          <div class="sub">LINE 模擬器 v8.3｜Spine Reflex/UMN・手部 Zone 動態圖解・官方 AO/OTA 2018</div>
        </div>
      </div>
      <div class="top-actions">
        <button id="btnToggleReport" type="button" class="top-btn">整理給 VS</button>
        <button id="btnClear" type="button" class="top-btn">清除</button>
      </div>
    </header>

    <div id="chatBody" class="chat-body"></div>

    <div id="reportView" class="report-view">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
        <div>
          <div style="font-weight:800;font-size:15px;">轉給主治醫師一段式回報（自然臨床口吻）</div>
          <div style="font-size:11px;color:var(--muted);">已同步卡片內勾選與填寫（勿填姓名/病歷號）</div>
        </div>
        <button id="btnBackChat" type="button" class="btn">回聊天室</button>
      </div>

      <div class="grid-4">
        <label class="fld">年紀<input id="fAge" type="number" class="inp" /></label>
        <label class="fld">性別<select id="fSex" class="inp"><option value="">未填</option><option value="F">女 (F)</option><option value="M">男 (M)</option></select></label>
        <label class="fld">側別<select id="fSide" class="inp"><option value="">未填</option><option value="Left">Left</option><option value="Right">Right</option><option value="Bilateral">Bilateral</option></select></label>
        <label class="fld">開放性<select id="fOpen" class="inp"><option value="">未指定</option><option value="closed">Closed</option><option value="open">Open</option></select></label>
      </div>

      <label class="fld">主診斷（全身 34 部位）<select id="fPlaybook" class="inp"></select></label>
      <label class="fld">合併多重骨折（自動帶入或自填）<input id="fExtraDx" type="text" class="inp" placeholder="多重外傷時自動列出其他骨折..." /></label>
      <div class="grid-2">
        <label class="fld">AO/OTA 快速分級<select id="fClassSelect" class="inp"></select></label>
        <label class="fld">細項分級<input id="fClassCustom" type="text" class="inp" placeholder="AO/OTA / Garden / TLICS..." /></label>
      </div>
      <div class="grid-2">
        <label class="fld">受傷機轉<input id="fMechanism" type="text" class="inp" placeholder="跳樓 / 跌倒 / 車禍..." /></label>
        <label class="fld">Implant（多久前／哪裡／誰開）<input id="fImplant" type="text" class="inp" placeholder="無則留空" /></label>
      </div>
      <div id="reportChronicBlock">
        <div style="font-size:11.5px;color:var(--muted);font-weight:700;margin-bottom:4px;">慢性病（大手術部位自動評心超）</div>
        <div id="chronicChips" class="chip-bar" style="margin-top:0;"></div>
      </div>
      <label class="fld">PE 紀錄（異常項目會自動提到最前段）<textarea id="fPe" rows="4" class="inp"></textarea></label>
      <label class="fld">CT / MRI 安排與 Findings<input id="fCtFindings" type="text" class="inp" placeholder="例：CT 已排（____ findings）" /></label>
      <div class="grid-2">
        <label class="fld">鄰近關節／補片<input id="fSecondary" type="text" class="inp" /></label>
        <label class="fld">NPO 時間<input id="fNpo" type="text" class="inp" placeholder="12:00" /></label>
      </div>
      <div class="grid-2">
        <label class="fld">抗凝血用藥<input id="fMeds" type="text" class="inp" placeholder="無抗凝血 / Eliquis" /></label>
        <label id="reportEchoField" class="fld">心超 (TTE) 狀態<input id="fEcho" type="text" class="inp" placeholder="留空自動判斷" /></label>
      </div>

      <div class="btn-row">
        <button id="btnCopyReport" type="button" class="btn primary" style="flex:1;">一鍵複製給 VS</button>
        <a id="btnLineShare" href="#" target="_blank" rel="noopener" class="btn blue" style="flex:1;">直接開 LINE 分享</a>
      </div>
      <pre id="reportPreview" class="report-out"></pre>
      <div id="residentNotes" class="warn-box" style="display:none;"></div>
    </div>

    <form id="chatForm" class="composer">
      <input id="chatInput" type="text" autocomplete="off" placeholder="幾歲 性別 受傷機轉 懷疑診斷（例：79y F 浴室滑倒 left femur neck fx）" />
      <button type="submit">送出</button>
    </form>
  </div>

  <div id="diagModal" class="modal">
    <div class="modal-inner">
      <div class="modal-hdr">
        <div id="modalTitle" style="font-weight:800;font-size:14px;"></div>
        <button id="modalClose" type="button" class="btn">關閉</button>
      </div>
      <div id="modalSvg" class="svg-box"></div>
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

    const CHRONIC_PRESETS = ["HTN", "DM", "CAD", "CHF", "AS 心雜音", "AFib", "ESRD 洗腎", "肝硬化", "Syncope"];

    const C_MYOTOMES = [
      { k: "C5", lbl: "C5 屈肘 (Biceps)" },
      { k: "C6", lbl: "C6 腕背屈 (ECRL)" },
      { k: "C7", lbl: "C7 伸肘 (Triceps)" },
      { k: "C8", lbl: "C8 屈指 (FDP)" },
      { k: "T1", lbl: "T1 張指 (FDI)" },
    ];
    const TL_MYOTOMES = [
      { k: "L2", lbl: "L2 屈髖 (Iliopsoas)" },
      { k: "L3", lbl: "L3 伸膝 (Quad)" },
      { k: "L4", lbl: "L4 踝背屈 (TA)" },
      { k: "L5", lbl: "L5 大趾背屈 (EHL)" },
      { k: "S1", lbl: "S1 踝蹠屈 (Gastroc)" },
    ];
    const C_DERMATOMES = [
      { k: "C5", lbl: "C5 肩外側" },
      { k: "C6", lbl: "C6 拇指" },
      { k: "C7", lbl: "C7 中指" },
      { k: "C8", lbl: "C8 小指" },
      { k: "T1", lbl: "T1 前臂內側" },
      { k: "T4", lbl: "T4 乳頭平面" },
      { k: "T10", lbl: "T10 肚臍平面" },
    ];
    const TL_DERMATOMES = [
      { k: "L2", lbl: "L2 大腿前" },
      { k: "L3", lbl: "L3 膝內側" },
      { k: "L4", lbl: "L4 小腿內側" },
      { k: "L5", lbl: "L5 足背" },
      { k: "S1", lbl: "S1 足底外側" },
      { k: "S4-5", lbl: "S4–5 鞍部 Saddle" },
    ];
    const C_REFLEXES = [
      { k: "Biceps (C5)", lbl: "Biceps 肱二頭肌 (C5)" },
      { k: "Brachiorad (C6)", lbl: "Brachioradialis 肱橈肌 (C6)" },
      { k: "Triceps (C7)", lbl: "Triceps 肱三頭肌 (C7)" },
      { k: "Knee (L4)", lbl: "Patellar 膝反射 (L4)" },
      { k: "Ankle (S1)", lbl: "Achilles 踝反射 (S1)" },
    ];
    const TL_REFLEXES = [
      { k: "Knee (L4)", lbl: "Patellar 膝反射 (L4)" },
      { k: "Ankle (S1)", lbl: "Achilles 踝反射 (S1)" },
    ];
    const C_UMN_SIGNS = [
      "Hoffmann (+)",
      "Inverted radial (+)",
      "Finger escape (+)",
      "Babinski (+)",
      "Ankle clonus (≥3)",
      "Lhermitte (+)",
    ];
    const TL_UMN_SIGNS = [
      "Babinski (+)",
      "Ankle clonus (≥3)",
    ];

    let activePbId = null;
    let currentRawInput = "";
    let currentNoPmhFlag = false;
    const selectedChronics = new Set();

    const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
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

    const BROAD = (DATA.broad || []).map((b) => ({
      re: new RegExp(b.src, "i"),
      label: b.label,
      hint: b.hint,
      ids: b.ids,
    }));

    function getBroad(raw) {
      const n = normZh(raw.trim());
      for (const b of BROAD) {
        if (b.re.test(n)) {
          return {
            label: b.label,
            hint: b.hint,
            pbs: b.ids.map((id) => PLAYBOOKS.find((p) => p.id === id)).filter(Boolean),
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
      const hasFxWord = /\\bfx\\b|fracture|骨折|斷裂|裂開|移位/i.test(q);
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
        // Pediatric-specific boosts
        if (pb.id === "distal-radius" && /torus|buckle|扣環|壓迫彎曲/i.test(q)) s += 130;
        if (pb.id === "forearm-shaft" && /greenstick|青枝/i.test(q) && !/distal\\s*radius|wrist|遠端橈骨|手腕/i.test(q)) s += 120;
        if (pb.id === "distal-radius" && /greenstick|青枝/i.test(q) && /distal\\s*radius|wrist|遠端橈骨|手腕/i.test(q)) s += 135;
        if (pb.id === "pediatric-supracondylar" && (/lateral\\s*condyle|medial\\s*epicondyle|critoe|外髁|內上髁/i.test(q) || (isPedsQ && /distal\\s*humerus|elbow|遠端肱骨|肘/i.test(q) && !/radial\\s*head|radial\\s*neck|olecranon|disloc|脫臼|脫位|橈骨頸|鷹嘴/i.test(q)))) s += 150;
        if (pb.id === "ankle-fracture" && /tillaux|triplane/i.test(q)) s += 140;
        if (pb.id === "tibia-fibula-shaft" && /toddler|cozen|trampoline|學步兒/i.test(q)) s += 135;
        if (pb.id === "hand-metacarpal-phalanx" && /seymour/i.test(q)) s += 140;
        if (pb.id === "femoral-neck" && /\\bscfe\\b|slipped\\s*capital|delbet|骨骺滑脫/i.test(q)) s += 140;
        if (pb.id === "tendon-laceration" && isLac) s += hasFxWord ? 45 : 155;

        if (pb.id === "cervical-spine-fx" && hasC) s += 130;
        if (pb.id === "thoracolumbar-fx" && hasTL) s += 130;
        if (pb.id === "pelvic-ring" && hasS) s += 110;
        if (pb.id === "acetabulum-fracture" && (/acetabul|髖臼|letournel|judet|posterior wall/i.test(q) || fuzzyWord(words, "acetabulum") || fuzzyWord(words, "acetabular"))) s += 120;
        if (pb.id === "pelvic-ring" && (/pelvi|sacr|pubic|pubis|ramus|rami|symphysis|ilium|iliac|ischium|ischial|coccyx|骨盆|薦骨|恥骨|坐骨|髂骨|尾椎/i.test(q) || fuzzyWord(words, "pelvis") || fuzzyWord(words, "sacrum"))) s += 110;
        if (pb.id === "periprosthetic-fracture" && /periprosthetic|vancouver|人工關節周圍|假體周圍/i.test(q)) s += 120;
        if (pb.id === "subtrochanteric-femur" && /subtroch|atypical|轉子下|非典型/i.test(q)) s += 110;
        if (pb.id === "distal-femur" && /distal\\s*femur|hoffa|遠端股骨|股骨遠端|股骨髁/i.test(q)) s += 110;
        if (pb.id === "femoral-shaft" && /\\bfemur\\b|\\bfemoral\\b|股骨/i.test(q) && !/neck|intertroch|subtroch|distal|head|periprosthetic|頸|轉子|遠端|頭|假體/i.test(q)) s += 85;
        if (pb.id === "patella-extensor" && (/patella|quadriceps\\s*tendon|patellar\\s*tendon|髕骨|臏骨|膝蓋骨/i.test(q) || fuzzyWord(words, "patella"))) s += 110;
        if (pb.id === "tibia-fibula-shaft" && /\\btibia\\b|\\btibial\\b|\\bfibula\\b|tib-?\\s*fib|脛骨|腓骨|小腿骨折/i.test(q) && !/plateau|pilon|malleol|ankle|平台|踝/i.test(q)) s += 95;
        if (pb.id === "talus-fracture" && /talus|talar|hawkins|subtalar|距骨|距下/i.test(q)) s += 110;
        if (pb.id === "midfoot-forefoot" && (/lisfranc|metatarsal|jones|navicular|cuboid|cuneiform|toe|hallux|foot|中足|前足|蹠骨|趾骨|腳趾|足部/i.test(q) || fuzzyWord(words, "metatarsal") || fuzzyWord(words, "lisfranc"))) s += (isLac && !hasFxWord) ? 35 : 105;
        if (pb.id === "clavicle-ac-joint" && (/clavic|collarbone|ac\\s*joint|acj|sc\\s*joint|scj|鎖骨|肩鎖|胸鎖/i.test(q) || fuzzyWord(words, "clavicle"))) s += 110;
        if (pb.id === "scapula-fracture" && (/scapul|glenoid|acromion|coracoid|floating\\s*shoulder|肩胛|肩盂/i.test(q) || fuzzyWord(words, "scapula"))) s += 110;
        if (pb.id === "humeral-shaft" && /\\bhumerus\\b|\\bhumeral\\b|肱骨/i.test(q) && !/proximal|distal|supracondylar|近端|遠端|髁上/i.test(q)) s += 85;
        if (pb.id === "distal-humerus" && /distal\\s*humerus|capitellum|trochlea|遠端肱骨|肱骨遠端|肱骨髁間/i.test(q)) s += isPedsQ ? 60 : 110;
        if (pb.id === "radial-head-olecranon" && (/radial\\s*head|radial\\s*neck|olecranon|mason|essex|橈骨頭|橈骨頸|鷹嘴/i.test(q) || fuzzyWord(words, "olecranon"))) s += 110;
        if (pb.id === "forearm-shaft" && /forearm|both-?bone|monteggia|galeazzi|nightstick|radius\\s*shaft|ulna\\s*shaft|\\bulna\\b|\\bradius\\b|前臂|孟氏|蓋氏|尺骨|橈骨/i.test(q) && !/distal\\s*radius|colles|smith|barton|radial\\s*head|radial\\s*neck|遠端橈骨|橈骨頭|橈骨頸/i.test(q)) s += 90;
        if (pb.id === "carpal-perilunate" && (/scaphoid|lunate|perilunate|carpal|triquetrum|hamate|capitate|trapezium|舟狀骨|月骨|腕骨/i.test(q) || fuzzyWord(words, "scaphoid") || fuzzyWord(words, "perilunate"))) s += 110;
        if (pb.id === "hand-metacarpal-phalanx" && (/metacarpal|phalan|finger|thumb|hand|boxer|bennett|rolando|mallet|jersey|stener|kaplan|掌骨|指骨|手指|拇指/i.test(q) || fuzzyWord(words, "metacarpal") || fuzzyWord(words, "phalanx"))) s += (isLac && !hasFxWord) ? 40 : 105;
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

    const NERVE_LIB = DATA.nerveLib || {};
    const P6_LIST = [
      { k: "Pain", lbl: "Pain 被動伸展劇痛(最早!)" },
      { k: "Paresthesia", lbl: "Paresthesia 麻木" },
      { k: "Pallor", lbl: "Pallor 蒼白" },
      { k: "Poikilothermia", lbl: "Poikilothermia 冰冷" },
      { k: "Paralysis", lbl: "Paralysis 無力" },
      { k: "Pulselessness", lbl: "Pulselessness 無脈搏(晚期)" },
    ];
    const A3_LIST = [
      { k: "Anxiety", lbl: "Anxiety 焦躁不安" },
      { k: "Agitation", lbl: "Agitation 躁動哭鬧" },
      { k: "Analgesic↑", lbl: "Analgesic ↑ 止痛藥需求暴增" },
    ];

    function getContextBedsidePe(pb, rawText) {
      const q = (rawText || "").toLowerCase();
      if (pb.id === "msk-infection") {
        if (/hand|finger|wrist|kanavel|fight\\s*bite|felon|手|指|腕|上肢|前臂/i.test(q) && !/knee|膝|tka|foot|ankle|leg|腳|足|踝|小腿/i.test(q)) {
          return {
            highRiskNerves: [NERVE_LIB.digital, NERVE_LIB.median].filter(Boolean),
            specialTests: [{ name: "Kanavel's 4 Signs（化膿性屈肌腱鞘炎）", howTo: "1. 梭狀腫脹 2. 手指微彎保護姿 3. 沿屈肌腱鞘壓痛 4. 被動伸直手指劇痛", positiveMeaning: "符合 Kanavel 徵象＝急診腱鞘沖洗清創適應症！" }],
            showWrinkleSign: false,
          };
        }
        if (/spine|back|epidural|spondylodiscitis|脊椎|背|腰|硬膜外/i.test(q) && !/knee|膝|tka/i.test(q)) {
          return {
            highRiskNerves: [NERVE_LIB.l5_s1_cauda].filter(Boolean),
            specialTests: [{ name: "發燒＋背痛＋進行性下肢無力／馬尾徵象", howTo: "評估發燒、叩診脊突壓痛、下肢 Myotome 與 Rectal tone / PVR", positiveMeaning: "有神經缺損＝立即安排顯影劑 Spine MRI 排除硬膜外膿瘍！" }],
            showWrinkleSign: false,
          };
        }
      }
      if (pb.id === "tendon-laceration") {
        if (/foot|ankle|achilles|knee|leg|toe|腳|足|踝|跟腱|阿基里斯|膝|小腿/i.test(q) && !/hand|finger|wrist|arm|手|指|腕/i.test(q)) {
          return {
            highRiskNerves: [NERVE_LIB.deep_peroneal, NERVE_LIB.tibial].filter(Boolean),
            specialTests: [{ name: "下肢切割傷肌腱查法（Thompson / Active SLR / TA & EHL）", howTo: "捏小腿肚測足蹠屈 (Thompson)；膝前傷做直抬腿 (SLR)；足背/前踝抗阻測踝與大趾背屈 (TA/EHL)", positiveMeaning: "無法動作或抗阻劇痛＝懷疑肌腱全斷或部分斷裂，排進 OR 清創修補！" }],
            showWrinkleSign: false,
          };
        }
      }
      return pb.bedsidePe || { highRiskNerves: [], baselineNvNote: "確認遠端脈搏與感覺運動正常。", specialTests: [], showWrinkleSign: false };
    }

    const BONE_TOK_RE = "(?:hip|acetabul\\\\w*|pelvi\\\\w*|femur|femoral|knee|patella\\\\w*|ankle|wrist|elbow|shoulder|clavic\\\\w*|scapul\\\\w*|tibia\\\\w*|fibula\\\\w*|humer\\\\w*|radi\\\\w*|ulna\\\\w*|forearm|scaphoid|hand|finger|thumb|foot|talus|calcane\\\\w*|calcen\\\\w*|metatarsal|toe)";

    function parseSideInClause(clause, allowBareZh = true) {
      const s = normZh(clause || "");
      if (/bilateral|雙側|兩側/i.test(s)) return "Bilateral";
      const leftRe = allowBareZh
        ? new RegExp("\\\\bleft\\\\b|\\\\bL['’]?t\\\\b\\\\.?|\\\\bL\\\\s+" + BONE_TOK_RE + "|左(?:側|邊)?", "i")
        : /\\bleft\\b|\\bL['’]?t\\b\\.?|左(?:側|邊)/i;
      const rightRe = allowBareZh
        ? new RegExp("\\\\bright\\\\b|\\\\bR['’]?t\\\\b\\\\.?|\\\\bR\\\\s+" + BONE_TOK_RE + "|右(?:側|邊)?", "i")
        : /\\bright\\b|\\bR['’]?t\\b\\.?|右(?:側|邊)/i;
      const lm = s.match(leftRe);
      const rm = s.match(rightRe);
      if (lm && rm) return (lm.index ?? 0) <= (rm.index ?? 0) ? "Left" : "Right";
      if (lm) return "Left";
      if (rm) return "Right";
      return undefined;
    }

    function parseSideFallback(norm) {
      if (/bilateral|雙側|兩側/i.test(norm)) return "Bilateral";
      const primary = norm.split(/[，,；;。]|\\s+(?:with|and)\\s+|\\s*[+＋&]\\s*/i)[0] || norm;
      return parseSideInClause(primary, true) || parseSideInClause(norm, false);
    }

    function matchMultiPbs(raw) {
      const norm = normZh(raw.trim());
      const found = [];
      const pbSides = {};
      const addPb = (p, clauseSide) => {
        if (!p) return;
        if (!found.some((x) => x.id === p.id)) found.push(p);
        if (p.domain !== "spine" && clauseSide && !pbSides[p.id]) pbSides[p.id] = clauseSide;
      };
      const clauses = norm
        .split(/\\s*(?:\\+|＋|&|(?:\\band\\b)|(?:\\bwith\\b)|合併|併|加上|以及|跟|、|,|，|;|；)\\s*/i)
        .map((c) => c.trim())
        .filter((c) => c.length >= 2);
      if (clauses.length >= 2) {
        for (const c of clauses) {
          if (/^(?:HTN|DM|CAD|CHF|AFib|ESRD|AS|高血壓|糖尿病|NPO|沒吃抗凝血|無抗凝血)/i.test(c)) continue;
          if (/limited\\s*rom|撞到|也痛|挫傷/i.test(c) && !/fx|fracture|disloc|burst|infect|septic|骨折|脫位|脫臼|感染|割傷|切割|肌腱/i.test(c)) continue;
          const m = matchPb(c);
          if (m) addPb(m, parseSideInClause(c, true));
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
      return { pbs: found, pbSides };
    }

    function evalSynovialFluid(wbcStr, pmnStr, hasImplant) {
      const wbc = Number(String(wbcStr || "").replace(/,/g, ""));
      const pmn = Number(String(pmnStr || "").replace(/%/g, ""));
      if (!wbc && !pmn) return null;
      if (hasImplant) {
        if (wbc >= 10000 || pmn >= 90) return { tone: "bad", txt: "達 Acute PJI 切點（>10,000 / PMN >90%）— 高度懷疑人工關節感染！" };
        if (wbc >= 3000 || pmn >= 80) return { tone: "bad", txt: "達 Chronic PJI 切點（>3,000 / PMN >80%）— 高度懷疑 PJI，配 CRP/ESR！" };
        return { tone: "ok", txt: "低於 PJI 切點（<3,000 / PMN <80%），仍追蹤 Culture 與 CRP/ESR" };
      }
      if (wbc >= 50000 || pmn >= 85) return { tone: "bad", txt: "高度懷疑 Native Septic Arthritis（WBC >50,000 或 PMN >85%）— 準備急診清創！" };
      if (wbc >= 2000 || pmn >= 50) return { tone: "mid", txt: "Inflammatory / Crystal 區間（2,000–50,000）— 必看 Crystals (Gout/CPPD)，且不可完全排除早期 Septic！" };
      return { tone: "ok", txt: "Non-inflammatory 區間（WBC <2,000, PMN <25%）— 偏向 OA／退化／創傷積液" };
    }

    function parseInput(raw) {
      const norm = normZh(raw);
      const ageM = norm.match(/\\b(\\d{1,3})\\s*(?:y\\/?o|yo|y\\b|歲)/i) || norm.match(/\\b(\\d{1,3})\\s*[MF]\\b/);
      const age = ageM ? Number(ageM[1]) : undefined;
      const sex = /\\b\\d{1,3}\\s*(?:y\\/?o|yo|y|歲)?\\s*F\\b|\\bfemale\\b|\\bgirl\\b|女性|女子|女童|女孩|妹妹|女(?!兒)|阿嬤/i.test(norm) ? "F"
        : /\\b\\d{1,3}\\s*(?:y\\/?o|yo|y|歲)?\\s*M\\b|\\bmale\\b|\\bboy\\b|男性|男子|男童|男孩|弟弟|男(?!兒)|阿公/i.test(norm) ? "M" : undefined;

      const isPediatric = (age !== undefined && age <= 15) || /小兒|兒童|小孩|幼童|男童|女童|寶寶|嬰兒|peds|pediatric|salter|physis|physeal|生長板|torus|buckle|greenstick|青枝|扣環|tillaux|triplane|toddler|seymour|lateral\\s*condyle|medial\\s*epicondyle/i.test(norm);
      const isLaceration = /lacerat|tendon|spaghetti\\s*wrist|achilles|fight\\s*bite|\\bcut\\b|knife|glass|saw|切割傷|割傷|刀傷|菜刀|美工刀|玻璃|電鋸|鋸傷|割草機|切到|割到|劃傷|斷筋|肌腱|跟腱|阿基里斯/i.test(norm);
      const isTraumaTeam = /trauma\\s*team|major\\s*trauma|polytrauma|多重外傷|多重骨折|重大外傷|創傷小組/i.test(norm);
      const isOpen = /open\\s*(?:fx|fracture)|開放性|Gustilo|Seymour/i.test(norm) ? true : /closed|閉鎖/i.test(norm) ? false : undefined;
      const noPmh = /無慢性病|無過去病史|無病史|denied\\s*pmh|no\\s*pmh/i.test(norm);
      const hasImplantMention = /\\b(?:tka|tha|uka|pji|orif|imn|cmn|implant|prosthes|arthroplasty)\\b|人工關節|假體|鋼板|鋼釘|骨釘|內固定/i.test(norm);
      const { pbs: matchedPbs, pbSides } = matchMultiPbs(norm);
      const pb = matchedPbs[0] || null;
      const side = pb
        ? (pb.domain === "spine" ? undefined : pbSides[pb.id] || (matchedPbs.length <= 1 ? parseSideFallback(norm) : undefined))
        : parseSideFallback(norm);

      const low = norm.toLowerCase();
      const matchedRegs = new Set(matchedPbs.map((p) => PB_PRIMARY_REG[p.id]).filter(Boolean));
      const secIds = [];
      for (const r of SECONDARY) {
        if (matchedRegs.has(r.id)) continue;
        const t = r.id === "spine" ? low.replace(/femur\\s*neck|femoral\\s*neck|basal\\s*neck|surgical\\s*neck|radial\\s*neck/gi, "") : low;
        if (r.kw.some((k) => (/^[a-z]+$/.test(k) ? new RegExp("\\\\b" + k + "\\\\b", "i").test(t) : t.includes(k)))) secIds.push(r.id);
      }

      // Only major surgery sites (spine, hip/pelvis, long bones) evaluate >75y & chronic echo flags (never on kids!)
      const echoFlags = [];
      if (pb && pb.majorEcho && !isPediatric) {
        if (age !== undefined && age > 75) echoFlags.push(\`年齡 > 75y（\${age}y）：確認「半年內」心超 (TTE)，無則安排\`);
        if (/\\bAS\\b|aortic\\s*stenosis|心雜音|murmur/i.test(norm)) echoFlags.push("AS 心雜音紅旗：評估術前心超 (TTE)");
        if (/\\bCHF\\b|心衰/i.test(norm)) echoFlags.push("CHF 病史：逾 1 年或惡化安排心超");
        if (/syncope|暈厥/i.test(norm)) echoFlags.push("Syncope 跌倒：查 EKG/Troponin + 心超");
        if (/\\bESRD\\b|洗腎/i.test(norm)) echoFlags.push("ESRD 洗腎：查上次透析、K+ 與心超");
      }

      const npoM = norm.match(/NPO\\s*(?:since|from|從|自)?\\s*([^\\n,，。;；]+)/i);
      const mech = /玻璃割傷|玻璃切到|玻璃劃傷|glass\\s*cut/i.test(norm) ? "玻璃切割傷" : /電鋸|鋸傷|割草機|saw\\s*injury/i.test(norm) ? "機械／鋸傷" : /菜刀|美工刀|刀傷|knife\\s*cut/i.test(norm) ? "刀具切割傷" : /切割傷|割傷|切到|割到|劃傷|laceration/i.test(norm) ? "切割傷" : /跳樓/.test(norm) ? "跳樓" : /浴室滑倒/.test(norm) ? "浴室滑倒" : /高處墜落|樓梯跌倒|跌落|摔下|墜樓/.test(norm) ? "高處墜落" : /機車車禍|摔車/.test(norm) ? "機車車禍" : /車禍|mva/i.test(norm) ? "車禍" : /手撐地|foosh/i.test(norm) ? "FOOSH" : /重物壓傷|壓傷|crush/i.test(norm) ? "重物壓傷" : /扭傷|腳翻船|sprain|twist/i.test(norm) ? "扭傷" : /無外傷|atraumatic/i.test(norm) ? "無外傷" : /滑倒|slip/i.test(norm) ? "滑倒" : /跌倒|摔倒|fall/i.test(norm) ? "跌倒" : undefined;
      const chronics = CHRONIC_PRESETS.filter((c) => {
        if (c === "HTN") return /高血壓|\\bHTN\\b/i.test(norm);
        if (c === "DM") return /\\bDM\\b|糖尿病/i.test(norm);
        if (c.includes("AS")) return /\\bAS\\b|心雜音/i.test(norm);
        if (c.includes("ESRD")) return /洗腎|\\bESRD\\b/i.test(norm);
        if (c === "CHF") return /心衰|\\bCHF\\b/i.test(norm);
        if (c === "Syncope") return /syncope|暈厥/i.test(norm);
        return false;
      });
      const isFollowUp = !pb && !isTraumaTeam && Boolean(activePbId && (npoM || chronics.length || /NV|wrinkle|沒吃抗凝血|PMN|CRP|ESR|ABI/i.test(norm)));
      return { raw, norm, age, sex, side, pbSides, pb, matchedPbs, isPediatric, isLaceration, isTraumaTeam, isOpen, noPmh, hasImplantMention, isFollowUp, secIds, echoFlags, npo: npoM ? npoM[1].trim() : undefined, mech, chronics, noAnticoag: /沒吃抗凝血|無抗凝血/.test(norm) };
    }

    function openModal(title, contentHtml) {
      document.getElementById("modalTitle").textContent = title;
      document.getElementById("modalSvg").innerHTML = contentHtml;
      document.getElementById("diagModal").classList.add("open");
    }

    function toggleReport(show) {
      const rv = document.getElementById("reportView");
      const cb = document.getElementById("chatBody");
      const btn = document.getElementById("btnToggleReport");
      const next = show !== undefined ? show : !rv.classList.contains("open");
      rv.classList.toggle("open", next);
      cb.classList.toggle("hidden", next);
      btn.classList.toggle("active", next);
      if (next) window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function scrollChat() {
      const cb = document.getElementById("chatBody");
      cb.scrollTop = cb.scrollHeight;
      window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
    }

    function addBubble(isUser, html) {
      const row = document.createElement("div");
      row.className = "row " + (isUser ? "user" : "bot");
      row.innerHTML = html;
      document.getElementById("chatBody").appendChild(row);
      scrollChat();
      return row;
    }

    let currentTraumaFlag = false;
    let currentIsPeds = false;
    let currentIsLac = false;

    // Interactive Card State -> syncs live into VS Report
    function addLineFlexCard(pb, parsed) {
      const row = addBubble(false, '<div class="flex-wrap"></div>');
      const wrap = row.querySelector(".flex-wrap");
      let step = 1;

      const isSpine = pb.domain === "spine";
      const isCSpine = pb.id === "cervical-spine-fx";
      const isLimb = pb.domain === "lower_extremity" || pb.domain === "upper_peds";
      const isPeds = Boolean(parsed?.isPediatric) || pb.id === "pediatric-supracondylar" || (parsed?.age !== undefined && parsed.age <= 15);
      const peds = isPeds ? pb.peds : null;
      const dispTitleEn = peds ? peds.titleEn : pb.titleEn;
      const dispTitleZh = peds ? peds.titleZh : pb.titleZh;
      const rawLow = (parsed?.norm || "").toLowerCase();
      const isLac = Boolean(parsed?.isLaceration) || pb.id === "tendon-laceration";
      const mentionsNu = /nonunion|骨不連|未癒合/i.test(rawLow);
      const mentionsInf = pb.domain === "infection" || mentionsNu;
      const mentionsSk = pb.id === "msk-infection" || pb.id === "hip-infection" || /septic\\s*knee|膝關節感染|化膿性膝/i.test(rawLow);
      const implantPriority = mentionsSk || pb.id === "periprosthetic-fracture" || Boolean(parsed?.hasImplantMention);
      const secGuides = (parsed?.secIds || []).map((id) => SECONDARY.find((r) => r.id === id)).filter(Boolean);
      const multiPbs = parsed?.matchedPbs?.length >= 2 ? parsed.matchedPbs : [];

      const myoList = isCSpine ? C_MYOTOMES : TL_MYOTOMES;
      const dermList = isCSpine ? C_DERMATOMES : TL_DERMATOMES;
      const reflexList = isCSpine ? C_REFLEXES : TL_REFLEXES;
      const umnList = isCSpine ? C_UMN_SIGNS : TL_UMN_SIGNS;
      const ctxPe = getContextBedsidePe(pb, parsed?.norm || "");
      const isLowerLac = pb.id === "tendon-laceration" && /foot|ankle|achilles|knee|leg|toe|腳|足|踝|跟腱|阿基里斯|膝|小腿/i.test(rawLow) && !/hand|finger|wrist|arm|手|指|腕/i.test(rawLow);
      const isUpperLimb = !isLowerLac && (pb.domain === "upper_peds" || pb.id === "shoulder-dislocation" || pb.id === "elbow-dislocation" || (pb.id === "msk-infection" && /hand|finger|wrist|kanavel|手|指|腕/i.test(rawLow)));
      const vascOpts = isUpperLimb
        ? ["Radial 弱/無", "Ulnar 弱/無", "CRT>2s/蒼白冰冷"]
        : ["DP 弱/無", "PT 弱/無", "CRT>2s/蒼白冰冷"];
      const neuroOpts = isUpperLimb
        ? ["Axillary (肩外側麻)", "Radial (垂腕/虎口麻)", "PIN (無法伸指)", "AIN (無法比OK)", "Median (拇食中指麻)", "Ulnar (小指麻/張指弱)", "Digital (指腹麻)"]
        : ["Peroneal (垂足/足背麻)", "Tibial (足底麻/蹠屈弱)", "Femoral (股四頭肌/大腿前麻)"];
      const tendonList = isUpperLimb ? (DATA.tendonUpper || []) : (DATA.tendonLower || []);
      const needsEchoAsk = !isPeds && pb.majorEcho && (parsed?.age === undefined || parsed.age > 75 || (parsed?.echoFlags?.length || 0) > 0);
      const IMG_YT_RE = /x-?ray|ct|bohler|hawkins|vancouver|gilula|monteggia|posterior\\s*tilt|classification|imaging|radiolog/i;
      const peYts = (pb.yts || []).filter((y) => !IMG_YT_RE.test(y.t)).slice(0, 2);
      const imgYts = (pb.yts || []).filter((y) => IMG_YT_RE.test(y.t)).slice(0, 2);

      const ans = {
        implant: parsed?.hasImplantMention || pb.id === "periprosthetic-fracture" ? "yes" : "",
        impWhen: "",
        impWhere: "",
        impWho: "",
        pedsWeight: "",
        echo6m: "",
        anticoag: parsed?.noAnticoag ? "no" : "",
        anticoagName: "",
        crp: "",
        esr: "",
        // Non-spine PE (explicit Vascular + Nerve checkboxes + Tendon checklist + Adjacent X-ray checklist)
        vascOk: false,
        vascFlags: [],
        neuroOk: false,
        neuroFlags: [],
        nvNote: "",
        showTendon: isLac,
        tendonOk: false,
        tendonFlags: [],
        tendonNote: "",
        handZoneTab: "flexor", // "flexor" | "extensor"
        handZoneId: "",
        pedsContraXray: "", // "done" | "needed"
        aoPlateIdx: 0,
        adjState: {},
        wrinkle: "",
        openWound: parsed?.isOpen === true ? "yes" : parsed?.isOpen === false ? "no" : "",
        compartment: "",
        p6: [],
        a3: [],
        showCompDetail: isPeds,
        abi: "",
        aspDone: "",
        pmnRatio: "",
        synWbc: "",
        crystals: "",
        // Spine & Sacral Reflexes (UMN vs LMN), Dermatome, Myotome, Cauda Equina
        dtr: Object.fromEntries(reflexList.map((r) => [r.k, "2+"])),
        umnSigns: [],
        myo: Object.fromEntries(myoList.map((m) => [m.k, { L: 5, R: 5 }])),
        derm: Object.fromEntries(dermList.map((d) => [d.k, "正常"])),
        rectal: "",
        saddle: "",
        bcr: "",
        pvr: "",
        // Step 3 & Step 5 Classification & AO / Pediatric Salter-Harris Picker
        articular: "",
        spineCanal: "",
        spineMri: "",
        ctStatus: "",
        ctFindings: "",
        pedsPick: null, // { code, treatmentCue }
        wizBranchId: "",
        wizSub: null, // { aoCode, treatmentCue }
        lineState: {}, // { lineId: "ok" | "bad" }
        clsGrades: [],
        scoreSel: {},
        clsNote: "",
        // Step 4
        npo: parsed?.npo || "",
      };

      function inferFromLines() {
        const s = ans.lineState;
        const bad = (k) => s[k] === "bad";
        const ok = (k) => s[k] === "ok";
        if (pb.id === "acetabulum-fracture") {
          // Ly TV, Stover MD, Sims SH (CORR 2011) exact decision tree
          const ip = bad("iliopectineal");
          const is = bad("ilioischial");
          const cols = (ip ? 1 : 0) + (is ? 1 : 0);
          if (bad("spur")) return { code: "AO 62C (Both-column)", cue: "OO view Spur sign (+)＝Associated Both-Column 專屬徵象！關節面與軸向骨骼完全分離，排 CT 3D 規劃入路。" };
          if (cols === 2) {
            if (ok("ct_obturator")) {
              if (bad("post_wall")) return { code: "AO 62B1 (Transverse + Posterior wall)", cue: "雙柱線斷＋閉孔環完整＋後壁斷 → Transverse + Posterior wall（多採 Kocher-Langenbeck）。" };
              return { code: "AO 62B1 (Transverse)", cue: "雙柱線斷＋閉孔環完整＋無後壁斷 → 純 Transverse！" };
            }
            if (bad("ct_obturator")) {
              if (ok("ilium")) return { code: "AO 62B2 (T-shaped)", cue: "雙柱線斷＋閉孔環斷＋未累及髂骨翼 → T-shaped！" };
              if (bad("ilium") || bad("gull")) {
                return {
                  code: bad("gull") ? "AO 62B3 (AC-PHT / Gull sign)" : "AO 62B3 (Anterior column + Posterior hemitransverse)",
                  cue: bad("gull")
                    ? "雙柱線斷＋閉孔環斷＋累及髂骨翼（無 Spur）併老人 Gull sign → AC-PHT，評估 Fix & Replace Acute THA！"
                    : "雙柱線斷＋閉孔環斷＋累及髂骨翼＋無 Spur sign → Anterior column + Posterior hemitransverse（若有 Spur sign 則改 Both-column 62C！）。",
                };
              }
              return { code: "AO 62B2/B3/C（雙線＋閉孔環斷）", cue: "下一步看 IO/CT 是否累及「髂骨翼」：無＝T-shaped；有再看 OO Spur sign（有＝Both-column，無＝AC-PHT）！" };
            }
            if (bad("post_wall")) return { code: "AO 62B1 (Transverse + Posterior wall)", cue: "雙柱線斷＋後壁斷；再確認閉孔環是否完整（完整＝Transverse+PW）。" };
            return { code: "AO 62B / 62C（IP & IS 雙柱皆斷）", cue: "下一步查 OO/CT「坐骨支／閉孔環」是否斷裂，區分 Transverse (±PW) vs T-shaped / AC-PHT / Both-column！" };
          }
          if (cols === 1) {
            if (ok("ct_obturator")) return { code: "AO 62A3.1 (Anterior wall)", cue: "單柱線斷但閉孔環完整 → Anterior wall（前壁骨折）。" };
            if (bad("ct_obturator")) {
              if (bad("post_wall")) return { code: "AO 62A2 + 62A1 (Posterior column + Posterior wall)", cue: "單柱線斷＋閉孔環斷＋OO 後壁斷 → Posterior column + Posterior wall（Kocher-Langenbeck ORIF）。" };
              if (bad("ilium") || (ip && !is && !ok("ilium"))) return { code: "AO 62A3.2 (Anterior column)", cue: "單柱線(IP)斷＋閉孔環斷＋累及髂骨翼 → Anterior column（Stoppa / Ilioinguinal）。" };
              if (ok("ilium") || (is && !ip)) return { code: "AO 62A2 (Posterior column)", cue: "單柱線(IS)斷＋閉孔環斷＋未累及髂骨翼 → Posterior column（後側入路 ORIF）。" };
            }
            if (bad("post_wall") && is) return { code: "AO 62A2 + 62A1 (Posterior column + Posterior wall)", cue: "IS 線斷＋後壁斷 → Posterior column + Posterior wall。" };
            return ip
              ? { code: "AO 62A3 (Anterior wall / Anterior column)", cue: "僅 IP 線斷：查閉孔環（完整＝Anterior wall；斷裂＋累及髂骨翼＝Anterior column）。" }
              : { code: "AO 62A2 (Posterior column)", cue: "僅 IS 線斷：查閉孔環與 OO 後壁（併後壁＝Post col + Post wall）。" };
          }
          // cols === 0
          if (bad("post_wall")) return { code: "AO 62A1 (Posterior wall)", cue: "IP/IS 兩線完整＋OO 見後壁斷 → 最常見的 Posterior wall！排 CT 查游離碎片與缺損比例。" };
          if (ok("iliopectineal") && ok("ilioischial") && ok("post_wall")) return { code: "Nondisplaced Acetabular Fx", cue: "IP/IS 與後壁皆完整 → 無移位骨折，CT 確認無隱匿關節內碎片後多採保守。" };
        }
        if (pb.id === "pelvic-ring") {
          // WSES Pelvic Trauma Management Algorithm
          if (bad("laparotomy_flag")) {
            return {
              code: bad("hemo_unstable") ? "WSES IV + Laparotomy 紅旗！" : "WSES 腹腔／會陰穿孔紅旗 → Laparotomy!",
              cue: "FAST-E (+) / 腹膜炎 / Evisceration / 會陰破損 / Free air → 緊急 Laparotomy（± Preperitoneal Packing / TAE 栓塞）！",
            };
          }
          if (bad("hemo_unstable")) {
            return {
              code: "WSES IV（Hemodynamically Unstable Severe Pelvic Trauma）",
              cue: "立即啟動 MTP 大量輸血 → Preperitoneal Pelvic Packing (PPP) ± 暫時機械固定 (Binder/Ex-fix/C-clamp) ± REBOA ± Angioembolization (TAE) → 穩定後補 CT！",
            };
          }
          if (bad("ct_blush")) {
            return {
              code: "WSES II–III + Positive CT Blush → Angioembolization (TAE)",
              cue: "血流動力學穩定但 CT 見顯影劑外滲 (Blush +) → 暫時機械固定 ＋ 緊急 Angioembolization (TAE) → 追蹤穩定後 Definitive Fixation！",
            };
          }
          if (bad("mech_unstable")) {
            return {
              code: "WSES II–III（Mechanically Unstable: AO 61B/61C）",
              cue: "血流動力學穩定＋機械不穩 → 做 CT 確認有無 Blush ＋ 暫時機械固定 (Binder/Ex-fix)；無 Blush 則密集追蹤後 Definitive Fixation！",
            };
          }
          if (ok("hemo_unstable") && ok("mech_unstable")) {
            return {
              code: "WSES I（Minor Lesion: AO 61A / APC I / 穩定 LC I）",
              cue: "血流動力學穩定＋CT 確認機械穩定無 Blush → NOM（Non-Operative Management 保守止痛早下床）！",
            };
          }
        }
        if (pb.id === "femoral-neck") {
          if (bad("basal")) return { code: "AO 31B3 (Basicervical)", cue: "囊外生物力學近轉子間，禁單打 3 支平行釘 → SHS+抗旋轉釘或 CMN。" };
          if (bad("post_tilt_20")) return { code: "AO 31B1.2 (Garden II, Posterior tilt ≥20°)", cue: "FAITH 顯示後倒 ≥20° 內固定失敗率 >22%，高齡建議直接 Cemented Hemi。" };
          if (bad("shenton")) return { code: "AO 31B1.3 (Displaced / Garden III–IV)", cue: "<60–65y 急診復位內固定；高齡 Cemented Hemi / THA。" };
        }
        if (pb.id === "intertrochanteric") {
          if (bad("reverse_obl")) return { code: "AO 31A3 (Reverse Obliquity)", cue: "禁用 DHS！一律採 Long CMN。" };
          if (bad("lw_thin")) return { code: "AO 31A2 (Unstable, LW ≤20.5mm)", cue: "外側壁薄弱不穩，首選 CMN。" };
        }
        if (pb.id === "ankle-fracture") {
          if (bad("syndesmosis")) return { code: "AO 44C (Syndesmosis 不穩)", cue: "固定 Syndesmosis，並必補照全小腿排近端腓骨 Maisonneuve！" };
          if (bad("mcs_wide")) return { code: "AO 44B2 (MCS ≥4mm / SER IV 不穩)", cue: "Deltoid 斷裂屬不穩定踝骨折，建議 ORIF（併後踝請排 CT）。" };
        }
        if (pb.id === "distal-radius") {
          if (bad("dr_step")) return { code: "AO 2R3B/C (Intra-articular step >2mm)", cue: "建議 CT 評估關節面壓縮與 Volar lunate facet → ORIF。" };
          if (bad("dr_dorsal") || bad("dr_shorten")) return { code: "AO 2R3A3 (Unstable distal radius)", cue: "背傾 >10° 或短縮 >3mm 易再移位，評估 Volar locking plate。" };
        }
        return null;
      }

      function getScoreSummary() {
        const sc = pb.clsUi?.scorer;
        if (!sc) return null;
        const picked = Object.keys(ans.scoreSel).map((i) => ans.scoreSel[i]).filter(Boolean);
        if (!picked.length) return null;
        const total = picked.reduce((a, b) => a + b.pts, 0);
        const plan = total <= 3 ? "建議保守" : total === 4 ? "灰區(保守/手術)" : "建議手術";
        const tone = total <= 3 ? "ok" : total === 4 ? "mid" : "bad";
        return {
          total,
          plan,
          tone,
          text: \`\${sc.name.split(" ")[0]} = \${total} (\${picked.map((x) => x.label).join("+")}; \${plan})\`,
        };
      }

      function formatClsValue() {
        const parts = [];
        if (ans.pedsPick?.code) parts.push(ans.pedsPick.code);
        if (ans.wizSub?.aoCode && !parts.includes(ans.wizSub.aoCode)) parts.push(ans.wizSub.aoCode);
        for (const g of ans.clsGrades) {
          if (!parts.includes(g)) parts.push(g);
        }
        const sc = getScoreSummary();
        if (sc) parts.push(sc.text);
        if (ans.clsNote.trim()) parts.push(ans.clsNote.trim());
        return parts.join(" / ");
      }

      function formatImplantText() {
        if (ans.implant !== "yes") return "";
        const det = [
          ans.impWhen ? \`\${ans.impWhen}開\` : "",
          ans.impWhere ? \`於\${ans.impWhere}\` : "",
          ans.impWho ? \`\${ans.impWho}開\` : "",
        ].filter(Boolean).join("、");
        return det || "待補（多久以前／在哪裡／給誰開）";
      }

      const pedsVisualCards = isPeds && peds
        ? [...(peds.extraOptions || []), ...(peds.showSalterHarris ? (DATA.salterHarris || []) : [])]
        : [];

      function getPccfThumbHtml(card) {
        const code = String(card.code || "");
        let key = "";
        if (/^Salter-Harris I\\b/.test(code)) key = "sh1";
        else if (/^Salter-Harris II\\b/.test(code)) key = "sh2";
        else if (/^Salter-Harris III\\b/.test(code)) key = "sh3";
        else if (/^Salter-Harris IV\\b/.test(code)) key = "sh4";
        else if (/Tillaux/i.test(code)) key = "tillaux";
        else if (/Triplane/i.test(code)) key = "triplane";
        else if (/Torus|Greenstick/i.test(code)) key = "torus";
        else if (/Complete/i.test(code)) key = "complete";
        const iconObj = key && DATA.pccfIcons?.[key];
        const uri = iconObj && DATA.aoPlateImgs?.[iconObj.file];
        if (uri) return \`<img class="pccf-img" src="\${uri}" alt="\${esc(card.code)}" />\`;
        return \`<div class="ao-pic-svg">\${card.thumbSvg}</div>\`;
      }

      function renderOfficialAoPlateHtml() {
        const plates = pb.aoPlates || [];
        if (!plates.length) return "";
        const idx = Math.min(ans.aoPlateIdx || 0, plates.length - 1);
        const cur = plates[idx];
        const uri = DATA.aoPlateImgs?.[cur.file];
        if (!uri) return "";
        const tabs = plates.length > 1
          ? \`<div class="ao-plate-tabs">\${plates.map((p, i) => \`<button type="button" class="ao-plate-tab \${i === idx ? "on" : ""}" data-ao-tab="\${i}">\${esc(p.label.replace(/^AO\\/OTA\\s*/i, ""))}</button>\`).join("")}</div>\`
          : "";
        return \`
          <div class="ao-plate-box">
            <div class="cls-hdr">
              <span class="cls-hdr-title">📘 官方 AO/OTA 2018 圖譜（點擊全螢幕放大對照）</span>
              <span style="font-size:10.5px;color:var(--muted);font-weight:700;">\${cur.page ? "Compendium p." + cur.page : "臨床決策樹"}</span>
            </div>
            \${tabs}
            <img class="ao-plate-img" src="\${uri}" alt="\${esc(cur.label)}" data-zoom-plate="\${esc(cur.file)}" data-zoom-title="\${esc(cur.label)}" />
            <div style="font-size:11px;color:var(--muted);font-weight:700;">🔍 \${esc(cur.label)}（點圖放大查看每型細節）</div>
          </div>
        \`;
      }

      function renderClsPickerHtml() {
        const wiz = pb.aoWiz;
        const ui = pb.clsUi || { groups: [{ system: "AO/OTA", grades: pb.rep.opts }] };
        const pickedVal = formatClsValue();
        const inferred = inferFromLines();
        const aoPlateHtml = renderOfficialAoPlateHtml();

        // 0. Pediatric & Salter-Harris I–V Visual Picture Grid (Official AO/OTA 2018 PCCF cropped icons!)
        let pedsPickerHtml = "";
        if (isPeds && peds && pedsVisualCards.length) {
          const pCue = ans.pedsPick ? \`
            <div class="wiz-cue">
              <div>✅ 已定級（小兒）：\${esc(ans.pedsPick.code)}</div>
              <div style="font-weight:600;margin-top:2px;">處置方向：\${esc(ans.pedsPick.treatmentCue)}</div>
            </div>
          \` : "";
          pedsPickerHtml = \`
            <div class="cls-picker" style="border-color:#2563eb;">
              <div class="cls-hdr">
                <span class="cls-hdr-title">👶 小兒型態 &amp; Salter-Harris 生長板看圖點選（AO PCCF 官方圖）</span>
                \${ans.pedsPick ? \`<span class="cls-picked">\${esc(ans.pedsPick.code.slice(0, 22))}</span>\` : ""}
              </div>
              <div style="font-size:11.5px;color:var(--muted);line-height:1.45;">\${esc(peds.remodelingRule)}</div>
              <div class="ao-grid-2">
                \${pedsVisualCards.map((c, ci) => {
                  const on = ans.pedsPick && ans.pedsPick.code === c.code;
                  return \`
                    <button type="button" class="ao-pic-card sub \${on ? "on" : ""}" data-peds-i="\${ci}">
                      \${getPccfThumbHtml(c)}
                      <div class="ao-pic-title">\${esc(c.label)}</div>
                      <div class="ao-pic-desc">\${esc(c.sublabel)}</div>
                    </button>
                  \`;
                }).join("")}
              </div>
              \${pCue}
              <div class="btn-row">
                <a href="\${esc(peds.aoPedsUrl)}" target="_blank" rel="noopener" class="btn blue" style="font-size:11.5px;padding:5px 8px;">AO Pediatric Trauma 圖譜</a>
                <a href="https://www.orthobullets.com/pediatrics/4006/salter-harris-classification" target="_blank" rel="noopener" class="btn" style="font-size:11.5px;padding:5px 8px;">OrthoBullets Salter-Harris</a>
                <a href="https://radiopaedia.org/articles/salter-harris-classification" target="_blank" rel="noopener" class="btn" style="font-size:11.5px;padding:5px 8px;">Radiopaedia SH 實片</a>
              </div>
            </div>
          \`;
        }

        // 1. Radiographic / CT Line Checklist & Real External Reference Image Galleries (NT$0!)
        let lineGuideHtml = "";
        if (wiz && (wiz.ctOrXrayGuide?.length || wiz.lineChecks?.length || wiz.refGalleries?.length)) {
          const guides = (wiz.ctOrXrayGuide || []).map((g) => \`<div>• \${esc(g)}</div>\`).join("");
          const checks = (wiz.lineChecks || []).map((lc) => {
            const st = ans.lineState[lc.id] || "";
            const okLabel = pb.id === "pelvic-ring" ? "穩定/陰性" : "完整/無";
            return \`
              <div class="qa-row" style="border-top:1px dashed var(--border);padding-top:5px;">
                <div><div style="font-size:12px;font-weight:800;">\${esc(lc.label)}</div><div style="font-size:11px;color:var(--muted);">\${esc(lc.detail)}</div></div>
                <div class="yn-group">
                  <button type="button" class="yn-btn \${st === "ok" ? "ok" : ""}" data-line-k="\${esc(lc.id)}" data-line-v="ok">\${okLabel}</button>
                  <button type="button" class="yn-btn \${st === "bad" ? "bad" : ""}" data-line-k="\${esc(lc.id)}" data-line-v="bad">\${esc(lc.abnormalLabel)}</button>
                </div>
              </div>
            \`;
          }).join("");
          const refBtns = (wiz.refGalleries || []).map((r) => \`<a href="\${esc(r.url)}" target="_blank" rel="noopener" class="btn blue" style="font-size:11.5px;padding:5px 8px;">參考實片：\${esc(r.label)}</a>\`).join("");
          const inferHtml = inferred ? \`
            <div class="infer-box">
              <div>🎯 依決策樹推論：\${esc(inferred.code)}</div>
              <div style="font-weight:600;">\${esc(inferred.cue)}</div>
              <button type="button" class="btn primary" style="padding:5px 9px;font-size:11.5px;" data-apply-infer="1">套用此推論到分級與 VS 回報</button>
            </div>
          \` : "";

          lineGuideHtml = \`
            <div class="wiz-box">
              <div class="cls-hdr-title">\${esc(wiz.guideTitle)}</div>
              \${guides ? \`<div class="wiz-guide">\${guides}</div>\` : ""}
              \${refBtns ? \`<div class="btn-row">\${refBtns}</div>\` : ""}
              \${checks}
              \${inferHtml}
            </div>
          \`;
        }

        // 2. AO Surgery Reference-Style Visual Picture Picker Grid (Step 1 大類看圖挑 -> Step 2 細項看圖挑)
        let wizardHtml = "";
        if (wiz && wiz.branches?.length) {
          const activeBr = wiz.branches.find((b) => b.id === ans.wizBranchId) || (wiz.branches.length === 1 ? wiz.branches[0] : null);
          const step1Html = wiz.branches.length > 1 ? \`
            <div class="cls-sys">\${esc(wiz.step1Prompt)}（看哪張圖最像）</div>
            <div class="ao-grid-2">
              \${wiz.branches.map((b) => \`
                <button type="button" class="ao-pic-card \${activeBr && activeBr.id === b.id ? "on" : ""}" data-wiz-br="\${esc(b.id)}">
                  \${b.thumbSvg ? \`<div class="ao-pic-svg">\${b.thumbSvg}</div>\` : ""}
                  <div class="ao-pic-title">\${esc(b.label)}</div>
                  <div class="ao-pic-desc">\${esc(b.desc)}</div>
                </button>
              \`).join("")}
            </div>
          \` : "";

          const step2Html = activeBr ? \`
            <div class="cls-sys" style="margin-top:4px;">\${esc(activeBr.step2Prompt)}（點選最像的骨折圖）</div>
            <div class="ao-grid-2">
              \${activeBr.subOptions.map((o, oi) => {
                const on = ans.wizSub && ans.wizSub.aoCode === o.aoCode;
                return \`
                  <button type="button" class="ao-pic-card sub \${on ? "on" : ""}" data-wiz-sub="\${esc(activeBr.id)}:\${oi}">
                    \${o.thumbSvg ? \`<div class="ao-pic-svg">\${o.thumbSvg}</div>\` : ""}
                    <div class="ao-pic-title">\${esc(o.aoCode)}</div>
                    <div class="ao-pic-desc">\${esc(o.label)}</div>
                  </button>
                \`;
              }).join("")}
            </div>
          \` : "";

          const cueHtml = ans.wizSub ? \`
            <div class="wiz-cue">
              <div>✅ 已定級：\${esc(ans.wizSub.aoCode)}</div>
              <div style="font-weight:600;margin-top:2px;">處置方向：\${esc(ans.wizSub.treatmentCue)}</div>
            </div>
          \` : "";

          wizardHtml = \`
            <div class="cls-picker">
              <div class="cls-hdr">
                <span class="cls-hdr-title">\${isPeds ? "AO/OTA 補充對照（小兒優先用上方 Salter-Harris）" : "AO/OTA 看圖點選分級（仿 AO Surgery Reference）"}</span>
                \${pickedVal ? \`<span class="cls-picked">已選：\${esc(pickedVal.slice(0, 26))}\${pickedVal.length > 26 ? "…" : ""}</span>\` : ""}
              </div>
              \${step1Html}
              \${step2Html}
              \${cueHtml}
            </div>
          \`;
        }

        // 3. Spine SLIC / TLICS interactive scorer (if applicable) + optional supplement
        let scorerHtml = "";
        if (ui.scorer) {
          const sc = ui.scorer;
          const sum = getScoreSummary();
          const rows = sc.criteria.map((c, ci) => {
            const cur = ans.scoreSel[ci];
            const opts = c.options.map((o, oi) => {
              const on = cur && cur.label === o.label;
              return \`<button type="button" class="cls-pill \${on ? "on" : ""}" data-sc-c="\${ci}" data-sc-o="\${oi}">\${esc(o.label)}</button>\`;
            }).join("");
            return \`<div class="cls-score-row"><div class="cls-sys">\${esc(c.label)}</div><div class="cls-pills">\${opts}</div></div>\`;
          }).join("");
          scorerHtml = \`
            <div class="cls-score-box">
              <div class="cls-hdr"><span class="cls-hdr-title">\${esc(sc.name)} 計分</span><span style="font-size:11px;color:var(--muted);">\${esc(sc.thresholds)}</span></div>
              \${rows}
              \${sum ? \`<div class="cls-score-tot \${sum.tone}">\${esc(sum.text)}</div>\` : ""}
            </div>
          \`;
        }

        return \`
          \${pedsPickerHtml}
          \${aoPlateHtml}
          \${lineGuideHtml}
          \${wizardHtml}
          \${scorerHtml}
          <input type="text" class="mini-inp" data-inp="clsNote" value="\${esc(ans.clsNote)}" placeholder="補充細項分級（選填，自動併入 VS 回報）" />
        \`;
      }

      function renderTxAndSplintHtml() {
        const nonOpList = isPeds && peds ? peds.nonOpIndications : (pb.tx?.nonOp || []);
        const opList = isPeds && peds ? peds.opIndications : (pb.tx?.op || []);
        const splintKey = (isLac || pb.id === "tendon-laceration") && isUpperLimb
          ? "dorsal_blocking"
          : (isPeds && peds ? peds.splintId : pb.tx?.splintId) || "";
        const splint = splintKey ? DATA.splints?.[splintKey] : null;

        const txHtml = (nonOpList.length || opList.length) ? \`
          <div class="tx-box">
            <div style="font-weight:800;color:var(--primary);font-size:12.5px;">⚖️ 治療適應症（\${isPeds ? "小兒標準" : "手術 vs 保守石膏/副木"}）</div>
            \${nonOpList.length ? \`
              <div class="tx-nonop">
                <div style="font-weight:800;">🟢 保守治療／石膏副木適應症</div>
                \${nonOpList.map((x) => \`<div>• \${esc(x)}</div>\`).join("")}
              </div>
            \` : ""}
            \${opList.length ? \`
              <div class="tx-op">
                <div style="font-weight:800;">🔴 手術適應症 (ORIF / CRPP / IMN / 急診清創)</div>
                \${opList.map((x) => \`<div>• \${esc(x)}</div>\`).join("")}
              </div>
            \` : ""}
            \${pb.tx?.immobilizationNote && !isPeds ? \`<div style="font-size:11.5px;color:var(--muted);font-weight:700;">💡 急診固定重點：\${esc(pb.tx.immobilizationNote)}</div>\` : ""}
          </div>
        \` : "";

        const splintHtml = splint ? \`
          <div class="splint-box">
            <div style="font-weight:800;color:#0284c7;font-size:13px;">🩹 石膏／副木實作指引：\${esc(splint.nameZh)}</div>
            \${splint.photoDataUri ? \`
              <img class="splint-photo" src="\${splint.photoDataUri}" alt="\${esc(splint.nameEn)}" data-zoom-splint="\${esc(splint.id)}" />
              <div class="splint-cap">📸 \${esc(splint.photoCaption || "點擊照片全螢幕放大")}（點圖可放大）</div>
            \` : (splint.fallbackSvg ? \`<div class="svg-box" data-zoom-splint="\${esc(splint.id)}">\${splint.fallbackSvg}</div>\` : "")}
            <div><strong>關鍵姿勢角度：</strong>\${esc(splint.position)}</div>
            <div><strong>材料與層數：</strong>\${esc(splint.materials)}</div>
            <div style="display:flex;flex-direction:column;gap:3px;">
              <strong>實作步驟：</strong>
              \${splint.steps.map((st) => \`<div>\${esc(st)}</div>\`).join("")}
            </div>
            <div class="warn-box" style="font-weight:600;font-size:11.5px;">
              <strong>⚠️ 常見失誤與併發症陷阱：</strong><br>
              \${splint.pitfalls.map((pf) => \`• \${esc(pf)}\`).join("<br>")}
            </div>
            <div class="btn-row">
              <a href="\${esc(splint.videoUrl)}" target="_blank" rel="noopener" class="btn yt" style="flex:1;">▶️ \${esc(splint.videoTitle)}</a>
              \${splint.articleUrl ? \`<a href="\${esc(splint.articleUrl)}" target="_blank" rel="noopener" class="btn blue" style="flex:1;">AAFP / AO 圖文指引</a>\` : ""}
            </div>
          </div>
        \` : "";

        return txHtml + splintHtml;
      }

      function syncCardToReport() {
        document.getElementById("fImplant").value = formatImplantText();

        if (ans.anticoag === "no") document.getElementById("fMeds").value = "無抗凝血";
        else if (ans.anticoag === "yes") document.getElementById("fMeds").value = ans.anticoagName ? \`抗凝血：\${ans.anticoagName}\` : "有抗凝血（待補藥名/最後時間）";

        if (!isPeds && pb.majorEcho && ans.echo6m) {
          document.getElementById("fEcho").value =
            ans.echo6m === "有" ? "有半年內心超"
            : ans.echo6m === "無/安排中" ? "半年內心超安排中"
            : "";
        }
        if (ans.openWound === "yes") document.getElementById("fOpen").value = "open";
        else if (ans.openWound === "no") document.getElementById("fOpen").value = "closed";
        document.getElementById("fClassCustom").value = formatClsValue();
        if (ans.npo) document.getElementById("fNpo").value = ans.npo;

        const peOut = [];
        const getDtrSummary = () => {
          const hyper = reflexList.filter((r) => ans.dtr[r.k] === "3–4+ (UMN)").map((r) => r.k);
          const hypo = reflexList.filter((r) => ans.dtr[r.k] === "0–1+ (LMN)").map((r) => r.k);
          const hasUmn = hyper.length > 0 || ans.umnSigns.length > 0;
          const hasLmn = hypo.length > 0;
          const bits = [];
          if (hyper.length) bits.push(\`DTR 亢進 3–4+：\${hyper.join("、")}\`);
          if (ans.umnSigns.length) bits.push(\`UMN 病態反射：\${ans.umnSigns.join("、")}\`);
          if (hypo.length) bits.push(\`DTR 減弱 0–1+：\${hypo.join("、")}\`);
          return { hyper, hypo, hasUmn, hasLmn, bits };
        };
        if (isSpine) {
          const dtrS = getDtrSummary();
          if (dtrS.hasUmn) {
            peOut.push(\`疑 Myelopathy (UMN)（\${dtrS.bits.join("；")}）\`);
          } else if (dtrS.hasLmn) {
            peOut.push(\`偏向 Radiculopathy (LMN)（\${dtrS.bits.join("；")}）\`);
          } else {
            peOut.push("DTR 均 2+、無 UMN 病態反射");
          }

          const abDerm = dermList.filter((d) => ans.derm[d.k] !== "正常").map((d) => \`\${d.k}(\${ans.derm[d.k]})\`);
          peOut.push(abDerm.length ? \`Dermatome 異常：\${abDerm.join("、")}\` : \`Dermatome 均正常\`);

          const weakMyo = [];
          for (const m of myoList) {
            const v = ans.myo[m.k];
            if (v.L !== 5 || v.R !== 5) weakMyo.push(\`\${m.k}(L:\${v.L}/R:\${v.R})\`);
          }
          peOut.push(weakMyo.length ? \`Myotome 異常：\${weakMyo.join("、")}\` : \`Myotome (\${myoList[0].k}–\${myoList[myoList.length - 1].k}) 均 5/5\`);

          if (ans.rectal === "lax") peOut.push("Rectal tone lax 鬆弛");
          else if (ans.rectal === "intact") peOut.push("Rectal tone intact");
          if (ans.saddle === "impaired") peOut.push("Saddle 麻木減退");
          else if (ans.saddle === "intact") peOut.push("Saddle intact");
          if (ans.bcr === "neg") peOut.push("BCR (-) 休克");
          else if (ans.bcr === "pos") peOut.push("BCR (+)");
          if (ans.pvr) peOut.push(\`PVR \${ans.pvr} mL\`);
          const imgBits = [];
          if (ans.spineCanal === "yes") imgBits.push(\`CT 已排（\${ans.ctFindings.trim() || "____ findings"}）\`);
          if (ans.spineMri === "ordered") imgBits.push(\`MRI 已排（\${ans.ctFindings.trim() || "____ findings"}）\`);
          document.getElementById("fCtFindings").value = imgBits.join("、");
        } else {
          const allZones = [...(DATA.handFlexorZones || []), ...(DATA.handExtensorZones || [])];
          const pickedZone = ans.handZoneId ? allZones.find((z) => z.id === ans.handZoneId) : null;
          if (pickedZone) {
            peOut.push(\`切割傷區位 \${pickedZone.zone}（對應肌腱：\${pickedZone.tendons}）\`);
          }
          if (ans.tendonFlags.length) {
            peOut.push(\`肌腱檢查異常（\${ans.tendonFlags.join("、")}\${ans.tendonNote ? "；" + ans.tendonNote : ""}）\`);
          } else if (ans.tendonOk) {
            peOut.push("逐條肌腱檢查均正常 (Tendon intact)");
          }
          const nvAb = [...ans.vascFlags, ...ans.neuroFlags];
          if (nvAb.length) {
            peOut.push(\`神經血管異常（\${nvAb.join("、")}\${ans.nvNote ? "；" + ans.nvNote : ""}）\`);
          } else if (ans.vascOk && ans.neuroOk) {
            peOut.push("無神經血管異常 (NV intact)");
          } else {
            if (ans.vascOk) peOut.push(isUpperLimb ? "Radial 脈搏正常" : "DP/PT 脈搏正常");
            if (ans.neuroOk) peOut.push("遠端神經功能正常");
          }
          if (pb.id === "pelvic-ring") {
            const dtrS = getDtrSummary();
            if (dtrS.bits.length) peOut.push(dtrS.bits.join("；"));
            const abDerm = dermList.filter((d) => ans.derm[d.k] !== "正常").map((d) => \`\${d.k}(\${ans.derm[d.k]})\`);
            if (abDerm.length) peOut.push(\`Dermatome 異常：\${abDerm.join("、")}\`);
            const weakMyo = [];
            for (const m of myoList) {
              const v = ans.myo[m.k];
              if (v.L !== 5 || v.R !== 5) weakMyo.push(\`\${m.k}(L:\${v.L}/R:\${v.R})\`);
            }
            if (weakMyo.length) peOut.push(\`L2–S1 Myotome 異常：\${weakMyo.join("、")}\`);
            if (ans.rectal === "lax") peOut.push("Rectal tone lax 鬆弛");
            else if (ans.rectal === "intact") peOut.push("Rectal tone intact");
            if (ans.saddle === "impaired") peOut.push("Saddle 麻木減退");
            else if (ans.saddle === "intact") peOut.push("Saddle intact");
            if (ans.bcr === "neg") peOut.push("BCR (-) 休克");
            else if (ans.bcr === "pos") peOut.push("BCR (+)");
            if (ans.pvr) peOut.push(\`PVR \${ans.pvr} mL\`);
          }
          if (ans.wrinkle === "neg") peOut.push("局部腫脹明顯 (Wrinkle sign -)");
          else if (ans.wrinkle === "pos") peOut.push("Wrinkle sign (+)");
          if (ans.compartment === "tense" || ans.p6.length || ans.a3.length) {
            const signs = [...ans.p6, ...ans.a3];
            peOut.push(\`疑似 compartment syndrome\${signs.length ? "（" + signs.join("/") + "）" : ""}\`);
          } else if (ans.compartment === "soft") {
            peOut.push("Compartment soft");
          }
          if (ans.abi) peOut.push(\`ABI = \${ans.abi}\`);
          if (ans.aspDone === "yes") {
            const synEval = evalSynovialFluid(ans.synWbc, ans.pmnRatio, ans.implant === "yes");
            peOut.push(\`關節液 WBC \${ans.synWbc || "?"} / PMN \${ans.pmnRatio || "?"}%\${ans.crystals ? " / Crystals: " + ans.crystals : ""}\${synEval && synEval.tone !== "ok" ? "（" + synEval.txt.split("—")[0].trim() + "）" : ""}\`);
          } else if (ans.aspDone === "no") {
            peOut.push("尚未抽關節液");
          }
          const adjNotes = [];
          (pb.adj || []).slice(0, 3).forEach((txt, idx) => {
            const st = ans.adjState[idx];
            if (!st) return;
            const what = cleanMd(txt).split(/[：（(]/)[0].trim();
            adjNotes.push(st === "ok" ? \`已補照\${what}無骨折\` : \`\${what}合併傷\`);
          });
          if (adjNotes.length) peOut.push(adjNotes.join("、"));
          if (isPeds && ans.pedsContraXray === "done") peOut.push("已加照對側正常 X-ray 比較");
          else if (isPeds && ans.pedsContraXray === "needed") peOut.push("待補照對側正常 X-ray 比較");
          if (ans.pedsWeight) peOut.push(\`體重 \${ans.pedsWeight} kg\`);
          if (ans.ctStatus === "ordered") {
            document.getElementById("fCtFindings").value = \`CT 已排（\${ans.ctFindings.trim() || "____ findings"}）\`;
          } else if (ans.articular === "yes") {
            document.getElementById("fCtFindings").value = "牽涉關節面，擬排 CT";
          } else {
            document.getElementById("fCtFindings").value = "";
          }
        }
        if (ans.crp || ans.esr) peOut.push(\`CRP \${ans.crp || "?"} / ESR \${ans.esr || "?"}\`);

        document.getElementById("fPe").value = peOut.join("\\n");
        buildReport();
      }

      function draw() {
        const labels = [
          isPeds ? "1.小兒初評" : "1.Implant/底子",
          isLac ? "2.Tendon/PE/NV" : "2.PE/6P/神經",
          isSpine ? "3.CT/MRI/AO" : (isPeds ? "3.SH生長板/X-ray" : "3.X-ray/AO分級"),
          "4.NPO/一段回報",
          "5.治療適應症/石膏",
        ];
        const pills = labels.map((l, i) => \`<button type="button" class="step-pill \${step === i + 1 ? "on" : ""}" data-s="\${i + 1}">\${l}</button>\`).join("");
        const cardSide = pb.domain === "spine" ? "" : (parsed?.pbSides?.[pb.id] ?? parsed?.side ?? "");
        const sidePrefix = cardSide ? cardSide + " " : "";
        let hdr = "", body = "";

        const traumaBannerHtml = (parsed?.isTraumaTeam || multiPbs.length >= 2) ? \`
          <div class="trauma-bar" style="margin-bottom:6px;">
            <div style="font-weight:800;">🚨 Trauma Team / 多重骨折模式（ATLS → 骨盆止血 → 開放/ABI/6P → DCO）</div>
            \${multiPbs.length >= 2 ? \`
              <div style="font-size:11.5px;opacity:0.9;">偵測多部位骨折（點選切換卡片，回報自動合併全部）：</div>
              <div class="trauma-chips">\${multiPbs.map((mp) => {
                const ms = mp.domain === "spine" ? "" : (parsed?.pbSides?.[mp.id] || "");
                return \`<button type="button" class="trauma-chip \${mp.id === pb.id ? "on" : ""}" data-sw-pb="\${esc(mp.id)}">\${esc((ms ? ms + " " : "") + mp.short)}</button>\`;
              }).join("")}</div>
            \` : \`<div style="font-size:11.5px;opacity:0.9;">追 Lactate / Base deficit / Coagulopathy；休克酸中毒先 Ex-fix 損傷控制，意識不清維持 C-collar。</div>\`}
          </div>
        \` : "";

        if (step === 1) {
          hdr = \`<div class="card-hdr s1"><div class="card-kicker">STEP 1 / 5 • \${isPeds ? "👶 小兒骨折模式（已自動切換，非成人標準！）" : "Implant 與術前底子"}</div><div class="card-title">\${esc(sidePrefix + dispTitleEn)}</div><div class="card-sub">\${esc(dispTitleZh)}</div></div>\`;
          const implantBlock = \`
            <div class="\${implantPriority ? "imp-box" : "qa-box"}">
              <div class="qa-row">
                <span class="qa-lbl" style="\${implantPriority ? "color:var(--danger);" : ""}">\${implantPriority ? "優先確認：有無 Implant（人工關節/鋼板/釘）？" : "患部有無舊 Implant？"}</span>
                <div class="yn-group">
                  <button type="button" class="yn-btn \${ans.implant === "no" ? "ok" : ""}" data-set="implant" data-v="no">無</button>
                  <button type="button" class="yn-btn \${ans.implant === "yes" ? "bad" : ""}" data-set="implant" data-v="yes">有 Implant</button>
                </div>
              </div>
              \${ans.implant === "yes" ? \`
                <div style="font-size:11.5px;font-weight:700;color:var(--danger);">有 Implant 必問三題（自動寫入回報最前段）：</div>
                <input type="text" class="mini-inp" data-inp="impWhen" value="\${esc(ans.impWhen)}" placeholder="1. 多久以前開的？（例：3年前 / 2週前）" />
                <div class="grid-2">
                  <input type="text" class="mini-inp" data-inp="impWhere" value="\${esc(ans.impWhere)}" placeholder="2. 在哪裡開？（本院/外院）" />
                  <input type="text" class="mini-inp" data-inp="impWho" value="\${esc(ans.impWho)}" placeholder="3. 給哪位醫師開？" />
                </div>
              \` : ""}
            </div>
          \`;
          const pedsStep1Block = (isPeds && peds) ? \`
            <div class="peds-banner">
              <div>\${esc(peds.alertBanner)}</div>
              <div style="font-weight:600;">📏 重塑參考：\${esc(peds.remodelingRule)}</div>
            </div>
            <div class="qa-box">
              <div class="qa-row">
                <span class="qa-lbl">小兒體重 (kg，算止痛/鎮靜劑量)</span>
                <input type="text" class="mini-inp mini-inp-sm" data-inp="pedsWeight" value="\${esc(ans.pedsWeight)}" placeholder="如 18" />
              </div>
              <div style="font-size:11.5px;color:var(--muted);">• 必問藥物過敏史、破傷風疫苗史；若 &lt;2 歲或機轉不吻合，提高 NAI（兒虐）警覺並視需排 Skeletal survey。</div>
            </div>
          \` : "";
          const lacStep1Banner = isLac ? \`
            <div class="alert-box">🔪 切割傷必檢警訊：請在 STEP 2 逐條確認肌腱（FDP/FDS/FPL/Extensor 或 Achilles/EHL/TA）＋麻醉前測 2-PD 神經感覺！急診出血禁盲夾！</div>
          \` : "";
          body = \`
            \${pedsStep1Block}
            \${lacStep1Banner}
            \${implantPriority ? implantBlock : ""}
            \${!isPeds ? \`<div class="alert-box">\${esc(cleanMd(pb.urgencyNote))}</div>\` : ""}
            \${!implantPriority && !isPeds ? implantBlock : ""}
            \${!isPeds ? (pb.majorEcho ? \`
              \${parsed?.echoFlags?.length ? \`<div class="alert-box">\${esc(parsed.echoFlags.join("；"))}</div>\` : ""}
              <div class="qa-box">
                \${needsEchoAsk ? \`
                  <div class="qa-row">
                    <span class="qa-lbl">&gt; 75y / 心臟紅旗：半年內心超 (TTE)</span>
                    <div class="yn-group">
                      <button type="button" class="yn-btn \${ans.echo6m === "有" ? "ok" : ""}" data-set="echo6m" data-v="有">有</button>
                      <button type="button" class="yn-btn \${ans.echo6m === "無/安排中" ? "bad" : ""}" data-set="echo6m" data-v="無/安排中">無/安排中</button>
                      <button type="button" class="yn-btn \${ans.echo6m === "免" ? "mid" : ""}" data-set="echo6m" data-v="免">不需</button>
                    </div>
                  </div>
                \` : \`<div style="font-size:11.5px;color:var(--muted);font-weight:700;">≤75y 且無心臟紅旗：免常規術前心超</div>\`}
                <div class="qa-row">
                  <span class="qa-lbl">抗凝血／抗血小板藥？</span>
                  <div class="yn-group">
                    <button type="button" class="yn-btn \${ans.anticoag === "no" ? "ok" : ""}" data-set="anticoag" data-v="no">無</button>
                    <button type="button" class="yn-btn \${ans.anticoag === "yes" ? "bad" : ""}" data-set="anticoag" data-v="yes">有</button>
                  </div>
                </div>
                \${ans.anticoag === "yes" ? \`<input type="text" class="mini-inp" data-inp="anticoagName" value="\${esc(ans.anticoagName)}" placeholder="填藥名與最後服藥時間（如 Eliquis 昨早）" />\` : ""}
              </div>
              \${needsEchoAsk ? \`<div style="font-size:12px;color:var(--muted);">\${esc(cleanMd(pb.echo))}</div>\` : ""}
            \` : \`
              <div class="qa-box">
                <div style="font-size:11.5px;color:var(--muted);font-weight:700;">非脊椎／髖骨盆／大長骨：免常規 75y 心超篩檢</div>
                <div class="qa-row">
                  <span class="qa-lbl">抗凝血／抗血小板藥？</span>
                  <div class="yn-group">
                    <button type="button" class="yn-btn \${ans.anticoag === "no" ? "ok" : ""}" data-set="anticoag" data-v="no">無</button>
                    <button type="button" class="yn-btn \${ans.anticoag === "yes" ? "bad" : ""}" data-set="anticoag" data-v="yes">有</button>
                  </div>
                </div>
                \${ans.anticoag === "yes" ? \`<input type="text" class="mini-inp" data-inp="anticoagName" value="\${esc(ans.anticoagName)}" placeholder="填藥名與最後服藥時間" />\` : ""}
              </div>
            \`) : ""}
            \${mentionsInf ? \`
              <div class="qa-box">
                <div class="qa-lbl" style="color:var(--danger);">感染／Nonunion 必抽 CRP &amp; ESR</div>
                <div class="grid-2">
                  <input type="text" class="mini-inp" data-inp="crp" value="\${esc(ans.crp)}" placeholder="CRP 數值" />
                  <input type="text" class="mini-inp" data-inp="esr" value="\${esc(ans.esr)}" placeholder="ESR 數值" />
                </div>
              </div>
            \` : ""}
          \`;
        } else if (step === 2) {
          hdr = \`<div class="card-hdr s2"><div class="card-kicker">STEP 2 / 5 • \${isSpine ? "脊椎 1.Reflex (UMN/LMN) → 2.Dermatome → 3.Myotome → 馬尾" : (ans.showTendon ? "切割傷手部 Zone 動態圖解・肌腱檢查・NV・6P/3A" : "此部位專屬床邊 PE・高風險神經・6P/3A")}</div><div class="card-title">\${isSpine ? "先測 Reflex 區別 Myelopathy(UMN) vs Radiculopathy(LMN)" : "直接看要測什麼與原因（勾選自動寫入 VS 回報）"}</div></div>\`;
          const renderSpineNeuroGridHtml = () => {
            const dtrRows = reflexList.map((r) => {
              const st = ans.dtr[r.k] || "2+";
              const cls = st === "2+" ? "s5" : st.includes("LMN") ? "sw" : "s0";
              return \`<div class="neuro-row"><span class="neuro-lvl">\${esc(r.lbl)}</span><button type="button" class="score-btn \${cls}" data-dtr="\${esc(r.k)}">\${esc(st)}</button></div>\`;
            }).join("");
            const hasHyper = reflexList.some((r) => ans.dtr[r.k] === "3–4+ (UMN)");
            const hasHypo = reflexList.some((r) => ans.dtr[r.k] === "0–1+ (LMN)");
            const hasUmn = hasHyper || ans.umnSigns.length > 0;
            const hasCauda = ans.rectal === "lax" || ans.saddle === "impaired" || (Number(ans.pvr) >= 200);
            const hasFocal = myoList.some((m) => ans.myo[m.k].L < 5 || ans.myo[m.k].R < 5) || dermList.some((d) => ans.derm[d.k] !== "正常");
            const patternBadge = hasCauda
              ? \`<div class="umn-badge bad">🚨 馬尾症候群 (Cauda Equina) 紅旗！立即安排急診 Spine MRI ＋ 急診減壓！</div>\`
              : hasUmn
                ? \`<div class="umn-badge bad">🚨 偵測 UMN 長束徵象 → 高度懷疑 Myelopathy（脊髓病變／壓迫）！優先安排 Spine MRI 評估減壓！</div>\`
                : (hasHypo || hasFocal)
                  ? \`<div class="umn-badge mid">⚡ LMN / 節段徵象 → 偏向 Radiculopathy（神經根壓迫：單節無力＋麻痛＋對應 DTR↓）；若雙側近端對稱無力＋感覺正常則鑑別 Myopathy。</div>\`
                  : \`<div class="umn-badge ok">✅ 鑑別口訣：Myelopathy (UMN)＝DTR↑(3–4+)＋Hoffmann/Babinski/Clonus(+)｜Radiculopathy (LMN)＝DTR↓(0–1+)＋單節麻痛無力｜Myopathy＝近端對稱無力＋感覺正常</div>\`;

            const dermRows = dermList.map((d) => {
              const st = ans.derm[d.k];
              const cls = st === "正常" ? "s5" : st === "減退" ? "sw" : "s0";
              return \`<div class="neuro-row"><span class="neuro-lvl">\${esc(d.lbl)}</span><button type="button" class="score-btn \${cls}" data-derm="\${d.k}">\${esc(st)}</button></div>\`;
            }).join("");
            const myoRows = myoList.map((m) => {
              const v = ans.myo[m.k];
              const clsL = v.L === 5 ? "s5" : v.L >= 3 ? "sw" : "s0";
              const clsR = v.R === 5 ? "s5" : v.R >= 3 ? "sw" : "s0";
              return \`<div class="neuro-row"><span class="neuro-lvl">\${esc(m.lbl)}</span><div class="yn-group"><button type="button" class="score-btn \${clsL}" data-myo="\${m.k}" data-sd="L">L:\${v.L}/5</button><button type="button" class="score-btn \${clsR}" data-myo="\${m.k}" data-sd="R">R:\${v.R}/5</button></div></div>\`;
            }).join("");
            return \`
              <div class="neuro-sec">
                <div class="neuro-hdr"><span class="neuro-title">1️⃣ Reflex 深部反射（點按切換 2+ → 0–1+ LMN → 3–4+ UMN）</span><button type="button" class="yn-btn ok" data-dtr-all="1">全 2+</button></div>
                <div class="neuro-grid">\${dtrRows}</div>
                <div class="cls-sys" style="margin-top:4px;color:var(--danger);">UMN 病態反射（陽性即高度懷疑 Myelopathy！）</div>
                <div class="p6-pills">
                  \${umnList.map((u) => \`<button type="button" class="nv-pill \${ans.umnSigns.includes(u) ? "bad" : ""}" data-umn="\${esc(u)}">\${esc(u)}</button>\`).join("")}
                </div>
                \${patternBadge}
              </div>
              <div class="neuro-sec">
                <div class="neuro-hdr"><span class="neuro-title">2️⃣ Dermatome 感覺（點按切換 正常→減退→喪失）</span><button type="button" class="yn-btn ok" data-derm-all="1">全正常</button></div>
                <div class="neuro-grid">\${dermRows}</div>
              </div>
              <div class="neuro-sec">
                <div class="neuro-hdr"><span class="neuro-title">3️⃣ Myotome 肌力（點按切換 5→4→3→2→1→0）</span><button type="button" class="yn-btn ok" data-myo-all="5">全 5/5</button></div>
                <div class="neuro-grid">\${myoRows}</div>
              </div>
              <div class="qa-box">
                <div class="qa-row"><span class="qa-lbl">Rectal tone</span><div class="yn-group"><button type="button" class="yn-btn \${ans.rectal === "intact" ? "ok" : ""}" data-set="rectal" data-v="intact">Intact</button><button type="button" class="yn-btn \${ans.rectal === "lax" ? "bad" : ""}" data-set="rectal" data-v="lax">Lax 鬆弛</button></div></div>
                <div class="qa-row"><span class="qa-lbl">Saddle sensation</span><div class="yn-group"><button type="button" class="yn-btn \${ans.saddle === "intact" ? "ok" : ""}" data-set="saddle" data-v="intact">Intact</button><button type="button" class="yn-btn \${ans.saddle === "impaired" ? "bad" : ""}" data-set="saddle" data-v="impaired">麻木減退</button></div></div>
                <div class="qa-row"><span class="qa-lbl">BCR 球海綿體反射</span><div class="yn-group"><button type="button" class="yn-btn \${ans.bcr === "pos" ? "ok" : ""}" data-set="bcr" data-v="pos">(+)</button><button type="button" class="yn-btn \${ans.bcr === "neg" ? "bad" : ""}" data-set="bcr" data-v="neg">(-) 休克</button></div></div>
                <div class="qa-row"><span class="qa-lbl">膀胱餘尿 PVR (mL)</span><input type="text" class="mini-inp mini-inp-sm" data-inp="pvr" value="\${esc(ans.pvr)}" placeholder="如 80" /></div>
              </div>
            \`;
          };
          if (isSpine) {
            body = \`
              \${renderSpineNeuroGridHtml()}
              \${peYts.length ? \`<div class="btn-row">\${peYts.map((y) => \`<a href="\${esc(y.u)}" target="_blank" rel="noopener" class="btn yt">示範影片：\${esc(y.t)}</a>\`).join("")}</div>\` : ""}
            \`;
          } else {
            const specialTestHtml = (ctxPe.specialTests || []).map((t) => \`
              <div class="pe-test-box">
                <div class="pe-test-name">🩺 \${esc(t.name)}</div>
                <div><strong>怎麼測：</strong>\${esc(t.howTo)}</div>
                <div><strong>陽性意義：</strong>\${esc(t.positiveMeaning)}</div>
              </div>
            \`).join("");
            const nerveHtml = ctxPe.highRiskNerves.length
              ? ctxPe.highRiskNerves.map((n) => \`
                  <div class="nerve-box">
                    <div class="nerve-name">⚡ 高風險神經：\${esc(n.nerve)}</div>
                    <div><strong>為何必測：</strong>\${esc(cleanMd(n.why || n.clinicalCue))}</div>
                    <div><strong>動作：</strong>\${esc(cleanMd(n.motor))}</div>
                    <div><strong>感覺：</strong>\${esc(cleanMd(n.sensory))}</div>
                  </div>
                \`).join("")
              : (ctxPe.baselineNvNote ? \`<div class="nerve-box"><div class="nerve-name">✅ 遠端 NV 基線</div><div>\${esc(ctxPe.baselineNvNote)}</div></div>\` : "");
            const synEval = evalSynovialFluid(ans.synWbc, ans.pmnRatio, ans.implant === "yes");
            const showComp = ans.compartment === "tense" || ans.showCompDetail || ans.p6.length > 0 || ans.a3.length > 0;
            const compPillsHtml = showComp ? \`
              <div class="p6-box">
                <div style="font-size:11.5px;font-weight:800;color:var(--warn);">Compartment Syndrome：\${isPeds ? "小兒 3A（比 6P 更早！）＋ 成人 6P" : "成人 6P（小兒請改看 3A）"}</div>
                \${isPeds ? \`
                  <div class="cls-sys">小兒 3A</div>
                  <div class="p6-pills">\${A3_LIST.map((x) => \`<button type="button" class="p6-pill \${ans.a3.includes(x.k) ? "on" : ""}" data-a3="\${esc(x.k)}">\${esc(x.lbl)}</button>\`).join("")}</div>
                \` : ""}
                <div class="cls-sys">成人 6P</div>
                <div class="p6-pills">\${P6_LIST.map((x) => \`<button type="button" class="p6-pill \${ans.p6.includes(x.k) ? "on" : ""}" data-p6="\${esc(x.k)}">\${esc(x.lbl)}</button>\`).join("")}</div>
                \${!isPeds ? \`
                  <div class="cls-sys">小兒 3A（若病患為兒童）</div>
                  <div class="p6-pills">\${A3_LIST.map((x) => \`<button type="button" class="p6-pill \${ans.a3.includes(x.k) ? "on" : ""}" data-a3="\${esc(x.k)}">\${esc(x.lbl)}</button>\`).join("")}</div>
                \` : ""}
              </div>
            \` : "";

            const renderHandZoneMapSvg = (tab, activeId) => {
              const handOutline = \`<path d="M52,135 L32,102 C28,95 36,88 43,94 L62,112 L62,52 C62,45 73,45 73,52 L75,92 L80,32 C80,25 91,25 91,32 L92,90 L98,38 C98,31 109,31 109,38 L109,94 L115,58 C115,51 126,51 126,58 L125,132 L120,168 L58,168 Z" fill="#1e293b" stroke="#94a3b8" stroke-width="1.8"/>\`;
              if (tab === "flexor") {
                const b = (id, y, h, lbl, sub, col) => {
                  const on = activeId === id;
                  return \`<g class="z-band \${on ? "on" : ""}" data-zone-id="\${id}"><rect x="58" y="\${y}" width="72" height="\${h}" rx="4" fill="\${col}" fill-opacity="\${on ? "0.75" : "0.28"}" stroke="\${col}" stroke-width="\${on ? "2.4" : "1.2"}"/><text x="136" y="\${y + h/2 + 3.5}" font-family="system-ui,sans-serif" font-size="9.5" font-weight="800" fill="\${on ? "#fde047" : "#e2e8f0"}">\${lbl}</text><text x="205" y="\${y + h/2 + 3.5}" font-family="system-ui,sans-serif" font-size="8.5" fill="#94a3b8">\${sub}</text></g>\`;
                };
                const onT = activeId === "flex_t";
                return \`<div class="zone-svg-wrap"><svg viewBox="0 0 320 178" xmlns="http://www.w3.org/2000/svg">\${handOutline}
                  \${b("flex_1", 24, 24, "Zone I", "僅 FDP (DIP)", "#38bdf8")}
                  \${b("flex_2", 50, 36, "Zone II", "FDS+FDP (No Man's Land!)", "#ef4444")}
                  \${b("flex_3", 88, 28, "Zone III", "掌心 FDS+FDP+掌弓", "#f59e0b")}
                  \${b("flex_4", 118, 22, "Zone IV", "腕隧道 9腱+Median N", "#a855f7")}
                  \${b("flex_5", 142, 26, "Zone V", "Spaghetti Wrist!", "#ec4899")}
                  <g class="z-band \${onT ? "on" : ""}" data-zone-id="flex_t"><ellipse cx="44" cy="108" rx="15" ry="20" fill="#10b981" fill-opacity="\${onT ? "0.75" : "0.3"}" stroke="#10b981" stroke-width="\${onT ? "2.4" : "1.2"}"/><text x="14" y="138" font-family="system-ui,sans-serif" font-size="8.5" font-weight="800" fill="\${onT ? "#fde047" : "#34d399"}">T1–T5 (FPL)</text></g>
                  <text x="136" y="15" font-family="system-ui,sans-serif" font-size="9" font-weight="800" fill="#38bdf8">👆 直接點選色帶或下方按鈕定位 Zone</text>
                </svg></div>\`;
              } else {
                const b = (id, y, h, lbl, sub, col) => {
                  const on = activeId === id;
                  return \`<g class="z-band \${on ? "on" : ""}" data-zone-id="\${id}"><rect x="58" y="\${y}" width="72" height="\${h}" rx="3" fill="\${col}" fill-opacity="\${on ? "0.75" : "0.28"}" stroke="\${col}" stroke-width="\${on ? "2.4" : "1.1"}"/><text x="136" y="\${y + h/2 + 3}" font-family="system-ui,sans-serif" font-size="8.8" font-weight="800" fill="\${on ? "#fde047" : "#e2e8f0"}">\${lbl}</text><text x="200" y="\${y + h/2 + 3}" font-family="system-ui,sans-serif" font-size="8" fill="#94a3b8">\${sub}</text></g>\`;
                };
                return \`<div class="zone-svg-wrap"><svg viewBox="0 0 320 182" xmlns="http://www.w3.org/2000/svg">\${handOutline}
                  \${b("ext_1", 24, 15, "Zone I (DIP)", "Mallet finger", "#38bdf8")}
                  \${b("ext_2", 40, 15, "Zone II (中節)", "Lateral bands", "#64748b")}
                  \${b("ext_3", 56, 16, "Zone III (PIP)", "Central slip (Boutonnière)", "#ef4444")}
                  \${b("ext_4", 73, 16, "Zone IV (近節)", "Extensor hood", "#64748b")}
                  \${b("ext_5", 90, 18, "Zone V (MCP)", "Fight bite! Open joint", "#f97316")}
                  \${b("ext_6", 109, 20, "Zone VI (手背)", "EDC + Juncturae 代償!", "#eab308")}
                  \${b("ext_7", 130, 19, "Zone VII (腕)", "6 腔室 (3:EPL)", "#a855f7")}
                  \${b("ext_8", 150, 22, "Zone VIII (臂)", "伸肌群 + PIN/SRN", "#14b8a6")}
                  <text x="136" y="15" font-family="system-ui,sans-serif" font-size="9" font-weight="800" fill="#fbbf24">👆 背側口訣：單數＝關節，雙數＝骨幹</text>
                </svg></div>\`;
              }
            };

            const renderTendonAnimSvg = (id) => {
              if (id === "cascade") {
                return \`<div class="tendon-anim-wrap"><svg viewBox="0 0 300 72" xmlns="http://www.w3.org/2000/svg">
                  <text x="8" y="14" font-family="system-ui,sans-serif" font-size="9.5" font-weight="800" fill="#34d399">正常 Cascade（漸進微彎）</text>
                  <path d="M22,56 Q44,30 68,38 M34,58 Q58,28 84,40 M46,60 Q72,26 98,42" fill="none" stroke="#34d399" stroke-width="5" stroke-linecap="round"/>
                  <text x="152" y="14" font-family="system-ui,sans-serif" font-size="9.5" font-weight="800" fill="#f87171">🚨 異常：單指躺平＝屈肌腱全斷！</text>
                  <path d="M166,56 Q188,30 212,38 M178,58 Q202,28 228,40" fill="none" stroke="#94a3b8" stroke-width="4.5" stroke-linecap="round"/>
                  <line class="anim-blink" x1="192" y1="60" x2="274" y2="54" stroke="#ef4444" stroke-width="6.5" stroke-linecap="round"/>
                </svg></div>\`;
              }
              if (id === "fdp") {
                return \`<div class="tendon-anim-wrap"><svg viewBox="0 0 300 72" xmlns="http://www.w3.org/2000/svg">
                  <text x="8" y="13" font-family="system-ui,sans-serif" font-size="9.5" font-weight="800" fill="#38bdf8">動態示範：壓住中節(PIP) → 單獨彎末節 DIP (FDP)</text>
                  <line x1="20" y1="36" x2="92" y2="36" stroke="#cbd5e1" stroke-width="11" stroke-linecap="round"/>
                  <line x1="94" y1="36" x2="152" y2="36" stroke="#cbd5e1" stroke-width="10" stroke-linecap="round"/>
                  <rect x="108" y="18" width="26" height="11" rx="4" fill="#fbbf24"/><text x="121" y="26.5" text-anchor="middle" font-size="8" font-weight="800" fill="#0f172a">固定</text>
                  <g class="anim-fdp"><line x1="154" y1="36" x2="196" y2="36" stroke="#22d3ee" stroke-width="9" stroke-linecap="round"/><circle cx="154" cy="36" r="4" fill="#fbbf24"/></g>
                  <text x="210" y="42" font-size="9" font-weight="700" fill="#22d3ee">DIP 主動彎曲</text>
                </svg></div>\`;
              }
              if (id === "fds") {
                return \`<div class="tendon-anim-wrap"><svg viewBox="0 0 300 72" xmlns="http://www.w3.org/2000/svg">
                  <text x="8" y="13" font-family="system-ui,sans-serif" font-size="9.5" font-weight="800" fill="#a78bfa">動態示範：壓平其餘三指鎖死 FDP → 單獨彎 PIP (FDS)</text>
                  <line x1="20" y1="54" x2="168" y2="54" stroke="#64748b" stroke-width="7" stroke-linecap="round"/>
                  <rect x="92" y="42" width="52" height="11" rx="4" fill="#fbbf24"/><text x="118" y="50.5" text-anchor="middle" font-size="7.8" font-weight="800" fill="#0f172a">壓平他指</text>
                  <line x1="20" y1="30" x2="92" y2="30" stroke="#cbd5e1" stroke-width="10" stroke-linecap="round"/>
                  <g class="anim-fds"><line x1="94" y1="30" x2="152" y2="30" stroke="#a78bfa" stroke-width="9" stroke-linecap="round"/><line x1="154" y1="30" x2="188" y2="30" stroke="#94a3b8" stroke-width="7" stroke-linecap="round"/><circle cx="94" cy="30" r="4" fill="#fbbf24"/></g>
                  <text x="200" y="38" font-size="9" font-weight="700" fill="#c4b5fd">PIP 彎・DIP 鬆</text>
                </svg></div>\`;
              }
              if (id === "fpl") {
                return \`<div class="tendon-anim-wrap"><svg viewBox="0 0 300 68" xmlns="http://www.w3.org/2000/svg">
                  <text x="8" y="13" font-family="system-ui,sans-serif" font-size="9.5" font-weight="800" fill="#34d399">動態示範：固定拇指 MCP → 單獨彎拇指末節 IP (FPL)</text>
                  <line x1="26" y1="36" x2="108" y2="36" stroke="#cbd5e1" stroke-width="13" stroke-linecap="round"/>
                  <rect x="74" y="18" width="28" height="11" rx="4" fill="#fbbf24"/><text x="88" y="26.5" text-anchor="middle" font-size="8" font-weight="800" fill="#0f172a">固定</text>
                  <g class="anim-fpl"><line x1="110" y1="36" x2="158" y2="36" stroke="#34d399" stroke-width="11" stroke-linecap="round"/><circle cx="110" cy="36" r="4.5" fill="#fbbf24"/></g>
                  <text x="176" y="42" font-size="9" font-weight="700" fill="#34d399">拇指 IP 主動彎曲</text>
                </svg></div>\`;
              }
              if (id === "extensor") {
                return \`<div class="tendon-anim-wrap"><svg viewBox="0 0 300 72" xmlns="http://www.w3.org/2000/svg">
                  <text x="8" y="13" font-family="system-ui,sans-serif" font-size="9.5" font-weight="800" fill="#fbbf24">動態示範：手掌平貼桌面 → 拇指上抬 (EPL Retropulsion)</text>
                  <line x1="12" y1="58" x2="288" y2="58" stroke="#475569" stroke-width="3"/>
                  <rect x="24" y="44" width="96" height="12" rx="5" fill="#cbd5e1"/>
                  <g class="anim-epl"><line x1="118" y1="50" x2="176" y2="50" stroke="#fbbf24" stroke-width="10" stroke-linecap="round"/><circle cx="118" cy="50" r="4" fill="#ef4444"/></g>
                  <text x="186" y="40" font-size="9" font-weight="700" fill="#fde047">↑ 抬離桌面＋抗阻</text>
                </svg></div>\`;
              }
              if (id === "wrist_spaghetti") {
                return \`<div class="tendon-anim-wrap"><svg viewBox="0 0 300 72" xmlns="http://www.w3.org/2000/svg">
                  <text x="8" y="13" font-family="system-ui,sans-serif" font-size="9.5" font-weight="800" fill="#f472b6">🚨 腕掌側切面 (Zone V)：動脈・雙神經・多條肌腱緊鄰！</text>
                  <rect x="20" y="22" width="160" height="40" rx="16" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5"/>
                  <circle class="anim-blink" cx="44" cy="42" r="7" fill="#ef4444"/><text x="44" y="59" text-anchor="middle" font-size="7.5" fill="#fca5a5">Radial A</text>
                  <circle class="anim-blink" cx="156" cy="42" r="7" fill="#ef4444"/><text x="156" y="59" text-anchor="middle" font-size="7.5" fill="#fca5a5">Ulnar A</text>
                  <circle class="anim-blink" cx="96" cy="34" r="7" fill="#facc15"/><text x="96" y="52" text-anchor="middle" font-size="7.5" fill="#fef08a">Median N</text>
                  <circle class="anim-blink" cx="136" cy="36" r="6" fill="#facc15"/><text x="136" y="52" text-anchor="middle" font-size="7.5" fill="#fef08a">Ulnar N</text>
                  <text x="192" y="37" font-size="8.8" font-weight="800" fill="#f87171">禁盲夾止血！</text>
                  <text x="192" y="52" font-size="8.5" fill="#e2e8f0">必做 Allen test</text>
                </svg></div>\`;
              }
              if (id === "partial_openjoint") {
                return \`<div class="tendon-anim-wrap"><svg viewBox="0 0 300 72" xmlns="http://www.w3.org/2000/svg">
                  <text x="8" y="13" font-family="system-ui,sans-serif" font-size="9.5" font-weight="800" fill="#fb923c">動態示範：Saline Load Test（遠離傷口打食鹽水看是否漏出）</text>
                  <rect x="64" y="34" width="60" height="20" rx="6" fill="#334155" stroke="#94a3b8"/>
                  <line x1="126" y1="32" x2="146" y2="32" stroke="#ef4444" stroke-width="3"/>
                  <line x1="26" y1="22" x2="72" y2="40" stroke="#38bdf8" stroke-width="3"/>
                  <circle class="anim-drop" cx="136" cy="36" r="4" fill="#38bdf8"/>
                  <text x="160" y="38" font-size="9" font-weight="800" fill="#38bdf8">食鹽水從傷口漏出</text>
                  <text x="160" y="52" font-size="8.5" font-weight="700" fill="#f87171">＝ Open Joint (禁縫合!)</text>
                </svg></div>\`;
              }
              return "";
            };

            const handZones = ans.handZoneTab === "extensor" ? (DATA.handExtensorZones || []) : (DATA.handFlexorZones || []);
            const allHandZones = [...(DATA.handFlexorZones || []), ...(DATA.handExtensorZones || [])];
            const activeZone = ans.handZoneId ? allHandZones.find((z) => z.id === ans.handZoneId) : null;
            const handZonePickerHtml = isUpperLimb ? \`
              <div class="zone-box">
                <div style="font-weight:800;color:var(--danger);font-size:12px;">✋ 手部切割傷 Zone 定位（先選掌側 Flexor 或背側 Extensor，點手部色帶或按鈕！）</div>
                <div class="ao-plate-tabs">
                  <button type="button" class="ao-plate-tab \${ans.handZoneTab === "flexor" ? "on" : ""}" data-zone-tab="flexor">掌側 Flexor (Zone I–V / 拇指)</button>
                  <button type="button" class="ao-plate-tab \${ans.handZoneTab === "extensor" ? "on" : ""}" data-zone-tab="extensor">背側 Extensor (Zone I–VIII)</button>
                </div>
                \${renderHandZoneMapSvg(ans.handZoneTab, ans.handZoneId)}
                <div class="p6-pills">
                  \${handZones.map((z) => \`<button type="button" class="nv-pill \${ans.handZoneId === z.id ? "bad" : ""}" data-zone-id="\${esc(z.id)}">\${esc(z.zone)}</button>\`).join("")}
                </div>
                \${activeZone ? \`
                  <div class="zone-detail">
                    <div><strong>📍 解剖位置：</strong>\${esc(activeZone.landmark)}</div>
                    <div><strong>🎯 對應必查肌腱：</strong>\${esc(activeZone.tendons)}</div>
                    <div><strong>⚠️ 臨床陷阱：</strong>\${esc(activeZone.trap)}</div>
                  </div>
                \` : \`<div style="font-size:11px;color:var(--muted);">口訣：背側 Extensor 單數＝關節 (I DIP / III PIP / V MCP / VII 腕)，雙數＝骨幹；掌側 Zone II＝No Man's Land (FDS+FDP 同鞘)！</div>\`}
              </div>
            \` : "";

            const tendonChecklistHtml = ans.showTendon ? \`
              <div class="tendon-box">
                <div style="font-weight:800;color:var(--danger);font-size:12.5px;">🔪 切割傷必查肌腱清單（\${isUpperLimb ? "上肢／手／腕" : "下肢／膝／踝／足背"}）</div>
                \${handZonePickerHtml}
                \${tendonList.map((t) => \`
                  <div class="tendon-item">
                    <div style="font-weight:800;color:var(--text);">• \${esc(t.name)}</div>
                    <div style="font-size:11.5px;color:var(--muted);">\${esc(t.howTo)}</div>
                    \${renderTendonAnimSvg(t.id)}
                  </div>
                \`).join("")}
                <div class="cls-sys" style="color:var(--danger);">直接勾選肌腱檢查結果（自動帶入 VS 回報）：</div>
                <div class="p6-pills">
                  <button type="button" class="nv-pill \${ans.tendonOk ? "ok" : ""}" data-tendon="__OK__">✓ 肌腱逐條檢查均正常</button>
                  \${tendonList.map((t) => \`<button type="button" class="nv-pill \${ans.tendonFlags.includes(t.abnormalFlag) ? "bad" : ""}" data-tendon="\${esc(t.abnormalFlag)}">\${esc(t.abnormalFlag)}</button>\`).join("")}
                </div>
                \${ans.tendonFlags.length ? \`<input type="text" class="mini-inp" data-inp="tendonNote" value="\${esc(ans.tendonNote)}" placeholder="補充哪一指／傷口細節（例：食指掌側割傷）" />\` : ""}
                <div style="font-size:11.5px;color:var(--danger);font-weight:700;line-height:1.45;">
                  \${(DATA.tendonPearls || []).slice(0, 3).map((p) => \`<div>\${esc(p)}</div>\`).join("")}
                </div>
                <div class="btn-row">
                  <a href="https://www.youtube.com/watch?v=fns_fpSF_ys" target="_blank" rel="noopener" class="btn yt" style="font-size:11.5px;padding:5px 8px;">▶️ FDP / FDS 肌腱查法</a>
                  <a href="https://www.youtube.com/watch?v=imPQve7ZL3o" target="_blank" rel="noopener" class="btn blue" style="font-size:11.5px;padding:5px 8px;">▶️ 創傷手部肌腱與神經檢查</a>
                </div>
              </div>
            \` : "";

            const pedsContraBoxHtml = isPeds ? \`
              <div class="peds-banner">
                <div class="qa-row">
                  <span>📸 小兒必提醒：加照「對側正常 X-ray」作比較（辨別生長板／骨化中心）</span>
                  <div class="yn-group">
                    <button type="button" class="yn-btn \${ans.pedsContraXray === "done" ? "ok" : ""}" data-peds-contra="done">已照正常比較</button>
                    <button type="button" class="yn-btn \${ans.pedsContraXray === "needed" ? "mid" : ""}" data-peds-contra="needed">待補對側</button>
                  </div>
                </div>
              </div>
            \` : "";

            const synTableHtml = mentionsSk ? \`
              <div class="qa-box">
                <div class="qa-lbl" style="color:var(--blue);">Inflammatory vs Non-inflammatory vs Septic / PJI 鑑別</div>
                <table class="syn-tbl">
                  <thead><tr><th>分類</th><th>WBC (/µL)</th><th>PMN</th><th>關鍵處置</th></tr></thead>
                  <tbody>
                    <tr><td><strong>Non-inflammatory</strong><br>(OA / 創傷)</td><td>200–2,000</td><td>&lt;25%</td><td>清澈淡黃；保守止痛</td></tr>
                    <tr><td><strong>Inflammatory / Crystal</strong><br>(RA / Gout / CPPD)</td><td>2,000–50,000</td><td>50–75%</td><td>必看 Crystals（痛風可與 Septic 並存！）</td></tr>
                    <tr><td><strong>Native Septic</strong></td><td><strong>&gt;50,000</strong></td><td><strong>&gt;75–90%</strong></td><td>膿濁；急診清創 + IV Abx</td></tr>
                    <tr><td><strong>PJI (有 Implant)</strong></td><td>Acute &gt;10k<br>Chronic &gt;3k</td><td>&gt;90%<br>&gt;80%</td><td>切點更低！追原手術史</td></tr>
                  </tbody>
                </table>
              </div>
            \` : "";

            const nvChecklistHtml = \`
              <div class="nv-box">
                <div style="font-size:12px;font-weight:800;color:var(--primary);">神經血管檢查（直接勾選，自動帶入 VS 回報）</div>
                <div class="cls-sys">1. 遠端脈搏／循環 (Vascular)</div>
                <div class="p6-pills">
                  <button type="button" class="nv-pill \${ans.vascOk ? "ok" : ""}" data-vasc="__OK__">✓ \${isUpperLimb ? "Radial 脈搏正常" : "DP/PT 脈搏正常"}</button>
                  \${vascOpts.map((o) => \`<button type="button" class="nv-pill \${ans.vascFlags.includes(o) ? "bad" : ""}" data-vasc="\${esc(o)}">\${esc(o)}</button>\`).join("")}
                </div>
                <div class="cls-sys">2. 遠端神經感覺運動 (Neuro)</div>
                <div class="p6-pills">
                  <button type="button" class="nv-pill \${ans.neuroOk ? "ok" : ""}" data-neuro="__OK__">✓ 神經均正常</button>
                  \${neuroOpts.map((o) => \`<button type="button" class="nv-pill \${ans.neuroFlags.includes(o) ? "bad" : ""}" data-neuro="\${esc(o)}">\${esc(o)}</button>\`).join("")}
                </div>
                \${(ans.vascFlags.length || ans.neuroFlags.length) ? \`<input type="text" class="mini-inp" data-inp="nvNote" value="\${esc(ans.nvNote)}" placeholder="補充神經血管細節（選填，如：腳背麻但可微動）" />\` : ""}
              </div>
            \`;

            const adjItems = (pb.adj || []).slice(0, 3).map((txt, idx) => {
              const cleaned = cleanMd(txt);
              const splitM = cleaned.match(/^([^：（(]+)[：:](.+)$/) || cleaned.match(/^([^（(]+)[（(](.+)[）)]$/);
              const what = splitM ? splitM[1].trim() : cleaned;
              const why = splitM ? splitM[2].trim() : "";
              const st = ans.adjState[idx] || "";
              return \`
                <div class="adj-item">
                  <div style="flex:1;min-width:0;">
                    <div style="font-size:12.5px;font-weight:800;color:#92400e;">• 補照：\${esc(what)}</div>
                    \${why ? \`<div style="font-size:11.5px;color:#78350f;line-height:1.4;">原因：\${esc(why)}</div>\` : ""}
                  </div>
                  <div class="yn-group">
                    <button type="button" class="yn-btn \${st === "ok" ? "ok" : ""}" data-adj-i="\${idx}" data-adj-v="ok">已照正常</button>
                    <button type="button" class="yn-btn \${st === "fx" ? "bad" : ""}" data-adj-i="\${idx}" data-adj-v="fx">有合併傷</button>
                  </div>
                </div>
              \`;
            }).join("");

            const adjBoxHtml = (adjItems || secGuides.length) ? \`
              <div class="adj-box">
                <div style="font-size:12.5px;font-weight:800;color:#b45309;">🩻 必補照鄰近關節 X-ray（防漏伴隨傷！）</div>
                \${adjItems}
                \${secGuides.map((g) => \`<div style="font-size:12px;font-weight:700;color:var(--danger);">⚠️ 另痛部位【\${esc(g.labelZh)}】必補照：\${esc(g.xray)}</div>\`).join("")}
              </div>
            \` : "";

            body = \`
              \${tendonChecklistHtml}
              \${specialTestHtml}
              \${nerveHtml}
              \${pb.id === "pelvic-ring" ? renderSpineNeuroGridHtml() : ""}
              \${nvChecklistHtml}
              <div class="qa-box">
                \${ctxPe.showWrinkleSign ? \`<div class="qa-row"><span class="qa-lbl">Wrinkle sign（腫脹）</span><div class="yn-group"><button type="button" class="yn-btn \${ans.wrinkle === "pos" ? "ok" : ""}" data-set="wrinkle" data-v="pos">(+) 輕腫</button><button type="button" class="yn-btn \${ans.wrinkle === "neg" ? "bad" : ""}" data-set="wrinkle" data-v="neg">(-) 腫脹明顯</button></div></div>\` : ""}
                <div class="qa-row">
                  <span class="qa-lbl">開放／切割傷？</span>
                  <div class="yn-group">
                    <button type="button" class="yn-btn \${ans.openWound === "no" ? "ok" : ""}" data-set="openWound" data-v="no">No 閉鎖</button>
                    <button type="button" class="yn-btn \${ans.openWound === "yes" ? "bad" : ""}" data-set="openWound" data-v="yes">Yes 開放</button>
                    <button type="button" class="yn-btn \${ans.showTendon ? "bad" : ""}" data-toggle-tendon="1">🔪 查 Tendon</button>
                  </div>
                </div>
                <div class="qa-row">
                  <span class="qa-lbl">Compartment 腔室？</span>
                  <div class="yn-group">
                    <button type="button" class="yn-btn \${ans.compartment === "soft" ? "ok" : ""}" data-set="compartment" data-v="soft">Soft</button>
                    <button type="button" class="yn-btn \${ans.compartment === "tense" ? "bad" : ""}" data-set="compartment" data-v="tense">緊繃</button>
                    <button type="button" class="yn-btn \${showComp ? "mid" : ""}" data-toggle-p6="1">6P/3A</button>
                  </div>
                </div>
                \${compPillsHtml}
                \${(pb.id === "knee-dislocation" || pb.id === "tibial-plateau" || pb.id === "distal-femur") ? \`<div class="qa-row"><span class="qa-lbl">ABI 數值（&lt;0.9 立即 CTA）</span><input type="text" class="mini-inp mini-inp-sm" data-inp="abi" value="\${esc(ans.abi)}" placeholder="如 1.0" /></div>\` : ""}
                \${mentionsSk ? \`
                  <div class="qa-row"><span class="qa-lbl" style="color:var(--danger);">關節液抽吸？</span><div class="yn-group"><button type="button" class="yn-btn \${ans.aspDone === "yes" ? "ok" : ""}" data-set="aspDone" data-v="yes">已抽</button><button type="button" class="yn-btn \${ans.aspDone === "no" ? "bad" : ""}" data-set="aspDone" data-v="no">還沒抽</button></div></div>
                  \${ans.aspDone === "yes" ? \`
                    <div class="grid-2"><input type="text" class="mini-inp" data-inp="synWbc" value="\${esc(ans.synWbc)}" placeholder="WBC (如 42000)" /><input type="text" class="mini-inp" data-inp="pmnRatio" value="\${esc(ans.pmnRatio)}" placeholder="PMN % (如 92)" /></div>
                    <input type="text" class="mini-inp" data-inp="crystals" value="\${esc(ans.crystals)}" placeholder="Crystals / Gram stain（例：MSU(-)/CPPD(-)）" />
                    \${synEval ? \`<div class="syn-badge \${synEval.tone}">\${esc(synEval.txt)}</div>\` : ""}
                  \` : ""}
                \` : ""}
              </div>
              \${synTableHtml}
              \${pedsContraBoxHtml}
              \${adjBoxHtml}
              \${peYts.length ? \`<div class="btn-row">\${peYts.map((y) => \`<a href="\${esc(y.u)}" target="_blank" rel="noopener" class="btn yt">示範影片：\${esc(y.t)}</a>\`).join("")}</div>\` : ""}
            \`;
          }
        } else if (step === 3) {
          hdr = \`<div class="card-hdr s3"><div class="card-kicker">STEP 3 / 5 • \${isSpine ? "脊椎 CT/MRI 與 AO Spine 分級" : (isPeds ? "👶 小兒 Salter-Harris 生長板・對側比較・CT" : "X-ray 線條・CT・官方 AO/OTA 2018 分級")}</div><div class="card-title">\${isSpine ? "中柱/椎管 CT・PLC MRI &amp; AO Spine / TLICS / SLIC" : (isPeds ? "先加照對側比較・看 AO PCCF 官方圖定型" : "對照官方 AO/OTA 2018 圖譜分級 &amp; CT 安排")}</div></div>\`;
          const pedsImgHtml = (isPeds && peds?.keyImagingTips?.length) ? \`
            <div class="peds-banner">
              <div class="qa-row">
                <span>📸 小兒必提醒：加照「對側正常 X-ray」作比較</span>
                <div class="yn-group">
                  <button type="button" class="yn-btn \${ans.pedsContraXray === "done" ? "ok" : ""}" data-peds-contra="done">已照正常比較</button>
                  <button type="button" class="yn-btn \${ans.pedsContraXray === "needed" ? "mid" : ""}" data-peds-contra="needed">待補對側</button>
                </div>
              </div>
              <div>👶 小兒影像必看重點</div>
              \${peds.keyImagingTips.map((t) => \`<div style="font-weight:600;">• \${esc(t)}</div>\`).join("")}
            </div>
          \` : "";
          body = \`
            \${pedsImgHtml}
            <div class="svg-box" data-zoom="xray">\${pb.xraySvg}</div>
            \${isSpine ? \`
              <div class="qa-box">
                <div class="qa-row"><span class="qa-lbl">中柱受累／椎管壓迫 (Retropulsion)？</span><div class="yn-group"><button type="button" class="yn-btn \${ans.spineCanal === "yes" ? "bad" : ""}" data-set="spineCanal" data-v="yes">Yes（薄切 CT）</button><button type="button" class="yn-btn \${ans.spineCanal === "no" ? "ok" : ""}" data-set="spineCanal" data-v="no">No</button></div></div>
                <div class="qa-row"><span class="qa-lbl">疑 PLC 斷裂／脊髓壓迫？</span><div class="yn-group"><button type="button" class="yn-btn \${ans.spineMri === "ordered" ? "mid" : ""}" data-set="spineMri" data-v="ordered">已排 MRI</button><button type="button" class="yn-btn \${ans.spineMri === "none" ? "ok" : ""}" data-set="spineMri" data-v="none">暫不需</button></div></div>
                \${(ans.spineCanal === "yes" || ans.spineMri === "ordered") ? \`<input type="text" class="mini-inp" data-inp="ctFindings" value="\${esc(ans.ctFindings)}" placeholder="填 CT/MRI findings（留空自動帶入 ____ findings）" />\` : ""}
              </div>
            \` : \`
              <div class="qa-box">
                <div class="qa-row"><span class="qa-lbl">\${isPeds ? "牽涉生長板／關節面 (SH III/IV)？" : "牽涉關節面？"}</span><div class="yn-group"><button type="button" class="yn-btn \${ans.articular === "yes" ? "mid" : ""}" data-set="articular" data-v="yes">Yes（建議 CT）</button><button type="button" class="yn-btn \${ans.articular === "no" ? "ok" : ""}" data-set="articular" data-v="no">No</button></div></div>
                <div class="qa-row"><span class="qa-lbl">CT 安排？</span><div class="yn-group"><button type="button" class="yn-btn \${ans.ctStatus === "ordered" ? "ok" : ""}" data-set="ctStatus" data-v="ordered">已排 CT</button><button type="button" class="yn-btn \${ans.ctStatus === "none" ? "mid" : ""}" data-set="ctStatus" data-v="none">不需要</button></div></div>
                \${ans.ctStatus === "ordered" ? \`<input type="text" class="mini-inp" data-inp="ctFindings" value="\${esc(ans.ctFindings)}" placeholder="填 CT findings（留空自動帶入 ____ findings）" />\` : ""}
              </div>
            \`}
            \${renderClsPickerHtml()}
            <div class="warn-box">\${esc(cleanMd(pb.ct[0] || "視穩定度安排 CT/MRI"))}</div>
            <button type="button" class="btn full" data-zoom="xray">全螢幕放大 X-ray 圖</button>
            \${imgYts.length ? \`<div class="btn-row">\${imgYts.map((y) => \`<a href="\${esc(y.u)}" target="_blank" rel="noopener" class="btn yt">影像教學：\${esc(y.t)}</a>\`).join("")}</div>\` : ""}
          \`;
        } else if (step === 4) {
          hdr = \`<div class="card-hdr s4"><div class="card-kicker">STEP 4 / 5 • NPO 與一段式 VS 回報</div><div class="card-title">異常優先・單段精簡・一鍵複製</div></div>\`;
          body = \`
            <div class="qa-box">
              <div class="qa-row"><span class="qa-lbl">NPO 時間</span><input type="text" class="mini-inp" style="max-width:200px;" data-inp="npo" value="\${esc(ans.npo)}" placeholder="例：since 18:00" /></div>
              \${isPeds ? \`
                <div style="font-size:12px;color:#1d4ed8;font-weight:700;">👶 小兒 NPO 規則：清液 2h / 母乳 4h / 配方奶與固體 6h｜急診鎮靜常用 Ketamine 0.75–2 mg/kg IV 或 Bier block 3.33 mg/kg（不需 NPO）。</div>
              \` : \`
                <div style="font-size:12px;color:var(--muted);">基本術前抽血（CBC、PT/APTT、Biochem、EKG、CXR）與急診固定保護。</div>
              \`}
            </div>
            <button type="button" class="btn primary full" data-emit-rep="1">一鍵產出一段式回報並複製</button>
            <button type="button" class="btn full" data-open-rep="1">打開完整表單細修</button>
          \`;
        } else {
          hdr = \`<div class="card-hdr s5"><div class="card-kicker">STEP 5 / 5 • 治療適應症・石膏副木實拍・AO 流程圖</div><div class="card-title">\${isPeds ? "👶 小兒保守/手術適應症 &amp; 石膏實作圖解" : "手術 vs 石膏適應症・實拍副木做法・AO 流程"}</div></div>\`;
          const aoRefUrl = (isPeds && peds?.aoPedsUrl) ? peds.aoPedsUrl : pb.refs.ao;
          body = \`
            \${renderTxAndSplintHtml()}
            <div class="svg-box" data-zoom="ao">\${pb.aoSvg}</div>
            \${renderClsPickerHtml()}
            <div style="font-size:12px;display:flex;flex-direction:column;gap:4px;">\${pb.cls.map((c) => \`<div>• \${esc(cleanMd(c))}</div>\`).join("")}</div>
            <button type="button" class="btn full" data-zoom="ao">全螢幕放大 AO 流程圖</button>
            <div class="btn-row">
              <a href="\${esc(pb.refs.on)}" target="_blank" rel="noopener" class="btn blue" style="flex:1;">OrthoNote</a>
              <a href="\${esc(aoRefUrl)}" target="_blank" rel="noopener" class="btn" style="flex:1;">\${isPeds ? "AO Peds" : "AO Ref"}</a>
              <a href="\${esc(pb.refs.ob)}" target="_blank" rel="noopener" class="btn" style="flex:1;">OrthoBullets</a>
              <a href="\${esc(pb.refs.rp)}" target="_blank" rel="noopener" class="btn" style="flex:1;">Radiopaedia</a>
            </div>
          \`;
        }

        wrap.innerHTML = \`
          \${traumaBannerHtml}
          <div class="step-bar">\${pills}</div>
          <div class="flex-card">
            \${hdr}
            <div class="card-body">\${body}</div>
            <div class="card-nav">
              <button type="button" class="nav-btn" data-prev="1" \${step === 1 ? "disabled" : ""}>上一張</button>
              <span class="nav-lbl">第 \${step} / 5 張</span>
              <button type="button" class="nav-btn next" data-next="1" \${step === 5 ? "disabled" : ""}>下一張</button>
            </div>
          </div>
        \`;

        wrap.querySelectorAll("[data-sw-pb]").forEach((b) => b.addEventListener("click", () => {
          const target = PLAYBOOKS.find((x) => x.id === b.dataset.swPb);
          if (!target || target.id === pb.id) return;
          const nextParsed = {
            ...parsed,
            pb: target,
            side: target.domain === "spine" ? undefined : parsed?.pbSides?.[target.id],
          };
          syncForm(target, nextParsed);
          addLineFlexCard(target, nextParsed);
        }));

        wrap.querySelectorAll("[data-s]").forEach((b) => b.addEventListener("click", () => { step = Number(b.dataset.s); draw(); }));
        wrap.querySelector("[data-prev]")?.addEventListener("click", () => { if (step > 1) { step--; draw(); } });
        wrap.querySelector("[data-next]")?.addEventListener("click", () => { if (step < 5) { step++; draw(); } });

        wrap.querySelectorAll("[data-tendon]").forEach((b) => b.addEventListener("click", () => {
          const v = b.dataset.tendon;
          if (v === "__OK__") {
            ans.tendonOk = !ans.tendonOk;
            if (ans.tendonOk) ans.tendonFlags = [];
          } else {
            ans.tendonOk = false;
            ans.tendonFlags = ans.tendonFlags.includes(v) ? ans.tendonFlags.filter((x) => x !== v) : [...ans.tendonFlags, v];
          }
          syncCardToReport(); draw();
        }));
        wrap.querySelector("[data-toggle-tendon]")?.addEventListener("click", () => {
          ans.showTendon = !ans.showTendon;
          draw();
        });
        wrap.querySelectorAll("[data-peds-i]").forEach((b) => b.addEventListener("click", () => {
          const opt = pedsVisualCards[Number(b.dataset.pedsI)];
          if (!opt) return;
          ans.pedsPick = ans.pedsPick && ans.pedsPick.code === opt.code ? null : { code: opt.code, treatmentCue: opt.treatmentCue };
          syncCardToReport(); draw();
        }));
        wrap.querySelectorAll("[data-zoom-splint]").forEach((el) => el.addEventListener("click", () => {
          const sp = DATA.splints?.[el.dataset.zoomSplint];
          if (!sp) return;
          const bodyHtml = sp.photoDataUri
            ? \`<img src="\${sp.photoDataUri}" style="width:100%;height:auto;display:block;border-radius:8px;" />\`
            : (sp.fallbackSvg || "");
          openModal(sp.nameZh, bodyHtml);
        }));
        wrap.querySelectorAll("[data-ao-tab]").forEach((b) => b.addEventListener("click", () => {
          ans.aoPlateIdx = Number(b.dataset.aoTab) || 0;
          draw();
        }));
        wrap.querySelectorAll("[data-zoom-plate]").forEach((el) => el.addEventListener("click", () => {
          const uri = DATA.aoPlateImgs?.[el.dataset.zoomPlate];
          if (!uri) return;
          openModal(el.dataset.zoomTitle || "官方 AO/OTA 2018 圖譜", \`<img src="\${uri}" style="width:100%;height:auto;display:block;border-radius:8px;background:#fff;" />\`);
        }));
        wrap.querySelectorAll("[data-zone-tab]").forEach((b) => b.addEventListener("click", () => {
          ans.handZoneTab = b.dataset.zoneTab;
          draw();
        }));
        wrap.querySelectorAll("[data-zone-id]").forEach((b) => b.addEventListener("click", () => {
          const id = b.dataset.zoneId;
          ans.handZoneId = ans.handZoneId === id ? "" : id;
          syncCardToReport(); draw();
        }));
        wrap.querySelectorAll("[data-peds-contra]").forEach((b) => b.addEventListener("click", () => {
          const v = b.dataset.pedsContra;
          ans.pedsContraXray = ans.pedsContraXray === v ? "" : v;
          syncCardToReport(); draw();
        }));

        wrap.querySelectorAll("[data-vasc]").forEach((b) => b.addEventListener("click", () => {
          const v = b.dataset.vasc;
          if (v === "__OK__") {
            ans.vascOk = !ans.vascOk;
            if (ans.vascOk) ans.vascFlags = [];
          } else {
            ans.vascOk = false;
            ans.vascFlags = ans.vascFlags.includes(v) ? ans.vascFlags.filter((x) => x !== v) : [...ans.vascFlags, v];
          }
          syncCardToReport(); draw();
        }));
        wrap.querySelectorAll("[data-neuro]").forEach((b) => b.addEventListener("click", () => {
          const v = b.dataset.neuro;
          if (v === "__OK__") {
            ans.neuroOk = !ans.neuroOk;
            if (ans.neuroOk) ans.neuroFlags = [];
          } else {
            ans.neuroOk = false;
            ans.neuroFlags = ans.neuroFlags.includes(v) ? ans.neuroFlags.filter((x) => x !== v) : [...ans.neuroFlags, v];
          }
          syncCardToReport(); draw();
        }));
        wrap.querySelectorAll("[data-adj-i]").forEach((b) => b.addEventListener("click", () => {
          const idx = b.dataset.adjI;
          const st = b.dataset.adjV;
          ans.adjState[idx] = ans.adjState[idx] === st ? "" : st;
          syncCardToReport(); draw();
        }));
        wrap.querySelectorAll("[data-set]").forEach((b) => b.addEventListener("click", () => {
          ans[b.dataset.set] = ans[b.dataset.set] === b.dataset.v ? "" : b.dataset.v;
          if (b.dataset.set === "compartment" && ans.compartment === "tense") ans.showCompDetail = true;
          if (b.dataset.set === "openWound" && ans.openWound === "yes") ans.showTendon = true;
          syncCardToReport();
          draw();
        }));
        wrap.querySelector("[data-toggle-p6]")?.addEventListener("click", () => {
          ans.showCompDetail = !ans.showCompDetail;
          draw();
        });
        wrap.querySelectorAll("[data-p6]").forEach((b) => b.addEventListener("click", () => {
          const v = b.dataset.p6;
          ans.p6 = ans.p6.includes(v) ? ans.p6.filter((x) => x !== v) : [...ans.p6, v];
          if (ans.p6.length) ans.compartment = "tense";
          syncCardToReport(); draw();
        }));
        wrap.querySelectorAll("[data-a3]").forEach((b) => b.addEventListener("click", () => {
          const v = b.dataset.a3;
          ans.a3 = ans.a3.includes(v) ? ans.a3.filter((x) => x !== v) : [...ans.a3, v];
          if (ans.a3.length) ans.compartment = "tense";
          syncCardToReport(); draw();
        }));
        wrap.querySelectorAll("[data-inp]").forEach((inp) => inp.addEventListener("input", () => {
          ans[inp.dataset.inp] = inp.value;
          syncCardToReport();
          if (inp.dataset.inp === "synWbc" || inp.dataset.inp === "pmnRatio") {
            const badge = wrap.querySelector(".syn-badge");
            const ev = evalSynovialFluid(ans.synWbc, ans.pmnRatio, ans.implant === "yes");
            if (ev && badge) { badge.className = "syn-badge " + ev.tone; badge.textContent = ev.txt; }
            else if (ev && !badge) draw();
          }
        }));

        wrap.querySelectorAll("[data-line-k]").forEach((b) => b.addEventListener("click", () => {
          const k = b.dataset.lineK, v = b.dataset.lineV;
          ans.lineState[k] = ans.lineState[k] === v ? "" : v;
          syncCardToReport(); draw();
        }));
        wrap.querySelector("[data-apply-infer]")?.addEventListener("click", () => {
          const inf = inferFromLines();
          if (!inf) return;
          ans.wizSub = { aoCode: inf.code, treatmentCue: inf.cue };
          syncCardToReport(); draw();
        });
        wrap.querySelectorAll("[data-wiz-br]").forEach((b) => b.addEventListener("click", () => {
          const id = b.dataset.wizBr;
          ans.wizBranchId = ans.wizBranchId === id ? "" : id;
          draw();
        }));
        wrap.querySelectorAll("[data-wiz-sub]").forEach((b) => b.addEventListener("click", () => {
          const [bid, oiStr] = b.dataset.wizSub.split(":");
          const br = pb.aoWiz?.branches?.find((x) => x.id === bid);
          const opt = br?.subOptions?.[Number(oiStr)];
          if (!opt) return;
          ans.wizBranchId = bid;
          ans.wizSub = ans.wizSub && ans.wizSub.aoCode === opt.aoCode ? null : opt;
          syncCardToReport(); draw();
        }));

        wrap.querySelectorAll("[data-cls-v]").forEach((b) => b.addEventListener("click", () => {
          const val = b.dataset.clsV;
          const gi = Number(b.dataset.clsG);
          const groupGrades = pb.clsUi?.groups?.[gi]?.grades || [];
          if (ans.clsGrades.includes(val)) {
            ans.clsGrades = ans.clsGrades.filter((x) => x !== val);
          } else {
            ans.clsGrades = ans.clsGrades.filter((x) => !groupGrades.includes(x));
            ans.clsGrades.push(val);
          }
          syncCardToReport();
          draw();
        }));

        wrap.querySelectorAll("[data-sc-c]").forEach((b) => b.addEventListener("click", () => {
          const ci = Number(b.dataset.scC);
          const oi = Number(b.dataset.scO);
          const opt = pb.clsUi?.scorer?.criteria?.[ci]?.options?.[oi];
          if (!opt) return;
          if (ans.scoreSel[ci] && ans.scoreSel[ci].label === opt.label) delete ans.scoreSel[ci];
          else ans.scoreSel[ci] = opt;
          syncCardToReport();
          draw();
        }));

        wrap.querySelectorAll("[data-dtr]").forEach((b) => b.addEventListener("click", () => {
          const k = b.dataset.dtr;
          const order = ["2+", "0–1+ (LMN)", "3–4+ (UMN)"];
          ans.dtr[k] = order[(order.indexOf(ans.dtr[k] || "2+") + 1) % 3];
          syncCardToReport(); draw();
        }));
        wrap.querySelector("[data-dtr-all]")?.addEventListener("click", () => {
          for (const r of reflexList) ans.dtr[r.k] = "2+";
          ans.umnSigns = [];
          syncCardToReport(); draw();
        });
        wrap.querySelectorAll("[data-umn]").forEach((b) => b.addEventListener("click", () => {
          const v = b.dataset.umn;
          ans.umnSigns = ans.umnSigns.includes(v) ? ans.umnSigns.filter((x) => x !== v) : [...ans.umnSigns, v];
          syncCardToReport(); draw();
        }));
        wrap.querySelectorAll("[data-myo]").forEach((b) => b.addEventListener("click", () => {
          const k = b.dataset.myo, sd = b.dataset.sd;
          ans.myo[k][sd] = ans.myo[k][sd] > 0 ? ans.myo[k][sd] - 1 : 5;
          syncCardToReport(); draw();
        }));
        wrap.querySelector("[data-myo-all]")?.addEventListener("click", () => {
          for (const m of myoList) ans.myo[m.k] = { L: 5, R: 5 };
          syncCardToReport(); draw();
        });
        wrap.querySelectorAll("[data-derm]").forEach((b) => b.addEventListener("click", () => {
          const k = b.dataset.derm;
          const order = ["正常", "減退", "喪失"];
          ans.derm[k] = order[(order.indexOf(ans.derm[k]) + 1) % 3];
          syncCardToReport(); draw();
        }));
        wrap.querySelector("[data-derm-all]")?.addEventListener("click", () => {
          for (const d of dermList) ans.derm[d.k] = "正常";
          syncCardToReport(); draw();
        });

        wrap.querySelectorAll("[data-zoom]").forEach((el) => el.addEventListener("click", () => {
          const m = el.dataset.zoom;
          openModal(dispTitleEn + (m === "xray" ? "｜X-ray 線條角度圖" : "｜AO 治療流程圖"), m === "xray" ? pb.xraySvg : pb.aoSvg);
        }));
        wrap.querySelector("[data-open-rep]")?.addEventListener("click", () => { syncCardToReport(); toggleReport(true); });
        wrap.querySelector("[data-emit-rep]")?.addEventListener("click", () => {
          syncCardToReport();
          const rep = document.getElementById("reportPreview").textContent;
          const n = addBubble(false, \`<div class="bubble-bot"><pre class="report-out" style="margin-bottom:8px;">\${esc(rep)}</pre><div class="btn-row"><button type="button" class="btn primary" data-cp="1">一鍵複製給 VS</button><a href="https://line.me/R/share?text=\${encodeURIComponent(rep)}" target="_blank" rel="noopener" class="btn blue">開 LINE 分享</a></div></div>\`);
          const cpBtn = n.querySelector("[data-cp]");
          cpBtn?.addEventListener("click", (e) => copyTxt(rep, e.currentTarget));
          copyTxt(rep, cpBtn);
        });
      }
      draw();
      scrollChat();
    }

    function fmtSideShort(side) {
      if (side === "Right") return "Rt.";
      if (side === "Left") return "Lt.";
      if (side === "Bilateral") return "Bil.";
      return "";
    }

    function resolveSpecificDx(pb, contextText, clsText) {
      const ctx = (contextText || "") + " " + (clsText || "");
      if (pb.id === "pilon-calcaneus") {
        if (/calcane|calcen|跟骨|82[A-C]|Sanders|tongue-?type|joint\\s*depression/i.test(ctx) && !/pilon|plafond|43[A-C]/i.test(ctx)) return "calcaneus fracture";
        if (/pilon|plafond|脛骨遠端|43[A-C]/i.test(ctx) && !/calcane|calcen|跟骨|82[A-C]/i.test(ctx)) return "tibial pilon fracture";
      }
      if (pb.id === "clavicle-ac-joint") {
        if (/ac\\s*joint|rockwood|肩鎖/i.test(ctx) && !/clavic|鎖骨|15\\./i.test(ctx)) return "AC joint dislocation";
        if (/clavic|鎖骨|15\\./i.test(ctx) && !/ac\\s*joint|rockwood/i.test(ctx)) return "clavicle fracture";
      }
      if (pb.id === "radial-head-olecranon") {
        if (/olecranon|鷹嘴|mayo|2U1/i.test(ctx) && !/radial\\s*head|橈骨頭|mason|2R1/i.test(ctx)) return "olecranon fracture";
        if (/radial\\s*head|橈骨頭|mason|2R1/i.test(ctx) && !/olecranon|鷹嘴|mayo|2U1/i.test(ctx)) return "radial head fracture";
      }
      if (pb.id === "msk-infection") {
        if (/septic\\s*knee|膝/i.test(ctx)) return "septic knee";
        if (/necrotiz|壞死性筋膜/i.test(ctx)) return "necrotizing fasciitis";
      }
      return pb.rep.dx;
    }

    function cleanClsForVs(cls) {
      return String(cls || "")
        .replace(/\\s*\\((?:SKIN AT RISK!?|STABLE|UNSTABLE|緊急|急迫)\\)/gi, "")
        .replace(/\\s*!/g, "")
        .trim();
    }

    function formatNpoTime(raw) {
      const s = String(raw || "").trim().replace(/^since\\s+/i, "");
      if (!s) return "";
      const m4 = s.match(/^([01]?\\d|2[0-3])([0-5]\\d)$/);
      return m4 ? m4[1].padStart(2, "0") + ":" + m4[2] : s;
    }

    function syncForm(pb, parsed) {
      activePbId = pb.id;
      currentTraumaFlag = Boolean(parsed?.isTraumaTeam);
      currentIsPeds = Boolean(parsed?.isPediatric) || pb.id === "pediatric-supracondylar" || (parsed?.age !== undefined && parsed.age <= 15);
      currentIsLac = Boolean(parsed?.isLaceration) || pb.id === "tendon-laceration";
      if (parsed?.raw) currentRawInput = parsed.raw;
      if (parsed) currentNoPmhFlag = Boolean(parsed.noPmh);
      document.getElementById("fPlaybook").value = pb.id;
      const sel = document.getElementById("fClassSelect");
      sel.innerHTML = '<option value="">選擇分級...</option>' + pb.rep.opts.map((o) => \`<option value="\${esc(o)}">\${esc(o)}</option>\`).join("");
      document.getElementById("fClassCustom").value = "";
      document.getElementById("reportEchoField").style.display = (pb.majorEcho && !currentIsPeds) ? "flex" : "none";
      document.getElementById("fEcho").value = "";
      document.getElementById("fImplant").value = parsed?.hasImplantMention || pb.id === "periprosthetic-fracture" ? "待補（多久以前／在哪裡／給誰開）" : "";
      const extras = (parsed?.matchedPbs || [])
        .filter((x) => x.id !== pb.id)
        .map((x) => {
          const s = x.domain === "spine" ? "" : fmtSideShort(parsed?.pbSides?.[x.id]);
          const dx = resolveSpecificDx(x, currentRawInput, "");
          return (s ? s + " " : "") + dx;
        });
      document.getElementById("fExtraDx").value = extras.join(" + ");
      if (parsed?.age !== undefined) document.getElementById("fAge").value = parsed.age;
      if (parsed?.sex) document.getElementById("fSex").value = parsed.sex;
      if (parsed) {
        document.getElementById("fSide").value = pb.domain === "spine" ? "" : (parsed.pbSides?.[pb.id] ?? parsed.side ?? "");
        document.getElementById("fOpen").value = parsed.isOpen === true ? "open" : parsed.isOpen === false ? "closed" : "";
      } else if (pb.domain === "spine") {
        document.getElementById("fSide").value = "";
      }
      if (parsed?.mech) document.getElementById("fMechanism").value = parsed.mech;
      if (parsed?.npo) document.getElementById("fNpo").value = parsed.npo;
      if (parsed?.noAnticoag) document.getElementById("fMeds").value = "無抗凝血";
      if (parsed?.chronics?.length) { parsed.chronics.forEach((c) => selectedChronics.add(c)); renderChronicChips(); }
      const secGuides = (parsed?.secIds || []).map((id) => SECONDARY.find((r) => r.id === id)).filter(Boolean);
      if (secGuides.length) document.getElementById("fSecondary").value = secGuides.map((g) => \`\${g.labelZh}（補照 \${g.xray}）\`).join("；");
      document.getElementById("fPe").value = "";
      document.getElementById("fCtFindings").value = "";
      buildReport();
    }

    const ABNORMAL_RE = /異常|緊繃|腔室|compartment\\s*syndrome|6P|3A|Pain|Paresthesia|Pallor|Paralysis|Anxiety|Agitation|Analgesic|Wrinkle\\s*sign\\s*\\(-\\)|腫脹明顯|Open|開放|鬆弛|lax|麻木|impaired|休克|PVR|未抽|尚未抽|CRP|ESR|PMN|ABI|壓迫|PJI|Septic|Inflammatory|肌腱/i;

    function buildReport() {
      const pb = PLAYBOOKS.find((p) => p.id === document.getElementById("fPlaybook").value) || PLAYBOOKS[0];
      const age = document.getElementById("fAge").value;
      const ageN = age ? Number(age) : undefined;
      const isPedsNow = currentIsPeds || pb.id === "pediatric-supracondylar" || (ageN !== undefined && ageN <= 15);
      const sex = document.getElementById("fSex").value;
      const side = pb.domain === "spine" ? "" : document.getElementById("fSide").value;
      const sideShort = fmtSideShort(side);
      const openV = document.getElementById("fOpen").value;
      const clsRaw = document.getElementById("fClassCustom").value.trim() || document.getElementById("fClassSelect").value;
      const cls = cleanClsForVs(clsRaw);
      const extraDx = document.getElementById("fExtraDx").value.trim();
      const mech = document.getElementById("fMechanism").value.trim();
      const implant = document.getElementById("fImplant").value.trim();
      const pe = document.getElementById("fPe").value.split("\\n").map((s) => s.trim()).filter(Boolean);
      const ctVal = document.getElementById("fCtFindings").value.trim();
      const sec = document.getElementById("fSecondary").value.trim();
      const meds = document.getElementById("fMeds").value.trim();
      const npo = formatNpoTime(document.getElementById("fNpo").value);
      const chronics = Array.from(selectedChronics);
      const hasRed = chronics.some((c) => /AS|CHF|Syncope|CAD|ESRD/.test(c));
      const over75 = ageN !== undefined && ageN > 75;
      const echoInput = document.getElementById("fEcho").value.trim();

      const sexLabel = isPedsNow ? (sex === "M" ? "男童" : sex === "F" ? "女童" : "") : (sex === "M" ? "男性" : sex === "F" ? "女性" : "");
      const demoStr = \`\${age ? age + "y" : ""}\${sexLabel}\` || "病患";
      let baseDx = resolveSpecificDx(pb, currentRawInput, clsRaw);
      if (isPedsNow && !/^pediatric\\b/i.test(baseDx)) baseDx = "pediatric " + baseDx.replace(/^adult\\s+/i, "");
      const dxWithOpen = openV === "open" ? baseDx.replace(/\\bfracture\\b/i, "open fx") : baseDx;
      const primaryDx = \`\${sideShort ? sideShort + " " : ""}\${dxWithOpen}\${cls ? "（" + cls + "）" : ""}\`;
      const fullDx = extraDx ? \`多重骨折：\${primaryDx} + \${extraDx}\` : primaryDx;

      const bgParts = [];
      const hasActiveAnticoag = meds && !/^無/.test(meds);
      const explicitNoAnticoag = /^無/.test(meds);
      if (chronics.length) {
        bgParts.push(\`有 \${chronics.join("、")}\`);
      } else if ((currentNoPmhFlag || explicitNoAnticoag) && !hasActiveAnticoag) {
        bgParts.push("無慢性病或用藥史");
      }
      if (hasActiveAnticoag) {
        bgParts.push(\`服用 \${meds.replace(/^抗凝血：/, "")}\`);
      }
      if (pb.majorEcho && !isPedsNow) {
        if (echoInput) bgParts.push(echoInput);
        else if (over75) bgParts.push("須確認半年內心超");
        else if (hasRed) bgParts.push("須評估術前心超");
      }
      if (currentTraumaFlag) bgParts.push("Trauma team 啟動");

      const lead = [demoStr, ...bgParts].join("，");
      const mechDx = mech ? \`因\${mech}造成 \${fullDx}\` : fullDx;
      const s1 = \`\${lead}，\${mechDx}。\`;

      const abPe = [];
      const okPe = [];
      for (const p of pe) {
        if (ABNORMAL_RE.test(p)) abPe.push(p);
        else okPe.push(p);
      }
      if (sec) abPe.push(\`另有 \${sec}\`);

      const detailClauses = [];
      if (implant) detailClauses.push(\`原手術史：\${implant}\`);
      const peAll = [...abPe, ...okPe];
      if (peAll.length) detailClauses.push(\`PE \${peAll.join("，")}\`);
      if (ctVal) detailClauses.push(ctVal);

      const npoSentence = npo ? \`NPO \${npo}。\` : "NPO 待補。";
      const txt = s1 + (detailClauses.length ? detailClauses.join("；") + "。" : "") + npoSentence;

      document.getElementById("reportPreview").textContent = txt;
      document.getElementById("btnLineShare").href = "https://line.me/R/share?text=" + encodeURIComponent(txt);

      const notes = [];
      const all = clsRaw + " " + pe.join(" ") + " " + implant;
      if (openV === "open") notes.push("Open fx：1h 內給 IV Abx (Cefazolin ± Gentamicin) + Tetanus，拍傷口照後覆蓋無菌敷料");
      if (currentIsLac || pb.id === "tendon-laceration") notes.push("切割傷：必逐條查肌腱（FDP/FDS/FPL/Extensor 或 Thompson/EHL/TA）＋麻醉前測 2-PD＋照 X-ray 排異物，禁急診盲夾止血！");
      if (isPedsNow) notes.push("小兒骨折：必確認 Salter-Harris 生長板分型與 3A 腔室警訊；SH III/IV 關節面 >2 mm 須解剖復位，SH I/II 逾 7 天勿硬推！");
      if (/tongue-?type/i.test(clsRaw)) notes.push("Calcaneus Tongue-type：警惕後足跟皮膚壓迫壞死，須緊急復位減壓！");
      if (pb.majorEcho && !isPedsNow && over75) notes.push(\`>75y（\${ageN}y，大手術）：報 VS 前查半年內 TTE\`);
      if (pb.id === "knee-dislocation" && !/ABI\\s*=\\s*\\d/i.test(all)) notes.push("補實測 ABI（<0.9 立即 CTA）");
      if ((pb.domain === "infection" || /nonunion|骨不連/i.test(all)) && !(/CRP\\s*[=:：]?\\s*\\d/i.test(all) && /ESR\\s*[=:：]?\\s*\\d/i.test(all))) notes.push("感染／Nonunion 必補 CRP 與 ESR");
      if ((pb.id === "msk-infection" || /septic\\s*knee/i.test(all)) && !/PMN\\s*(?:ratio)?\\s*[=:：]?\\s*\\d/i.test(all)) notes.push("Septic Knee 必問有無 Implant、抽關節液與 PMN ratio (%)");
      const box = document.getElementById("residentNotes");
      if (notes.length) { box.style.display = "block"; box.innerHTML = "報 VS 前自檢（不混進上方段落）：<br>" + notes.map((n) => "• " + esc(n)).join("<br>"); }
      else box.style.display = "none";
    }

    function sendMessage(raw) {
      const text = raw.trim();
      if (!text) return;
      toggleReport(false);
      addBubble(true, \`<div class="bubble-user">\${esc(text)}</div>\`);

      const parsed = parseInput(text);
      const broad = getBroad(text);

      // Trauma Team without specific bones yet -> ATLS & DCO multi-region selector
      if (parsed.isTraumaTeam && !parsed.pb) {
        const traumaIds = ["pelvic-ring", "femoral-shaft", "tibia-fibula-shaft", "acetabulum-fracture", "thoracolumbar-fx", "cervical-spine-fx", "tibial-plateau", "humeral-shaft", "knee-dislocation", "hip-dislocation"];
        const tPbs = traumaIds.map((id) => PLAYBOOKS.find((p) => p.id === id)).filter(Boolean);
        const prefix = [parsed.age ? parsed.age + "y" : "", parsed.sex || "", parsed.mech || ""].filter(Boolean).join(" ");
        const node = addBubble(false, \`
          <div class="bubble-bot">
            <div class="trauma-bar" style="margin-bottom:8px;">
              <div style="font-weight:800;">🚨 Trauma Team / 多重外傷 ATLS &amp; DCO 快速分流</div>
              <div>1. 骨盆不穩立刻上 Pelvic binder（大轉子平面）＋ FAST / Pelvic AP / CXR</div>
              <div>2. 開放傷口 1h 內 IV Abx + Tetanus；膝/長骨查 ABI（&lt;0.9 CTA）與腔室 6P（小兒 3A）</div>
              <div>3. DCO vs ETC：追 Lactate、Base deficit、體溫、凝血，不穩先 Ex-fix</div>
              <div>4. 意識不清／多處創傷維持 C-collar + Log-roll 至影像清除</div>
            </div>
            <div style="font-size:12px;color:var(--muted);margin-bottom:4px;">直接輸入所有骨折（例：<code>pelvic fx + left femoral shaft fx</code>）或先點選最危急部位：</div>
            <div class="chip-bar">\${tPbs.map((p) => \`<button type="button" class="chip" data-tpick="\${esc(p.id)}">\${esc(p.short)}</button>\`).join("")}</div>
          </div>
        \`);
        node.querySelectorAll("[data-tpick]").forEach((b) => b.addEventListener("click", () => {
          const chosen = PLAYBOOKS.find((x) => x.id === b.dataset.tpick);
          if (!chosen) return;
          addBubble(true, \`<div class="bubble-user">\${esc((prefix ? prefix + " " : "") + chosen.titleEn)}</div>\`);
          const nextParsed = { ...parsed, pb: chosen, matchedPbs: [chosen] };
          syncForm(chosen, nextParsed);
          addLineFlexCard(chosen, nextParsed);
        }));
        return;
      }

      if (broad && !parsed.isTraumaTeam && parsed.matchedPbs.length <= 1) {
        const prefix = [parsed.age ? parsed.age + "y" : "", parsed.sex || "", parsed.side || ""].filter(Boolean).join(" ");
        const node = addBubble(false, \`
          <div class="bubble-bot">
            <div style="font-weight:800;font-size:13.5px;margin-bottom:5px;">\${esc(broad.label)}｜先鑑別再進流程</div>
            <div class="warn-box" style="margin-bottom:8px;font-weight:600;">\${esc(broad.hint)}</div>
            <div style="font-size:12px;color:var(--muted);margin-bottom:4px;">確認機轉／壓痛區／有無感染後，點選對應診斷：</div>
            <div class="chip-bar">\${broad.pbs.map((p) => \`<button type="button" class="chip" data-pick="\${esc(p.id)}">\${esc(p.short)} · \${esc(p.titleZh.replace(/（.*$/, ""))}</button>\`).join("")}</div>
          </div>
        \`);
        node.querySelectorAll("[data-pick]").forEach((b) => b.addEventListener("click", () => {
          const chosen = PLAYBOOKS.find((x) => x.id === b.dataset.pick);
          if (!chosen) return;
          addBubble(true, \`<div class="bubble-user">\${esc((prefix ? prefix + " " : "") + chosen.titleEn)}</div>\`);
          const nextParsed = { ...parsed, pb: chosen, matchedPbs: [chosen] };
          syncForm(chosen, nextParsed);
          addLineFlexCard(chosen, nextParsed);
        }));
        return;
      }

      if (parsed.pb) {
        syncForm(parsed.pb, parsed);
        addLineFlexCard(parsed.pb, parsed);
        return;
      }

      if (parsed.isFollowUp) {
        const pb = PLAYBOOKS.find((p) => p.id === activePbId);
        if (pb) {
          syncForm(pb, parsed);
          const rep = document.getElementById("reportPreview").textContent;
          const n = addBubble(false, \`<div class="bubble-bot"><pre class="report-out" style="margin-bottom:8px;">\${esc(rep)}</pre><div class="btn-row"><button type="button" class="btn primary" data-cp="1">一鍵複製給 VS</button><a href="https://line.me/R/share?text=\${encodeURIComponent(rep)}" target="_blank" rel="noopener" class="btn blue">開 LINE 分享</a></div></div>\`);
          n.querySelector("[data-cp]")?.addEventListener("click", (e) => copyTxt(rep, e.currentTarget));
          return;
        }
      }

      addBubble(false, \`<div class="bubble-bot">找不到「\${esc(text)}」對應診斷。<br>請依格式輸入：<strong>幾歲 / 性別 / 受傷機轉 / 懷疑診斷</strong><br>例：<code>79y F 浴室滑倒 left femur neck fx</code>、<code>Trauma team 35y M 車禍 pelvic fx + left femur shaft fx</code></div>\`);
    }

    async function copyTxt(t, btn) {
      try { await navigator.clipboard.writeText(t); if (btn) { const o = btn.textContent; btn.textContent = "已複製"; setTimeout(() => (btn.textContent = o), 1400); } }
      catch { alert("請長按文字複製"); }
    }

    function renderChronicChips() {
      const w = document.getElementById("chronicChips");
      w.innerHTML = CHRONIC_PRESETS.map((c) => \`<button type="button" class="chip \${selectedChronics.has(c) ? "on" : ""}" data-c="\${esc(c)}">\${esc(c)}</button>\`).join("");
      w.querySelectorAll("[data-c]").forEach((b) => b.addEventListener("click", () => {
        const v = b.dataset.c;
        if (selectedChronics.has(v)) selectedChronics.delete(v); else selectedChronics.add(v);
        renderChronicChips(); buildReport();
      }));
    }

    function resetChat() {
      activePbId = null;
      currentTraumaFlag = false;
      currentIsPeds = false;
      currentIsLac = false;
      currentRawInput = "";
      currentNoPmhFlag = false;
      selectedChronics.clear();
      renderChronicChips();
      document.getElementById("chatBody").innerHTML = "";
      toggleReport(false);
      addBubble(false, '<div class="bubble-bot"><strong>請輸入急診會診資訊：</strong><br>幾歲 / 性別 / 受傷機轉 / 懷疑診斷<br><span style="font-size:12px;color:var(--muted);">例：5y distal radius fx、30y M 玻璃割傷右手指、79y F 浴室滑倒 left femur neck fx（勿填姓名或病歷號）</span></div>');
    }

    document.getElementById("fPlaybook").innerHTML = PLAYBOOKS.map((p) => \`<option value="\${esc(p.id)}">\${esc(p.titleEn)}（\${esc(p.titleZh)}）</option>\`).join("");
    document.getElementById("fPlaybook").addEventListener("change", (e) => {
      const pb = PLAYBOOKS.find((p) => p.id === e.target.value);
      if (pb) syncForm(pb, null);
    });
    document.getElementById("fClassSelect").addEventListener("change", (e) => { if (e.target.value) document.getElementById("fClassCustom").value = e.target.value; buildReport(); });
    ["fAge","fSex","fSide","fOpen","fExtraDx","fClassCustom","fMechanism","fImplant","fPe","fCtFindings","fSecondary","fEcho","fMeds","fNpo"].forEach((id) => {
      document.getElementById(id).addEventListener("input", buildReport);
      document.getElementById(id).addEventListener("change", buildReport);
    });

    document.getElementById("chatForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const inp = document.getElementById("chatInput");
      if (inp.value.trim()) { sendMessage(inp.value); inp.value = ""; }
    });
    document.getElementById("btnToggleReport").addEventListener("click", () => toggleReport());
    document.getElementById("btnBackChat").addEventListener("click", () => toggleReport(false));
    document.getElementById("btnClear").addEventListener("click", resetChat);
    document.getElementById("btnCopyReport").addEventListener("click", (e) => copyTxt(document.getElementById("reportPreview").textContent, e.currentTarget));
    document.getElementById("modalClose").addEventListener("click", () => document.getElementById("diagModal").classList.remove("open"));
    document.getElementById("diagModal").addEventListener("click", (e) => { if (e.target.id === "diagModal") e.target.classList.remove("open"); });

    renderChronicChips();
    buildReport();
    resetChat();
  </script>
</body>
</html>
`

fs.writeFileSync(ARTIFACT_OUT, html, "utf-8")
console.log(`Built interactive v7.0 LINE simulator (${bundledPlaybooks.length} playbooks, ${Math.round(html.length / 1024)} KB) -> ${ARTIFACT_OUT}`)
