import { ConsultDomain, ConsultPlaybook } from "../types.js"
import { LOWER_EXTREMITY_PLAYBOOKS } from "./playbooks/lowerExtremity.js"
import { PELVIS_AND_LOWER_EXTRA_PLAYBOOKS } from "./playbooks/pelvisAndLowerExtra.js"
import { UPPER_AND_PEDS_PLAYBOOKS } from "./playbooks/upperAndPeds.js"
import { UPPER_EXTRA_PLAYBOOKS } from "./playbooks/upperExtra.js"
import { TENDON_LACERATION_PLAYBOOK } from "./playbooks/tendonLaceration.js"
import { SPINE_PLAYBOOKS } from "./playbooks/spine.js"
import { INFECTION_PLAYBOOKS } from "./playbooks/infections.js"
import { DISLOCATION_PLAYBOOKS } from "./playbooks/dislocations.js"

export const ALL_PLAYBOOKS: ConsultPlaybook[] = [
  ...PELVIS_AND_LOWER_EXTRA_PLAYBOOKS.slice(0, 2),
  ...LOWER_EXTREMITY_PLAYBOOKS,
  ...PELVIS_AND_LOWER_EXTRA_PLAYBOOKS.slice(2),
  ...UPPER_EXTRA_PLAYBOOKS.slice(0, 2),
  ...UPPER_AND_PEDS_PLAYBOOKS,
  ...UPPER_EXTRA_PLAYBOOKS.slice(2),
  TENDON_LACERATION_PLAYBOOK,
  ...SPINE_PLAYBOOKS,
  ...INFECTION_PLAYBOOKS,
  ...DISLOCATION_PLAYBOOKS,
]

export const PLAYBOOK_MAP = new Map<string, ConsultPlaybook>(
  ALL_PLAYBOOKS.map((p) => [p.id, p]),
)

export const DOMAIN_META: Record<
  ConsultDomain,
  { label: string; emoji: string; description: string }
> = {
  lower_extremity: {
    label: "骨盆與下肢全骨折（15）",
    emoji: "🦴",
    description:
      "Pelvis / Acetabulum / Femur (Neck, IT, Subtroch, Shaft, Distal, PPF) / Patella / Plateau / Tibia / Ankle / Pilon / Calcaneus / Talus / Lisfranc & Foot",
  },
  upper_peds: {
    label: "上肢・小兒・肌腱切割傷（12）",
    emoji: "💪",
    description:
      "Clavicle / Scapula / Humerus (Prox, Shaft, Distal, Peds SCHF) / Radial Head & Olecranon / Forearm / Distal Radius / Scaphoid / Hand & Finger / Laceration & Tendon",
  },
  spine: {
    label: "Spine 脊椎外傷（2）",
    emoji: "🩻",
    description: "C-spine (C1–C7) / Thoracolumbar (T1–L5, TLICS, VCF, Cauda Equina, SCI)",
  },
  infection: {
    label: "骨科感染與 Nonunion（2）",
    emoji: "🦠",
    description: "Native Septic Hip vs Hip PJI / Septic Knee / Nec Fasc / Kanavel / Nonunion",
  },
  dislocation: {
    label: "Joint Dislocation 脫位（4）",
    emoji: "⚡",
    description: "Hip (Native & THA) / Shoulder / Elbow Terrible Triad / Knee (ABI!)",
  },
}

/**
 * 常見簡體字骨科關鍵字正規化為繁體字
 */
export function normalizeOrthoQuery(input: string): string {
  const map: Record<string, string> = {
    髋: "髖",
    锁: "鎖",
    髌: "髕",
    胫: "脛",
    桡: "橈",
    状: "狀",
    跖: "蹠",
    鹰: "鷹",
    边: "邊",
    侧: "側",
    脱: "脫",
    节: "節",
    盘: "盤",
    颈: "頸",
    转: "轉",
    远: "遠",
    脚: "腳",
    耻: "恥",
    头: "頭",
    体: "體",
    间: "間",
    干: "幹",
    围: "圍",
    脓: "膿",
    连: "連",
    岁: "歲",
  }
  return input.replace(
    /[髋锁髌胫桡状跖鹰边侧脱节盘颈转远脚耻头体间干围脓连岁]/g,
    (ch) => map[ch] || ch,
  )
}

/**
 * Damerau-Levenshtein 距離（允許相鄰字元互換，例如 Aectabulum → acetabulum、calvicle → clavicle）
 */
