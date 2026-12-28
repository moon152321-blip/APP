import { ConsultPlaybook } from "../../types.js"

export interface TendonCheckItem {
  id: string
  name: string
  howTo: string
  abnormalFlag: string
}

/** 上肢／手部／手腕切割傷必查肌腱清單（FDP / FDS / FPL / Extensors / Wrist / Open joint） */
export const TENDON_EXAM_UPPER: TendonCheckItem[] = [
  {
    id: "cascade",
    name: "Resting Cascade 靜止手指弧度",
    howTo: "手放鬆平放觀察：正常從食指到小指漸進微彎；若單指「直挺躺平」＝高度懷疑屈肌腱全斷！",
    abnormalFlag: "Resting cascade 破壞（手指躺平）",
  },
  {
    id: "fdp",
    name: "FDP 深指屈肌腱",
    howTo: "固定患指 PIP（中節指骨）維持伸直，請病人單獨彎曲最遠端 DIP 關節",
    abnormalFlag: "FDP 無法主動彎曲 DIP",
  },
  {
    id: "fds",
    name: "FDS 淺指屈肌腱",
    howTo: "把「其餘所有手指」壓平完全伸直（鎖死共同 FDP 肌腹），請病人單獨彎曲患指 PIP",
    abnormalFlag: "FDS 無法主動彎曲 PIP",
  },
  {
    id: "fpl",
    name: "FPL 拇長屈肌腱",
    howTo: "固定大拇指 MCP 關節，請病人單獨彎曲大拇指末節 IP 關節",
    abnormalFlag: "FPL 無法主動彎曲拇指 IP",
  },
  {
    id: "extensor",
    name: "Extensor（EPL / EDC / EIP / EDM）",
    howTo: "手掌貼桌面：請抬起大拇指離桌（EPL Retropulsion）＋伸直各指 MCP/PIP/DIP 並抗阻力看有無 Extensor lag",
    abnormalFlag: "伸肌腱 Extensor lag／無法伸直",
  },
  {
    id: "wrist_spaghetti",
    name: "腕部屈肌 & Spaghetti Wrist（FCR/FCU/PL＋正中/尺神經＋動脈）",
    howTo: "腕掌側割傷必同時測 Median/Ulnar N、Allen test（橈尺動脈）與所有手指屈肌腱（極易多條齊斷！）",
    abnormalFlag: "腕部多條肌腱／Spaghetti wrist 疑慮",
  },
  {
    id: "partial_openjoint",
    name: "部分斷裂警覺 & Open Joint（Saline Load Test）",
    howTo: "能動不等於沒斷！抗阻力「劇痛或明顯無力」疑部分斷裂（>50% 須修補）；關節背側割傷/Fight bite 須排除 Open joint！",
    abnormalFlag: "抗阻力劇痛疑部分斷裂／疑 Open joint",
  },
]

/** 下肢／膝／踝／足背切割傷必查肌腱清單 */
export const TENDON_EXAM_LOWER: TendonCheckItem[] = [
  {
    id: "quad_patella",
    name: "Quadriceps / Patellar Tendon 伸膝機轉",
    howTo: "請病人伸直膝蓋做 Active Straight Leg Raise (SLR) 並觸診髕骨上下緣有無凹陷缺損",
    abnormalFlag: "無法直抬腿（疑 Quad/Patellar tendon 斷裂）",
  },
  {
    id: "achilles",
    name: "Achilles Tendon 阿基里斯腱（Thompson Test）",
    howTo: "俯臥或跪椅上捏小腿肚：正常足會蹠屈；無蹠屈＝Thompson (+)！觸診跟腱有無凹陷 Gap",
    abnormalFlag: "Thompson (+) 疑 Achilles 斷裂",
  },
  {
    id: "dorsum_foot",
    name: "足背肌腱（TA / EHL / EDL）＋ Deep Peroneal N & DP 動脈",
    howTo: "割草機／玻璃割傷足背或前踝必抗阻力測：腳踝背屈（TA）、大趾背屈（EHL）、其餘腳趾背屈（EDL）＋足背第一趾縫感覺與 DP pulse",
    abnormalFlag: "足背 TA/EHL/EDL 無法背屈",
  },
  {
    id: "peroneal_pt",
    name: "外踝 Peroneals / 內踝 Tibialis Posterior & FHL",
    howTo: "抗阻力測足外翻（Peroneals）、內翻（TP）、大趾向下彎（FHL）並查足底感覺",
    abnormalFlag: "Peroneals / TP / FHL 無力",
  },
]

