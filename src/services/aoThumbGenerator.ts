/**
 * Crisp dark-radiograph-style anatomical schematic SVG thumbnails (84x84)
 * for BOTH Step-1 AO branches AND Step-2 morphology sub-options across all 34 playbooks.
 * Modeled after AO Surgery Reference's visual "Choose fracture — 看哪張圖最像" card grid.
 * 100% inline SVG — zero external hotlink breakage, works offline inside mobile WebView/LIFF, NT$0.
 */

function wrap(inner: string, badge = "", sub = ""): string {
  const badgeEl = badge
    ? `<rect x="2" y="2" rx="3" width="${Math.min(64, Math.max(22, badge.length * 5.6 + 7))}" height="12" fill="#0f172a" fill-opacity="0.88"/><text x="5" y="10.8" font-family="system-ui,sans-serif" font-size="8.2" font-weight="800" fill="#fbbf24">${badge}</text>`
    : ""
  const subEl = sub
    ? `<rect x="2" y="54" rx="3" width="64" height="12" fill="#0f172a" fill-opacity="0.82"/><text x="34" y="62.5" text-anchor="middle" font-family="system-ui,sans-serif" font-size="7.2" font-weight="700" fill="#e2e8f0">${sub}</text>`
    : ""
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 68 68" width="84" height="84"><rect width="68" height="68" rx="8" fill="#0f172a"/>${inner}${badgeEl}${subEl}</svg>`
}

const BONE = 'fill="#cbd5e1" stroke="#f8fafc" stroke-width="1.3" stroke-linejoin="round"'
const BONE_DIM = 'fill="#475569" stroke="#94a3b8" stroke-width="1.1"'
const FX = 'fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"'
const FX_DASH = 'fill="none" stroke="#f97316" stroke-width="2" stroke-dasharray="3,2" stroke-linecap="round"'
const JOINT = 'fill="none" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="2.5,2"'
const WARN = 'fill="#fbbf24"'

// Reusable anatomical bone bases
const PROX_FEMUR_BASE = `
  <circle cx="23" cy="21" r="10.5" ${BONE}/>
  <path d="M29 27 L39 33 L46 27 C49 26 51 29 50 34 L48 64 L35 64 L36 45 L30 42 L26 35 Z" ${BONE}/>
`
const PROX_FEMUR_LAT = `
  <circle cx="26" cy="20" r="10" ${BONE}/>
  <path d="M28 29 L40 31 L42 62 L29 62 Z" ${BONE}/>
`
const ACETABULUM_BASE = `
  <path d="M18 8 C28 6 44 10 49 20 C43 24 38 30 39 38 C40 44 46 47 50 51 L43 62 L27 60 L22 46 L16 32 Z" ${BONE}/>
  <ellipse cx="34" cy="51" rx="7" ry="6" fill="#0f172a" stroke="#94a3b8" stroke-width="1.1"/>
  <circle cx="51" cy="36" r="10" ${BONE_DIM}/>
`
const PELVIS_BASE = `
  <path d="M10 20 C12 10 23 10 28 20 L31 32 L37 32 L40 20 C45 10 56 10 58 20 C60 32 54 46 49 54 L39 54 L36 44 L32 44 L29 54 L19 54 C14 46 8 32 10 20 Z" ${BONE}/>
  <ellipse cx="34" cy="37" rx="10" ry="7" fill="#0f172a"/>
  <rect x="30" y="14" width="8" height="17" rx="2" ${BONE_DIM}/>
`
const DIST_FEMUR_BASE = `
  <path d="M26 6 L42 6 L43 38 C49 41 51 50 47 56 C43 60 37 59 34 55 C31 59 25 60 21 56 C17 50 19 41 25 38 Z" ${BONE}/>
  <path d="M18 62 Q34 59 50 62" ${JOINT}/>
`
const DIST_FEMUR_LAT = `
  <path d="M25 6 L37 6 L37 36 C47 36 52 44 49 53 C45 60 32 60 26 53 C23 48 24 41 25 36 Z" ${BONE}/>
`
const PROX_TIBIA_BASE = `
  <path d="M17 18 C17 14 51 14 51 18 C51 25 46 29 44 36 L43 63 L27 63 L26 36 C24 29 17 25 17 18 Z" ${BONE}/>
  <path d="M12 24 C15 24 17 27 17 31 L16 63 L11 63 L11 31 C10 27 10 24 12 24 Z" ${BONE_DIM}/>
  <path d="M16 12 Q34 14 52 12" ${JOINT}/>
`
const SHAFT_BASE = `<path d="M26 6 C30 8 38 8 42 6 L41 62 C37 60 31 60 27 62 Z" ${BONE}/>`
const ANKLE_BASE = `
  <path d="M24 6 L41 6 L41 42 L45 48 L41 51 L38 45 L24 45 Z" ${BONE}/>
  <path d="M16 8 L21 8 L22 52 L17 54 L15 47 Z" ${BONE}/>
  <rect x="23" y="48" width="16" height="12" rx="4" ${BONE_DIM}/>
  <line x1="16" y1="38" x2="25" y2="38" ${JOINT}/>
`
const CALCANEUS_BASE = `
  <path d="M12 46 C10 38 14 30 22 29 L33 27 L41 22 L54 27 L58 43 C57 52 49 55 38 54 L20 53 C14 52 13 50 12 46 Z" ${BONE}/>
  <path d="M26 24 C29 14 42 13 47 21 L39 24 L31 26 Z" ${BONE_DIM}/>
`
const DIST_RADIUS_BASE = `
  <path d="M18 8 L33 8 L35 42 C37 46 37 50 33 52 L17 48 C15 44 17 38 18 32 Z" ${BONE}/>
  <path d="M40 8 L48 8 L49 48 C47 50 42 50 41 46 Z" ${BONE_DIM}/>
  <path d="M16 53 Q33 58 50 53" ${JOINT}/>
`
const PROX_HUMERUS_BASE = `
  <circle cx="27" cy="21" r="11" ${BONE}/>
  <path d="M36 16 C43 16 46 21 44 29 L42 62 L27 62 L28 33 L21 29 Z" ${BONE}/>
`
const SPINE_LAT_BASE = `
  <rect x="14" y="10" width="22" height="14" rx="2" ${BONE_DIM}/>
  <path d="M36 14 L52 17 L50 22 L36 20 Z" ${BONE_DIM}/>
  <rect x="14" y="28" width="22" height="15" rx="2" ${BONE}/>
  <path d="M36 32 L53 36 L51 41 L36 39 Z" ${BONE}/>
  <rect x="14" y="47" width="22" height="14" rx="2" ${BONE_DIM}/>
  <path d="M36 51 L52 54 L50 59 L36 57 Z" ${BONE_DIM}/>
  <line x1="48" y1="12" x2="48" y2="58" ${JOINT}/>
`

