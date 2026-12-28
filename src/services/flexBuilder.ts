import {
  ALL_PLAYBOOKS,
  DOMAIN_META,
  getOrthoNoteUrl,
  getPlaybooksByDomain,
} from "../data/index.js"
import { SECONDARY_REGION_GUIDES } from "../data/secondaryRegions.js"
import {
  UNIVERSAL_ECHO_CHECKLIST,
  requiresMajorSurgeryEchoScreening,
} from "../data/medicalWorkup.js"
import { getBedsidePeForPlaybook } from "../data/nerveExams.js"
import { getPediatricOverlay } from "../data/pediatricOverlay.js"
import {
  ConsultDomain,
  ConsultPlaybook,
  ParsedConsultInput,
} from "../types.js"

function cleanMd(s: string): string {
  return s.replace(/\*\*/g, "")
}

function bulletList(items: string[], color = "#334155"): Record<string, unknown>[] {
  return items.map((item) => ({
    type: "box",
    layout: "horizontal",
    spacing: "sm",
    contents: [
      { type: "text", text: "☐", size: "xs", color: "#0D9488", flex: 0, weight: "bold" },
      { type: "text", text: cleanMd(item), size: "xs", color, wrap: true, flex: 1 },
    ],
  }))
}

function getBaseUrl(): string {
  return (process.env.PUBLIC_BASE_URL || "http://localhost:8080").replace(/\/+$/, "")
}

/**
 * 判斷該主題與關節面/CT 的核心提示文字
 */
function getArticularCtHeadline(pb: ConsultPlaybook): string {
  if (pb.domain === "spine") {
    return "確認是否牽涉中柱（posterior wall / retropulsion）與椎管壓迫 → 薄切 CT；疑 PLC / 脊髓壓迫 → MRI"
  }
  if (pb.domain === "infection") {
    return "確認有無關節積液（Hip 必做 US-guided aspiration）或深部膿瘍／骨髓炎／硬膜外膿瘍 → CT/MRI"
  }
  if (pb.domain === "dislocation") {
    return "確認復位後關節面是否同心、有無關節內碎片或緣部骨折（Posterior wall / Coronoid / Bony Bankart）→ 決定 CT"
  }
  if (pb.id === "femoral-neck") {
    return "囊內骨折：確認骨折位置（Subcapital vs Basal neck）；看似 Nondisplaced 必看 Cross-table Lat 或加做 CT 確認有無後倒（Posterior tilt ≥ 20°）"
  }
  if (
    [
      "acetabulum-fracture",
      "pelvic-ring",
      "distal-femur",
      "tibial-plateau",
      "pilon-calcaneus",
      "talus-fracture",
      "midfoot-forefoot",
      "distal-radius",
      "distal-humerus",
      "ankle-fracture",
      "proximal-humerus",
      "carpal-perilunate",
    ].includes(pb.id)
  ) {
    return "有牽涉關節面（Intra-articular step-off / 粉碎 / 冠狀面 Hoffa / 後踝 / 髖臼 / Lisfranc）→ 建議安排 CT（含 3D）規劃復位與固定！"
  }
  return "確認骨折線是否延伸牽涉鄰近關節面（或排同側隱匿骨折）→ 有牽涉關節面再加做 CT"
}

/**
 * 依急診實戰 NPO 與初步處置提示
 */