function damerauLevenshtein(a: string, b: string): number {
  const m = a.length
  const n = b.length
  if (Math.abs(m - n) > 2) return 99
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0))
  for (let i = 0; i <= m; i++) dp[i][0] = i
  for (let j = 0; j <= n; j++) dp[0][j] = j
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost)
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + 1)
      }
    }
  }
  return dp[m][n]
}

/**
 * 模糊英文單字比對：長詞允許 1–2 個拼字筆誤（急診手機快速打字防錯）
 */
function fuzzyMatchesWord(queryWords: string[], targetWord: string): boolean {
  if (targetWord.length < 5) return false
  const maxDist = targetWord.length >= 8 ? 2 : 1
  for (const w of queryWords) {
    if (w.length < 4) continue
    if (damerauLevenshtein(w, targetWord) <= maxDist) return true
  }
  return false
}

export function getPlaybookById(id: string): ConsultPlaybook | undefined {
  return PLAYBOOK_MAP.get(id)
}

export function getPlaybooksByDomain(domain: ConsultDomain): ConsultPlaybook[] {
  return ALL_PLAYBOOKS.filter((p) => p.domain === domain)
}

export function getOrthoNoteUrl(slug: string): string {
  const base = (process.env.ORTHONOTE_BASE_URL || "https://ortho-notes.pages.dev").replace(
    /\/+$/,
    "",
  )
  const encodedPath = slug
    .split("/")
    .map((seg) => encodeURIComponent(seg))
    .join("/")
  return `${base}/${encodedPath}`
}

export {
  CLASSIFICATION_GRADES_BY_PLAYBOOK,
  getClassificationUIForPlaybook,
} from "./classificationGrades.js"
export {
  AO_WIZARD_BY_PLAYBOOK,
  getAoWizardForPlaybook,
} from "./aoWizard.js"

const MECH_OPT = "(?:(?:s\\/p\\s*|after\\s*)?(?:浴室滑倒|滑倒|跌倒|摔倒|高處墜落|樓梯跌倒|車禍|機車車禍|摔車|手撐地|扭傷|壓傷|重物壓傷|撞到|撞擊|外傷|受傷|無外傷|fall|slip|mva|foosh|twist|sprain|crush|trauma|atraumatic)(?:後|之後)?\\s*[,，]?\\s*)?"
const PREFIX_DEMO = `(?:\\d{1,3}\\s*(?:y\\/?o|yo|y|歲)?\\s*(?:female|male|girl|boy|[MF]|男性?|女性?|男童|女童)?\\s*[,，]?\\s*)?${MECH_OPT}(?:left|right|bilateral|l['’]?t?\\.?|r['’]?t?\\.?|左|右|左側|右側|雙側|兩側)?\\s*`
const SYMPTOM_TAIL = "(?:pain|swelling|swollen|tenderness|injury|trauma|sprain|ache|hurt|discomfort|痛|腫|疼痛|腫痛|腫脹|紅腫|紅腫熱痛|瘀青|變形|受傷|扭傷|撞到|外傷|無法負重|不能走|無法動|不能動|麻痛)"
const GENERIC_TAIL = `(?:fx|fracture|骨折|${SYMPTOM_TAIL})`

/**
 * 若使用者只打大部位名稱（如 "Femur"、"Hip"）或未鑑別主訴（如 "Right foot pain"、"左膝腫痛"），
 * 拒絕直接跳單一診斷，改先給鑑別思維提示 + 一鍵點選細分部位／病因（骨折・脫位・感染）。
 */