const BRANCH_SVG_MAP: Record<string, Record<string, string>> = {
  "femoral-neck": {
    "31B1": wrap(`${PROX_FEMUR_BASE}<path d="M25 13 L33 29" ${FX}/>`, "31B1", "頭下型"),
    "31B2": wrap(`${PROX_FEMUR_BASE}<path d="M31 19 L36 37" ${FX}/>`, "31B2", "經頸型"),
    "31B3": wrap(`${PROX_FEMUR_BASE}<path d="M37 25 L36 45" ${FX}/>`, "31B3", "基底型"),
  },
  intertrochanteric: {
    "31A1": wrap(`${PROX_FEMUR_BASE}<path d="M47 28 L33 44" ${FX}/>`, "31A1", "2-part穩定"),
    "31A2": wrap(`${PROX_FEMUR_BASE}<path d="M48 28 L33 44" ${FX}/><path d="M43 35 L49 42" ${FX}/><path d="M37 39 L31 46" ${FX}/>`, "31A2", "粉碎不穩"),
    "31A3": wrap(`${PROX_FEMUR_BASE}<path d="M34 36 L49 47" ${FX}/>`, "31A3", "反斜型"),
  },
  "subtrochanteric-femur": {
    AFF: wrap(`${PROX_FEMUR_BASE}<path d="M35 50 L49 50" ${FX}/><path d="M49 46 L52 50 L49 54" ${WARN}/>`, "AFF", "外側鳥嘴"),
    "32_sub": wrap(`${PROX_FEMUR_BASE}<path d="M36 47 L49 56" ${FX}/><path d="M48 48 L36 58" ${FX_DASH}/>`, "32Sub", "小轉子下"),
  },
  "acetabulum-fracture": {
    "62A": wrap(`${ACETABULUM_BASE}<path d="M38 28 L49 41" ${FX}/>`, "62A", "單壁/單柱"),
    "62B": wrap(`${ACETABULUM_BASE}<path d="M22 33 L44 37" ${FX}/><path d="M33 35 L33 56" ${FX_DASH}/>`, "62B", "橫斷/T型"),
    "62C": wrap(`${ACETABULUM_BASE}<path d="M20 24 L46 34" ${FX}/><path d="M29 28 L33 58" ${FX}/><path d="M18 32 L12 37 L18 39" ${WARN}/>`, "62C", "雙柱 Spur"),
  },
  "pelvic-ring": {
    "61A": wrap(`${PELVIS_BASE}<path d="M11 20 L18 25" ${FX}/>`, "61A", "後環完整"),
    "61B": wrap(`${PELVIS_BASE}<line x1="34" y1="44" x2="34" y2="57" ${FX}/><line x1="27" y1="18" x2="29" y2="30" ${FX_DASH}/>`, "61B", "旋轉不穩"),
    "61C": wrap(`${PELVIS_BASE}<line x1="34" y1="43" x2="34" y2="57" ${FX}/><line x1="26" y1="13" x2="29" y2="32" ${FX}/><path d="M16 14 L16 6 M13 9 L16 6 L19 9" stroke="#fbbf24" stroke-width="2" fill="none"/>`, "61C", "垂直剪力"),
  },
  "femoral-shaft": {
    "32A": wrap(`${SHAFT_BASE}<path d="M26 28 L42 38" ${FX}/>`, "32A", "單純線"),
    "32B": wrap(`${SHAFT_BASE}<path d="M26 25 L41 34 L26 44" ${FX}/>`, "32B", "楔形蝶片"),
    "32C": wrap(`${SHAFT_BASE}<path d="M26 22 L42 29" ${FX}/><path d="M26 44 L42 40" ${FX}/><path d="M33 26 L36 42" ${FX_DASH}/>`, "32C", "節段/粉碎"),
  },
  "periprosthetic-fracture": {
    UCS_B: wrap(`${PROX_FEMUR_BASE}<path d="M23 21 L42 36 L41 56" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/><path d="M34 45 L49 52" ${FX}/>`, "UCS B", "柄周圍"),
    UCS_AC: wrap(`${PROX_FEMUR_BASE}<path d="M23 21 L42 36 L41 52" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/><path d="M42 26 L50 32" ${FX_DASH}/><path d="M35 58 L48 60" ${FX}/>`, "A / C", "轉子或柄遠"),
  },
  "distal-femur": {
    "33A": wrap(`${DIST_FEMUR_BASE}<path d="M25 34 L43 37" ${FX}/>`, "33A", "關節外"),
    "33B": wrap(`${DIST_FEMUR_BASE}<path d="M40 36 L42 58" ${FX}/>`, "33B", "單髁/Hoffa"),
    "33C": wrap(`${DIST_FEMUR_BASE}<path d="M24 36 L44 36" ${FX}/><path d="M34 36 L34 56" ${FX}/>`, "33C", "雙髁關節"),
  },
  "patella-extensor": {
    "34_fx": wrap(`<path d="M34 15 C45 15 50 25 48 36 C46 47 39 53 34 55 C29 53 22 47 20 36 C18 25 23 15 34 15 Z" ${BONE}/><path d="M20 35 L48 35" ${FX}/>`, "34", "髕骨骨折"),
    extensor: wrap(`<path d="M34 22 C43 22 47 29 45 38 C43 46 38 50 34 51 C30 50 25 46 23 38 C21 29 25 22 34 22 Z" ${BONE}/><rect x="29" y="6" width="10" height="15" rx="2" ${BONE_DIM}/><rect x="29" y="52" width="10" height="13" rx="2" ${BONE_DIM}/><line x1="25" y1="53" x2="43" y2="53" ${FX}/>`, "Tendon", "肌腱斷裂"),
  },
  "tibial-plateau": {
    "41B": wrap(`${PROX_TIBIA_BASE}<path d="M25 15 L23 28 L18 33" ${FX}/><path d="M20 20 L29 22" ${FX_DASH}/>`, "41B", "單側平台"),
    "41C": wrap(`${PROX_TIBIA_BASE}<path d="M23 32 L46 32" ${FX}/><path d="M34 15 L34 32" ${FX}/><path d="M25 16 L28 32" ${FX_DASH}/>`, "41C", "雙髁完全"),
  },
  "tibia-fibula-shaft": {
    "42A": wrap(`${SHAFT_BASE}<line x1="17" y1="10" x2="17" y2="60" stroke="#94a3b8" stroke-width="3"/><path d="M26 30 L42 39" ${FX}/>`, "42A", "單純線"),
    "42BC": wrap(`${SHAFT_BASE}<line x1="17" y1="10" x2="17" y2="60" stroke="#94a3b8" stroke-width="3"/><path d="M26 24 L42 33 L26 42" ${FX}/><path d="M26 48 L42 45" ${FX_DASH}/>`, "42B/C", "楔形/粉碎"),
  },
  "ankle-fracture": {
    "44A": wrap(`${ANKLE_BASE}<path d="M15 47 L22 47" ${FX}/>`, "44A", "韌帶下"),
    "44B": wrap(`${ANKLE_BASE}<path d="M15 36 L22 43" ${FX}/>`, "44B", "經韌帶"),
    "44C": wrap(`${ANKLE_BASE}<path d="M15 22 L22 26" ${FX}/><line x1="18" y1="38" x2="25" y2="38" stroke="#ef4444" stroke-width="2"/>`, "44C", "韌帶上"),
  },
  "pilon-calcaneus": {
    "43_pilon": wrap(`${ANKLE_BASE}<path d="M24 33 L41 33" ${FX}/><path d="M32 33 L32 46" ${FX}/><path d="M27 33 L38 45" ${FX_DASH}/>`, "43Pilon", "脛骨遠端"),
    "82_calc": wrap(`${CALCANEUS_BASE}<path d="M35 28 L14 38" ${FX}/><path d="M35 28 L42 52" ${FX_DASH}/>`, "82Calc", "跟骨骨折"),
  },
  "talus-fracture": {
    "81B": wrap(`<path d="M14 40 C14 26 26 18 40 22 L54 30 L52 44 L36 46 L18 48 Z" ${BONE}/><path d="M38 22 L35 46" ${FX}/>`, "81B", "距骨頸"),
    "81AC": wrap(`<path d="M14 40 C14 26 26 18 40 22 L54 30 L52 44 L36 46 L18 48 Z" ${BONE}/><path d="M24 23 L26 47" ${FX}/><path d="M14 39 L22 47" ${FX_DASH}/>`, "81A/C", "距骨體/突"),
  },
  "midfoot-forefoot": {
    lisfranc: wrap(`<rect x="13" y="34" width="11" height="24" rx="2" ${BONE}/><rect x="27" y="32" width="9" height="26" rx="2" ${BONE}/><rect x="39" y="34" width="8" height="24" rx="2" ${BONE_DIM}/><rect x="49" y="36" width="8" height="22" rx="2" ${BONE_DIM}/><rect x="13" y="14" width="11" height="16" rx="2" ${BONE_DIM}/><rect x="27" y="14" width="9" height="14" rx="2" ${BONE_DIM}/><path d="M25 22 L25 46" ${FX}/>`, "Lisfr", "中足錯位"),
    "5mt": wrap(`<path d="M24 12 L34 12 L35 46 L42 56 L22 54 L23 42 Z" ${BONE}/><path d="M22 47 L38 50" ${FX}/><path d="M22 40 L35 41" ${FX_DASH}/>`, "5thMT", "第五蹠骨"),
  },
  "clavicle-ac-joint": {
    "15_clav": wrap(`<path d="M10 38 C20 30 34 30 44 36 C50 38 56 36 58 32 L58 38 C54 43 47 44 41 42 C33 37 22 37 12 44 Z" ${BONE}/><path d="M33 28 L35 44" ${FX}/>`, "15", "鎖骨骨折"),
    ac_sc: wrap(`<path d="M10 34 C22 28 36 28 45 25 L46 31 C36 35 23 35 12 40 Z" ${BONE}/><rect x="49" y="34" width="11" height="10" rx="2" ${BONE_DIM}/><path d="M47 26 L47 42" ${FX}/>`, "AC/SC", "關節脫位"),
  },
  "scapula-fracture": {
    "14BF": wrap(`<path d="M16 14 L50 18 L46 32 L26 56 L14 32 Z" ${BONE}/><ellipse cx="52" cy="26" rx="5" ry="9" ${BONE}/><path d="M46 18 L43 34" ${FX}/><path d="M22 24 L38 40" ${FX_DASH}/>`, "14", "肩胛/盂"),
  },
  "proximal-humerus": {
    "11A": wrap(`${PROX_HUMERUS_BASE}<path d="M26 32 L44 31" ${FX}/>`, "11A", "2-part"),
    "11BC": wrap(`${PROX_HUMERUS_BASE}<path d="M26 32 L44 31" ${FX}/><path d="M34 16 L36 32" ${FX}/><path d="M23 19 L34 28" ${FX_DASH}/>`, "11B/C", "3-4 part"),
  },
  "humeral-shaft": {
    "12_all": wrap(`${SHAFT_BASE}<path d="M26 28 L42 40" ${FX}/><path d="M41 24 C47 32 47 42 41 48" stroke="#fbbf24" stroke-width="1.8" fill="none" stroke-dasharray="2,2"/>`, "12", "肱骨幹"),
  },
  "distal-humerus": {
    "13_all": wrap(`${DIST_FEMUR_BASE}<path d="M24 35 L44 35" ${FX}/><path d="M34 35 L34 55" ${FX}/>`, "13", "遠端肱骨"),
  },
  "pediatric-supracondylar": {
    gartland: wrap(`<path d="M28 8 L39 8 L39 38 C43 44 42 52 35 54 C28 54 25 46 28 38 Z" ${BONE}/><line x1="28" y1="10" x2="28" y2="56" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="2.5,2"/><path d="M26 37 L41 37" ${FX}/>`, "Gartl", "小兒髁上"),
  },
  "radial-head-olecranon": {
    mason: wrap(`<path d="M22 18 L44 18 L42 26 L38 28 L39 60 L27 60 L28 28 L24 26 Z" ${BONE}/><path d="M33 18 L36 29" ${FX}/>`, "2R1", "橈骨頭"),
    mayo: wrap(`<path d="M18 14 C28 12 38 18 38 28 C38 35 30 38 26 38 L46 38 L52 54 L20 54 C14 52 14 26 18 14 Z" ${BONE}/><path d="M16 32 L34 38" ${FX}/>`, "2U1", "鷹嘴"),
  },
  "forearm-shaft": {
    "2r2u": wrap(`<rect x="19" y="8" width="10" height="52" rx="3" ${BONE}/><rect x="39" y="8" width="10" height="52" rx="3" ${BONE}/><path d="M18 32 L30 37" ${FX}/><path d="M38 30 L50 35" ${FX}/>`, "2R2U2", "前臂骨幹"),
  },
  "distal-radius": {
    "2R3A": wrap(`${DIST_RADIUS_BASE}<path d="M17 37 L35 39" ${FX}/>`, "2R3A", "關節外"),
    "2R3BC": wrap(`${DIST_RADIUS_BASE}<path d="M17 37 L35 39" ${FX}/><path d="M26 38 L26 51" ${FX}/>`, "2R3BC", "關節內"),
  },
  "carpal-perilunate": {
    "72_scaph": wrap(`<path d="M22 18 C30 12 42 18 44 28 C46 40 38 52 28 52 C20 52 18 42 20 32 Z" ${BONE}/><path d="M19 34 L45 34" ${FX}/>`, "72Sca", "舟狀骨"),
    mayfield: wrap(`<rect x="14" y="34" width="13" height="16" rx="4" ${BONE}/><rect x="30" y="36" width="13" height="14" rx="4" fill="#ef4444" stroke="#fca5a5" stroke-width="1.3"/><rect x="46" y="34" width="11" height="15" rx="4" ${BONE}/><rect x="26" y="16" width="18" height="14" rx="4" ${BONE_DIM}/><path d="M14 31 Q34 26 56 32" ${FX_DASH}/>`, "Peril", "月骨周圍"),
  },
  "hand-metacarpal-phalanx": {
    "77_mc": wrap(`<path d="M26 14 C29 10 39 10 42 14 L39 54 L43 58 L25 58 L29 54 Z" ${BONE}/><path d="M26 20 L42 22" ${FX}/><path d="M28 50 L41 58" ${FX_DASH}/>`, "77MC", "掌骨"),
    "78_ph": wrap(`<rect x="27" y="10" width="14" height="22" rx="4" ${BONE}/><rect x="26" y="36" width="16" height="24" rx="4" ${BONE}/><path d="M26 44 L42 50" ${FX}/>`, "78Ph", "指骨/PIP"),
  },
  "cervical-spine-fx": {
    c12: wrap(`<path d="M26 18 C26 10 42 10 42 18 L42 36 L52 44 L52 54 L16 54 L16 44 L26 36 Z" ${BONE}/><path d="M25 35 L43 35" ${FX}/>`, "C1-2", "上頸椎"),
    c37: wrap(`${SPINE_LAT_BASE}<path d="M15 30 L35 42" ${FX}/><path d="M36 26 L53 29" ${FX_DASH}/>`, "C3-7", "下頸椎"),
  },
  "thoracolumbar-fx": {
    tl_A: wrap(`${SPINE_LAT_BASE}<path d="M15 29 L36 39" ${FX}/><path d="M35 30 L39 36 L35 42" fill="#ef4444"/>`, "TypeA", "壓迫/爆裂"),
    tl_BC: wrap(`${SPINE_LAT_BASE}<path d="M14 35 L54 35" ${FX}/><path d="M46 22 L52 27" stroke="#fbbf24" stroke-width="2"/>`, "B / C", "PLC/脫位"),
  },
  "hip-infection": {
    native_hip: wrap(`${PROX_FEMUR_BASE}<circle cx="23" cy="21" r="14" fill="#ef4444" fill-opacity="0.28" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="3,2"/>`, "Native", "原生髖"),
    pji_hip: wrap(`${PROX_FEMUR_BASE}<path d="M23 21 L42 36 L41 56" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/><circle cx="23" cy="21" r="14" fill="#ef4444" fill-opacity="0.28" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="3,2"/>`, "PJI", "人工髖感染"),
  },
  "msk-infection": {
    septic_knee: wrap(`${DIST_FEMUR_BASE}<ellipse cx="34" cy="54" rx="18" ry="8" fill="#ef4444" fill-opacity="0.32" stroke="#ef4444" stroke-width="1.8"/>`, "Knee", "膝感染"),
    nec_hand_spine: wrap(`<rect x="14" y="16" width="40" height="36" rx="8" fill="#ef4444" fill-opacity="0.22" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="3,2"/><path d="M22 34 L31 34 L34 26 L38 42 L41 34 L48 34" stroke="#fbbf24" stroke-width="2.2" fill="none" stroke-linecap="round"/>`, "Emerg", "壞死/手/脊"),
  },
  "hip-dislocation": {
    hip_disl: wrap(`<path d="M14 14 C24 14 32 22 32 34 C32 46 24 54 14 54" fill="none" stroke="#94a3b8" stroke-width="3"/><circle cx="48" cy="24" r="10" ${BONE}/><path d="M35 32 L44 26" ${FX}/>`, "Disl", "髖脫位"),
  },
  "shoulder-dislocation": {
    sh_disl: wrap(`<path d="M16 14 L28 22 L28 44 L16 54 Z" ${BONE_DIM}/><circle cx="46" cy="40" r="10" ${BONE}/><path d="M31 32 L40 38" ${FX}/>`, "Disl", "肩脫位"),
  },
  "elbow-dislocation": {
    el_disl: wrap(`<path d="M24 8 L36 8 L36 34 C36 39 24 39 24 34 Z" ${BONE_DIM}/><path d="M34 38 L52 38 L52 50 L28 50 L28 42 Z" ${BONE}/><path d="M32 34 L42 40" ${FX}/>`, "Disl", "肘脫位"),
  },
  "knee-dislocation": {
    kd: wrap(`<path d="M20 8 L38 8 L38 30 L20 30 Z" ${BONE_DIM}/><path d="M30 38 L48 38 L48 60 L30 60 Z" ${BONE}/><path d="M28 28 L39 40" ${FX}/><line x1="54" y1="10" x2="54" y2="58" stroke="#ef4444" stroke-width="2.2" stroke-dasharray="3,2"/>`, "KD/ABI", "膝脫位"),
  },
}

