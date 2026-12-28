import { EchoEvaluationResult } from "../types.js"

/**
 * 術前慢性病與心臟超音波 (Echocardiogram / TTE) 篩檢規則
 * 參考 ACC/AHA Perioperative Cardiovascular Guidelines、AAOS Hip Fracture CPG
 * 以及 OrthoNote《周術期凝血與神經肌肉疾病》。
 */
export const ECHO_RED_FLAG_RULES: Array<{
  id: string
  label: string
  patterns: RegExp[]
  reason: string
}> = [
  {
    id: "valvular_as",
    label: "疑似/已知瓣膜性心臟病（尤其 Aortic Stenosis）",
    patterns: [/\bAS\b/i, /aortic\s*stenosis/i, /主動脈瓣狹窄/, /瓣膜/, /murmur/i, /心雜音/],
    reason: "已知或疑似中重度瓣膜疾病（特別是 Aortic Stenosis 心雜音）且近 1 年無心超，需評估術前 TTE（影響麻醉誘導與血壓維持）",
  },
  {
    id: "chf",
    label: "心衰竭（CHF / HFrEF / 喘 / 水腫）",
    patterns: [/\bCHF\b/i, /\bHF\b/i, /heart\s*failure/i, /心衰/, /心臟衰竭/, /LVEF/i, /肺水腫/, /dyspnea/i, /呼吸困難/, /端坐呼吸/],
    reason: "有 CHF / 呼吸困難病史：若臨床惡化或超過 1 年未追蹤 LVEF，建議安排術前心超（TTE）",
  },
  {
    id: "syncope",
    label: "跌倒起因為暈厥（Syncope）或胸痛",
    patterns: [/syncope/i, /暈厥/, /昏倒/, /眼前發黑/, /chest\s*pain/i, /胸痛/, /angina/i, /心絞痛/],
    reason: "跌倒起因為 Syncope 或合併胸痛：須排心因性原因（嚴重 AS、心律不整、急性冠心症），建議查 EKG/Troponin 並評估心超（TTE）",
  },
  {
    id: "cad_af_ekg",
    label: "冠心病 / 新發或快速心房顫動 / EKG 異常",
    patterns: [/\bCAD\b/i, /\bMI\b/i, /\bAfib\b/i, /\bAF\b/i, /心房顫動/, /支架/, /stent/i, /CABG/i, /LBBB/i, /ischemia/i, /RVR/i, /pacemaker/i, /節律器/],
    reason: "合併 CAD / 支架 / AF（尤其 RVR 或 EKG 缺血變化）：確認最近一次心超與活動耐力（METs），必要時會診心臟科／安排 TTE",
  },
  {
    id: "esrd_pulm_htn",
    label: "洗腎（ESRD）/ 肺動脈高壓 / 重度 COPD",
    patterns: [/\bESRD\b/i, /\bCKD\b/i, /洗腎/, /透析/, /dialysis/i, /pulmonary\s*hypertension/i, /肺高壓/, /COPD/i],
    reason: "ESRD（洗腎）或肺高壓患者：確認上次透析時間、K+ 與體液狀態，若有喘或心雜音須評估術前心超（TTE）",
  },
]

export const ANTICOAGULANT_PATTERNS: Array<{ name: string; regex: RegExp; note: string }> = [
  {
    name: "Warfarin (Coumadin)",
    regex: /warfarin|coumadin|可邁丁/i,
    note: "必驗 INR（目標 < 1.5）；急刀需與內科/麻醉討論 Vitamin K 或 PCC reversal",
  },
  {
    name: "DOAC (Apixaban/Rivaroxaban/Dabigatran/Edoxaban)",
    regex: /\bDOAC\b|\bNOAC\b|eliquis|xarelto|pradaxa|lixiana|apixaban|rivaroxaban|dabigatran|edoxaban|拜瑞妥|艾必克凝|普栓達|里先安/i,
    note: "確認「最後一次服藥時間」與腎功能（CrCl）；一般需停藥 24–48h（Dabigatran 腎差可能需更久）",
  },
  {
    name: "P2Y12 Inhibitor (Plavix/Brilinta/Efient)",
    regex: /plavix|clopidogrel|brilinta|ticagrelor|prasugrel|efient|保栓通|百無凝|抑凝安/i,
    note: "確認放置冠脈支架時間（勿擅自停用近期 DES 雙抗）；高齡髖部骨折多數指引建議**不需為單用 Plavix 延刀 5–7 天**，但須提早告知麻醉科（影響半身麻醉 vs 全麻）",
  },
  {
    name: "Aspirin (Bokey)",
    regex: /aspirin|bokey|伯基|阿斯匹靈/i,
    note: "單用低劑量 Aspirin 多數骨科外傷手術可續用不延刀（仍須註明告知 VS 與麻醉）",
  },
  {
    name: "GLP-1 RA (Ozempic/Trulicity/Mounjaro)",
    regex: /glp-?1|ozempic|wegovy|trulicity|mounjaro|rybelsus|週纖達|胰妥讚|易週糖|猛健樂/i,
    note: "依 OrthoNote 周術期原則：GLP-1 RA 延緩胃排空增吸入風險，急刀須主動告知麻醉科採 RSI / 胃超音波評估",
  },
]

