/**
 * 小兒骨折專屬覆蓋層（Pediatric Overlay）與 Salter-Harris I–V 視覺圖卡資料
 * 依據 Rockwood & Wilkins Fractures in Children 10th + AO Pediatric Trauma + OrthoNote 兒童機轉整理。
 * 當病患年齡 <= 15y 或輸入包含小兒/生長板/Torus/Greenstick/Tillaux/Triplane 等關鍵字時自動啟用，
 * 徹底取代「成人骨折標題」並帶出 Salter-Harris 看圖點選、年齡重塑角度門檻與小兒專屬石膏/手術適應症。
 */

export interface PediatricVisualOption {
  code: string
  label: string
  sublabel: string
  treatmentCue: string
  thumbSvg: string
}

export interface PediatricOverlayProfile {
  titleEn: string
  titleZh: string
  defaultDxEn: string
  alertBanner: string
  showSalterHarris: boolean
  remodelingRule: string
  keyImagingTips: string[]
  nonOpIndications: string[]
  opIndications: string[]
  splintId: string
  aoPedsUrl: string
  extraOptions?: PediatricVisualOption[]
}

function shWrap(inner: string, badge: string, sub: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 68 68" width="84" height="84"><rect width="68" height="68" rx="8" fill="#0f172a"/>${inner}<rect x="2" y="2" rx="3" width="${Math.min(64, Math.max(24, badge.length * 5.6 + 8))}" height="12" fill="#0f172a" fill-opacity="0.9"/><text x="5" y="10.8" font-family="system-ui,sans-serif" font-size="8.2" font-weight="800" fill="#fbbf24">${badge}</text><rect x="2" y="54" rx="3" width="64" height="12" fill="#0f172a" fill-opacity="0.86"/><text x="34" y="62.5" text-anchor="middle" font-family="system-ui,sans-serif" font-size="7.2" font-weight="700" fill="#e2e8f0">${sub}</text></svg>`
}

const P_BONE = 'fill="#cbd5e1" stroke="#f8fafc" stroke-width="1.3" stroke-linejoin="round"'
const P_PHYSIS = 'fill="none" stroke="#38bdf8" stroke-width="2.6" stroke-dasharray="3,2"'
const P_FX = 'fill="none" stroke="#ef4444" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"'
const P_JOINT = 'fill="none" stroke="#22d3ee" stroke-width="1.3" stroke-dasharray="2.5,2"'

// Standard pediatric metaphysis + physis (blue band) + epiphysis base
const PEDS_PHYSIS_BASE = `
  <path d="M22 6 L46 6 L48 33 L20 33 Z" ${P_BONE}/>
  <rect x="19" y="33" width="30" height="5" rx="1.5" fill="#0ea5e9" fill-opacity="0.45" stroke="#38bdf8" stroke-width="1.1"/>
  <path d="M19 38 L49 38 C51 45 48 51 42 52 L26 52 C20 51 17 45 19 38 Z" ${P_BONE}/>
  <path d="M16 53 Q34 56 52 53" ${P_JOINT}/>
`

/** Salter-Harris I–V 視覺圖卡（S-A-L-T-E-R 口訣） */
export const SALTER_HARRIS_CARDS: PediatricVisualOption[] = [
  {
    code: "Salter-Harris I",
    label: "S: Straight across（純橫跨生長板）",
    sublabel: "X光可能正常，局部生長板壓痛！",
    treatmentCue: "多數閉鎖復位＋石膏（4 週）；X 光無移位若 physis 壓痛亦先副木固定 2 週重照。逾 7 天勿硬推。",
    thumbSvg: shWrap(
      `${PEDS_PHYSIS_BASE}<path d="M17 35.5 L51 35.5" ${P_FX}/><path d="M47 35.5 L54 35.5" stroke="#fbbf24" stroke-width="2"/>`,
      "SH I",
      "純經生長板",
    ),
  },
  {
    code: "Salter-Harris II",
    label: "A: Above（最常見 75–85%！）",
    sublabel: "生長板＋幹骺端三角骨片 (Thurston-Holland)",
    treatmentCue: "最常見！輕柔 90% 牽引＋10% 平移一次復位＋三點塑形石膏（勿反覆硬推傷 physis）；逾 7 天跑掉不再重復位。遠端股骨 SH II 生長停滯率高達 35–50%！",
    thumbSvg: shWrap(
      `${PEDS_PHYSIS_BASE}<path d="M18 35.5 L36 35.5 L47 21" ${P_FX}/><polygon points="36,33 47,21 48,33" fill="#fbbf24" fill-opacity="0.35"/>`,
      "SH II",
      "Thurston-Holland",
    ),
  },
  {
    code: "Salter-Harris III",
    label: "L: Lower（牽涉關節面！）",
    sublabel: "生長板＋骨骺裂入關節（如 Tillaux）",
    treatmentCue: "屬關節內骨折！必排 CT 評估關節面階梯：移位 > 2 mm 須解剖復位＋平行骨骺螺絲/光滑 K-wire（避免跨生長板打螺絲）。",
    thumbSvg: shWrap(
      `${PEDS_PHYSIS_BASE}<path d="M18 35.5 L36 35.5 L36 53" ${P_FX}/>`,
      "SH III",
      "骨骺入關節!",
    ),
  },
  {
    code: "Salter-Harris IV",
    label: "T: Through Everything（貫穿關節！）",
    sublabel: "幹骺端＋生長板＋骨骺（Lateral condyle / Triplane）",
    treatmentCue: "高生長停滯風險（約 40%）！移位 > 2 mm 一律解剖復位內固定（CT 評估關節面，避開生長板骨橋形成）。",
    thumbSvg: shWrap(
      `${PEDS_PHYSIS_BASE}<path d="M46 19 L34 35.5 L34 53" ${P_FX}/>`,
      "SH IV",
      "貫穿三層!",
    ),
  },
  {
    code: "Salter-Harris V",
    label: "R: Rammed / Crush（生長板壓碎）",
    sublabel: "軸向重壓致生長板變窄，初期極易漏診",
    treatmentCue: "最高生長停滯風險！初期常僅見生長板間隙變窄，須無負重保護並每 3–6 個月追蹤 X 光監測 physeal bar。",
    thumbSvg: shWrap(
      `${PEDS_PHYSIS_BASE}<path d="M22 33 L46 38 M22 38 L46 33" ${P_FX}/><path d="M34 11 L34 25 M30 21 L34 26 L38 21" stroke="#fbbf24" stroke-width="2" fill="none"/>`,
      "SH V",
      "生長板壓碎!",
    ),
  },
]