const DEFAULT_FALLBACK = wrap(`${SHAFT_BASE}<path d="M26 30 L42 38" ${FX}/>`, "AO")

export function getAoBranchThumbSvg(playbookId: string, branchId: string): string {
  return BRANCH_SVG_MAP[playbookId]?.[branchId] || DEFAULT_FALLBACK
}

/**
 * Step-2 Visual Fracture-Pattern SVG generator:
 * Produces a DISTINCT bone + fracture-line illustration for every subtype
 * so residents can visually compare "哪張圖最像我的 X-ray / CT" just like AO Surgery Reference!
 */
export function getAoSubOptionThumbSvg(playbookId: string, branchId: string, aoCode: string): string {
  const c = aoCode.toLowerCase()

  // 1. Proximal Tibia (41B / 41C / Schatzker I-VI) — exact user example!
  if (playbookId === "tibial-plateau") {
    if (c.includes("41b1") || c.includes("schatzker i)"))
      return wrap(`${PROX_TIBIA_BASE}<path d="M25 14 L23 28 L17 34" ${FX}/>`, "41B1", "純劈裂")
    if (c.includes("41b2") || c.includes("schatzker iii"))
      return wrap(`${PROX_TIBIA_BASE}<rect x="20" y="17" width="11" height="7" rx="1" fill="#ef4444" fill-opacity="0.45" stroke="#ef4444" stroke-width="2"/><path d="M25 10 L25 16 M22 13 L25 16 L28 13" stroke="#fbbf24" stroke-width="1.8" fill="none"/>`, "41B2", "純塌陷")
    if (c.includes("medial") || c.includes("schatzker iv"))
      return wrap(`${PROX_TIBIA_BASE}<path d="M41 14 L43 29 L48 35" ${FX}/><path d="M46 18 L52 24" stroke="#fbbf24" stroke-width="2" fill="none"/>`, "41B3m", "內側平台")
    if (c.includes("41b3") || c.includes("schatzker ii"))
      return wrap(`${PROX_TIBIA_BASE}<path d="M27 14 L24 29 L17 34" ${FX}/><rect x="25" y="18" width="9" height="6" rx="1" fill="#ef4444" fill-opacity="0.45" stroke="#ef4444" stroke-width="1.8"/>`, "41B3", "劈裂+塌陷")
    if (c.includes("41c1") || c.includes("schatzker v"))
      return wrap(`${PROX_TIBIA_BASE}<path d="M24 14 L34 31 L44 14" ${FX}/><path d="M34 31 L24 38 M34 31 L44 38" ${FX}/>`, "41C1/2", "雙髁 Y型")
    if (c.includes("41c3") || c.includes("schatzker vi"))
      return wrap(`${PROX_TIBIA_BASE}<path d="M23 14 L28 31 M34 14 L35 31 M44 14 L40 31" ${FX}/><path d="M23 33 L46 33 M25 40 L44 37" ${FX}/>`, "41C3", "雙髁粉碎")
  }

  // 2. Distal Femur (33A / 33B / 33C / Hoffa)
  if (playbookId === "distal-femur") {
    if (c.includes("33a2")) return wrap(`${DIST_FEMUR_BASE}<path d="M25 33 L43 37" ${FX}/>`, "33A2", "髁上單純")
    if (c.includes("33a3")) return wrap(`${DIST_FEMUR_BASE}<path d="M25 28 L43 34 M24 39 L43 32 M32 30 L37 40" ${FX}/>`, "33A3", "髁上粉碎")
    if (c.includes("33b1") || c.includes("unicondylar")) return wrap(`${DIST_FEMUR_BASE}<path d="M40 35 L40 58" ${FX}/>`, "33B1/2", "單髁矢狀")
    if (c.includes("33b3") || c.includes("hoffa")) return wrap(`${DIST_FEMUR_LAT}<path d="M40 35 L38 58" ${FX}/><text x="48" y="49" font-size="8" font-weight="800" fill="#fbbf24">後</text>`, "33B3", "Hoffa冠狀")
    if (c.includes("33c1") || c.includes("33c2")) return wrap(`${DIST_FEMUR_BASE}<path d="M24 36 L44 36 M34 36 L34 56" ${FX}/>`, "33C1/2", "T/Y雙髁")
    if (c.includes("33c3")) return wrap(`${DIST_FEMUR_BASE}<path d="M24 33 L44 38 M34 35 L34 56 M26 42 L43 52 M41 42 L26 53" ${FX}/>`, "33C3", "關節粉碎")
  }

  // 3. Femoral Neck (31B1 / B2 / B3)
  if (playbookId === "femoral-neck") {
    if (c.includes("31b1.1") || c.includes("garden i")) return wrap(`${PROX_FEMUR_BASE}<path d="M25 14 L32 28" ${FX_DASH}/><path d="M18 14 L23 11" stroke="#38bdf8" stroke-width="2"/>`, "31B1.1", "外翻嵌插")
    if (c.includes("≥20")) return wrap(`${PROX_FEMUR_LAT}<path d="M23 27 L39 29" ${FX}/><path d="M26 20 L38 14" stroke="#fbbf24" stroke-width="2"/>`, "Tilt≥20°", "Lat後倒!")
    if (c.includes("31b1.2")) return wrap(`${PROX_FEMUR_BASE}<path d="M25 13 L33 29" ${FX}/>`, "31B1.2", "無移位")
    if (c.includes("31b1.3") || c.includes("garden iii")) return wrap(`<circle cx="19" cy="25" r="10" ${BONE}/><path d="M31 25 L41 31 L47 26 C50 25 52 28 51 33 L49 62 L36 62 L37 44 L31 40 Z" ${BONE}/><path d="M27 18 L32 34" ${FX}/>`, "31B1.3", "移位 III/IV")
    if (c.includes("pauwels iii") || c.includes("31b2.3")) return wrap(`${PROX_FEMUR_BASE}<path d="M33 15 L33 41" ${FX}/><text x="14" y="45" font-size="8" font-weight="800" fill="#fbbf24">&gt;50°</text>`, "31B2.3", "垂直剪力")
    if (c.includes("31b2.1")) return wrap(`${PROX_FEMUR_BASE}<path d="M30 19 L36 37" ${FX}/>`, "31B2.1", "經頸中段")
    if (c.includes("31b3")) return wrap(`${PROX_FEMUR_BASE}<path d="M37 25 L36 45" ${FX}/>`, "31B3", "股骨頸底")
  }

  // 4. Intertrochanteric (31A1 / A2 / A3)
  if (playbookId === "intertrochanteric") {
    if (c.includes("31a1.2")) return wrap(`${PROX_FEMUR_BASE}<path d="M47 28 L33 44" ${FX}/>`, "31A1.2", "2-part穩定")
    if (c.includes("31a1.3")) return wrap(`${PROX_FEMUR_BASE}<path d="M47 28 L33 44" ${FX}/><path d="M48 33 L48 45" stroke="#38bdf8" stroke-width="2.2"/>`, "31A1.3", "外側壁厚")
    if (c.includes("31a2.2")) return wrap(`${PROX_FEMUR_BASE}<path d="M47 28 L33 44 M38 38 L31 45" ${FX}/>`, "31A2.2", "小轉子碎")
    if (c.includes("31a2.3")) return wrap(`${PROX_FEMUR_BASE}<path d="M48 28 L33 44 M42 34 L49 43 M38 38 L31 45" ${FX}/>`, "31A2.3", "外側壁薄碎")
    if (c.includes("31a3.1") || c.includes("reverse")) return wrap(`${PROX_FEMUR_BASE}<path d="M33 35 L49 48" ${FX}/>`, "31A3", "反斜線")
    if (c.includes("31a3.3")) return wrap(`${PROX_FEMUR_BASE}<path d="M33 35 L49 48 M48 42 L35 56" ${FX}/>`, "31A3.3", "延轉子下")
  }

  // 5. Acetabulum (62A / 62B / 62C)
  if (playbookId === "acetabulum-fracture") {
    if (c.includes("62a1")) return wrap(`${ACETABULUM_BASE}<path d="M41 26 C46 31 47 38 44 45" ${FX}/>`, "62A1", "後壁")
    if (c.includes("62a2")) return wrap(`${ACETABULUM_BASE}<path d="M34 25 L38 42 L36 60" ${FX}/>`, "62A2", "後柱")
    if (c.includes("62a3")) return wrap(`${ACETABULUM_BASE}<path d="M21 20 L31 35 L25 56" ${FX}/>`, "62A3", "前壁/前柱")
    if (c.includes("post wall")) return wrap(`${ACETABULUM_BASE}<path d="M21 33 L45 36 M41 25 C46 31 47 39 43 45" ${FX}/>`, "62B1+PW", "橫斷+後壁")
    if (c.includes("62b1")) return wrap(`${ACETABULUM_BASE}<path d="M21 33 L45 36" ${FX}/>`, "62B1", "純橫斷")
    if (c.includes("62b2")) return wrap(`${ACETABULUM_BASE}<path d="M21 32 L45 36 M33 34 L34 60" ${FX}/>`, "62B2", "T型斷閉孔")
    if (c.includes("62b3")) return wrap(`${ACETABULUM_BASE}<path d="M21 22 L33 36 L44 38 M30 22 Q34 18 38 22" ${FX}/>`, "62B3", "前柱+後橫")
    if (c.includes("62c3")) return wrap(`${ACETABULUM_BASE}<path d="M18 16 L45 34 M31 28 L33 60 M18 32 L12 37 L18 39" ${FX}/>`, "62C3", "雙柱+SI")
    if (c.includes("62c")) return wrap(`${ACETABULUM_BASE}<path d="M20 22 L46 34 M31 29 L33 59" ${FX}/><path d="M18 32 L12 37 L18 39" ${WARN}/>`, "62C", "雙柱 Spur")
  }

  // 6. Pilon & Calcaneus (43 & 82)
  if (playbookId === "pilon-calcaneus") {
    if (c.includes("43b")) return wrap(`${ANKLE_BASE}<path d="M35 30 L34 46" ${FX}/>`, "43B", "部分關節")
    if (c.includes("43c1") || c.includes("43c2")) return wrap(`${ANKLE_BASE}<path d="M24 33 L41 33 M33 33 L33 46" ${FX}/>`, "43C1/2", "完全關節")
    if (c.includes("43c3")) return wrap(`${ANKLE_BASE}<path d="M24 31 L41 33 M28 32 L27 46 M35 32 L37 46 M25 39 L40 42" ${FX}/>`, "43C3", "粉碎 Pilon")
    if (c.includes("tongue") || c.includes("82b")) return wrap(`${CALCANEUS_BASE}<path d="M36 27 L12 36" ${FX}/><path d="M12 31 L6 27" stroke="#fbbf24" stroke-width="2.2"/>`, "82B", "舌狀頂皮!")
    if (c.includes("sanders i)")) return wrap(`${CALCANEUS_BASE}<path d="M35 28 L37 46" ${FX_DASH}/>`, "Sanders I", "無移位")
    if (c.includes("sanders ii")) return wrap(`${CALCANEUS_BASE}<path d="M35 26 L38 51 M26 32 L36 39" ${FX}/>`, "Sand II/III", "關節塌陷")
    if (c.includes("sanders iv")) return wrap(`${CALCANEUS_BASE}<path d="M30 27 L33 52 M39 25 L43 52 M20 38 L50 38" ${FX}/>`, "Sand IV", "嚴重粉碎")
  }

  // 7. Ankle (44A / B / C)
  if (playbookId === "ankle-fracture") {
    if (c.includes("44a1")) return wrap(`${ANKLE_BASE}<path d="M15 47 L22 47" ${FX}/>`, "44A1", "單外踝下")
    if (c.includes("44a2")) return wrap(`${ANKLE_BASE}<path d="M15 47 L22 47 M39 40 L43 49" ${FX}/>`, "44A2/3", "內踝垂直")
    if (c.includes("44b1")) return wrap(`${ANKLE_BASE}<path d="M15 36 L22 44" ${FX}/>`, "44B1", "單外踝穩定")
    if (c.includes("44b2")) return wrap(`${ANKLE_BASE}<path d="M15 36 L22 44 M39 43 L45 47" ${FX}/>`, "44B2", "雙踝不穩")
    if (c.includes("44b3")) return wrap(`${ANKLE_BASE}<path d="M15 36 L22 44 M39 43 L45 47 M27 39 L38 45" ${FX}/>`, "44B3", "三踝骨折")
    if (c.includes("44c3") || c.includes("maisonneuve")) return wrap(`${ANKLE_BASE}<path d="M15 11 L21 15" ${FX}/><line x1="18" y1="38" x2="25" y2="38" stroke="#ef4444" stroke-width="2.4"/><path d="M39 43 L45 47" ${FX}/>`, "44C3", "高位腓骨!")
    if (c.includes("44c")) return wrap(`${ANKLE_BASE}<path d="M15 22 L22 27" ${FX}/><line x1="18" y1="38" x2="25" y2="38" stroke="#ef4444" stroke-width="2.2"/>`, "44C1/2", "韌帶上")
  }

  // 8. Long bone shafts (Femur 32, Tibia 42, Humerus 12)
  if (playbookId === "femoral-shaft" || playbookId === "tibia-fibula-shaft" || playbookId === "humeral-shaft") {
    const fib = playbookId === "tibia-fibula-shaft" ? `<line x1="17" y1="10" x2="17" y2="60" stroke="#94a3b8" stroke-width="3"/>` : ""
    if (c.includes("spiral") || c.includes("holstein")) return wrap(`${SHAFT_BASE}${fib}<path d="M26 22 C38 28 30 38 42 46" ${FX}/>`, "A1", "螺旋型")
    if (c.includes("oblique")) return wrap(`${SHAFT_BASE}${fib}<path d="M26 25 L42 41" ${FX}/>`, "A2", "斜斷型")
    if (c.includes("transverse") || c.includes("a2/a3")) return wrap(`${SHAFT_BASE}${fib}<path d="M26 34 L42 34" ${FX}/>`, "A3", "橫斷型")
    if (c.includes("intact wedge") || c.includes("42b")) return wrap(`${SHAFT_BASE}${fib}<path d="M26 25 L41 34 L26 44" ${FX}/>`, "B2", "單楔形")
    if (c.includes("fragmentary")) return wrap(`${SHAFT_BASE}${fib}<path d="M26 23 L41 34 L26 45 M31 29 L38 40" ${FX}/>`, "B3", "碎楔形")
    if (c.includes("segmental")) return wrap(`${SHAFT_BASE}${fib}<path d="M26 21 L42 23 M26 45 L42 43" ${FX}/>`, "C2", "雙段節段")
    if (c.includes("comminuted") || c.includes("42c") || c.includes("complex")) return wrap(`${SHAFT_BASE}${fib}<path d="M26 22 L42 29 M26 44 L42 39 M34 25 L31 43 M28 33 L41 34" ${FX}/>`, "C3", "粉碎型")
  }

  // 9. Distal Radius (2R3)
  if (playbookId === "distal-radius") {
    if (c.includes("2r3a2")) return wrap(`${DIST_RADIUS_BASE}<path d="M17 38 L35 39" ${FX_DASH}/>`, "2R3A2", "關節外穩")
    if (c.includes("2r3a3")) return wrap(`${DIST_RADIUS_BASE}<path d="M17 37 L35 39 M21 34 L32 42" ${FX}/>`, "2R3A3", "背側粉碎")
    if (c.includes("2r3b") || c.includes("barton")) return wrap(`${DIST_RADIUS_BASE}<path d="M22 36 L34 50" ${FX}/>`, "2R3B", "部分剪力")
    if (c.includes("2r3c")) return wrap(`${DIST_RADIUS_BASE}<path d="M17 37 L35 39 M26 38 L26 51 M21 40 L31 50" ${FX}/>`, "2R3C", "完全關節")
  }

  // 10. Thoracolumbar & Cervical Spine
  if (playbookId === "thoracolumbar-fx" || playbookId === "cervical-spine-fx") {
    if (c.includes("a1") || c.includes("a0–a2")) return wrap(`${SPINE_LAT_BASE}<path d="M14 28 L29 36" ${FX}/>`, "A1", "前柱楔壓")
    if (c.includes("a3")) return wrap(`${SPINE_LAT_BASE}<path d="M14 28 L36 37" ${FX}/><path d="M35 29 L39 34 L35 38" fill="#ef4444"/>`, "A3", "不完全爆裂")
    if (c.includes("a4")) return wrap(`${SPINE_LAT_BASE}<path d="M14 29 L36 37 M14 42 L36 34" ${FX}/><path d="M35 29 L41 35 L35 42" fill="#ef4444"/>`, "A4", "完全爆裂!")
    if (c.includes("b1/b2") || c.includes("plc")) return wrap(`${SPINE_LAT_BASE}<path d="M14 35 L54 36" ${FX}/><path d="M46 21 L52 29" stroke="#fbbf24" stroke-width="2.2"/>`, "B1/B2", "PLC張力斷")
    if (c.includes("b3") || c.includes("hyperextension")) return wrap(`${SPINE_LAT_BASE}<path d="M12 27 L34 26" ${FX}/><path d="M10 24 L16 20 M10 28 L16 32" stroke="#fbbf24" stroke-width="1.8" fill="none"/>`, "B3", "過伸張口")
    if (c.includes("type c") || c.includes("b/c") || c.includes("disloc")) return wrap(`<rect x="20" y="10" width="22" height="14" rx="2" ${BONE}/><rect x="12" y="29" width="22" height="14" rx="2" ${BONE}/><rect x="12" y="48" width="22" height="14" rx="2" ${BONE_DIM}/><path d="M10 26 L56 26" ${FX}/>`, "Type C", "滑脫脫位!")
    if (c.includes("jefferson")) return wrap(`<ellipse cx="34" cy="34" rx="20" ry="15" fill="none" stroke="#cbd5e1" stroke-width="6"/><path d="M14 24 L20 28 M48 24 L54 28 M16 44 L22 40 M46 44 L52 40" ${FX}/>`, "C1", "Jefferson")
    if (c.includes("odontoid type ii")) return wrap(`<path d="M26 16 C26 9 42 9 42 16 L42 36 L52 44 L52 54 L16 54 L16 44 L26 36 Z" ${BONE}/><path d="M24 35 L44 35" ${FX}/>`, "C2 II", "齒突腰部")
    if (c.includes("hangman") || c.includes("odontoid iii")) return wrap(`<path d="M26 16 C26 9 42 9 42 16 L42 36 L52 44 L52 54 L16 54 L16 44 L26 36 Z" ${BONE}/><path d="M20 42 L48 44" ${FX}/>`, "C2 III", "體/峽部")
  }

  // 11. Pediatric Supracondylar (Gartland)
  if (playbookId === "pediatric-supracondylar") {
    if (c.includes("gartland i)")) return wrap(`<path d="M28 8 L39 8 L39 38 C43 44 42 52 35 54 C28 54 25 46 28 38 Z" ${BONE}/><line x1="28" y1="10" x2="28" y2="56" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="2.5,2"/><path d="M26 37 L41 37" ${FX_DASH}/>`, "G-I", "無移位")
    if (c.includes("iia") || c.includes("iib")) return wrap(`<path d="M28 8 L39 8 L39 37 L28 37 Z" ${BONE}/><path d="M32 37 C43 39 48 48 41 54 C35 56 30 50 32 37 Z" ${BONE}/><path d="M27 37 L42 37" ${FX}/>`, c.includes("iib") ? "G-IIB" : "G-IIA", c.includes("iib") ? "後傾+旋轉" : "後傾單純")
    if (c.includes("iii") || c.includes("iv")) return wrap(`<path d="M23 8 L34 8 L34 36 L23 36 Z" ${BONE}/><path d="M40 34 C50 36 53 45 47 52 C41 55 36 47 40 34 Z" ${BONE}/><path d="M34 34 L40 39" ${FX}/>`, "G-III", "完全脫離!")
    if (c.includes("flexion")) return wrap(`<path d="M32 8 L43 8 L43 36 L32 36 Z" ${BONE}/><path d="M18 35 C28 33 34 42 29 51 C22 54 15 47 18 35 Z" ${BONE}/><path d="M28 36 L43 36" ${FX}/>`, "Flex", "前移尺神經")
  }

  // 12. Proximal Humerus (Neer 1/2/3/4 part)
  if (playbookId === "proximal-humerus") {
    if (c.includes("1-part")) return wrap(`${PROX_HUMERUS_BASE}<path d="M27 32 L43 31" ${FX_DASH}/>`, "11A", "微移位")
    if (c.includes("gt >5")) return wrap(`${PROX_HUMERUS_BASE}<path d="M36 16 L43 28" ${FX}/><path d="M43 18 L48 13" stroke="#fbbf24" stroke-width="2"/>`, "11A1", "大結節移位")
    if (c.includes("2-part")) return wrap(`${PROX_HUMERUS_BASE}<path d="M26 32 L44 31" ${FX}/>`, "11A2/3", "外科頸2部")
    if (c.includes("3-part")) return wrap(`${PROX_HUMERUS_BASE}<path d="M26 32 L44 31 M36 16 L39 31" ${FX}/>`, "11B", "3-part")
    if (c.includes("4-part")) return wrap(`${PROX_HUMERUS_BASE}<path d="M26 32 L44 31 M36 16 L38 31 M24 19 L34 31" ${FX}/>`, "11C", "4-part/劈頭")
  }

  // 13. Forearm Shaft (BBFA / Monteggia / Galeazzi / Nightstick)
  if (playbookId === "forearm-shaft") {
    if (c.includes("monteggia")) return wrap(`<rect x="19" y="18" width="9" height="44" rx="3" ${BONE}/><rect x="39" y="8" width="10" height="52" rx="3" ${BONE}/><path d="M38 26 L50 30" ${FX}/><circle cx="14" cy="14" r="5" fill="#ef4444" stroke="#fca5a5" stroke-width="1.3"/>`, "Mont", "尺斷+橈頭脫")
    if (c.includes("galeazzi")) return wrap(`<rect x="19" y="8" width="10" height="52" rx="3" ${BONE}/><rect x="39" y="8" width="9" height="44" rx="3" ${BONE}/><path d="M18 42 L30 46" ${FX}/><circle cx="48" cy="54" r="5" fill="#ef4444" stroke="#fca5a5" stroke-width="1.3"/>`, "Gale", "橈斷+DRUJ脫")
    if (c.includes("nightstick")) return wrap(`<rect x="19" y="8" width="10" height="52" rx="3" ${BONE_DIM}/><rect x="39" y="8" width="10" height="52" rx="3" ${BONE}/><path d="M38 34 L50 36" ${FX}/>`, "2U2A", "單尺骨幹")
    return wrap(`<rect x="19" y="8" width="10" height="52" rx="3" ${BONE}/><rect x="39" y="8" width="10" height="52" rx="3" ${BONE}/><path d="M18 32 L30 37 M38 30 L50 35" ${FX}/>`, "BBFA", "雙骨幹斷")
  }

  // 14. Pelvic Ring (61A/B/C)
  if (playbookId === "pelvic-ring") {
    if (c.includes("61a1")) return wrap(`${PELVIS_BASE}<path d="M11 19 L17 24" ${FX}/>`, "61A1", "撕脫穩定")
    if (c.includes("61a2.1")) return wrap(`${PELVIS_BASE}<path d="M12 16 L22 26" ${FX}/>`, "61A2.1", "髂骨翼")
    if (c.includes("61a2.2")) return wrap(`${PELVIS_BASE}<path d="M22 46 L27 54" ${FX}/>`, "61A2.2", "恥骨支")
    if (c.includes("61a3")) return wrap(`${PELVIS_BASE}<path d="M30 27 L38 27" ${FX}/>`, "61A3", "遠薦/尾骨")
    if (c.includes("apc2")) return wrap(`${PELVIS_BASE}<line x1="34" y1="43" x2="34" y2="57" ${FX}/><path d="M29 50 L23 50 M39 50 L45 50" stroke="#fbbf24" stroke-width="2"/>`, "61B1", "Open-book")
    if (c.includes("lc1")) return wrap(`${PELVIS_BASE}<path d="M22 47 L28 54 M28 16 L29 29" ${FX_DASH}/>`, "61B2.1", "LC1 側壓")
    if (c.includes("lc2")) return wrap(`${PELVIS_BASE}<path d="M22 47 L28 54 M22 15 L28 29" ${FX}/>`, "61B2.2", "LC2新月")
    if (c.includes("lc3")) return wrap(`${PELVIS_BASE}<path d="M22 47 L28 54 M42 47 L47 54 M26 16 L29 30 M42 16 L39 30" ${FX}/>`, "61B3", "LC3風掃")
    if (c.includes("61c1")) return wrap(`${PELVIS_BASE}<line x1="34" y1="43" x2="34" y2="57" ${FX}/><line x1="27" y1="13" x2="29" y2="32" ${FX}/><path d="M17 15 L17 6 M14 9 L17 6 L20 9" stroke="#fbbf24" stroke-width="2" fill="none"/>`, "61C1", "單側垂直")
    if (c.includes("61c3")) return wrap(`${PELVIS_BASE}<path d="M28 14 L29 32 M40 14 L39 32 M28 23 L40 23" ${FX}/>`, "61C3", "H型薦骨!")
  }

  // 15. Clean bespoke fallback using branch thumb with subtype badge
  const shortBadge = aoCode.replace(/^AO\s+/i, "").split(/[\s(/]/)[0].slice(0, 7)
  const branchSvg = getAoBranchThumbSvg(playbookId, branchId)
  return branchSvg.replace(/<text x="5" y="10\.8"[^>]*>[^<]*<\/text>/, `<text x="5" y="10.8" font-family="system-ui,sans-serif" font-size="8.2" font-weight="800" fill="#fbbf24">${shortBadge}</text>`)
}
