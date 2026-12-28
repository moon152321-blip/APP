import { matchPlaybooks, getPlaybookById, normalizeOrthoQuery } from "../data/index.js"
import { SECONDARY_REGION_GUIDES } from "../data/secondaryRegions.js"
import {
  CHRONIC_DISEASE_PATTERNS,
  ANTICOAGULANT_PATTERNS,
  evaluateEchoAndMedical,
} from "../data/medicalWorkup.js"
import { ParsedConsultInput } from "../types.js"

const PLAYBOOK_TO_PRIMARY_REGION: Record<string, string> = {
  "acetabulum-fracture": "hip_pelvis",
  "pelvic-ring": "hip_pelvis",
  "femoral-neck": "hip_pelvis",
  intertrochanteric: "hip_pelvis",
  "subtrochanteric-femur": "hip_pelvis",
  "femoral-shaft": "hip_pelvis",
  "periprosthetic-fracture": "hip_pelvis",
  "hip-infection": "hip_pelvis",
  "hip-dislocation": "hip_pelvis",
  "distal-femur": "knee",
  "patella-extensor": "knee",
  "tibial-plateau": "knee",
  "knee-dislocation": "knee",
  "tibia-fibula-shaft": "ankle_foot",
  "ankle-fracture": "ankle_foot",
  "pilon-calcaneus": "ankle_foot",
  "talus-fracture": "ankle_foot",
  "midfoot-forefoot": "ankle_foot",
  "clavicle-ac-joint": "shoulder",
  "scapula-fracture": "shoulder",
  "proximal-humerus": "shoulder",
  "humeral-shaft": "shoulder",
  "shoulder-dislocation": "shoulder",
  "distal-humerus": "elbow",
  "pediatric-supracondylar": "elbow",
  "radial-head-olecranon": "elbow",
  "elbow-dislocation": "elbow",
  "forearm-shaft": "wrist_hand",
  "distal-radius": "wrist_hand",
  "carpal-perilunate": "wrist_hand",
  "hand-metacarpal-phalanx": "wrist_hand",
  "cervical-spine-fx": "spine",
  "thoracolumbar-fx": "spine",
}

function parseAge(text: string): number | undefined {
  const norm = normalizeOrthoQuery(text)
  const m =
    norm.match(/\b(\d{1,3})\s*(?:y\/?o|yo|y\b|yrs?\b|歲)/i) ||
    norm.match(/\b(\d{1,3})\s*[MF]\b/)
  if (!m) return undefined
  const val = Number(m[1])
  if (val >= 0 && val <= 115) return val
  return undefined
}

function parseSex(text: string): "M" | "F" | undefined {
  const norm = normalizeOrthoQuery(text)
  if (/\b\d{1,3}\s*(?:y\/?o|yo|y|yrs?|歲)?\s*F\b|\bfemale\b|\bgirl\b|女性|女子|女童|女孩|妹妹|女(?!兒)|阿嬤|婆婆|奶奶|阿姨/i.test(norm)) {
    return "F"
  }
  if (/\b\d{1,3}\s*(?:y\/?o|yo|y|yrs?|歲)?\s*M\b|\bmale\b|\bboy\b|男性|男子|男童|男孩|弟弟|男(?!兒)|阿公|伯伯|爺爺|叔叔/i.test(norm)) {
    return "M"
  }
  return undefined
}

const BONE_TOKEN_RE =
  "(?:hip|acetabul\\w*|pelvi\\w*|femur|femoral|knee|patella\\w*|ankle|wrist|elbow|shoulder|clavic\\w*|scapul\\w*|tibia\\w*|fibula\\w*|humer\\w*|radi\\w*|ulna\\w*|forearm|scaphoid|hand|finger|thumb|foot|talus|calcane\\w*|calcen\\w*|metatarsal|toe)"