export const BROAD_REGION_CHOICES: Array<{
  pattern: RegExp
  symptomOnlyPattern: RegExp
  label: string
  triageHint: string
  playbookIds: string[]
}> = [
  {
    pattern: new RegExp(`^\\s*${PREFIX_DEMO}(?:foot|足|腳|足部)\\s*${GENERIC_TAIL}?\\s*$`, "i"),
    symptomOnlyPattern: new RegExp(`^\\s*${PREFIX_DEMO}(?:foot|足|腳|足部)\\s*${SYMPTOM_TAIL}\\s*$`, "i"),
    label: "Foot（足部鑑別）",
    triageHint:
      "先別急著跳 Lisfranc！先分三區＋有無外傷：① 後足（高處墜落→Calcaneus / Talus）；② 中前足（扭傷/軸向壓傷/足底瘀血→Lisfranc / 5th MT Jones / Navicular）；③ 踝部壓痛→Ankle（Ottawa Rules）；④ 無外傷紅腫熱痛或 DM→Septic joint / Necrotizing Fasciitis / Cellulitis / Gout。建議先照 Foot AP/Oblique/Lat（疑中足加 Weight-bearing）。",
    playbookIds: ["pilon-calcaneus", "talus-fracture", "midfoot-forefoot", "ankle-fracture", "msk-infection"],
  },
  {
    pattern: new RegExp(`^\\s*${PREFIX_DEMO}(?:ankle|踝|腳踝|足踝)\\s*${SYMPTOM_TAIL}\\s*$`, "i"),
    symptomOnlyPattern: new RegExp(`^\\s*${PREFIX_DEMO}(?:ankle|踝|腳踝|足踝)\\s*${SYMPTOM_TAIL}\\s*$`, "i"),
    label: "Ankle（足踝鑑別）",
    triageHint:
      "先確認受傷機轉與壓痛點（Ottawa Ankle/Foot Rules）：高能量軸向壓傷→Pilon；扭傷→Malleolar / Maisonneuve（必壓近端腓骨！）/ 5th MT base / Talus；無外傷紅腫發燒→Septic ankle / Gout。",
    playbookIds: ["ankle-fracture", "pilon-calcaneus", "talus-fracture", "midfoot-forefoot", "msk-infection"],
  },
  {
    pattern: new RegExp(`^\\s*${PREFIX_DEMO}(?:femur|femoral|thigh|股骨|大腿)\\s*${GENERIC_TAIL}?\\s*$`, "i"),
    symptomOnlyPattern: new RegExp(`^\\s*${PREFIX_DEMO}(?:femur|femoral|thigh|股骨|大腿)\\s*${SYMPTOM_TAIL}\\s*$`, "i"),
    label: "Femur / Thigh（股骨／大腿鑑別）",
    triageHint:
      "先定位疼痛高度（近端髖／幹部／遠端膝）與有無人工關節或雙磷酸鹽病史（AFF），大長骨骨折必照全長 Femur AP/Lat 含髖膝關節。",
    playbookIds: ["femoral-neck", "intertrochanteric", "subtrochanteric-femur", "femoral-shaft", "distal-femur", "periprosthetic-fracture"],
  },
  {
    pattern: new RegExp(`^\\s*${PREFIX_DEMO}(?:hip|groin|髖|髖部|髖關節|鼠蹊)\\s*${GENERIC_TAIL}?\\s*$`, "i"),
    symptomOnlyPattern: new RegExp(`^\\s*${PREFIX_DEMO}(?:hip|groin|髖|髖部|髖關節|鼠蹊)\\s*${SYMPTOM_TAIL}\\s*$`, "i"),
    label: "Hip（髖部鑑別）",
    triageHint:
      "先問有無跌倒/高能量外傷、有無 THA、有無發燒無法負重：① 低能量跌倒→Femoral neck / Intertroch / Pubic ramus；② 高能量→Acetabulum / Hip dislocation；③ 發燒紅腫無法被動內外旋→Native Septic Hip / PJI。",
    playbookIds: ["femoral-neck", "intertrochanteric", "acetabulum-fracture", "pelvic-ring", "hip-dislocation", "hip-infection", "periprosthetic-fracture"],
  },
  {
    pattern: new RegExp(`^\\s*${PREFIX_DEMO}(?:knee|膝|膝蓋|膝關節)\\s*${GENERIC_TAIL}?\\s*$`, "i"),
    symptomOnlyPattern: new RegExp(`^\\s*${PREFIX_DEMO}(?:knee|膝|膝蓋|膝關節)\\s*${SYMPTOM_TAIL}\\s*$`, "i"),
    label: "Knee（膝部鑑別）",
    triageHint:
      "先問外傷 vs 非外傷＋能否直抬腿 (SLR)＋是否發燒紅腫：① 高能量或關節積血→Tibial plateau / Distal femur / Knee dislocation（必測 ABI！）；② 無法 SLR→Patella / Extensor rupture；③ 紅腫熱痛發燒→Septic knee / PJI（抽關節液看 WBC & PMN ratio）。",
    playbookIds: ["tibial-plateau", "patella-extensor", "distal-femur", "knee-dislocation", "msk-infection"],
  },
  {
    pattern: new RegExp(`^\\s*${PREFIX_DEMO}(?:tibia|tibial|fibula|leg|calf|shin|脛骨|腓骨|小腿)\\s*${GENERIC_TAIL}?\\s*$`, "i"),
    symptomOnlyPattern: new RegExp(`^\\s*${PREFIX_DEMO}(?:tibia|tibial|fibula|leg|calf|shin|脛骨|腓骨|小腿)\\s*${SYMPTOM_TAIL}\\s*$`, "i"),
    label: "Tibia / Leg（小腿鑑別）",
    triageHint:
      "先分上/中/下段＋查腔室軟硬度（Compartment syndrome）與皮膚紅腫水泡（Necrotizing fasciitis）。",
    playbookIds: ["tibia-fibula-shaft", "tibial-plateau", "pilon-calcaneus", "ankle-fracture", "msk-infection"],
  },
  {
    pattern: new RegExp(`^\\s*${PREFIX_DEMO}(?:humerus|humeral|upper\\s*arm|arm|肱骨|上臂)\\s*${GENERIC_TAIL}?\\s*$`, "i"),
    symptomOnlyPattern: new RegExp(`^\\s*${PREFIX_DEMO}(?:humerus|humeral|upper\\s*arm|arm|肱骨|上臂)\\s*${SYMPTOM_TAIL}\\s*$`, "i"),
    label: "Humerus / Arm（上臂鑑別）",
    triageHint:
      "先定近端／中段／遠端，並立即測 Radial nerve（伸腕伸指）與 Axillary nerve（三角肌感覺）。",
    playbookIds: ["proximal-humerus", "humeral-shaft", "distal-humerus", "pediatric-supracondylar"],
  },
  {
    pattern: new RegExp(`^\\s*${PREFIX_DEMO}(?:shoulder|肩|肩膀)\\s*${GENERIC_TAIL}?\\s*$`, "i"),
    symptomOnlyPattern: new RegExp(`^\\s*${PREFIX_DEMO}(?:shoulder|肩|肩膀)\\s*${SYMPTOM_TAIL}\\s*$`, "i"),
    label: "Shoulder（肩部鑑別）",
    triageHint:
      "先看方肩畸形（脫位）與鎖骨／AC joint 階梯壓痛，必照 True AP + Scapular Y + Axillary（防漏 Posterior dislocation）。",
    playbookIds: ["proximal-humerus", "shoulder-dislocation", "clavicle-ac-joint", "scapula-fracture", "msk-infection"],
  },
  {
    pattern: new RegExp(`^\\s*${PREFIX_DEMO}(?:elbow|肘|手肘)\\s*${GENERIC_TAIL}?\\s*$`, "i"),
    symptomOnlyPattern: new RegExp(`^\\s*${PREFIX_DEMO}(?:elbow|肘|手肘)\\s*${SYMPTOM_TAIL}\\s*$`, "i"),
    label: "Elbow（肘部鑑別）",
    triageHint:
      "先查伸肘能力、前臂旋前旋後有無卡鎖（Radial head）、小兒必查 AIN（OK sign）與 Radial pulse，X-ray 必看 Fat pad sign 與 Radiocapitellar line。",
    playbookIds: ["radial-head-olecranon", "distal-humerus", "elbow-dislocation", "pediatric-supracondylar"],
  },
  {
    pattern: new RegExp(`^\\s*${PREFIX_DEMO}(?:radius|ulna|forearm|wrist|腕|手腕|前臂)\\s*${GENERIC_TAIL}?\\s*$`, "i"),
    symptomOnlyPattern: new RegExp(`^\\s*${PREFIX_DEMO}(?:radius|ulna|forearm|wrist|腕|手腕|前臂)\\s*${SYMPTOM_TAIL}\\s*$`, "i"),
    label: "Wrist / Forearm（前臂／手腕鑑別）",
    triageHint:
      "FOOSH 必壓 Snuffbox（Scaphoid）、查正中神經麻木（Perilunate / Distal radius）、並查肘與 DRUJ（防漏 Monteggia / Galeazzi）。",
    playbookIds: ["distal-radius", "carpal-perilunate", "forearm-shaft", "radial-head-olecranon"],
  },
  {
    pattern: new RegExp(`^\\s*${PREFIX_DEMO}(?:hand|finger|手|手掌|手指)\\s*${SYMPTOM_TAIL}\\s*$`, "i"),
    symptomOnlyPattern: new RegExp(`^\\s*${PREFIX_DEMO}(?:hand|finger|手|手掌|手指)\\s*${SYMPTOM_TAIL}\\s*$`, "i"),
    label: "Hand / Finger（手部鑑別）",
    triageHint:
      "先分外傷骨折（查旋轉畸形 Scissoring、MCP/PIP 關節穩定度）vs 感染（咬傷 Fight bite？Kanavel 4 signs 化膿性屈肌腱鞘炎？）。",
    playbookIds: ["hand-metacarpal-phalanx", "carpal-perilunate", "msk-infection"],
  },
  {
    pattern: new RegExp(`^\\s*${PREFIX_DEMO}(?:back|low\\s*back|neck|spine|背|下背|腰|脖子|頸部|脊椎)\\s*${SYMPTOM_TAIL}\\s*$`, "i"),
    symptomOnlyPattern: new RegExp(`^\\s*${PREFIX_DEMO}(?:back|low\\s*back|neck|spine|背|下背|腰|脖子|頸部|脊椎)\\s*${SYMPTOM_TAIL}\\s*$`, "i"),
    label: "Spine / Back / Neck（脊椎鑑別）",
    triageHint:
      "先問有無外傷、發燒／IVDU／免疫低下（Epidural abscess / Spondylodiscitis）、癌症史，並立刻查雙側 Myotome、Dermatome、Saddle sensation 與 PVR！",
    playbookIds: ["thoracolumbar-fx", "cervical-spine-fx", "msk-infection"],
  },
]

