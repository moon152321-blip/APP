import { getPlaybookById } from "../data/index.js"
import { SECONDARY_REGION_GUIDES } from "../data/secondaryRegions.js"
import { evaluateEchoAndMedical, requiresMajorSurgeryEchoScreening } from "../data/medicalWorkup.js"
import { ConsultSession, GeneratedReport } from "../types.js"

const ABNORMAL_PE_RE =
  /異常|緊繃|腔室|6P|3A|Wrinkle\s*sign\s*\(-\)|腫脹明顯|Open|開放|鬆弛|lax|麻木|impaired|休克|PVR|未抽|尚未抽|CRP|ESR|PMN|ABI|posterior\s*tilt\s*(?:約|~|>=|≥)?\s*(?:[2-9]\d|\d{3})/i

function fmtSideShort(side?: "Left" | "Right" | "Bilateral"): string {
  if (side === "Right") return "Rt."
  if (side === "Left") return "Lt."
  if (side === "Bilateral") return "Bil."
  return ""
}

function resolveSpecificDx(pbId: string, defaultDx: string, contextText: string, clsText: string): string {
  const ctx = `${contextText} ${clsText}`
  if (pbId === "pilon-calcaneus") {
    if (/calcane|calcen|跟骨|82[A-C]|Sanders|tongue-?type|joint\s*depression/i.test(ctx) && !/pilon|plafond|43[A-C]/i.test(ctx)) {
      return "calcaneus fracture"
    }
    if (/pilon|plafond|脛骨遠端|43[A-C]/i.test(ctx) && !/calcane|calcen|跟骨|82[A-C]/i.test(ctx)) {
      return "tibial pilon fracture"
    }
  }
  if (pbId === "clavicle-ac-joint") {
    if (/ac\s*joint|rockwood|肩鎖/i.test(ctx) && !/clavic|鎖骨|15\./i.test(ctx)) return "AC joint dislocation"
    if (/clavic|鎖骨|15\./i.test(ctx) && !/ac\s*joint|rockwood/i.test(ctx)) return "clavicle fracture"
  }
  if (pbId === "radial-head-olecranon") {
    if (/olecranon|鷹嘴|mayo|2U1/i.test(ctx) && !/radial\s*head|橈骨頭|mason|2R1/i.test(ctx)) return "olecranon fracture"
    if (/radial\s*head|橈骨頭|mason|2R1/i.test(ctx) && !/olecranon|鷹嘴|mayo|2U1/i.test(ctx)) return "radial head fracture"
  }
  if (pbId === "msk-infection") {
    if (/septic\s*knee|膝/i.test(ctx)) return "septic knee"
    if (/necrotiz|壞死性筋膜/i.test(ctx)) return "necrotizing fasciitis"
  }
  return defaultDx
}

function cleanClsForVs(cls?: string): string {
  if (!cls) return ""
  return cls
    .replace(/\s*\((?:SKIN AT RISK!?|STABLE|UNSTABLE|緊急|急迫)\)/gi, "")
    .replace(/\s*!/g, "")
    .trim()
}

function formatNpoTime(raw?: string): string {
  if (!raw) return ""
  const s = raw.trim().replace(/^since\s+/i, "")
  const m4 = s.match(/^([01]?\d|2[0-3])([0-5]\d)$/)
  if (m4) return `${m4[1].padStart(2, "0")}:${m4[2]}`
  return s
}

/**
 * 台灣骨科住院醫師真實回報口吻：一段精簡自然敘述、異常優先、不混入給學弟妹的教科書提醒。
 */