function getNpoAndErOrders(pb: ConsultPlaybook): string[] {
  const base = [
    "確認精準 NPO 時間（最後進食固體食物／喝水時間；若評估需急刀或鎮靜復位，立刻開始 NPO！）",
    "開立基本術前檢查（CBC/DC、PT/APTT、Biochem、EKG、CXR；出血大者備血 Type & Screen）",
  ]
  if (pb.id === "femoral-neck" || pb.id === "intertrochanteric" || pb.id === "subtrochanteric-femur") {
    return [
      ...base,
      "急診初步處置：止痛（可評估 fascia iliaca block）、補液、視疼痛給輕度 skin traction 或枕頭墊托；目標 < 48 小時手術",
    ]
  }
  if (pb.id === "pediatric-supracondylar") {
    return [
      "小兒精準 NPO（清液 2h / 母乳 4h / 配方奶與固體 6h）＋量體重算藥量",
      "急診初步處置：先上 30°–45° posterior splint（切忌屈肘 > 90°！）、抬高消腫、White pulseless 立即聯繫刀房",
    ]
  }
  if (pb.domain === "spine") {
    return [
      ...base,
      "急診初步處置：維持脊椎保護（Hard C-collar / Log-roll）、SCI 維持 MAP 80–90 mmHg、測 PVR（尿滯留放 Foley）",
    ]
  }
  if (pb.domain === "infection") {
    return [
      ...base,
      "急診初步處置：無休克者抽完關節液／Blood culture x2 再給經驗性 IV 抗生素；Nec Fasc 或休克立即給藥並聯繫急刀！",
    ]
  }
  if (pb.domain === "dislocation") {
    return [
      "鎮靜復位前必確認 NPO 時間（肩脫位未 NPO 可改用 Intra-articular lidocaine 注射！）",
      "急診初步處置：復位前照 X-ray 排骨折 → 鎮靜復位 → 復位後重測 NV 與重照 X-ray（Knee 必追 24–48h Serial ABI）",
    ]
  }
  return [
    ...base,
    "急診初步處置：適當副木固定（Splint / U-splint / Traction）、抬高冰敷、衛教觀察手指／腳趾麻木與劇痛",
  ]
}