/** 小兒遠端橈骨專屬非生長板型態圖卡（Torus / Greenstick / Complete） */
export const PEDS_DISTAL_RADIUS_EXTRA: PediatricVisualOption[] = [
  {
    code: "Torus / Buckle fx (AO 23r-M/2.1)",
    label: "Torus 扣環／壓迫骨折（44% 最常見）",
    sublabel: "單側皮質隆起，骨膜完整、本質穩定",
    treatmentCue: "不需復位！可拆式腕副木（Removable wrist splint）或短臂石膏 3–4 週即可，免開刀、極少移位。",
    thumbSvg: shWrap(
      `<path d="M23 7 L45 7 L46 21 C50 24 50 28 46 31 L47 45 L21 45 L22 31 C18 28 18 24 22 21 Z" ${P_BONE}/><path d="M46 21 C51 24 51 28 46 31" ${P_FX}/><path d="M21 36 L47 36" ${P_PHYSIS}/>`,
      "Torus",
      "扣環穩定",
    ),
  },
  {
    code: "Greenstick fx (AO 23r-M/2)",
    label: "Greenstick 青枝骨折",
    sublabel: "一側皮質張力斷裂、對側彎曲未全斷",
    treatmentCue: "依旋轉方向復位（口訣：手掌轉向變形方向 — Apex volar 用 pronation，Apex dorsal 用 supination）＋三點塑形石膏 4–6 週。",
    thumbSvg: shWrap(
      `<path d="M22 7 L44 7 L46 26 L51 45 L27 47 L23 28 Z" ${P_BONE}/><path d="M23 27 L37 26" ${P_FX}/><path d="M25 39 L49 38" ${P_PHYSIS}/>`,
      "Greenstick",
      "單側斷裂彎曲",
    ),
  },
  {
    code: "Complete Metaphyseal / Bayonet (AO 23r-M/3)",
    label: "Complete 雙皮質／重疊移位 (Bayonet)",
    sublabel: "雙側皮質全斷，常背側移位 (Dinner-fork)",
    treatmentCue: "鎮靜下先誇大變形放鬆背側骨膜再牽引復位＋三點塑形短臂石膏（Cast index ≤0.7）；前 2 週每週追 X 光（再移位率 20–30%），復位不穩或合併 Median N 壓迫採 CRPP。",
    thumbSvg: shWrap(
      `<path d="M20 7 L38 7 L38 29 L20 29 Z" ${P_BONE}/><path d="M30 23 L48 23 L48 47 L30 47 Z" ${P_BONE}/><path d="M20 29 L38 29 M30 23 L48 23" ${P_FX}/><path d="M30 39 L48 39" ${P_PHYSIS}/>`,
      "Complete",
      "雙皮質/重疊",
    ),
  },
]

/** 小兒手肘（Lateral condyle / Medial epicondyle / Radial neck）額外圖卡 */
export const PEDS_ELBOW_EXTRA: PediatricVisualOption[] = [
  {
    code: "Lateral Condyle fx (SH IV / Jakob)",
    label: "Lateral Condyle 外髁骨折（SH IV！）",
    sublabel: "必加照 Internal Oblique！常低估移位",
    treatmentCue: "移位 <2 mm：長臂石膏密切每週追 X 光（極易延遲移位）；>2 mm：復位＋2–3 支分散光滑 K-wire（不可剝離後方血流！）。",
    thumbSvg: shWrap(
      `<path d="M23 6 L45 6 L49 36 C51 45 45 50 34 48 C23 50 17 45 19 36 Z" ${P_BONE}/><path d="M20 24 L31 48" ${P_FX}/><circle cx="24" cy="43" r="4" fill="#fbbf24" fill-opacity="0.55"/>`,
      "Lat Cond",
      "SH IV >2mm開",
    ),
  },
  {
    code: "Medial Epicondyle Avulsion",
    label: "Medial Epicondyle 內上髁撕脫",
    sublabel: "50% 合併肘脫臼，警惕骨塊卡入關節！",
    treatmentCue: "骨塊卡入關節內＝絕對手術適應症（先試 Valgus+Supination+腕指背屈拉出，失敗即開刀）；投擲/體操選手或 >10 mm 傾向螺絲固定。",
    thumbSvg: shWrap(
      `<path d="M23 6 L45 6 L49 36 C51 45 45 50 34 48 C23 50 17 45 19 36 Z" ${P_BONE}/><circle cx="52" cy="42" r="5" fill="#fbbf24" stroke="#ef4444" stroke-width="2"/><path d="M46 31 L50 38" ${P_FX}/>`,
      "Med Epi",
      "防卡入關節!",
    ),
  },
]