/** 切割傷／肌腱斷裂急診標準紅線 */
export const TENDON_LACERATION_PEARLS = [
  "🚫 急診出血禁止用止血鉗盲夾！（極易夾斷 Digital / Median / Ulnar nerve！一律無菌紗布直接加壓止血＋抬高）",
  "🔍 傷口「位置」不等於肌腱「斷端位置」：握拳時割傷，伸直手後肌腱斷端會向遠端跑；伸直時割傷會向近端回縮！",
  "💉 所有切割傷確認 Tetanus 破傷風疫苗＋照 X-ray 排除玻璃／金屬異物 (Foreign body) 或隱藏骨折！",
  "⚡ 關節背側切割傷（尤其人咬傷 Fight bite）：高度懷疑 Open joint，禁縫合！給 IV Unasyn/Augmentin 並評估進 OR 清創沖洗。",
]

export interface HandTendonZone {
  id: string
  group: "flexor" | "extensor"
  zone: string
  landmark: string
  tendons: string
  trap: string
}

/** 手部掌側屈肌腱 Verdan Zones（Zone I–V ＋ 拇指 T1–T5） */
export const HAND_FLEXOR_ZONES: HandTendonZone[] = [
  {
    id: "flex_1",
    group: "flexor",
    zone: "Flexor Zone I",
    landmark: "FDS 止點遠端至末節指骨（DIP 周圍）",
    tendons: "僅 FDP（單獨查 DIP 屈曲！）",
    trap: "Jersey finger 區域；遠端斷端易回縮至掌心，不可漏查 FDP",
  },
  {
    id: "flex_2",
    group: "flexor",
    zone: "Flexor Zone II",
    landmark: "A1 pulley（遠端掌紋）至 FDS 止點（中節指骨中段）",
    tendons: "FDS ＋ FDP（兩條同在纖維腱鞘內！必分開測 PIP 與 DIP）",
    trap: "No Man's Land！沾黏率最高，保護 A2/A4 pulley，必查雙側指神經/動脈",
  },
  {
    id: "flex_3",
    group: "flexor",
    zone: "Flexor Zone III",
    landmark: "腕隧道遠端緣至 A1 pulley（掌心／蚓狀肌區）",
    tendons: "FDS ＋ FDP ＋ Lumbricals（＋ 淺/深掌弓動脈與指總神經）",
    trap: "掌心割傷出血猛，禁盲夾！常合併掌弓動脈或指總神經斷裂",
  },
  {
    id: "flex_4",
    group: "flexor",
    zone: "Flexor Zone IV",
    landmark: "腕隧道內（Carpal tunnel）",
    tendons: "9 條屈肌腱（4 FDS + 4 FDP + FPL）＋ Median nerve！",
    trap: "極高機率傷及 Median nerve（測拇/食/中指腹感覺與 APB 外展）",
  },
  {
    id: "flex_5",
    group: "flexor",
    zone: "Flexor Zone V",
    landmark: "腕隧道近端（遠端前臂／手腕掌側 — Spaghetti Wrist！）",
    tendons: "FDS / FDP / FPL / FCR / FCU / PL ＋ Median & Ulnar N ＋ Radial & Ulnar A",
    trap: "Spaghetti wrist 紅旗！一條淺割傷可齊斷多條肌腱、雙神經與雙動脈，必做 Allen test！",
  },
  {
    id: "flex_t",
    group: "flexor",
    zone: "Thumb T1–T5",
    landmark: "T1 末節｜T2 A1–IP｜T3 大魚際｜T4 腕隧道｜T5 前臂",
    tendons: "FPL（固定拇指 MCP 單獨測 IP 屈曲）＋ T3 留意 Recurrent motor branch of Median N",
    trap: "大魚際 (T3) 割傷必測拇指對掌 (APB)，防漏正中神經返枝！",
  },
]