export function buildConsultCarouselFlex(
  pb: ConsultPlaybook,
  parsed?: ParsedConsultInput,
): Record<string, unknown> {
  const baseUrl = getBaseUrl()
  const xrayPngUrl = `${baseUrl}/diagrams/${pb.id}-xray.png`
  const aoPngUrl = `${baseUrl}/diagrams/${pb.id}-ao.png`
  const interactiveCardUrl = `${baseUrl}/card/${pb.id}`
  const orthoNoteUrl = getOrthoNoteUrl(pb.references.orthoNoteSlug)

  const urgencyColor =
    pb.urgency === "emergent" ? "#DC2626" : pb.urgency === "urgent" ? "#D97706" : "#0D9488"
  const urgencyBadge =
    pb.urgency === "emergent" ? "🚨 高度急症" : pb.urgency === "urgent" ? "⚡ 優先處置" : "📋 標準會診"

  const secondaryGuides = (parsed?.secondaryRegionIds || [])
    .map((id) => SECONDARY_REGION_GUIDES.find((g) => g.id === id))
    .filter((g): g is NonNullable<typeof g> => Boolean(g))

  const echoReasons = parsed?.echoEval.triggeredReasons || []
  const ageContextLine =
    parsed?.age !== undefined && parsed.age >= 65 && pb.ageOrContextPearls.elderly
      ? `高齡 (${parsed.age}y) 注意：${pb.ageOrContextPearls.elderly}`
      : parsed?.age !== undefined && parsed.age < 16 && pb.ageOrContextPearls.pediatric
        ? `小兒 (${parsed.age}y) 注意：${pb.ageOrContextPearls.pediatric}`
        : parsed?.age !== undefined && parsed.age < 60 && pb.ageOrContextPearls.youngOrHighEnergy
          ? `年輕 (${parsed.age}y) 注意：${pb.ageOrContextPearls.youngOrHighEnergy}`
          : pb.ageOrContextPearls.general || ""

  const rawLower = (parsed?.rawText || "").toLowerCase()
  const mentionsNonunion = /nonunion|骨不連|未癒合/i.test(rawLower)
  const mentionsSepticKnee = /septic\s*knee|knee\s*infection|knee\s*pji|tka\s*infection|化膿性膝|膝關節感染|膝蓋感染/i.test(rawLower)
  const isPediatric =
    Boolean(parsed?.isPediatric) ||
    pb.id === "pediatric-supracondylar" ||
    (parsed?.age !== undefined && parsed.age <= 15)
  const pedsOverlay = isPediatric
    ? getPediatricOverlay(pb.id, pb.titleEn, pb.titleZh, pb.reportTemplate.defaultDxEn)
    : undefined
  const isLaceration = Boolean(parsed?.isLaceration) || pb.id === "tendon-laceration"
  const displayTitleEn = pedsOverlay ? pedsOverlay.titleEn : pb.titleEn
  const displayTitleZh = pedsOverlay ? pedsOverlay.titleZh : pb.titleZh
  const implantPriority =
    mentionsSepticKnee ||
    pb.id === "msk-infection" ||
    pb.id === "hip-infection" ||
    pb.id === "periprosthetic-fracture" ||
    Boolean(parsed?.hasImplantMention)

  const majorEchoSite = !isPediatric && requiresMajorSurgeryEchoScreening(pb.id)

  // STEP 1 (CARD 1/5): 術前底子確認（Implant 必問多久前/哪裡/誰開；大手術才跳 >75y 心超）
  const bubble1Contents: Record<string, unknown>[] = [
    ...(pedsOverlay
      ? [
          {
            type: "text",
            text: pedsOverlay.alertBanner,
            size: "xs",
            weight: "bold",
            color: "#1D4ED8",
            wrap: true,
          },
        ]
      : []),
    ...(isLaceration
      ? [
          {
            type: "text",
            text: "🔪 切割傷必查肌腱（FDP/FDS/FPL/Extensor 或 Thompson/EHL/TA）＋ 麻醉前測神經感覺 ＋ X-ray 排異物，禁急診盲夾出血點！",
            size: "xs",
            weight: "bold",
            color: "#B91C1C",
            wrap: true,
          },
        ]
      : []),
    {
      type: "text",
      text: cleanMd(pb.urgencyNote),
      size: "xs",
      weight: "bold",
      color: urgencyColor,
      wrap: true,
    },
    ...(implantPriority
      ? [
          {
            type: "text",
            text: "🔩 優先確認有無 Implant（人工關節/鋼板/骨釘）：若有，必問「多久以前開？在哪家醫院開？給哪位醫師開？」",
            size: "xs",
            weight: "bold",
            color: "#DC2626",
            wrap: true,
          },
        ]
      : [
          {
            type: "text",
            text: "🔩 確認患部有無舊 Implant：若有必問「多久以前／在哪裡／給誰開」",
            size: "xs",
            color: "#475569",
            wrap: true,
          },
        ]),
    ...(pb.domain === "infection" || mentionsNonunion
      ? [
          {
            type: "text",
            text: "🧪 感染／Nonunion 必抽實驗室：一律抽 CRP、ESR（＋WBC/DC；感染加 Blood culture x2）排除感染／FRI！",
            size: "xs",
            weight: "bold",
            color: "#DC2626",
            wrap: true,
          },
        ]
      : []),
    { type: "separator", margin: "sm" },
    ...(majorEchoSite
      ? [
          {
            type: "text",
            text: "❤️ 大手術術前心超（TTE）與慢性病評估",
            weight: "bold",
            size: "sm",
            color: "#991B1B",
          },
          ...(echoReasons.length > 0
            ? [
                {
                  type: "text",
                  text: `🚨 偵測到心超紅旗：${cleanMd(echoReasons.join("；"))}`,
                  size: "xs",
                  weight: "bold",
                  color: "#DC2626",
                  wrap: true,
                },
              ]
            : []),
          {
            type: "text",
            text: cleanMd(pb.medicalAndEchoNote),
            size: "xs",
            color: "#1E293B",
            wrap: true,
          },
          ...bulletList([
            UNIVERSAL_ECHO_CHECKLIST[0],
            ...(parsed?.echoEval.medsFlagged.length
              ? parsed.echoEval.medsFlagged.slice(0, 2)
              : [
                  "抗凝血／抗血小板（Warfarin INR、DOAC 最後服藥時間、Plavix/Aspirin）與 GLP-1 RA",
                  "心肺腎肝：CAD/支架、CHF、AFib、聽診 AS 心雜音、DM、ESRD（上次洗腎日）、肝硬化",
                ]),
            UNIVERSAL_ECHO_CHECKLIST[1],
          ]),
        ]
      : [
          {
            type: "text",
            text: "💊 基本用藥與急診初評（非大長骨／脊椎／髖骨盆，免常規 75y 心超）",
            weight: "bold",
            size: "sm",
            color: "#0F2942",
          },
          ...bulletList([
            ...(parsed?.echoEval.medsFlagged.length
              ? parsed.echoEval.medsFlagged.slice(0, 2)
              : ["抗凝血／抗血小板（Warfarin INR、DOAC 最後服藥時間、Plavix/Aspirin）"]),
            cleanMd(pb.medicalAndEchoNote),
          ]),
        ]),
  ]

  if (ageContextLine) {
    bubble1Contents.push({ type: "separator", margin: "sm" })
    bubble1Contents.push({
      type: "text",
      text: cleanMd(ageContextLine),
      size: "xs",
      color: "#334155",
      wrap: true,
    })
  }

  const bubble1 = {
    type: "bubble",
    size: "mega",
    header: {
      type: "box",
      layout: "vertical",
      backgroundColor: "#991B1B",
      paddingAll: "13px",
      contents: [
        {
          type: "box",
          layout: "horizontal",
          contents: [
            { type: "text", text: "STEP 1 / 5 • 先問底子", size: "xs", weight: "bold", color: "#FECACA", flex: 0 },
            { type: "text", text: urgencyBadge, size: "xs", weight: "bold", color: "#FDE68A", align: "end", flex: 1 },
          ],
        },
        {
          type: "text",
          text: `${pb.domain !== "spine" && (parsed?.playbookSides?.[pb.id] ?? parsed?.side) ? `${parsed?.playbookSides?.[pb.id] ?? parsed?.side} ` : ""}${displayTitleEn}`,
          size: "md",
          weight: "bold",
          color: "#FFFFFF",
          wrap: true,
          margin: "xs",
        },
        {
          type: "text",
          text: `${displayTitleZh}｜${isPediatric ? "小兒模式・體重・生長板" : "Implant・慢性病・抗凝血・心超"}`,
          size: "xs",
          color: "#FEE2E2",
          wrap: true,
        },
      ],
    },
    body: {
      type: "box",
      layout: "vertical",
      spacing: "sm",
      contents: bubble1Contents,
    },
  }

  // STEP 2 (CARD 2/5): 部位專屬床邊檢查（不必點開影片就知道測什麼）＋ 高風險神經（含為何必測）＆ Compartment 6P/3A
  const bedsidePe = getBedsidePeForPlaybook(pb.id, parsed?.rawText || "")
  const compartmentCue = isPediatric
    ? "腔室症候群小兒 3A：Anxiety（焦躁）、Agitation（躁動）、Analgesic requirement ↑（止痛藥需求暴增）"
    : "腔室症候群成人 6P：Pain（被動伸展劇痛最早！）、Paresthesia、Pallor、Poikilothermia、Paralysis、Pulselessness"
  const compactRedFlag = bedsidePe.showWrinkleSign
    ? `腫脹與腔室：評估腫脹、Wrinkle sign (+/-)、水泡；${compartmentCue}`
    : `${pb.physicalExam.softTissueRedFlags[0] || pb.physicalExam.inspectionAndDeformity[0] || "確認皮膚完整"}；${compartmentCue}`
  const compactAdj = pb.adjacentJoints.slice(0, 2).join("；")
  const specialTestLines = bedsidePe.specialTests.map(
    (t) => `🩺 ${t.name}｜怎麼測：${t.howTo}｜陽性：${t.positiveMeaning}`,
  )
  const nerveExamLines =
    bedsidePe.highRiskNerves.length > 0
      ? bedsidePe.highRiskNerves.slice(0, 2).map(
          (n) => `⚡ ${n.nerve}（為何必測：${n.why}）｜動作：${n.motor}｜感覺：${n.sensory}`,
        )
      : bedsidePe.baselineNvNote
        ? [`✅ 遠端 NV 基線：${bedsidePe.baselineNvNote}`]
        : []

  const bubble2Contents: Record<string, unknown>[] = [
    ...(pb.domain === "spine"
      ? [
          {
            type: "text",
            text: "🧠 脊椎神經學順序：1. Reflex（DTR 2+ vs 0–1+ LMN vs 3–4+ UMN ＋ Hoffmann/Babinski/Clonus）→ 2. Dermatome → 3. Myotome → 4. 馬尾（Rectal/Saddle/BCR/PVR）｜區別：Myelopathy (UMN) 見 DTR↑＋病態反射(+)；Radiculopathy (LMN) 見單節 DTR↓＋麻痛無力；Myopathy 見近端對稱無力＋感覺正常！",
            size: "xs",
            weight: "bold",
            color: "#1D4ED8",
            wrap: true,
          },
        ]
      : []),
    ...(mentionsSepticKnee || pb.id === "msk-infection" || pb.id === "hip-infection"
      ? [
          {
            type: "text",
            text: "💉 關節液與發炎鑑別：先問有無 Implant → 抽水看 WBC / PMN ratio / Crystals！Non-inflammatory (OA) <2,000 (PMN<25%)｜Inflammatory (RA/Gout/CPPD) 2k–50k (PMN 50–75%)｜Native Septic >50k (PMN>75%)｜PJI 切點更低：Acute >10k/90%、Chronic >3k/80%",
            size: "xs",
            weight: "bold",
            color: "#B91C1C",
            wrap: true,
          },
        ]
      : []),
    ...bulletList([
      ...specialTestLines,
      ...nerveExamLines,
      compactRedFlag,
      `鄰近關節補片：${compactAdj}`,
    ]),
  ]

  if (secondaryGuides.length > 0) {
    bubble2Contents.push({ type: "separator", margin: "sm" })
    for (const g of secondaryGuides.slice(0, 2)) {
      bubble2Contents.push({
        type: "text",
        text: `⚠️ 額外部位【${g.labelZh}】補照：${g.xrayViews[0]}｜查：${g.keyPeAndNerve[0]}`,
        size: "xs",
        weight: "bold",
        color: "#DC2626",
        wrap: true,
      })
    }
  }

  const peYoutubeButtons: Record<string, unknown>[] = pb.physicalExam.youtubeLinks.slice(0, 2).map((ytItem) => ({
    type: "button",
    style: "primary",
    color: "#DC2626",
    height: "sm",
    action: {
      type: "uri",
      label: `▶️ ${ytItem.title.slice(0, 34)}`,
      uri: ytItem.url,
    },
  }))
  if (secondaryGuides.length > 0 && peYoutubeButtons.length < 3) {
    peYoutubeButtons.push({
      type: "button",
      style: "secondary",
      height: "sm",
      action: {
        type: "uri",
        label: `▶️ ${secondaryGuides[0].labelZh} PE 示範 (YouTube)`,
        uri: secondaryGuides[0].youtube.url,
      },
    })
  }

  const bubble2 = {
    type: "bubble",
    size: "mega",
    header: {
      type: "box",
      layout: "vertical",
      backgroundColor: "#0F766E",
      paddingAll: "13px",
      contents: [
        { type: "text", text: "STEP 2 / 5 • 床邊 PE 與特定神經測法", size: "xs", color: "#CCFBF1", weight: "bold" },
        { type: "text", text: "🩺 神經測法 (NV) ・6P/3A & 補照 X-ray", size: "md", color: "#FFFFFF", weight: "bold", wrap: true },
      ],
    },
    body: {
      type: "box",
      layout: "vertical",
      spacing: "sm",
      contents: bubble2Contents,
    },
    footer: {
      type: "box",
      layout: "vertical",
      spacing: "xs",
      contents: peYoutubeButtons,
    },
  }

  // STEP 3 (CARD 3/5): Spine 不問牽涉關節面，改問中柱/椎管壓迫 (CT) 與 PLC/脊髓壓迫 (MRI)
  const isSpinePb = pb.domain === "spine"
  const bubble3 = {
    type: "bubble",
    size: "mega",
    header: {
      type: "box",
      layout: "vertical",
      backgroundColor: "#1E3A8A",
      paddingAll: "13px",
      contents: [
        { type: "text", text: "STEP 3 / 5 • X-ray 線條角度與 CT/MRI 決策", size: "xs", color: "#BFDBFE", weight: "bold" },
        {
          type: "text",
          text: isSpinePb ? "🩻 中柱受累 / 椎管壓迫 CT & PLC 評估 MRI" : "🩻 關節面受累判斷 & 是否需要 CT",
          size: "md",
          color: "#FFFFFF",
          weight: "bold",
          wrap: true,
        },
      ],
    },
    hero: {
      type: "image",
      url: xrayPngUrl,
      size: "full",
      aspectRatio: "3:2",
      aspectMode: "cover",
      action: {
        type: "uri",
        label: "放大看 X-ray 線條與角度示意圖",
        uri: interactiveCardUrl,
      },
    },
    body: {
      type: "box",
      layout: "vertical",
      spacing: "sm",
      contents: [
        ...(isPediatric
          ? [
              {
                type: "text",
                text: "📸 小兒必提醒：骨化中心／生長板不確定時，務必加照「對側正常 X-ray 作比較」(Contralateral comparison view)！",
                size: "xs",
                weight: "bold",
                color: "#1D4ED8",
                wrap: true,
              },
            ]
          : []),
        {
          type: "text",
          text: isSpinePb ? "🎯 中柱／椎管 CT & PLC／脊髓 MRI 核心判斷" : "🎯 關節面／CT 核心判斷",
          weight: "bold",
          size: "sm",
          color: "#B45309",
        },
        { type: "text", text: getArticularCtHeadline(pb), size: "xs", weight: "bold", color: "#78350F", wrap: true },
        ...bulletList(pb.imaging.ctOrMriCriteria, "#78350F"),
        { type: "separator", margin: "sm" },
        { type: "text", text: "必看 X-ray 線條與角度", weight: "bold", size: "sm", color: "#1E3A8A" },
        ...bulletList(pb.imaging.keyFeatures.slice(0, 3)),
      ],
    },
    footer: {
      type: "box",
      layout: "vertical",
      contents: [
        {
          type: "button",
          style: "secondary",
          height: "sm",
          action: {
            type: "uri",
            label: "🔍 放大看 X-ray 線條／角度示意圖",
            uri: interactiveCardUrl,
          },
        },
      ],
    },
  }

  // STEP 4 (CARD 4/5): NPO 時間確認 + 急診處置 + 整理給 VS 文字
  const npoOrders = getNpoAndErOrders(pb)
  const bubble4 = {
    type: "bubble",
    size: "mega",
    header: {
      type: "box",
      layout: "vertical",
      backgroundColor: "#B45309",
      paddingAll: "13px",
      contents: [
        { type: "text", text: "STEP 4 / 5 • NPO 與回報主治醫師", size: "xs", color: "#FEF3C7", weight: "bold" },
        { type: "text", text: "⏱️ 確認 NPO 時間 & 整理 VS 文字", size: "md", color: "#FFFFFF", weight: "bold", wrap: true },
      ],
    },
    body: {
      type: "box",
      layout: "vertical",
      spacing: "sm",
      contents: [
        { type: "text", text: "⏱️ NPO 與急診初步處置", weight: "bold", size: "sm", color: "#92400E" },
        ...bulletList(npoOrders),
        { type: "separator", margin: "sm" },
        { type: "text", text: "📝 看完病人後回報 VS 必帶資訊", weight: "bold", size: "sm", color: "#0F2942" },
        ...bulletList([
          "年紀、性別、重要慢性病／抗凝血藥／心超需求",
          "受傷機轉、診斷（側別/開放性/分級）",
          "重要 PE（NV 狀態、鄰近關節與補片結果）、CT 結果、NPO 時間",
        ]),
        {
          type: "text",
          text: "直接傳一段補充訊息給我，就會幫你整併成「中文為主＋英文名詞」的純文字方便轉傳給 VS！",
          size: "xs",
          color: "#B45309",
          weight: "bold",
          wrap: true,
        },
      ],
    },
    footer: {
      type: "box",
      layout: "vertical",
      spacing: "xs",
      contents: [
        {
          type: "button",
          style: "primary",
          color: "#0D9488",
          height: "sm",
          action: {
            type: "postback",
            label: "📝 立即產出傳給主治醫師的文字",
            data: `action=report&id=${pb.id}`,
          },
        },
      ],
    },
  }

  // STEP 5 (CARD 5/5): 骨折分級 + AO 風格影像到治療決策流程圖 + 四大權威連結
  const classBlocks: Record<string, unknown>[] = []
  for (const c of pb.classifications.slice(0, 2)) {
    classBlocks.push({
      type: "text",
      text: `▸ ${cleanMd(c.system)}`,
      weight: "bold",
      size: "xs",
      color: "#0F2942",
      wrap: true,
    })
    classBlocks.push({
      type: "text",
      text: `${cleanMd(c.summary)}\n決策切點：${cleanMd(c.decisionCutoff)}`,
      size: "xs",
      color: "#334155",
      wrap: true,
    })
  }

  const bubble5 = {
    type: "bubble",
    size: "mega",
    header: {
      type: "box",
      layout: "vertical",
      backgroundColor: "#0B2239",
      paddingAll: "13px",
      contents: [
        {
          type: "box",
          layout: "horizontal",
          contents: [
            { type: "text", text: "STEP 5 / 5 • 治療流程圖與分級", size: "xs", color: "#5EEAD4", weight: "bold", flex: 0 },
            { type: "text", text: pb.visualAlgorithm.aoCode, size: "xs", color: "#93C5FD", align: "end", flex: 1 },
          ],
        },
        { type: "text", text: "🧭 AO 決策流程圖 & 分級參考", size: "md", color: "#FFFFFF", weight: "bold", margin: "xs" },
      ],
    },
    hero: {
      type: "image",
      url: aoPngUrl,
      size: "full",
      aspectRatio: "3:2",
      aspectMode: "cover",
      action: {
        type: "uri",
        label: "放大看 AO 決策流程圖",
        uri: interactiveCardUrl,
      },
    },
    body: {
      type: "box",
      layout: "vertical",
      spacing: "sm",
      contents: classBlocks,
    },
    footer: {
      type: "box",
      layout: "vertical",
      spacing: "xs",
      contents: [
        {
          type: "button",
          style: "primary",
          color: "#0D9488",
          height: "sm",
          action: {
            type: "uri",
            label: "🔍 放大檢視完整 AO 流程圖",
            uri: interactiveCardUrl,
          },
        },
        {
          type: "button",
          style: "primary",
          color: "#1E40AF",
          height: "sm",
          action: { type: "uri", label: "📘 OrthoNote 整合筆記", uri: orthoNoteUrl },
        },
        {
          type: "box",
          layout: "horizontal",
          spacing: "xs",
          contents: [
            {
              type: "button",
              style: "secondary",
              height: "sm",
              action: { type: "uri", label: isPediatric ? "AO Peds" : "AO Ref", uri: pedsOverlay?.aoPedsUrl || pb.references.aoSurgeryRef },
            },
            {
              type: "button",
              style: "secondary",
              height: "sm",
              action: { type: "uri", label: "OrthoBullets", uri: pb.references.orthobullets },
            },
            {
              type: "button",
              style: "secondary",
              height: "sm",
              action: { type: "uri", label: "Radiopaedia", uri: pb.references.radiopaedia },
            },
          ],
        },
      ],
    },
  }

  return {
    type: "flex",
    altText: `【骨科會診引導】${displayTitleEn}（${displayTitleZh}）：1.初評 → 2.PE/NV/補X-ray → 3.分級/CT → 4.NPO/回報VS → 5.適應症/石膏`,
    contents: {
      type: "carousel",
      contents: [bubble1, bubble2, bubble3, bubble4, bubble5],
    },
  }
}