/** 小兒足踝（Tillaux / Triplane）額外圖卡 */
export const PEDS_ANKLE_EXTRA: PediatricVisualOption[] = [
  {
    code: "Tillaux fx (SH III, Anterolateral)",
    label: "Tillaux 骨折（SH III 前外側骨骺）",
    sublabel: "青少年生長板最後關閉處，AITFL 拉下",
    treatmentCue: "排 CT 測關節面移位：先試足「內旋」＋前外側按壓復位；若移位 >2 mm 須經皮或開放復位＋平行骨骺螺絲。",
    thumbSvg: shWrap(
      `<path d="M22 6 L46 6 L46 44 L22 44 Z" ${P_BONE}/><path d="M22 33 L46 33" ${P_PHYSIS}/><path d="M22 33 L32 33 L32 45" ${P_FX}/><rect x="22" y="34" width="10" height="10" fill="#fbbf24" fill-opacity="0.4"/>`,
      "Tillaux",
      "SH III 前外側",
    ),
  },
  {
    code: "Triplane fx (SH IV, Multiplanar)",
    label: "Triplane 三平面骨折（SH IV）",
    sublabel: "AP 像 SH III、Lateral 像 SH II，必排 CT！",
    treatmentCue: "必排薄切 CT 3D 評估 2-part/3-part 關節面！移位 >2 mm 須解剖復位＋骨骺與幹骺端螺絲固定。",
    thumbSvg: shWrap(
      `<path d="M22 6 L46 6 L46 44 L22 44 Z" ${P_BONE}/><path d="M22 33 L46 33" ${P_PHYSIS}/><path d="M44 16 L33 33 L33 45 M22 33 L33 33" ${P_FX}/>`,
      "Triplane",
      "SH IV 必做CT",
    ),
  },
]