export function generateVsReport(session: ConsultSession): GeneratedReport {
  const pb = getPlaybookById(session.playbookId)
  if (!pb) {
    return {
      vsReportText: "尚未選定會診主題，請輸入幾歲 / 性別 / 受傷機轉 / 懷疑診斷。",
      residentCoachingNotes: [],
      missingFields: ["診斷主題"],
    }
  }

  const missingFields: string[] = []
  if (session.age === undefined) missingFields.push("年紀")
  if (!session.sex) missingFields.push("性別")
  if (!session.mechanism) missingFields.push("受傷機轉")

  const agePart = session.age !== undefined ? `${session.age}y` : ""
  const sexPart = session.sex === "M" ? "男性" : session.sex === "F" ? "女性" : ""
  const demoStr = `${agePart}${sexPart}` || "病患"

  const rawAll = session.rawHistory.join(" ")
  const isPediatric =
    Boolean(session.isPediatric) ||
    pb.id === "pediatric-supracondylar" ||
    (session.age !== undefined && session.age <= 15)
  const isPrimarySpine = pb.domain === "spine"
  const primarySide = isPrimarySpine ? undefined : session.playbookSides?.[pb.id] ?? session.side
  const sideShort = fmtSideShort(primarySide)
  let specificBaseDx = resolveSpecificDx(pb.id, pb.reportTemplate.defaultDxEn, rawAll, session.classification || "")
  if (isPediatric && !/^pediatric\b/i.test(specificBaseDx)) {
    specificBaseDx = `pediatric ${specificBaseDx.replace(/^adult\s+/i, "")}`
  }
  const openDx =
    session.isOpen === true
      ? specificBaseDx.replace(/\bfracture\b/i, "open fx")
      : specificBaseDx
  const cleanCls = cleanClsForVs(session.classification)
  const classSuffix = cleanCls ? `（${cleanCls}）` : ""

  const extraDxs = (session.additionalPlaybookIds || [])
    .map((id) => {
      const ep = getPlaybookById(id)
      if (!ep) return undefined
      const eSide = ep.domain === "spine" ? undefined : fmtSideShort(session.playbookSides?.[id])
      const eName = resolveSpecificDx(id, ep.reportTemplate.defaultDxEn, rawAll, "")
      return `${eSide ? eSide + " " : ""}${eName}`
    })
    .filter((d): d is string => Boolean(d))

  const primaryDx = `${sideShort ? sideShort + " " : ""}${openDx}${classSuffix}`
  const dxPhrase =
    extraDxs.length > 0 ? `多重骨折：${primaryDx} + ${extraDxs.join(" + ")}` : primaryDx

  const allTextForMedical = [
    rawAll,
    ...session.chronicConditions,
    ...session.anticoagulants,
    session.echoStatus || "",
  ].join(" ")
  const majorEchoSite = requiresMajorSurgeryEchoScreening(pb.id)
  const echoEval = evaluateEchoAndMedical(allTextForMedical, session.age, pb.id)

  // PMH / Anticoag / Echo natural clause
  const bgParts: string[] = []
  const activeAnticoag = session.anticoagulants.filter((m) => !/無服用|沒吃|無抗凝血/.test(m))
  const explicitNoAnticoag = session.anticoagulants.some((m) => /無服用|沒吃|無抗凝血/.test(m))
  const explicitNoPmh = /無慢性病|無過去病史|無病史|denied\s*pmh|no\s*pmh/i.test(rawAll)

  if (session.chronicConditions.length > 0) {
    bgParts.push(`有 ${session.chronicConditions.join("、")}`)
  } else if (explicitNoPmh && activeAnticoag.length === 0) {
    bgParts.push("無慢性病或用藥史")
  }
  if (activeAnticoag.length > 0) {
    bgParts.push(`服用 ${activeAnticoag.join("、")}`)
  } else if (explicitNoAnticoag && !bgParts.includes("無慢性病或用藥史")) {
    bgParts.push("無抗凝血藥")
  }
  if (majorEchoSite) {
    if (session.echoStatus) {
      bgParts.push(session.echoStatus)
    } else if (session.age !== undefined && session.age > 75) {
      bgParts.push("須確認半年內心超")
    } else if (echoEval.triggeredReasons.length > 0) {
      bgParts.push("須評估術前心超")
    }
  }
  if (session.isTraumaTeam) bgParts.push("Trauma team 啟動")

  const leadBits = [demoStr, ...bgParts]
  const mechDx = session.mechanism ? `因${session.mechanism}造成 ${dxPhrase}` : dxPhrase
  const sentence1 = `${leadBits.join("，")}，${mechDx}。`

  // PE / Implant / Secondary / Imaging — abnormalities FIRST, natural tone
  const abnormalPe: string[] = []
  const normalPe: string[] = []
  for (const p of session.peFindings) {
    if (ABNORMAL_PE_RE.test(p)) abnormalPe.push(p)
    else normalPe.push(p)
  }

  const secondaryLabels = session.secondaryRegionIds
    .map((id) => SECONDARY_REGION_GUIDES.find((g) => g.id === id))
    .filter((g): g is NonNullable<typeof g> => Boolean(g))
    .map((g) => g.labelZh)
  if (session.secondaryNotes.length > 0) {
    abnormalPe.push(session.secondaryNotes.join("、"))
  } else if (secondaryLabels.length > 0) {
    abnormalPe.push(`另有 ${secondaryLabels.join("、")} 疼痛待補 X-ray`)
  }

  const detailClauses: string[] = []
  if (session.hasImplant || session.implantInfo) {
    detailClauses.push(
      session.implantInfo ? `原手術史：${session.implantInfo}` : "患部有舊 Implant（原手術史待補）",
    )
  }
  const peCombined = [...abnormalPe, ...normalPe]
  if (peCombined.length > 0) {
    detailClauses.push(`PE ${peCombined.join("，")}`)
  }
  if (session.imagingSummary) {
    detailClauses.push(session.imagingSummary)
  }
  if (session.preInjuryStatus) {
    detailClauses.push(session.preInjuryStatus)
  }
  if (session.erManagement) {
    detailClauses.push(session.erManagement)
  }

  const npoFormatted = formatNpoTime(session.npoSince)
  if (!npoFormatted) missingFields.push("NPO 時間")
  const npoSentence = npoFormatted ? `NPO ${npoFormatted}。` : "NPO 待補。"

  const vsReportText =
    sentence1 + (detailClauses.length > 0 ? detailClauses.join("；") + "。" : "") + npoSentence

  // Resident-only coaching notes (NEVER mixed into VS text)
  const residentCoachingNotes: string[] = []
  const allJoined = `${session.classification || ""} ${session.peFindings.join(" ")} ${rawAll}`
  const isNonunion = /nonunion|骨不連|未癒合/i.test(allJoined)
  const isSepticKnee = /septic\s*knee|knee\s*infection|knee\s*pji|tka\s*infection|化膿性膝|膝關節感染/i.test(allJoined)

  if (session.isOpen === true) {
    residentCoachingNotes.push("Open fx：1 小時內給 IV Abx (Cefazolin ± Gentamicin) + Tetanus，拍傷口照後覆蓋無菌敷料。")
  }
  if (session.isLaceration || pb.id === "tendon-laceration") {
    residentCoachingNotes.push("切割傷必逐條查肌腱（FDP/FDS/FPL/Extensor 或 Thompson/EHL/TA）＋ 麻醉前測神經感覺 ＋ X-ray 排異物，禁急診盲夾止血！")
  }
  if (isPediatric) {
    residentCoachingNotes.push(
      "小兒骨折必評 Salter-Harris 生長板分型與小兒 3A 腔室徵象；不確定骨化中心或生長板時必加照對側正常 X-ray 作比較；SH III/IV 關節面 >2 mm 須解剖復位。",
    )
  }
  if (/tongue-?type/i.test(allJoined)) {
    residentCoachingNotes.push("Calcaneus Tongue-type：警惕後足跟皮膚壓迫壞死，須緊急復位減壓！")
  }
  if (pb.id === "femoral-neck") {
    const tiltM = allJoined.match(/(?:posterior\s*tilt|後倒)\s*(?:約|~|>=|≥|>|<)?\s*(\d+)/i)
    if (tiltM && Number(tiltM[1]) >= 20) {
      residentCoachingNotes.push(
        `Posterior tilt ${tiltM[1]}° (≥20°) 內固定失敗率高，高齡可與 VS 討論 Cemented Hemiarthroplasty。`,
      )
    }
  }
  if (pb.id === "knee-dislocation" && !/ABI/i.test(allJoined)) {
    residentCoachingNotes.push("報 VS 前必補實測 ABI（<0.9 立即 CTA）。")
  }
  if (pb.domain === "infection" || isNonunion) {
    if (!(/CRP\s*[=:：]?\s*\d/i.test(allJoined) && /ESR\s*[=:：]?\s*\d/i.test(allJoined))) {
      residentCoachingNotes.push("感染／Nonunion 必補 CRP 與 ESR 數值。")
      missingFields.push("CRP / ESR")
    }
  }
  if (isSepticKnee || pb.id === "msk-infection") {
    if (!/PMN\s*(?:ratio)?\s*[=:：]?\s*\d/i.test(allJoined)) {
      residentCoachingNotes.push("Septic Knee 必確認有無 Implant、有無抽關節液與 WBC / PMN ratio (%) / Crystals。")
      missingFields.push("關節液抽吸 / PMN ratio")
    }
  }
  if (echoEval.triggeredReasons.length > 0) {
    residentCoachingNotes.push(`心超提醒：${echoEval.triggeredReasons.join("；")}`)
  }

  return {
    vsReportText,
    residentCoachingNotes,
    missingFields,
  }
}