export function getBroadRegionChoices(
  rawQuery: string,
): { label: string; triageHint: string; playbooks: ConsultPlaybook[] } | null {
  const norm = normalizeOrthoQuery(rawQuery.trim())
  for (const b of BROAD_REGION_CHOICES) {
    if (b.pattern.test(norm)) {
      return {
        label: b.label,
        triageHint: b.triageHint,
        playbooks: b.playbookIds.map((id) => getPlaybookById(id)).filter((p): p is ConsultPlaybook => Boolean(p)),
      }
    }
  }
  // Unspecified long-bone segment (e.g. "39y Male 打球扭到 left knee tibia fx", "40y M left femur fx") -> ask proximal / shaft / distal instead of blindly jumping to shaft!
  const isMulti = /\+|＋|&|\band\b|\bwith\b|合併|併/.test(norm)
  if (!isMulti && !/infect|septic|pji|disloc|脫位|脫臼|感染|化膿/i.test(norm)) {
    const low = norm.toLowerCase()
    if (
      /(?:\btibia\b|\btibial\b|脛骨)/i.test(low) &&
      !/shaft|diaphys|plateau|pilon|proximal|distal|mid|malleol|ankle|toddler|cozen|fibula|骨幹|中段|平台|近端|遠端|踝|腓骨/i.test(low)
    ) {
      const hasKnee = /knee|膝/i.test(low)
      return {
        label: "Tibia（請選擇近端／骨幹／遠端節段）",
        triageHint: hasKnee
          ? "你提到 knee + tibia 但未指定遠近端：優先確認是否為近端 Tibial Plateau（必測 ABI 與小腿腔室！），或骨幹／遠端 Pilon。"
          : "未指定脛骨近端、骨幹或遠端：請依 X-ray 位置點選對應節段（近端平台／骨幹／遠端 Pilon／踝），各節段 CT 門檻與固定策略不同。",
        playbooks: ["tibial-plateau", "tibia-fibula-shaft", "pilon-calcaneus", "ankle-fracture"]
          .map((id) => getPlaybookById(id))
          .filter((p): p is ConsultPlaybook => Boolean(p)),
      }
    }
    if (
      /(?:\bfemur\b|\bfemoral\b|股骨)/i.test(low) &&
      !/neck|intertroch|subtroch|troch|shaft|diaphys|distal|proximal|head|periprosthetic|aff|atypical|頸|轉子|骨幹|中段|遠端|近端|頭|假體/i.test(low)
    ) {
      return {
        label: "Femur（請選擇近端／骨幹／遠端節段）",
        triageHint: "未指定股骨近端、骨幹或遠端：請依 X-ray 位置點選（股骨頸／轉子間／轉子下／股骨幹／遠端股骨／假體周圍）。",
        playbooks: ["femoral-neck", "intertrochanteric", "subtrochanteric-femur", "femoral-shaft", "distal-femur", "periprosthetic-fracture"]
          .map((id) => getPlaybookById(id))
          .filter((p): p is ConsultPlaybook => Boolean(p)),
      }
    }
    if (
      /(?:\bhumerus\b|\bhumeral\b|肱骨)/i.test(low) &&
      !/proximal|shaft|diaphys|distal|supracondylar|condyle|epicondyle|head|neck|近端|骨幹|中段|遠端|髁上|外髁|內上髁/i.test(low)
    ) {
      return {
        label: "Humerus（請選擇近端／骨幹／遠端節段）",
        triageHint: "未指定肱骨近端、骨幹或遠端：近端必查 Axillary N、中段必查 Radial N、遠端必查 Ulnar/Radial N 與關節面 CT。",
        playbooks: ["proximal-humerus", "humeral-shaft", "distal-humerus", "pediatric-supracondylar"]
          .map((id) => getPlaybookById(id))
          .filter((p): p is ConsultPlaybook => Boolean(p)),
      }
    }
    if (
      /(?:\bradius\b|\bradial\b|橈骨)/i.test(low) &&
      !/distal|proximal|head|neck|shaft|diaphys|colles|smith|barton|torus|buckle|greenstick|monteggia|galeazzi|遠端|近端|頭|頸|骨幹/i.test(low)
    ) {
      return {
        label: "Radius（請選擇近端／骨幹／遠端節段）",
        triageHint: "未指定橈骨近端（橈骨頭頸）、骨幹（前臂）或遠端（手腕）：請依位置點選。",
        playbooks: ["distal-radius", "forearm-shaft", "radial-head-olecranon"]
          .map((id) => getPlaybookById(id))
          .filter((p): p is ConsultPlaybook => Boolean(p)),
      }
    }
  }
  return null
}