export const PEDIATRIC_OVERLAY_BY_PLAYBOOK: Record<string, PediatricOverlayProfile> = {
  "distal-radius": {
    titleEn: "Pediatric Distal Radius / Physeal Fracture",
    titleZh: "小兒遠端橈骨／生長板骨折（Torus・Greenstick・Salter-Harris）",
    defaultDxEn: "pediatric distal radius fracture",
    alertBanner:
      "👶 小兒遠端橈骨模式：切勿套用成人開刀標準！兒童 >90% 採閉鎖復位＋石膏/副木。先分 Torus（免復位）、Greenstick、Complete 或 Salter-Harris（SH II 佔 85%；逾 7 天勿硬推重復位防生長停滯！）。",
    showSalterHarris: true,
    remodelingRule:
      "Rockwood 可接受殘餘角度：<5y 矢狀 35°/冠狀 25°｜5–10y 矢狀 25°/冠狀 25°｜10–13y 矢狀 男15°/女10°、冠狀 10°｜13–15y ≤5°（剩餘生長 ≥2 年重塑強；SH III/IV 關節面 >2mm 須解剖復位！）",
    keyImagingTips: [
      "PA + True Lateral（必看有無合併 Ulna 骨折 [50%]、Galeazzi equivalent 遠端尺骨生長板滑脫）",
      "X 光無明顯斷線但生長板壓痛：看 Pronator quadratus fat pad sign，疑 nondisplaced SH I 先固定保護",
      "青少年 SH III / SH IV（或 Triplane-equivalent）牽涉關節面 → 安排 CT 評估 >2 mm 階梯",
    ],
    nonOpIndications: [
      "Torus (Buckle) 骨折：本質穩定，直接 Removable wrist splint 或 Short-arm cast 3–4 週（免復位！）",
      "無移位／角度在年齡重塑範圍內：Short-arm cast 或 Sugar-tong splint（Cast index ≤ 0.7）4–6 週",
      "移位 Complete / SH II：鎮靜下輕柔一次閉鎖復位（90% 牽引＋10% 平移，勿反覆硬推）＋三點塑形石膏；前 2 週每週追 X 光",
      "晚來（>7 天）的 SH I/II 跑位：勿強行重復位（防 iatrogenic physeal arrest），靠重塑追蹤",
    ],
    opIndications: [
      "Open fracture、Floating elbow（同側肘＋腕骨折）、急性 Median nerve 壓迫／腕隧道症候群",
      "SH III / SH IV 關節面或生長板移位 > 2 mm（解剖復位＋光滑 K-wire / 螺絲）",
      "閉鎖復位失敗（骨膜或旋前方肌夾入）或追蹤再移位且超出剩餘年齡重塑範圍 → CRPP（1.1–1.6 mm 光滑 K-wire）",
    ],
    splintId: "sugar_tong",
    aoPedsUrl: "https://surgeryreference.aofoundation.org/orthopedic-trauma/pediatric-trauma/distal-forearm",
    extraOptions: PEDS_DISTAL_RADIUS_EXTRA,
  },
  "forearm-shaft": {
    titleEn: "Pediatric Forearm Shaft / Greenstick / Monteggia Fracture",
    titleZh: "小兒前臂骨幹／青枝／Monteggia 骨折",
    defaultDxEn: "pediatric forearm shaft fracture",
    alertBanner:
      "👶 小兒前臂模式：90% 採閉鎖復位＋長臂石膏！任何單純 Ulna 骨折或彎曲必查 Radiocapitellar line 排除 Monteggia！Greenstick 口訣：手掌轉向變形 Apex 方向。",
    showSalterHarris: false,
    remodelingRule:
      "<10y 可接受角度 15–20°（遠端）或 10–15°（中段）＋旋轉畸形 <30–45°；≥10y 要求 <10°。Bayonet 100% 移位 <8–10y 可接受，但不可旋轉卡鎖。",
    keyImagingTips: [
      "Forearm AP + Lat 必須完整包含肘關節與腕關節！每個角度 Radiocapitellar line 須通過 Capitellum 中心",
      "Greenstick：Apex volar（旋後傷）→ Pronation 復位；Apex dorsal（旋前傷）→ Supination 復位",
    ],
    nonOpIndications: [
      "大多數小兒 Both-bone / Greenstick 骨折：鎮靜閉鎖復位＋Long-arm 90° cast（三點＋骨間塑形，Cast index ≈ 0.7）固定 6 週",
      "兒童 Monteggia（Bado I）：扳直 Ulna 後屈肘 ≥90° Radial head 常自動復位 → 長臂石膏屈肘 100–120°",
    ],
    opIndications: [
      "Open fx、Floating elbow、Compartment syndrome（小兒看 3A！）",
      "≥10y 或閉鎖復位後角度超標／不穩定 → 彈性髓內釘（ESIN / TEN）；接近骨骼成熟改 ORIF plate",
      "Monteggia 復位後 Radial head 仍不穩或 Ulna 無法維持長度",
    ],
    splintId: "long_arm_posterior",
    aoPedsUrl: "https://surgeryreference.aofoundation.org/orthopedic-trauma/pediatric-trauma/forearm-shaft",
  },
  "pediatric-supracondylar": {
    titleEn: "Pediatric Elbow / Supracondylar / Condylar Fracture",
    titleZh: "小兒手肘骨折（肱骨髁上・外髁 SH IV・內上髁）",
    defaultDxEn: "pediatric supracondylar humerus fracture",
    alertBanner:
      "👶 小兒手肘模式：必背 CRITOE（1-3-5-7-9-11）！必查 AIN（比 OK）＋ Radial pulse（White pulseless 立即進 OR！）＋ 3A 腔室！急診副木限屈肘 30–45°（禁 >90°！）",
    showSalterHarris: true,
    remodelingRule:
      "Supracondylar：Gartland I 石膏；Gartland II/III/IV 須 CRPP。Lateral condyle (SH IV)：>2 mm 須手術打 pin（AP 常低估，必加 Internal Oblique！）。",
    keyImagingTips: [
      "Elbow AP + True Lateral；疑 Lateral condyle 必加 Internal Oblique view！",
      "Anterior Humeral Line 須通過 Capitellum 中 1/3；Radiocapitellar line 通過 Capitellum 中心；Posterior fat pad sign (+) = 隱匿骨折！",
      "CRITOE 骨化中心：Capitellum(1) Radial head(3) Internal/Medial epicondyle(5) Trochlea(7) Olecranon(9) External/Lateral epicondyle(11) — 找不到 Medial epicondyle 要懷疑掉進關節！",
    ],
    nonOpIndications: [
      "Gartland Type I 無移位（或僅 Posterior fat pad sign）：Long-arm posterior splint 屈肘 30–45°（消腫後 60–90° 長臂石膏 3 週）",
      "Lateral condyle 移位 <2 mm（含 Internal oblique 確認）：長臂石膏，每週密集追 X 光防二次移位",
      "Medial epicondyle 無卡關節、移位 <5 mm、非投擲運動員：短暫副木 1–2 週後活動",
    ],
    opIndications: [
      "Gartland Type II（尤其 AHL 未過 capitellum / 內翻塌陷）、Type III、Type IV → CRPP（2–3 支外側分散 K-wire）",
      "White pulseless hand / 開放性骨折 / Floating elbow → 急診手術！",
      "Lateral condyle >2 mm → 復位＋2–3 支光滑 K-wire（勿剝後方血流）；Medial epicondyle 卡入關節 → 必須手術取出固定",
    ],
    splintId: "long_arm_posterior",
    aoPedsUrl: "https://surgeryreference.aofoundation.org/orthopedic-trauma/pediatric-trauma/distal-humerus",
    extraOptions: PEDS_ELBOW_EXTRA,
  },
  "distal-humerus": {
    titleEn: "Pediatric Distal Humerus / Elbow Physeal Fracture",
    titleZh: "小兒遠端肱骨骨折（髁上・外髁 SH IV・內上髁・全骨骺分離）",
    defaultDxEn: "pediatric distal humerus fracture",
    alertBanner:
      "👶 小兒手肘模式：幼兒疑遠端肱骨骨折優先排除 Supracondylar、Lateral condyle (SH IV)、Medial epicondyle 卡關節，幼嬰 (<2y) 須警惕 Transphyseal separation 與 NAI（兒虐）！",
    showSalterHarris: true,
    remodelingRule:
      "肘關節遠端肱骨僅佔上肢 20% 生長，重塑能力有限！Lateral condyle >2 mm 或 Gartland II–IV 均須手術固定。",
    keyImagingTips: [
      "Elbow AP + True Lat + Internal Oblique（看 Lateral condyle 必照）",
      "CRITOE（1-3-5-7-9-11）對照對側健側肘 X 光，避免把正常骨化中心誤認骨折或漏掉卡進關節的內上髁",
    ],
    nonOpIndications: [
      "無移位 Gartland I 或 <2 mm Lateral condyle：屈肘 30–45° 長臂後副木，消腫後轉石膏並密切追蹤",
    ],
    opIndications: [
      "移位 Supracondylar (Gartland II/III/IV)、Lateral condyle >2 mm、Medial epicondyle 關節內嵌頓、血管神經缺損",
    ],
    splintId: "long_arm_posterior",
    aoPedsUrl: "https://surgeryreference.aofoundation.org/orthopedic-trauma/pediatric-trauma/distal-humerus",
    extraOptions: PEDS_ELBOW_EXTRA,
  },
  "radial-head-olecranon": {
    titleEn: "Pediatric Radial Neck / Olecranon Fracture",
    titleZh: "小兒橈骨頸／鷹嘴骨折（Salter-Harris / Metaizeau）",
    defaultDxEn: "pediatric radial neck fracture",
    alertBanner:
      "👶 小兒橈骨頸模式：切勿做 Radial head excision（小兒禁忌！）。角度 <30° 可保守；>30° 先閉鎖（Patterson / Israeli），不行採經皮撬或 Metaizeau 髓內釘（經皮時前臂 Pronation 保護 PIN！）。",
    showSalterHarris: true,
    remodelingRule: "Radial neck 角度 <30° 且 <10y 多可重塑；>30° 或前臂旋前/旋後 <50° 須復位。Olecranon 移位 <2 mm 可保守。",
    keyImagingTips: [
      "確認 Radiocapitellar line 並排除合併肘脫臼或 Medial epicondyle 骨折",
      "注意 5 歲以下橈骨頭尚未完全骨化（3 歲開始出現）",
    ],
    nonOpIndications: [
      "Radial neck 角度 <30°、移位 <3 mm 且被動旋前/旋後 >50–60°：長臂副木/石膏 2–3 週後早活動",
      "無移位 Olecranon (<2 mm)：長臂後側副木",
    ],
    opIndications: [
      "Radial neck 角度 >30°（或 >45–60°）或前臂旋轉卡鎖 → 閉鎖復位（Patterson / Israeli）→ 失敗改 Metaizeau ESIN（避開開放剝離致 AVN！）",
      "Olecranon 移位 >2–4 mm 或伸肘機轉喪失 → 張力帶固定",
    ],
    splintId: "long_arm_posterior",
    aoPedsUrl: "https://surgeryreference.aofoundation.org/orthopedic-trauma/pediatric-trauma/proximal-forearm",
  },
  "ankle-fracture": {
    titleEn: "Pediatric Ankle / Physeal Fracture (Salter-Harris・Tillaux・Triplane)",
    titleZh: "小兒足踝與生長板骨折（Salter-Harris・Tillaux・Triplane）",
    defaultDxEn: "pediatric ankle physeal fracture",
    alertBanner:
      "👶 小兒足踝模式：必評 Salter-Harris！青少年（12–15y）外旋傷警惕 Tillaux (SH III) 與 Triplane (SH IV)，關節面移位 >2 mm 必排 CT 並解剖復位！",
    showSalterHarris: true,
    remodelingRule:
      "SH I/II：移位 <3 mm、角度 <10° 可石膏；內踝 SH III/IV（McFarland fx）生長停滯風險最高，>2 mm 必開！Tillaux / Triplane >2 mm 必開。",
    keyImagingTips: [
      "Ankle AP + Mortise + Lateral；若外踝無骨頭斷裂但 distal fibula physis 壓痛＝疑 SH I（先副木/護具保護！）",
      "青少年前外側骨骺裂縫（AP 像 SH III）：看側面片若後方帶 metaphysis 骨片＝Triplane (SH IV)，一律排 CT！",
    ],
    nonOpIndications: [
      "無移位 SH I（含 distal fibula 壓痛）／SH II：Short-leg cast（踝 90° 中立位！）固定 4–6 週",
      "Tillaux / Triplane 經 CT 確認關節面移位 <2 mm：內旋復位後長腿／短腿石膏，密切追蹤",
    ],
    opIndications: [
      "SH III / SH IV（含 Tillaux、Triplane、內踝 SH III/IV）移位 >2 mm → 經皮或開放解剖復位＋平行骨骺螺絲",
      "SH II 閉鎖復位失敗（骨膜夾入生長板，gap >3 mm）→ 開放清出骨膜再固定",
    ],
    splintId: "short_leg_posterior",
    aoPedsUrl: "https://surgeryreference.aofoundation.org/orthopedic-trauma/pediatric-trauma",
    extraOptions: PEDS_ANKLE_EXTRA,
  },
  "distal-femur": {
    titleEn: "Pediatric Distal Femoral Physeal Fracture (Salter-Harris)",
    titleZh: "小兒遠端股骨生長板骨折（高生長停滯風險！）",
    defaultDxEn: "pediatric distal femoral physeal fracture",
    alertBanner:
      "👶🚨 小兒遠端股骨生長板貢獻下肢 35–40% 生長！SH II 生長停滯率高達 35–50%！且高度移位恐傷 Popliteal artery（必測 ABI 與 Peroneal nerve！）。",
    showSalterHarris: true,
    remodelingRule: "關節內 SH III/IV >2 mm 必解剖復位；SH I/II 即使閉鎖復位後亦極易再移位，多需經皮固定＋長腿石膏。",
    keyImagingTips: [
      "Knee AP + Lateral；若嚴重腫脹但 X 光看似正常，警覺無移位 SH I（或排 MRI）",
      "SH III / SH IV 一律排薄切 CT 規劃螺絲方向（螺絲須完全避開生長板！）",
    ],
    nonOpIndications: [
      "真正無移位 SH I（穩定）：Long-leg cast 固定 4–6 週＋每週追 X 光防移位",
    ],
    opIndications: [
      "移位 SH I / II（閉鎖復位後易再移位）→ CRPP（光滑交叉 K-wire 或幹骺端螺絲，避開生長板）",
      "SH III / SH IV 移位 >2 mm → 解剖復位＋平行骨骺螺絲",
      "ABI <0.9 或血管受損 → 急診 CTA 與血管修補",
    ],
    splintId: "long_leg_posterior",
    aoPedsUrl: "https://surgeryreference.aofoundation.org/orthopedic-trauma/pediatric-trauma/distal-femur",
  },
  "tibial-plateau": {
    titleEn: "Pediatric Proximal Tibia / Tibial Tubercle / Spine Avulsion",
    titleZh: "小兒近端脛骨生長板／脛骨粗隆／十字韌帶棘撕脫骨折",
    defaultDxEn: "pediatric proximal tibia physeal fracture",
    alertBanner:
      "👶🚨 小兒近端脛骨模式：骨骺移位極易傷 Popliteal artery（必測 ABI！）與前腔室（必查 3A！）。另有 Tibial tubercle avulsion (Ogden) 與 Tibial spine (ACL) avulsion！",
    showSalterHarris: true,
    remodelingRule: "近端幹骺端 Greenstick 骨折（Cozen's phenomenon）常併後續進行性外翻變形（Valgus），家長須事先衛教！",
    keyImagingTips: [
      "Knee AP + Lateral（看 Tibial tubercle 撕脫高度與是否裂入關節、以及 Tibial eminence 撕脫高度）",
      "牽涉關節面（SH III/IV、Ogden III）一律排 CT",
    ],
    nonOpIndications: [
      "無移位 SH I/II 或 Ogden IA / Meyers-McKeever Type I：長腿石膏伸直/微屈固定 4–6 週",
      "Cozen 近端幹骺端骨折：內翻塑形長腿石膏（仍可能暫時外翻，多數數年內自行改善）",
    ],
    opIndications: [
      "移位 SH I–IV、Ogden II/III（伸膝機轉喪失或裂入關節）、移位 Tibial spine (Type III/IV) → 復位內固定",
      "ABI <0.9 或腔室 3A 異常 → 立即血管/減壓處置",
    ],
    splintId: "long_leg_posterior",
    aoPedsUrl: "https://surgeryreference.aofoundation.org/orthopedic-trauma/pediatric-trauma/proximal-tibia",
  },
  "femoral-shaft": {
    titleEn: "Pediatric Femoral Shaft Fracture (Age-Based Algorithm)",
    titleZh: "小兒股骨幹骨折（依年齡決定 Pavlik・Spica・TEN・IMN）",
    defaultDxEn: "pediatric femoral shaft fracture",
    alertBanner:
      "👶 小兒股骨幹依年齡治療：<6 個月 Pavlik harness｜6 個月–5 歲 Hip Spica cast｜5–11 歲 彈性髓內釘 (TEN)｜>11 歲或 >49 kg 外側入點剛性 IMN！<2 歲不會走路者必評估 NAI（兒虐）！",
    showSalterHarris: false,
    remodelingRule:
      "<2y 可接受 30° 內外翻/前後彎、15mm 短縮；2–5y 可接受 15° 內外翻/20° 前後彎、20mm 短縮；6–10y 10°/15°、15mm；>11y 要求 <5–10°、<10mm（旋轉一律不重塑！）。",
    keyImagingTips: [
      "全股骨 AP + Lat 含髖與膝關節（排除同側股骨頸骨折與骨骺損傷）",
      "不會行走之嬰幼兒出現股骨骨折：必查 Skeletal survey 排除非意外傷害 (NAI)",
    ],
    nonOpIndications: [
      "<6 個月：Pavlik harness 固定 3–4 週",
      "6 個月–5 歲（體重 <20–25 kg、短縮 <2 cm）：鎮靜下 Immediate Hip Spica cast（單腿或雙腿，固定 4–6 週）",
    ],
    opIndications: [
      "5–11 歲（體重 <49 kg、長度穩定橫/短斜骨折）：逆行彈性髓內釘（ESIN / TEN）；長度不穩或粉碎改 Submuscular plating",
      ">11 歲或體重 >49 kg：外側大轉子入點剛性髓內釘（Lateral trochanteric-entry IMN，切忌梨狀窩入點以防股骨頭 AVN！）",
    ],
    splintId: "hip_spica",
    aoPedsUrl: "https://surgeryreference.aofoundation.org/orthopedic-trauma/pediatric-trauma/femoral-shaft",
  },
  "tibia-fibula-shaft": {
    titleEn: "Pediatric Tibia Shaft / Toddler's Fracture",
    titleZh: "小兒脛骨幹／學步兒螺旋骨折（Toddler's fx）",
    defaultDxEn: "pediatric tibia shaft fracture",
    alertBanner:
      "👶 小兒脛骨模式：1–4 歲不敢走但 X 光微細螺旋線＝Toddler's fracture！多數小兒脛骨幹採長腿石膏（非開刀），但高能量仍必查小腿腔室 3A（Anxiety / Agitation / Analgesic↑）！",
    showSalterHarris: true,
    remodelingRule: "<8y 可接受內外翻 <10°、前後 <10°、短縮 <10mm；≥8y 要求內外翻 <5°（內翻比外翻難重塑，旋轉不重塑）。",
    keyImagingTips: [
      "全小腿 AP + Lat 含膝與踝；疑 Toddler's fx 加照 Internal Oblique view 才看得到細微螺旋線",
    ],
    nonOpIndications: [
      "Toddler's fracture：Short-leg walking cast / CAM boot 2–3 週即可",
      "大多數閉鎖小兒脛骨幹骨折：閉鎖復位＋Long-leg cast（踝 90°，4–6 週轉 PTB/短腿石膏，總共 8–12 週）",
    ],
    opIndications: [
      "Open fx、Compartment syndrome、Floating knee、無法維持對位（>10° 成角）或青少年移位骨折 → 彈性髓內釘 (TEN) 或外固定",
    ],
    splintId: "long_leg_posterior",
    aoPedsUrl: "https://surgeryreference.aofoundation.org/orthopedic-trauma/pediatric-trauma/tibial-shaft",
  },
  "hand-metacarpal-phalanx": {
    titleEn: "Pediatric Hand / Phalanx / Seymour Fracture",
    titleZh: "小兒掌指骨／生長板骨折（警惕 Seymour Open Fx！）",
    defaultDxEn: "pediatric hand physeal fracture",
    alertBanner:
      "👶🚨 小兒手指骨折必查「Seymour fracture」：遠端指骨 SH I/II 合併指甲床裂傷／指甲脫出＝開放性骨折（常被誤認單純夾傷！），漏清創極易骨髓炎！另必查手指握拳旋轉畸形（Scissoring）！",
    showSalterHarris: true,
    remodelingRule: "指骨背掌側成角（運動平面）可部分重塑，但旋轉畸形 (Scissoring) 與關節面 SH III/IV 絕不重塑！",
    keyImagingTips: [
      "Hand / Finger AP + Oblique + True Lateral（看遠端指骨側位是否掌側成角併甲床夾入＝Seymour！）",
    ],
    nonOpIndications: [
      "無旋轉畸形、無移位 SH I/II 或輕微 Boxer's fx (<40–50°)：Ulnar/Radial gutter splint（Intrinsic Plus 安全姿勢）或 Buddy taping 3–4 週",
    ],
    opIndications: [
      "Seymour fracture → 急診清創沖洗＋IV 抗生素＋拉出夾入之甲床生發層＋修補甲床（± K-wire）！",
      "任何旋轉畸形 (Scissoring)、關節內 SH III/IV >1–2 mm、Phalangeal neck 翻轉骨折 → CRPP / ORIF",
    ],
    splintId: "ulnar_gutter",
    aoPedsUrl: "https://surgeryreference.aofoundation.org/orthopedic-trauma/pediatric-trauma",
  },
  "proximal-humerus": {
    titleEn: "Pediatric Proximal Humerus / Physeal Fracture",
    titleZh: "小兒近端肱骨生長板骨折（超強重塑力！）",
    defaultDxEn: "pediatric proximal humerus fracture",
    alertBanner:
      "👶 小兒近端肱骨貢獻上臂 80% 生長，重塑能力極強！絕大多數僅需吊帶／Sling 固定 3–4 週，極少需要開刀！",
    showSalterHarris: true,
    remodelingRule: "<5y 可接受至 70° 成角；5–12y 可接受 40–50° 成角＋50% 移位；>12y 接受 <30–40°。",
    keyImagingTips: ["Shoulder True AP + Scapular Y（排除病理性骨囊腫 Unicameral bone cyst！）"],
    nonOpIndications: [
      "絕大多數兒童近端肱骨 SH I/II 或幹骺端骨折：Arm sling / Sling & swathe 3–4 週（靠極強生長板重塑）",
    ],
    opIndications: [
      "Open fx、神經血管傷、接近骨骼成熟青少年嚴重成角 >40° 或完全移位無法接受 → 經皮 K-wire 或 ESIN",
    ],
    splintId: "sling_swathe",
    aoPedsUrl: "https://surgeryreference.aofoundation.org/orthopedic-trauma/pediatric-trauma/proximal-humerus",
  },
  "femoral-neck": {
    titleEn: "Pediatric Femoral Neck (Delbet I–IV) / SCFE",
    titleZh: "小兒股骨頸骨折（Delbet 分型）與股骨頭骨骺滑脫 (SCFE)",
    defaultDxEn: "pediatric femoral neck fracture",
    alertBanner:
      "👶🚨 小兒股骨頸屬高能量急症（Delbet I–IV），AVN 風險極高！須早期解剖復位＋避開或謹慎跨生長板固定。若是肥胖青少年膝/髖痛跛行，必看 Klein's line 排除 SCFE！",
    showSalterHarris: true,
    remodelingRule: "Delbet I (Transepiphyseal) AVN 最高 (>80%)；Delbet II (Transcervical) 最常見；Delbet III (Cervicotrochanteric)；Delbet IV (Intertrochanteric)。",
    keyImagingTips: [
      "Pelvis AP + Frog-leg Lateral（急性劇痛無法負重疑 unstable SCFE 時禁硬擺 Frog-leg，改 Cross-table Lateral！）",
      "看 Klein's line（沿股骨頸上緣畫線應切過股骨頭骨骺外側；沒切到＝Trethowan sign (+) ＝ SCFE！）",
    ],
    nonOpIndications: [
      "極少數 <2y 無移位 Delbet IV：Hip spica cast 密切追蹤",
    ],
    opIndications: [
      "幾乎所有移位 Delbet I–III：急診溫和解剖復位＋空心釘/光滑針固定（± 關節囊減壓）",
      "SCFE：立即非負重（輪椅／推床！）＋原位單根空心釘固定（In situ single-screw pinning）",
    ],
    splintId: "hip_spica",
    aoPedsUrl: "https://surgeryreference.aofoundation.org/orthopedic-trauma/pediatric-trauma/proximal-femur",
  },
}