/**
 * 首頁主選單 Flex（五大急診會診領域）
 */
export function buildHomeMenuFlex(): Record<string, unknown> {
  const domains: ConsultDomain[] = [
    "lower_extremity",
    "upper_peds",
    "spine",
    "infection",
    "dislocation",
  ]

  return {
    type: "flex",
    altText: "骨科急診會診小幫手 — 請選擇領域或直接輸入會診描述",
    contents: {
      type: "bubble",
      size: "mega",
      header: {
        type: "box",
        layout: "vertical",
        backgroundColor: "#0B2239",
        paddingAll: "14px",
        contents: [
          { type: "text", text: "🦴 Ortho ER Consult Bot", size: "lg", weight: "bold", color: "#FFFFFF" },
          {
            type: "text",
            text: "請輸入：年紀 / 性別 / 受傷機轉 / 懷疑診斷（例：79y F 浴室滑倒 left femur neck fx）",
            size: "xs",
            color: "#CBD5E1",
            wrap: true,
            margin: "xs",
          },
        ],
      },
      body: {
        type: "box",
        layout: "vertical",
        spacing: "sm",
        contents: domains.map((d) => {
          const meta = DOMAIN_META[d]
          return {
            type: "button",
            style: "secondary",
            height: "sm",
            action: {
              type: "postback",
              label: `${meta.emoji} ${meta.label}`,
              data: `action=domain&domain=${d}`,
            },
          }
        }),
      },
      footer: {
        type: "box",
        layout: "vertical",
        contents: [
          {
            type: "text",
            text: "⚠️ 病患隱私提醒：請勿輸入病患姓名、病歷號或身分證字號。",
            size: "xxs",
            color: "#DC2626",
            wrap: true,
          },
        ],
      },
    },
  }
}