/** 手部背側伸肌腱 Verdan Zones（Zone I–VIII；口訣：單數＝關節，雙數＝骨幹！） */
export const HAND_EXTENSOR_ZONES: HandTendonZone[] = [
  {
    id: "ext_1",
    group: "extensor",
    zone: "Extensor Zone I (DIP)",
    landmark: "DIP 關節背側",
    tendons: "Terminal extensor tendon（末節伸肌腱）",
    trap: "Mallet finger（DIP 垂指無法伸直）；必照側面 X-ray 看有無 Bony mallet / 半脫位",
  },
  {
    id: "ext_2",
    group: "extensor",
    zone: "Extensor Zone II (中節)",
    landmark: "中節指骨背側",
    tendons: "Lateral bands / Triangular ligament",
    trap: ">50% 斷裂須修補，否則漸進演變垂指",
  },
  {
    id: "ext_3",
    group: "extensor",
    zone: "Extensor Zone III (PIP)",
    landmark: "PIP 關節背側",
    tendons: "Central slip（中央束）",
    trap: "急性期可被 Lateral bands 代償而誤認正常！必做 Elson test（屈 PIP 90° 抗阻伸直），漏診演變 Boutonnière！",
  },
  {
    id: "ext_4",
    group: "extensor",
    zone: "Extensor Zone IV (近節)",
    landmark: "近節指骨背側",
    tendons: "Extensor hood（Central slip ＋ Lateral bands）",
    trap: "常屬部分寬帶割傷，抗阻力伸直會痛或無力",
  },
  {
    id: "ext_5",
    group: "extensor",
    zone: "Extensor Zone V (MCP)",
    landmark: "MCP 關節背側（拳頭關節 — Fight Bite 區！）",
    tendons: "EDC / EIP / EDM ＋ Sagittal band",
    trap: "🚨 必問是否打人牙齒咬傷 (Fight bite)＝Open joint！禁急診縫合，須清創＋涵蓋 Eikenella 抗生素！",
  },
  {
    id: "ext_6",
    group: "extensor",
    zone: "Extensor Zone VI (手背)",
    landmark: "掌骨背側（Dorsum of hand）",
    tendons: "EDC / EIP / EDM ＋ Juncturae tendinum（腱間連結）",
    trap: "⚠️ 斷在 Juncturae 近端時鄰指會「代償拉起」，單獨壓住鄰指測抗阻伸直才不會漏診！",
  },
  {
    id: "ext_7",
    group: "extensor",
    zone: "Extensor Zone VII (腕背)",
    landmark: "腕背伸肌支持帶（6 個腔室）",
    tendons: "1:APL/EPB｜2:ECRL/B｜3:EPL｜4:EDC/EIP｜5:EDM｜6:ECU",
    trap: "EPL（第 3 腔室）必手掌貼桌測拇指上抬 (Retropulsion)；防支持帶沾黏",
  },
  {
    id: "ext_8",
    group: "extensor",
    zone: "Extensor Zone VIII (前臂)",
    landmark: "遠端前臂背側（肌腱-肌肉交界）",
    tendons: "伸肌群（EDC / ECRL/B / ECU / EPL）＋ 查 PIN / Superficial radial N",
    trap: "肌肉交界處縫合張力高，必併查虎口感覺 (Superficial radial N)",
  },
]