function parseSideInClause(clause: string, allowBareZh = true): "Left" | "Right" | "Bilateral" | undefined {
  const norm = normalizeOrthoQuery(clause)
  if (/bilateral|雙側|兩側|双侧|两侧/i.test(norm)) return "Bilateral"
  const leftRe = allowBareZh
    ? new RegExp(`\\bleft\\b|\\bL['’]?t\\b\\.?|\\bL\\s+${BONE_TOKEN_RE}|左(?:側|邊)?`, "i")
    : /\bleft\b|\bL['’]?t\b\.?|左(?:側|邊)/i
  const rightRe = allowBareZh
    ? new RegExp(`\\bright\\b|\\bR['’]?t\\b\\.?|\\bR\\s+${BONE_TOKEN_RE}|右(?:側|邊)?`, "i")
    : /\bright\b|\bR['’]?t\b\.?|右(?:側|邊)/i
  const lm = norm.match(leftRe)
  const rm = norm.match(rightRe)
  if (lm && rm) {
    return (lm.index ?? 0) <= (rm.index ?? 0) ? "Left" : "Right"
  }
  if (lm) return "Left"
  if (rm) return "Right"
  return undefined
}

function parseSide(text: string): "Left" | "Right" | "Bilateral" | undefined {
  const norm = normalizeOrthoQuery(text)
  if (/bilateral|雙側|兩側|双侧|两侧/i.test(norm)) return "Bilateral"
  const primaryClause = norm.split(/[，,；;。]|\s+(?:with|and)\s+|\s*[+＋&]\s*/i)[0] || norm
  const firstHit = parseSideInClause(primaryClause, true)
  if (firstHit) return firstHit
  return parseSideInClause(norm, false)
}

function parseOpenClosed(text: string): boolean | undefined {
  if (/open\s*(?:fx|fracture)|開放性|Gustilo|Seymour/i.test(text)) return true
  if (/closed|閉鎖|無\s*open\s*wound|皮膚完整/i.test(text)) return false
  return undefined
}

function parseMechanism(text: string): string | undefined {
  const patterns: Array<{ re: RegExp; label: string }> = [
    { re: /玻璃割傷|玻璃切到|玻璃劃傷|glass\s*cut/i, label: "玻璃切割傷" },
    { re: /電鋸|鋸傷|割草機|saw\s*injury/i, label: "機械／鋸傷" },
    { re: /菜刀|美工刀|刀傷|knife\s*cut/i, label: "刀具切割傷" },
    { re: /切割傷|割傷|切到|割到|劃傷|laceration/i, label: "切割傷" },
    { re: /跳樓/, label: "跳樓" },
    { re: /浴室滑倒|廁所滑倒/, label: "浴室滑倒" },
    { re: /fall\s*from\s*standing|平地跌倒|站姿跌倒|走路跌倒|滑倒/i, label: "平地跌倒" },
    { re: /fall\s*from\s*height|高處墜落|樓梯跌落|跌落|摔下|墜樓/i, label: "高處墜落" },
    { re: /機車車禍|騎車|motorcycle|scooter|mva|車禍|traffic\s*accident/i, label: "車禍" },
    { re: /foosh|手撐地|伸手撐地/i, label: "跌倒撐地 (FOOSH)" },
    { re: /跌倒|摔倒|fall/i, label: "跌倒" },
    { re: /扭傷|翻船|inversion|twisting/i, label: "扭傷" },
    { re: /seizure|癲癇|電擊/i, label: "癲癇／電擊後" },
    { re: /咬傷|fight\s*bite|打架/i, label: "人咬傷 (Fight bite)" },
    { re: /海鮮|魚刺|蝦刺|海水|vibrio/i, label: "海產／海水刺傷" },
  ]
  for (const p of patterns) {
    if (p.re.test(text)) return p.label
  }
  return undefined
}

function parseNpo(text: string): string | undefined {
  const m1 = text.match(/NPO\s*(?:since|from|從|自)?\s*([^\n,，。;；]+)/i)
  if (m1) return m1[1].trim()
  const m2 = text.match(/(?:禁食|最後進食|空腹)\s*(?:從|自|約)?\s*([^\n,，。;；]+)/)
  if (m2) return m2[1].trim()
  return undefined
}

function parsePreInjuryStatus(text: string): string | undefined {
  if (/獨立行走|自己走|不用拐杖|independent\s*ambulat|community\s*ambulat/i.test(text)) {
    return "受傷前可獨立行走（Independent ambulator）"
  }
  if (/助行器|拐杖|walker|cane|四腳拐/i.test(text)) {
    return "受傷前需使用助行器／拐杖行走（Walker/Cane assisted）"
  }
  if (/輪椅|臥床|bedridden|wheelchair|non-?ambulatory/i.test(text)) {
    return "受傷前輪椅代步／臥床（Wheelchair / Bedridden）"
  }
  return undefined
}

function parseClassificationMention(text: string): string | undefined {
  const patterns = [
    /Salter[- ]?Harris\s*(?:type\s*)?(?:I{1,3}V?|V|[1-5])[^,，。\n]*/i,
    /\bSH\s*(?:I{1,3}V?|V|[1-5])\b/i,
    /\b(?:torus|buckle|greenstick|tillaux|triplane|seymour)\b[^,，。\n]*/i,
    /Delbet\s*(?:type\s*)?(?:I{1,3}V?|[1-4])[^,，。\n]*/i,
    /Garden\s*(?:type\s*)?(?:I{1,3}V?|[1-4])[^,，。\n]*/i,
    /Pauwels\s*(?:type\s*)?(?:I{1,3}|[1-3])[^,，。\n]*/i,
    /Schatzker\s*(?:type\s*)?(?:I{1,3}V?|VI?|[1-6])[^,，。\n]*/i,
    /Weber\s*[ABC][^,，。\n]*/i,
    /Gartland\s*(?:type\s*)?(?:I{1,3}V?[AB]?|[1-4][AB]?)[^,，。\n]*/i,
    /Neer\s*[1-4]-?part[^,，。\n]*/i,
    /TLICS\s*(?:score\s*)?[=:：]?\s*\d+[^,，。\n]*/i,
    /SLIC\s*(?:score\s*)?[=:：]?\s*\d+[^,，。\n]*/i,
    /Pipkin\s*(?:type\s*)?(?:I{1,3}V?|[1-4])[^,，。\n]*/i,
    /Sanders\s*(?:type\s*)?(?:I{1,3}V?|[1-4])[^,，。\n]*/i,
    /AO\s*[0-9]{2}[A-C][1-3]?[^,，。\n]*/i,
    /(?:basicervical|basal\s*neck|subcapital|posterior\s*tilt\s*(?:約|~|>=|≥|>|<)?\s*\d+\s*[度°]?)/i,
    /(?:acute|chronic)\s*(?:hip\s*)?PJI/i,
    /terrible\s*triad/i,
  ]
  const hits: string[] = []
  for (const re of patterns) {
    const m = text.match(re)
    if (m) hits.push(m[0].trim())
  }
  return hits.length > 0 ? Array.from(new Set(hits)).join("；") : undefined
}

function parsePeNotes(text: string): string[] {
  const notes: string[] = []
  if (/NV\s*intact|神經血管正常|末梢循環正常/i.test(text)) {
    notes.push("遠端 NV intact（DP/PT 或 Radial pulse 正常，遠端感覺運動正常）")
  }
  if (/compartment\s*soft|腔室軟/i.test(text)) {
    notes.push("Compartment soft，無腔室症候群徵象")
  }
  const abiMatch = text.match(/ABI\s*[=:：]?\s*([0-9.]+)/i)
  if (abiMatch) {
    notes.push(`實測 ABI = ${abiMatch[1]}`)
  }
  const tiltMatch = text.match(/(?:posterior\s*tilt|後倒)\s*(?:約|~|>=|≥|>|<)?\s*(\d+)\s*[度°]?/i)
  if (tiltMatch) {
    notes.push(`Lateral/CT 見 posterior tilt 約 ${tiltMatch[1]}°`)
  }
  if (/非\s*basal\s*neck|non-?basicervical/i.test(text)) {
    notes.push("影像確認非 basicervical fracture")
  } else if (/basal\s*neck|basicervical/i.test(text)) {
    notes.push("影像疑為 basicervical (basal neck) fracture")
  }
  if (/右肩.*沒斷|右肩.*normal|肩.*沒斷|肩.*挫傷/i.test(text)) {
    notes.push("右肩 X-ray 無骨折（暫考慮 contusion，axillary nerve intact）")
  }
  if (/OK\s*sign\s*(?:ok|intact|正常|\+)/i.test(text)) {
    notes.push("AIN (OK sign) 正常")
  }
  if (/rectal\s*tone\s*(?:intact|正常)|無馬尾/i.test(text)) {
    notes.push("Rectal tone & Saddle sensation 正常，無馬尾紅旗")
  }
  const crpM = text.match(/CRP\s*[=:：]?\s*([0-9.]+)/i)
  const esrM = text.match(/ESR\s*[=:：]?\s*([0-9.]+)/i)
  if (crpM || esrM) {
    notes.push(`發炎指標：CRP ${crpM ? crpM[1] : "待補"} / ESR ${esrM ? esrM[1] : "待補"}`)
  }
  const synWbcM = text.match(/(?:關節液|synovial|joint\s*fluid|tapping|抽水)[^0-9]{0,12}(?:WBC\s*[=:：]?\s*)?(\d[\d,]*)/i)
  const pmnM = text.match(/PMN\s*(?:ratio)?\s*[=:：]?\s*(\d{1,3}(?:\.\d+)?)\s*%?/i)
  if (synWbcM || pmnM) {
    notes.push(
      `關節液抽吸：WBC ${synWbcM ? synWbcM[1] : "待補"} /µL，PMN ratio ${pmnM ? pmnM[1] + "%" : "待補"}`,
    )
  } else if (/還沒抽關節液|未抽關節液|沒抽水/.test(text)) {
    notes.push("尚未抽關節液（建議穩定者先 Hold 抗生素並儘速無菌抽吸驗 WBC / PMN ratio / Gram / Culture / Crystals）")
  }
  if (/wrinkle\s*sign\s*(?:\(\+\)|\+|positive|有|正常)/i.test(text)) {
    notes.push("軟組織評估：Wrinkle sign (+)（軟組織狀況允許手術評估）")
  } else if (/wrinkle\s*sign\s*(?:\(-\)|-|negative|無|消失)|腫脹明顯|嚴重腫脹/i.test(text)) {
    notes.push("軟組織評估：局部腫脹明顯、Wrinkle sign (-)（注意消腫／分期手術護軟組織）")
  }
  if (/nonunion|骨不連|未癒合/i.test(text)) {
    notes.push("牽涉 Nonunion（骨不連）：務必補抽 CRP、ESR 排除低度感染 / FRI")
  }
  return notes
}

function detectMultiPlaybooks(
  rawText: string,
  fullMatches: Array<{ playbook: { id: string; domain: string }; score: number }>,
): { ids: string[]; sides: Record<string, "Left" | "Right" | "Bilateral"> } {
  const found: string[] = []
  const sides: Record<string, "Left" | "Right" | "Bilateral"> = {}
  const addId = (id: string, domain: string, clauseSide?: "Left" | "Right" | "Bilateral") => {
    if (!found.includes(id)) found.push(id)
    if (domain !== "spine" && clauseSide && !sides[id]) {
      sides[id] = clauseSide
    }
  }

  // Split by multi-injury connectors (+, &, and, with, 併, 合併, 加上, 以及, 跟, 、, ,, ，, ;)
  const clauses = rawText
    .split(/\s*(?:\+|＋|&|(?:\band\b)|(?:\bwith\b)|合併|併|加上|以及|跟|、|,|，|;|；)\s*/i)
    .map((c) => c.trim())
    .filter((c) => c.length >= 2)

  if (clauses.length >= 2) {
    for (const clause of clauses) {
      if (/^(?:HTN|DM|CAD|CHF|AFib|ESRD|AS|高血壓|糖尿病|NPO|沒吃抗凝血|無抗凝血)/i.test(clause)) continue
      if (/limited\s*rom|撞到|也痛|挫傷/i.test(clause) && !/fx|fracture|disloc|burst|infect|septic|骨折|脫位|脫臼|感染/i.test(clause)) {
        continue
      }
      const cm = matchPlaybooks(clause)
      if (cm.length > 0 && cm[0].score >= 65) {
        addId(cm[0].playbook.id, cm[0].playbook.domain, parseSideInClause(clause, true))
      }
    }
  }

  // Fallback: ensure primary high-confidence match from full text is included
  if (fullMatches.length > 0 && fullMatches[0].score >= 55) {
    const primary = fullMatches[0].playbook
    if (!found.includes(primary.id)) {
      found.unshift(primary.id)
      if (primary.domain !== "spine") {
        const s = parseSide(rawText)
        if (s) sides[primary.id] = s
      }
    }
  }
  return { ids: found, sides }
}

export function parseConsultText(rawText: string, existingPlaybookId?: string): ParsedConsultInput {
  const age = parseAge(rawText)
  const sex = parseSex(rawText)
  const isOpen = parseOpenClosed(rawText)
  const isPediatric =
    (age !== undefined && age <= 15) ||
    /小兒|兒童|小孩|幼童|男童|女童|寶寶|嬰兒|peds|pediatric|salter|physis|physeal|生長板|torus|buckle|greenstick|青枝|扣環|tillaux|triplane|toddler|seymour|lateral\s*condyle|medial\s*epicondyle/i.test(
      rawText,
    )
  const isLaceration =
    /lacerat|tendon|spaghetti\s*wrist|achilles|fight\s*bite|\bcut\b|knife|glass|saw|切割傷|割傷|刀傷|菜刀|美工刀|玻璃|電鋸|鋸傷|割草機|切到|割到|劃傷|斷筋|肌腱|跟腱|阿基里斯/i.test(
      rawText,
    )
  const isTraumaTeam =
    /trauma\s*team|major\s*trauma|polytrauma|多重外傷|多重骨折|重大外傷|創傷小組/i.test(rawText)
  const hasImplantMention =
    /\b(?:tka|tha|uka|pji|orif|imn|cmn|implant|prosthes|arthroplasty)\b|人工關節|假體|鋼板|鋼釘|骨釘|內固定/i.test(
      rawText,
    )
  const mechanism = parseMechanism(rawText)
  const npoSince = parseNpo(rawText)
  const preInjuryStatus = parsePreInjuryStatus(rawText)
  const classificationMention = parseClassificationMention(rawText)
  const peNotes = parsePeNotes(rawText)

  // Match primary & multiple playbooks with per-clause sides
  const matches = matchPlaybooks(rawText)
  const multi = detectMultiPlaybooks(rawText, matches)
  const matchedPlaybookIds = multi.ids
  const playbookSides = multi.sides
  let primaryPlaybookId: string | undefined = existingPlaybookId
  const candidatePlaybookIds = matches.slice(0, 5).map((m) => m.playbook.id)

  if (matchedPlaybookIds.length > 0) {
    primaryPlaybookId = matchedPlaybookIds[0]
  } else if (matches.length > 0 && matches[0].score >= 55) {
    primaryPlaybookId = matches[0].playbook.id
  } else if (!existingPlaybookId && matches.length === 1) {
    primaryPlaybookId = matches[0].playbook.id
  }

  const primaryPbObj = primaryPlaybookId ? getPlaybookById(primaryPlaybookId) : undefined
  const side =
    primaryPbObj?.domain === "spine"
      ? undefined
      : (primaryPlaybookId && playbookSides[primaryPlaybookId]) ||
        (matchedPlaybookIds.length <= 1 ? parseSide(rawText) : undefined)

  // Detect secondary painful / limited ROM regions distinct from primary & already-matched injury regions
  const matchedRegions = new Set(
    matchedPlaybookIds
      .map((id) => PLAYBOOK_TO_PRIMARY_REGION[id])
      .filter((r): r is string => Boolean(r)),
  )
  if (primaryPlaybookId && PLAYBOOK_TO_PRIMARY_REGION[primaryPlaybookId]) {
    matchedRegions.add(PLAYBOOK_TO_PRIMARY_REGION[primaryPlaybookId])
  }
  const lower = rawText.toLowerCase()
  const secondaryRegionIds: string[] = []

  for (const reg of SECONDARY_REGION_GUIDES) {
    if (matchedRegions.has(reg.id)) continue
    const cleanedForSpine =
      reg.id === "spine" ? lower.replace(/femur\s*neck|femoral\s*neck|surgical\s*neck|basal\s*neck|radial\s*neck/gi, "") : lower
    const targetText = reg.id === "spine" ? cleanedForSpine : lower

    const hit = reg.keywords.some((kw) => {
      const k = kw.toLowerCase()
      if (/^[a-z]+$/.test(k)) {
        return new RegExp(`\\b${k}\\b`, "i").test(targetText)
      }
      return targetText.includes(k)
    })

    if (hit) {
      secondaryRegionIds.push(reg.id)
    }
  }

  const chronicConditions = CHRONIC_DISEASE_PATTERNS.filter((p) => p.regex.test(rawText)).map(
    (p) => p.label,
  )
  const anticoagulants = ANTICOAGULANT_PATTERNS.filter((p) => p.regex.test(rawText)).map(
    (p) => p.name,
  )
  const echoEval = evaluateEchoAndMedical(rawText, age, primaryPlaybookId)

  const cleanedAnticoags = /沒吃抗凝血|無抗凝血|no\s*anticoag/i.test(rawText) ? [] : anticoagulants

  if (primaryPlaybookId && !getPlaybookById(primaryPlaybookId)) {
    primaryPlaybookId = undefined
  }

  return {
    rawText,
    age,
    sex,
    side,
    isOpen,
    isPediatric,
    isLaceration,
    isTraumaTeam,
    hasImplantMention,
    primaryPlaybookId,
    matchedPlaybookIds,
    playbookSides,
    candidatePlaybookIds,
    secondaryRegionIds,
    mechanism,
    classificationMention,
    peNotes,
    npoSince,
    chronicConditions,
    anticoagulants: cleanedAnticoags,
    preInjuryStatus,
    echoEval,
  }
}