/** 所有小兒骨折必看提醒：加照對側正常 X-ray 作比較（辨別生長板、骨化中心 CRITOE、細微 SH I/II 與 Bipartite patella） */
export const PEDIATRIC_CONTRALATERAL_XRAY_REMINDER =
  "📸 必提醒：小兒骨化中心與生長板變異多，懷疑骨折／脫臼或不確定對位時，務必「加照對側正常側 X-ray 作比較」（Contralateral comparison view）！"

/** 通用小兒 Fallback（其餘未特列部位，例如鎖骨、肱骨幹、足部等） */
export function getPediatricOverlay(pbId: string, pbTitleEn: string, pbTitleZh: string, pbDefaultDx: string): PediatricOverlayProfile {
  if (PEDIATRIC_OVERLAY_BY_PLAYBOOK[pbId]) {
    const profile = PEDIATRIC_OVERLAY_BY_PLAYBOOK[pbId]
    const hasContra = profile.keyImagingTips.some((t) => /對側|健側|contralateral/i.test(t))
    return hasContra
      ? profile
      : { ...profile, keyImagingTips: [PEDIATRIC_CONTRALATERAL_XRAY_REMINDER, ...profile.keyImagingTips] }
  }
  const cleanEn = pbTitleEn.replace(/^Adult\s+/i, "Pediatric ")
  const cleanZh = pbTitleZh.replace(/^成人/, "小兒")
  return {
    titleEn: cleanEn.startsWith("Pediatric") ? cleanEn : `Pediatric ${cleanEn}`,
    titleZh: cleanZh.startsWith("小兒") ? cleanZh : `小兒${cleanZh}`,
    defaultDxEn: `pediatric ${pbDefaultDx.replace(/^adult\s+/i, "")}`,
    alertBanner:
      "👶 小兒骨折模式：凡鄰近關節面／幹骺端必評 Salter-Harris I–V 生長板分型！不確定骨化中心或生長板時必加照「對側正常 X-ray 作比較」！腔室警訊看小兒 3A（Anxiety / Agitation / Analgesic↑）。",
    showSalterHarris: true,
    remodelingRule: "越年幼（剩餘生長 ≥2 年）、越靠近生長板、變形在關節運動平面內重塑能力越強；關節面 SH III/IV 移位 >2 mm 須解剖復位。",
    keyImagingTips: [
      PEDIATRIC_CONTRALATERAL_XRAY_REMINDER,
      "至少兩面正交 X 光並含上下鄰近關節（排除同側合併骨折）",
      "SH III / SH IV 牽涉關節面 → 安排 CT 評估 >2 mm 階梯",
    ],
    nonOpIndications: [
      "無移位、Torus 或角度在年齡重塑範圍內：適當副木／石膏保護並於前 2 週追蹤 X 光",
    ],
    opIndications: [
      "Open fx、神經血管缺損、Compartment (3A)、關節面 SH III/IV >2 mm 或無法閉鎖維持對位",
    ],
    splintId: "short_leg_posterior",
    aoPedsUrl: "https://surgeryreference.aofoundation.org/orthopedic-trauma/pediatric-trauma",
  }
}