export const TENDON_LACERATION_PLAYBOOK: ConsultPlaybook = {
  id: "tendon-laceration",
  domain: "upper_peds",
  domainLabel: "上肢與軟組織急症",
  titleZh: "切割傷與肌腱／神經血管斷裂（Flexor・Extensor・Achilles・Spaghetti Wrist）",
  titleEn: "Laceration & Tendon / Neurovascular Injury",
  shortLabel: "Tendon / 切割傷",
  aliases: [
    "tendon",
    "tendon laceration",
    "flexor tendon",
    "extensor tendon",
    "spaghetti wrist",
    "laceration",
    "hand laceration",
    "finger laceration",
    "wrist laceration",
    "achilles laceration",
    "achilles rupture",
    "cut injury",
    "knife cut",
    "glass cut",
    "saw injury",
    "fight bite",
    "切割傷",
    "割傷",
    "刀傷",
    "菜刀",
    "美工刀",
    "玻璃割傷",
    "電鋸",
    "鋸傷",
    "割草機",
    "切到",
    "割到",
    "肌腱",
    "肌腱斷裂",
    "斷筋",
    "屈肌腱",
    "伸肌腱",
    "阿基里斯腱",
    "跟腱斷裂",
    "手腕割傷",
    "手指割傷",
    "手背割傷",
    "腳背割傷",
  ],
  urgency: "urgent",
  urgencyNote:
    "切割傷必逐條查肌腱（FDP/FDS/FPL/Extensor 或 Achilles/EHL/TA）＋神經血管！禁止在急診盲夾止血點（傷神經）；玻璃/金屬割傷必照 X-ray 排異物！",
  adjacentJoints: [
    "患處標準 X-ray（2 views）：排除玻璃/金屬異物 (Radio-opaque foreign body) 與隱藏骨皮質骨折",
    "若為關節上方切割傷（MCP/PIP/Knee/Ankle）：評估 Open joint（必要時 Saline Load Test 或關節內空氣 CT）",
  ],
  mustNotMiss: [
    "Spaghetti wrist（腕掌側切割傷同時斷多條屈肌腱＋正中/尺神經＋橈/尺動脈）",
    "Partial tendon laceration（能動但抗阻力劇痛無力，>50% 仍有延遲斷裂/卡鎖風險）",
    "Fight bite（打架拳頭撞牙齒致 MCP 背側小傷口＝Open joint + Eikenella 感染，禁縫合！）",
    "急診止血鉗盲夾止血導致醫源性神經斷裂",
  ],
  imaging: {
    standardViews: ["患部 AP + Oblique + Lateral X-ray（所有玻璃/刀鋸切割傷必照，排除異物與骨折）"],
    specialViews: ["關節上方傷口疑 Open joint：找關節內游離氣體 (Intra-articular air)"],
    keyFeatures: [
      "Radio-opaque foreign body（大多數玻璃 >2 mm 在 X 光可見！）",
      "撕脫小骨片（如 Mallet bony avulsion、Jersey finger FDP bony avulsion）",
      "關節腔內氣體（Pneumoarthrosis = 確定 Open joint 須急診手術清創！）",
    ],
    ctOrMriCriteria: [
      "疑深度關節穿透但 X 光陰性：CT 可抓微小關節內氣體；閉鎖性肌腱斷裂可輔以 POCUS 床邊超音波確認斷端距離。",
    ],
  },
  physicalExam: {
    inspectionAndDeformity: [
      "觀察 Resting cascade（手指自然弧度：屈肌腱斷裂指會變直躺平）＋傷口污染程度與異物",
    ],
    neurovascular: [
      "先查 2-point discrimination（<6 mm）與指尖/趾尖 CRT（<2s）＋Allen test（腕部割傷），再打局部麻醉！",
    ],
    softTissueRedFlags: [
      "活動性動脈噴血（壓迫止血，切忌盲夾！）、肢端缺血蒼白、Open joint、人/動物咬傷污染",
    ],
    specialTests: [
      "FDP（固定 PIP 彎 DIP）、FDS（固定其餘指伸直彎單指 PIP）、FPL（固定 MCP 彎 IP）、EPL（抬拇指離桌）、Thompson test（跟腱）",
    ],
    youtubeLinks: [
      {
        title: "Flexor Tendon Exam (FDP & FDS 逐條檢查法)",
        purpose: "快速正確隔離檢查 FDP 與 FDS 避免誤判",
        url: "https://www.youtube.com/watch?v=fns_fpSF_ys",
      },
      {
        title: "Trauma Hand Examination（創傷手部肌腱＋神經完整查法）",
        purpose: "急診手部切割傷快速系統評估",
        url: "https://www.youtube.com/watch?v=imPQve7ZL3o",
      },
    ],
  },
  classifications: [
    {
      system: "Flexor Tendon Zones (Verdan I–V)",
      summary: "Zone I（FDS 止點遠端，僅 FDP）；Zone II（No Man's Land 腱鞘內 FDS+FDP，最易沾黏）；Zone III（手掌）；Zone IV（腕隧道）；Zone V（腕近端 Spaghetti wrist）",
      decisionCutoff: "屈肌腱全斷或 >50% 部分斷裂＝一律進 OR 清創修補（4–6 strand core suture），禁在急診室隨意縫合！",
    },
    {
      system: "Extensor Tendon Zones (I–VIII)",
      summary: "Zone I (DIP/Mallet)、Zone III (PIP/Boutonnière)、Zone V (MCP/Fight bite!)、Zone VI (手背)、Zone VII (伸肌支持帶)",
      decisionCutoff: "單純乾淨手背 Zone VI 部分伸肌腱可評估，但全斷／Zone V 咬傷／多條斷裂均須 OR 修補與 Dorsal/Volar 副木保護。",
    },
  ],
  ageOrContextPearls: {
    pediatric: "小兒難以配合主動測試：改看 Resting cascade 與 Tenodesis effect（被動伸屈手腕觀察手指連動）＋「輕捏前臂屈肌腹」看手指是否同步彎曲！",
    general: "局部麻醉前一定要先完成並記錄神經感覺檢查（2-PD），否則打完 Lidocaine 就測不到神經損傷！",
  },
  medicalAndEchoNote: "非大手術，免常規 75y 心超；必確認破傷風疫苗史（Tetanus）、抗凝血藥與抗生素過敏史。",
  visualAlgorithm: {
    diagramKind: "hand_phalanx",
    headerTag: "Tendon & NV Laceration",
    aoCode: "Verdan I–V / Ext I–VIII",
    anatomicalCallouts: [
      "1. 麻醉前先測 2-PD 神經感覺 + CRT",
      "2. 逐條查 FDP / FDS / FPL / EPL / EDC (或 Thompson / EHL / TA)",
      "3. 照 X-ray 排玻璃異物與骨折；關節背側排 Open joint",
      "4. 禁急診盲夾出血點（傷神經！）",
    ],
    entryStep: "切割傷初評：直接加壓止血 + Tetanus + X-ray 排異物",
    imagingCheck: "逐條測肌腱（含抗阻痛排部分斷裂）＋ 麻醉前測神經血管",
    branches: [
      {
        condition: "屈肌腱斷裂 (Zone I–V) / Spaghetti wrist / 血管神經斷裂",
        action: "進 OR 顯微／無菌修補（禁 ER 盲縫！）",
        fixationOrPlan: "4–6 strand core suture + 術後 Dorsal Blocking Splint (腕屈 20° / MCP 屈 60° / IP 伸直)",
        tone: "danger",
      },
      {
        condition: "伸肌腱全斷 / Achilles / TA / EHL 斷裂 / >50% 部分斷裂",
        action: "IV Abx + 無菌沖洗 + OR 修補",
        fixationOrPlan: "對應伸直/蹠屈保護副木（防再拉斷）",
        tone: "warn",
      },
      {
        condition: "肌腱完整（無痛抗阻力）＋ NV 正常 ＋ 非 Open joint",
        action: "大量生理食鹽水沖洗 + 傷口縫合",
        fixationOrPlan: "Tetanus + 衛教延遲斷裂與感染徵象（人/動物咬傷禁一期緊閉縫合）",
        tone: "ok",
      },
    ],
    redFlagBanner: "切割傷出血禁盲夾！麻醉前必測神經感覺！Fight bite / 關節傷口必排 Open joint！",
  },
  references: {
    orthoNoteLabel: "Campbell Ch.71 Flexor and Extensor Tendon Injuries",
    orthoNoteSlug: "6.Campbell/Ch.71 Flexor and Extensor Tendon Injuries/Ch71 Notes",
    aoSurgeryRef: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/hand-proximal-phalanges",
    orthobullets: "https://www.orthobullets.com/hand/6024/flexor-tendon-lacerations",
    radiopaedia: "https://radiopaedia.org/articles/jersey-finger",
  },
  reportTemplate: {
    defaultDxEn: "laceration with suspected tendon injury",
    classificationOptions: [
      "Flexor tendon Zone I (FDP)",
      "Flexor tendon Zone II (No Man's Land)",
      "Flexor tendon Zone V / Spaghetti wrist",
      "Extensor tendon laceration (Zone V/VI)",
      "Achilles / Foot dorsum tendon laceration",
    ],
    defaultPeLines: [
      "FDP/FDS/FPL 及伸肌腱逐條檢查",
      "Digital NV / 2-PD 正常，CRT < 2s",
    ],
    extraPromptHints: ["受傷位置與機轉（玻璃/刀/電鋸）", "哪條肌腱無法主動動作", "麻醉前感覺神經檢查", "NPO 時間"],
  },
}