export function buildDomainListQuickReply(domain: ConsultDomain): Record<string, unknown> {
  const meta = DOMAIN_META[domain]
  const list = getPlaybooksByDomain(domain)
  return {
    type: "text",
    text: `${meta.emoji}【${meta.label}】請點選要查閱的會診主題（或直接輸入病患年紀＋部位）：`,
    quickReply: {
      items: list.map((pb) => ({
        type: "action",
        action: {
          type: "postback",
          label: pb.shortLabel.slice(0, 20),
          data: `action=select&id=${pb.id}`,
          displayText: `查閱 ${pb.titleEn}（${pb.titleZh}）`,
        },
      })),
    },
  }
}

export function buildDisambiguationQuickReply(
  candidateIds: string[],
  rawText: string,
): Record<string, unknown> {
  const picks = candidateIds
    .map((id) => ALL_PLAYBOOKS.find((p) => p.id === id))
    .filter((p): p is ConsultPlaybook => Boolean(p))
    .slice(0, 6)

  return {
    type: "text",
    text: `收到「${rawText.slice(0, 40)}」，請問這次急診會診最接近以下哪一個主題？`,
    quickReply: {
      items: picks.map((pb) => ({
        type: "action",
        action: {
          type: "postback",
          label: pb.shortLabel.slice(0, 20),
          data: `action=select&id=${pb.id}`,
          displayText: pb.titleEn,
        },
      })),
    },
  }
}