export function getSymptomTriageChoices(
  rawQuery: string,
): { label: string; triageHint: string; playbooks: ConsultPlaybook[] } | null {
  const norm = normalizeOrthoQuery(rawQuery.trim())
  for (const b of BROAD_REGION_CHOICES) {
    if (b.symptomOnlyPattern.test(norm)) {
      return {
        label: b.label,
        triageHint: b.triageHint,
        playbooks: b.playbookIds.map((id) => getPlaybookById(id)).filter((p): p is ConsultPlaybook => Boolean(p)),
      }
    }
  }
  return null
}

/**
 * 依中英文關鍵字、節段代號（C1–C7, T1–L5, S1–S5）、模糊拼字容錯（如 Aectabulum）與大部位 fallback 精準比對。
 */
export function matchPlaybooks(rawQuery: string): Array<{ playbook: ConsultPlaybook; score: number }> {
  const q = normalizeOrthoQuery(rawQuery.trim()).toLowerCase()
  if (!q) return []

  const queryWords = q.match(/[a-z]{4,}/g) || []
  const results: Array<{ playbook: ConsultPlaybook; score: number }> = []

  const mentionsInfection =
    /infect|septic|pji|pus|abscess|necrotizing|kanavel|感染|化膿|膿|發炎|筋膜炎|骨髓炎/i.test(q)
  const mentionsDislocation =
    /disloc|sublux|脫臼|脫位|terrible\s*triad|pipkin|脫出/i.test(q)
  const mentionsLaceration =
    /lacerat|tendon|spaghetti\s*wrist|achilles|fight\s*bite|\bcut\b|knife|glass|saw|切割傷|割傷|刀傷|菜刀|美工刀|玻璃|電鋸|鋸傷|割草機|切到|割到|劃傷|斷筋|肌腱|跟腱|阿基里斯/i.test(q)
  const mentionsFxWord = /\bfx\b|fracture|骨折|斷裂|裂開|移位/i.test(q)
  const ageHit = q.match(/\b(\d{1,2})\s*(?:y\/?o|yo|y\b|歲|[mf]\b)/i)
  const isPedsQuery =
    (ageHit !== null && Number(ageHit[1]) <= 15) ||
    /小兒|兒童|小孩|幼童|男童|女童|寶寶|嬰兒|peds|pediatric|salter|physis|physeal|生長板|torus|buckle|greenstick|青枝|扣環|tillaux|triplane|toddler|seymour|lateral\s*condyle|medial\s*epicondyle/i.test(q)
  const mentionsCervicalLevel = /\bc[1-7](?:\s*[-–/]\s*c?[1-7])?\b/i.test(q)
  const mentionsThoracolumbarLevel = /\b(?:t(?:1[0-2]|[1-9])|l[1-5])(?:\s*[-–/]\s*[tl]?(?:1[0-2]|[1-9]))?\b/i.test(q)
  const mentionsSacralLevel = /\bs[1-5]\b/i.test(q)

  for (const pb of ALL_PLAYBOOKS) {
    let score = 0

    if (q === pb.id || q === pb.titleZh.toLowerCase() || q === pb.titleEn.toLowerCase()) {
      score += 220
    }

    for (const alias of pb.aliases) {
      const a = normalizeOrthoQuery(alias).toLowerCase()
      if (a.length < 2) continue
      if (/^[a-z0-9-]+$/.test(a) && a.length <= 3) {
        const re = new RegExp(`(^|[^a-z0-9])${a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^a-z0-9]|$)`, "i")
        if (re.test(q)) {
          score += 75
        }
      } else if (q.includes(a)) {
        score += 65 + Math.min(a.length * 2, 45)
      } else if (/^[a-z]{5,}$/.test(a) && fuzzyMatchesWord(queryWords, a)) {
        // Typo-tolerant match (e.g., "Aectabulum" -> "acetabulum", "calvicle" -> "clavicle")
        score += 72
      }
    }

    // Pediatric-specific fracture boosts
    if (pb.id === "distal-radius" && /torus|buckle|扣環|壓迫彎曲/i.test(q)) score += 130
    if (pb.id === "forearm-shaft" && /greenstick|青枝/i.test(q) && !/distal\s*radius|wrist|遠端橈骨|手腕/i.test(q)) score += 120
    if (pb.id === "distal-radius" && /greenstick|青枝/i.test(q) && /distal\s*radius|wrist|遠端橈骨|手腕/i.test(q)) score += 135
    if (pb.id === "pediatric-supracondylar" && (/lateral\s*condyle|medial\s*epicondyle|critoe|外髁|內上髁/i.test(q) || (isPedsQuery && /distal\s*humerus|elbow|遠端肱骨|肘/i.test(q) && !/radial\s*head|radial\s*neck|olecranon|disloc|脫臼|脫位|橈骨頸|鷹嘴/i.test(q)))) {
      score += 150
    }
    if (pb.id === "ankle-fracture" && /tillaux|triplane/i.test(q)) score += 140
    if (pb.id === "tibia-fibula-shaft" && /toddler|cozen|trampoline|學步兒/i.test(q)) score += 135
    if (pb.id === "hand-metacarpal-phalanx" && /seymour/i.test(q)) score += 140
    if (pb.id === "femoral-neck" && /\bscfe\b|slipped\s*capital|delbet|骨骺滑脫/i.test(q)) score += 140

    // Tendon / laceration standalone boost (if no explicit fracture keyword, prioritize tendon-laceration)
    if (pb.id === "tendon-laceration" && mentionsLaceration) {
      score += mentionsFxWord ? 45 : 155
    }

    // Vertebral level regex matching (C1-C7, T1-L5, S1-S5)
    if (pb.id === "cervical-spine-fx" && mentionsCervicalLevel) score += 130
    if (pb.id === "thoracolumbar-fx" && mentionsThoracolumbarLevel) score += 130
    if (pb.id === "pelvic-ring" && mentionsSacralLevel) score += 110

    // Broad single-bone / single-word boosts (Pubic, Femur, Humerus, Tibia, Fibula, Radius, Ulna, etc.)
    if (pb.id === "acetabulum-fracture" && (/acetabul|髖臼|letournel|judet|posterior wall/i.test(q) || fuzzyMatchesWord(queryWords, "acetabulum") || fuzzyMatchesWord(queryWords, "acetabular"))) {
      score += 120
    }
    if (pb.id === "pelvic-ring" && (/pelvi|sacr|pubic|pubis|ramus|rami|symphysis|ilium|iliac|ischium|ischial|coccyx|骨盆|薦骨|恥骨|坐骨|髂骨|尾椎/i.test(q) || fuzzyMatchesWord(queryWords, "pelvis") || fuzzyMatchesWord(queryWords, "sacrum"))) {
      score += 110
    }
    if (pb.id === "periprosthetic-fracture" && /periprosthetic|vancouver|人工關節周圍|假體周圍|人工髖骨折|人工膝骨折/i.test(q)) {
      score += 120
    }
    if (pb.id === "subtrochanteric-femur" && /subtroch|atypical|轉子下|非典型/i.test(q)) {
      score += 110
    }
    if (pb.id === "distal-femur" && /distal\s*femur|hoffa|遠端股骨|股骨遠端|股骨髁/i.test(q)) {
      score += 110
    }
    if (pb.id === "femoral-shaft" && /\bfemur\b|\bfemoral\b|股骨/i.test(q) && !/neck|intertroch|subtroch|distal|head|periprosthetic|頸|轉子|遠端|頭|假體/i.test(q)) {
      score += 85
    }
    if (pb.id === "patella-extensor" && (/patella|quadriceps\s*tendon|patellar\s*tendon|髕骨|臏骨|膝蓋骨/i.test(q) || fuzzyMatchesWord(queryWords, "patella"))) {
      score += 110
    }
    if (pb.id === "tibia-fibula-shaft" && (/\btibia\b|\btibial\b|\bfibula\b|tib-?\s*fib|脛骨|腓骨|小腿骨折/i.test(q) && !/plateau|pilon|malleol|ankle|平台|踝/i.test(q))) {
      score += 95
    }
    if (pb.id === "talus-fracture" && /talus|talar|hawkins|subtalar|距骨|距下/i.test(q)) {
      score += 110
    }
    if (pb.id === "midfoot-forefoot" && (/lisfranc|metatarsal|jones|navicular|cuboid|cuneiform|toe|hallux|foot|中足|前足|蹠骨|趾骨|腳趾|足部/i.test(q) || fuzzyMatchesWord(queryWords, "metatarsal") || fuzzyMatchesWord(queryWords, "lisfranc"))) {
      score += mentionsLaceration && !mentionsFxWord ? 35 : 105
    }
    if (pb.id === "clavicle-ac-joint" && (/clavic|collarbone|ac\s*joint|acj|sc\s*joint|scj|鎖骨|肩鎖|胸鎖/i.test(q) || fuzzyMatchesWord(queryWords, "clavicle"))) {
      score += 110
    }
    if (pb.id === "scapula-fracture" && (/scapul|glenoid|acromion|coracoid|floating\s*shoulder|肩胛|肩盂/i.test(q) || fuzzyMatchesWord(queryWords, "scapula"))) {
      score += 110
    }
    if (pb.id === "humeral-shaft" && /\bhumerus\b|\bhumeral\b|肱骨/i.test(q) && !/proximal|distal|supracondylar|近端|遠端|髁上/i.test(q)) {
      score += 85
    }
    if (pb.id === "distal-humerus" && /distal\s*humerus|capitellum|trochlea|遠端肱骨|肱骨遠端|肱骨髁間/i.test(q)) {
      score += isPedsQuery ? 60 : 110
    }
    if (pb.id === "radial-head-olecranon" && (/radial\s*head|radial\s*neck|olecranon|mason|essex|橈骨頭|橈骨頸|鷹嘴/i.test(q) || fuzzyMatchesWord(queryWords, "olecranon"))) {
      score += 110
    }
    if (pb.id === "forearm-shaft" && (/forearm|both-?bone|monteggia|galeazzi|nightstick|radius\s*shaft|ulna\s*shaft|\bulna\b|\bradius\b|前臂|孟氏|蓋氏|尺骨|橈骨/i.test(q) && !/distal\s*radius|colles|smith|barton|radial\s*head|radial\s*neck|遠端橈骨|橈骨頭|橈骨頸/i.test(q))) {
      score += 90
    }
    if (pb.id === "carpal-perilunate" && (/scaphoid|lunate|perilunate|carpal|triquetrum|hamate|capitate|trapezium|舟狀骨|月骨|腕骨/i.test(q) || fuzzyMatchesWord(queryWords, "scaphoid") || fuzzyMatchesWord(queryWords, "perilunate"))) {
      score += 110
    }
    if (pb.id === "hand-metacarpal-phalanx" && (/metacarpal|phalan|finger|thumb|hand|boxer|bennett|rolando|mallet|jersey|stener|kaplan|掌骨|指骨|手指|拇指/i.test(q) || fuzzyMatchesWord(queryWords, "metacarpal") || fuzzyMatchesWord(queryWords, "phalanx"))) {
      score += mentionsLaceration && !mentionsFxWord ? 40 : 105
    }

    if (mentionsInfection) {
      if (pb.domain === "infection") score += 45
      if (pb.id === "hip-infection" && /hip|髖|tha|人工髖|人工關節/i.test(q)) score += 90
    }
    if (mentionsDislocation) {
      if (pb.domain === "dislocation") score += 45
      if (pb.id === "hip-dislocation" && /hip|髖|tha/i.test(q) && !/acetabul|髖臼/i.test(q)) score += 90
      if (pb.id === "shoulder-dislocation" && /shoulder|肩/i.test(q) && !/scapul|肩胛|鎖骨|ac\s*joint/i.test(q)) score += 90
      if (pb.id === "elbow-dislocation" && /elbow|肘|terrible/i.test(q) && !/radial\s*head|olecranon|鷹嘴/i.test(q)) score += 90
      if (pb.id === "knee-dislocation" && /knee|膝/i.test(q) && !/patella|髕骨/i.test(q)) score += 90
    }
    if (pb.domain === "spine" && /spine|脊椎|頸椎|胸椎|腰椎|胸腰椎/i.test(q)) {
      score += 45
      if (pb.id === "cervical-spine-fx" && /cervical|c-?spine|odontoid|hangman|jefferson|頸椎/i.test(q)) score += 90
      if (pb.id === "thoracolumbar-fx" && /thorac|lumbar|t-?spine|l-?spine|tlics|burst|vcf|cauda|胸|腰|壓迫|爆裂|馬尾/i.test(q)) score += 90
    }

    if (score > 0) {
      results.push({ playbook: pb, score })
    }
  }

  return results.sort((a, b) => b.score - a.score)
}