export const CHRONIC_DISEASE_PATTERNS: Array<{ label: string; regex: RegExp }> = [
  { label: "HTN", regex: /\bHTN\b|高血壓/i },
  { label: "DM", regex: /\bDM\b|糖尿病|diabetes/i },
  { label: "CAD / MI", regex: /\bCAD\b|\bMI\b|冠心病|心肌梗塞|心導管|支架|CABG/i },
  { label: "CHF", regex: /\bCHF\b|\bHF\b|心衰|心臟衰竭/i },
  { label: "AFib", regex: /\bAF\b|\bAfib\b|心房顫動/i },
  { label: "Valvular heart disease / AS", regex: /\bAS\b|aortic\s*stenosis|主動脈瓣|瓣膜|murmur|心雜音/i },
  { label: "CVA / Stroke", regex: /\bCVA\b|stroke|中風/i },
  { label: "CKD / ESRD", regex: /\bESRD\b|\bCKD\b|洗腎|透析|腎衰竭/i },
  { label: "Liver cirrhosis", regex: /cirrhosis|肝硬化|child-?pugh/i },
  { label: "COPD / Asthma", regex: /\bCOPD\b|氣喘|asthma/i },
  { label: "Dementia / Parkinson", regex: /dementia|失智|parkinson|帕金森/i },
  { label: "Osteoporosis / Steroid", regex: /骨鬆|osteoporosis|steroid|類固醇/i },
  { label: "Malignancy", regex: /cancer|ca\b|惡性腫瘤|癌症|化療|轉移/i },
]

/**
 * 只有大手術部位（脊椎 + 髖部/骨盆 + 長骨）才觸發 > 75y 半年內心超與慢性病心超提醒；
 * 小骨／遠端部位（手掌指、腕、足趾、踝、髕骨、鎖骨、脫位等）不跳。
 */
export const MAJOR_SURGERY_ECHO_PLAYBOOK_IDS = new Set<string>([
  "cervical-spine-fx",
  "thoracolumbar-fx",
  "acetabulum-fracture",
  "pelvic-ring",
  "femoral-neck",
  "intertrochanteric",
  "subtrochanteric-femur",
  "periprosthetic-fracture",
  "hip-infection",
  "femoral-shaft",
  "distal-femur",
  "tibial-plateau",
  "tibia-fibula-shaft",
  "proximal-humerus",
  "humeral-shaft",
  "distal-humerus",
])

export function requiresMajorSurgeryEchoScreening(playbookId?: string): boolean {
  if (!playbookId) return false
  return MAJOR_SURGERY_ECHO_PLAYBOOK_IDS.has(playbookId)
}

export const UNIVERSAL_ECHO_CHECKLIST = [
  "年齡 > 75 歲（大手術：脊椎／髖部骨盆／長骨）：須確認「半年內（6 個月內）」有無心超（TTE）報告，若無則安排術前心超。",
  "心超（TTE）其他紅旗：疑似中重度瓣膜狹窄（AS 心雜音）、失代償心衰（CHF）、跌倒起因疑似 syncope、已知瓣膜病/CHF 但 > 1 年未追蹤、或 EKG 新發異常。",
  "慢性病必問清單：CAD/支架、CHF、AFib、瓣膜病、DM（血糖/HbA1c）、CKD/ESRD（上次洗腎日、K+）、肝硬化、以及 Anticoagulants / Antiplatelets（最後服藥時間）。",
]

export function evaluateEchoAndMedical(
  text: string,
  age?: number,
  playbookId?: string,
): EchoEvaluationResult {
  const triggeredReasons: string[] = []
  const medsFlagged: string[] = []
  for (const med of ANTICOAGULANT_PATTERNS) {
    if (med.regex.test(text)) {
      medsFlagged.push(`${med.name}：${med.note}`)
    }
  }

  // Only major surgery sites (spine, hip/pelvis, long bones) apply >75y & chronic-disease TTE rules
  if (playbookId && !requiresMajorSurgeryEchoScreening(playbookId)) {
    return {
      needsEchoAttention: false,
      triggeredReasons: [],
      medsFlagged,
      guidelineAdvice: [],
    }
  }

  if (age !== undefined && age > 75) {
    triggeredReasons.push(
      `年齡 > 75 歲（${age}y）：須確認「半年內（6 個月內）」心超（TTE）報告，若無則安排術前心超`,
    )
  }

  for (const rule of ECHO_RED_FLAG_RULES) {
    if (rule.patterns.some((p) => p.test(text))) {
      triggeredReasons.push(rule.reason)
    }
  }

  const guidelineAdvice: string[] = []
  if (age !== undefined && age > 75) {
    guidelineAdvice.push(
      `患者 ${age}y（> 75 歲）：請先查病歷有無「半年內（6 個月內）」心超（TTE）報告，若無請開立術前心超，並確認 12-lead EKG、心雜音與抗凝血藥。`,
    )
  } else if (triggeredReasons.length > 0) {
    guidelineAdvice.push(
      "偵測到心臟/共病風險因子：請於 ER 聽診有無 systolic murmur、確認 12-lead EKG 與最近一次心超報告時間，必要時提早開立術前 TTE / 會診心臟科。",
    )
  } else if (age !== undefined && age >= 65) {
    guidelineAdvice.push(
      `高齡患者（${age}y，≤ 75 歲）：主動詢問 CAD/CHF/AF/AS/DM/ESRD 與抗凝血藥，聽心音看 EKG；若無心雜音或心衰/syncope 紅旗，勿因常規心超延誤 48 小時手術。`,
    )
  } else {
    guidelineAdvice.push(
      "確認有無重要慢性病（心肺腎肝/DM）、抗凝血藥與過去麻醉史；若有心雜音、活動耐力差或 EKG 異常再評估心超（TTE）。",
    )
  }

  return {
    needsEchoAttention: triggeredReasons.length > 0,
    triggeredReasons,
    medsFlagged,
    guidelineAdvice,
  }
}
