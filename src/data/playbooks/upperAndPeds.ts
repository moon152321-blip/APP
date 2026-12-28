import { ConsultPlaybook } from "../../types.js"

const yt = (q: string) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`

export const UPPER_AND_PEDS_PLAYBOOKS: ConsultPlaybook[] = [
  {
    id: "distal-radius",
    domain: "upper_peds",
    domainLabel: "上肢與小兒骨折",
    titleZh: "成人遠端橈骨骨折",
    titleEn: "Adult Distal Radius Fracture",
    shortLabel: "Distal Radius Fx",
    aliases: [
      "distal radius",
      "drf",
      "colles",
      "smith",
      "barton",
      "遠端橈骨",
      "遠端橈骨骨折",
      "手腕骨折",
      "橈骨遠端",
      "2r3",
    ],
    urgency: "urgent",
    urgencyNote: "若合併「進行性 Acute Carpal Tunnel Syndrome（正中神經麻痛加劇）」或開放性骨折屬急症！",
    adjacentJoints: [
      "腕骨（Scaphoid / Lunate）— 必壓 snuffbox 與看 Gilula's arcs，排舟狀骨骨折或 SL/perilunate 傷",
      "同側肘部（Radial head）與肩部（FOOSH 力量往上軸向傳遞常合併傷）",
    ],
    mustNotMiss: [
      "急性腕隧道症候群（Acute Carpal Tunnel Syndrome / Median nerve palsy）→ 需立即復位減壓，若無改善須急開 carpal tunnel release + 固定",
      "Volar Barton / Volar shear fracture（掌側剪力骨折極度不穩，幾乎無法用石膏穩住，必開 Volar plate）",
      "DRUJ 不穩定（尺骨莖突基部骨折＋腕部旋轉痛）",
      "老人 FOOSH 同時合併 Hip / Proximal humerus fracture",
    ],
    imaging: {
      standardViews: ["Wrist PA + True Lateral + Oblique（復位前與復位後都要照！）"],
      specialViews: ["若 snuffbox 有壓痛加 Scaphoid view（ulnar deviation）"],
      keyFeatures: [
        "四個必量數值（復位後判讀）：Radial height（正常 11–12 mm，縮短 > 3–5 mm 異常）、Radial inclination（正常 22°–23°）、**Volar tilt**（正常 11°，背傾 > 10° 異常）、Articular step-off（> 2 mm 需手術）",
        "檢查 **Volar teardrop** 與 Lunate facet（掌側尺側小骨塊極易漏看，固定不好整個腕關節會往掌側滑脫！）",
        "確認 **DRUJ** 關節間隙與尺骨莖突（ulnar styloid base）",
      ],
      ctOrMriCriteria: [
        "關節內粉碎（AO 2R3C）、懷疑 Volar/Dorsal rim 骨塊、die-punch 塌陷或關節面 step-off 難在 X-ray 量清楚 → 建議做 **Wrist CT** 輔助手術規劃",
      ],
    },
    physicalExam: {
      inspectionAndDeformity: [
        "Dinner-fork deformity（背側移位 Colles）或 Garden-spade（掌側 Smith）；確認掌側/背側有無細小穿刺傷（尺骨頭常穿出造成 open fx！）",
      ],
      neurovascular: [
        "**Median nerve（核心！）**：食指/中指掌側感覺、拇指對掌外展（APB）、詢問麻痛是否持續加劇",
        "Ulnar / Radial superficial sensory nerve、Radial pulse、毛細血管充盈",
      ],
      softTissueRedFlags: [
        "進展性正中神經感覺喪失或劇痛（Acute CTS）",
        "切記確認手指腫脹度，打完石膏衛教抬高與觀察手指發紺/劇痛（防石膏過緊）",
      ],
      specialTests: [
        "確認 **EPL（拇指伸直抬起）** 肌腱功能基準（後續斷裂率 1–5%）",
        "觸診 Anatomical snuffbox、肘部 radial head 與肩部",
        "ER 閉鎖復位（Hematoma block + 手指套牽引）後必重測 Median nerve 與重照 X-ray",
      ],
      youtubeLinks: [
        {
          title: "Distal Radius Hematoma Block & Closed Reduction",
          purpose: "急診遠端橈骨血腫阻斷與閉鎖復位打石膏教學",
          url: yt("distal radius fracture hematoma block closed reduction sugar tong splint"),
        },
        {
          title: "Median Nerve & EPL Exam in Wrist Trauma",
          purpose: "手腕骨折正中神經與伸拇長肌快速檢查",
          url: yt("distal radius fracture median nerve EPL physical exam"),
        },
      ],
    },
    classifications: [
      {
        system: "AO/OTA 2R3 & Lafontaine 不穩定因子",
        summary: "2R3A 關節外｜2R3B 部分關節面（含 Barton / Chauffeur）｜2R3C 完全關節面粉碎",
        decisionCutoff: "復位後不接受標準（AAOS/OrthoNote）：Radial shortening > 3 mm、Dorsal tilt > 10°、Articular step-off > 2 mm；注意 > 65 歲低需求老人保守與手術長期功能差距小",
      },
    ],
    ageOrContextPearls: {
      elderly: "高齡（> 65 歲）低功能需求者，即使輕中度畸形，長期功能與手術差距小（AAOS）；需依慣用手與功能需求與 VS 討論保守 vs Volar locked plate。",
      youngOrHighEnergy: "年輕或高功能需求者對關節面 step-off（≤ 2 mm）與對位要求嚴格，不穩定或 Volar Barton 建議 Volar locked plate（避越 watershed line 防 FPL 斷裂）。",
    },
    medicalAndEchoNote:
      "低能量手腕骨折多可於門診擇期手術或局麻/神經阻斷處理，但仍須確認是否慣用手、抗凝血藥、DM 與骨鬆病史（未來髖部骨折警訊）；高齡需手術者再依紅旗評心超。",
    visualAlgorithm: {
      diagramKind: "distal_radius",
      headerTag: "AO 2R3 • Distal Forearm",
      aoCode: "AO/OTA 2R3A–C",
      anatomicalCallouts: [
        "1. 必查 Median nerve (Acute CTS)",
        "2. 復位後驗：縮短>3mm / 背傾>10° / Step>2mm",
        "3. Volar Barton / Lunate facet 必穩固",
        "4. 查 Snuffbox + 同側肘肩",
      ],
      entryStep: "Wrist PA/Lat/Oblique + 查 Median nerve / 皮膚穿刺傷 → 移位者先行 ER 閉鎖復位＋Sugar-tong splint",
      imagingCheck: "重照復位後 X-ray：對位是否達標？有無 Acute CTS？是否為 Volar shear / 關節內粉碎？",
      branches: [
        {
          condition: "合併進行性 Acute CTS 或 Open Fracture",
          action: "急症處置",
          fixationOrPlan: "立即清創或 Carpal Tunnel Release + 同期 ORIF",
          tone: "danger",
        },
        {
          condition: "復位後對位達標（縮短≤3mm、背傾≤10°、Step≤2mm）或高齡低需求",
          action: "保守治療",
          fixationOrPlan: "Sugar-tong 轉 Short arm cast 4–6 週，第 1 & 2 週門診追 X-ray 防再移位",
          tone: "ok",
        },
        {
          condition: "復位不穩／Volar Barton／關節面 Step > 2 mm（年輕或高需求）",
          action: "關節內粉碎先補 CT",
          fixationOrPlan: "Volar Locked Plate ORIF（鋼板勿越過 Watershed line 防 FPL 斷裂）",
          tone: "primary",
        },
      ],
      redFlagBanner: "紅旗提醒：復位前後都要記錄 Median nerve！尺骨側小穿刺傷易漏看成開放骨折；老人確認慣用手與需求",
    },
    references: {
      orthoNoteLabel: "OrthoNote｜成人遠端橈骨骨折整合筆記",
      orthoNoteSlug: "0.整合筆記/成人遠端橈骨骨折",
      aoSurgeryRef: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/distal-forearm",
      orthobullets: "https://www.orthobullets.com/trauma/1027/distal-radius-fractures",
      radiopaedia: "https://radiopaedia.org/articles/distal-radial-fracture",
    },
    reportTemplate: {
      defaultDxEn: "distal radius fracture",
      classificationOptions: [
        "AO 2R3A (extra-articular / Colles)",
        "AO 2R3B (partial articular / Volar Barton)",
        "AO 2R3C (complete intra-articular)",
        "with ulnar styloid fracture",
      ],
      defaultPeLines: [
        "手腕腫脹變形，皮膚完整無 open wound（已於 ER 行閉鎖復位＋sugar-tong splint）",
        "Median / Ulnar / Radial nerve 感覺與運動完整（無急性 CTS 症狀），EPL intact，毛細血管充盈佳",
        "同側肘部、肩部與 snuffbox 無明顯壓痛",
      ],
      extraPromptHints: [
        "慣用手是哪側？ER 復位後的 radial height / volar tilt / step-off？",
        "有無進行性手麻（Acute CTS）？",
        "關節內粉碎是否已安排 CT？",
      ],
    },
  },
  {
    id: "proximal-humerus",
    domain: "upper_peds",
    domainLabel: "上肢與小兒骨折",
    titleZh: "近端肱骨骨折",
    titleEn: "Proximal Humerus Fracture",
    shortLabel: "Proximal Humerus Fx",
    aliases: [
      "proximal humerus",
      "proximal humeral",
      "neer",
      "近端肱骨",
      "近端肱骨骨折",
      "肱骨近端",
      "greater tuberosity",
      "surgical neck",
      "11a",
      "11b",
      "11c",
    ],
    urgency: "standard",
    urgencyNote: "若合併肩關節骨折脫位（Fracture-dislocation）、Head-split 或血管/神經損傷屬急症（切勿暴力拉扯！）",
    adjacentJoints: [
      "胸壁與鎖骨（Clavicle / Scapula）",
      "同側肘與手腕（跌倒撐地常同時合併遠端橈骨骨折）",
      "若為老年跌倒，必順便確認同側髖部有無痛感",
    ],
    mustNotMiss: [
      "**Axillary nerve injury**（最常見神經傷！必測三角肌外側 badge area 感覺）",
      "**Fracture-dislocation**（肱骨頭脫出合併外科頸骨折）→ 急診切忌貿然暴力閉鎖復位，容易把無移位拉成完全分離或傷腋動脈！",
      "大結節（Greater tuberosity）移位 > 5 mm → 日後卡住肩峰導致外展受限",
      "Hertel 缺血壞死預測因子：Calcar hinge 斷裂（medial hinge disruption > 2 mm）、metaphyseal head extension < 8 mm、anatomic neck fx",
    ],
    imaging: {
      standardViews: [
        "Trauma Shoulder Series（缺一不可）：True AP（Grashey view）+ Scapular Y view + **Axillary view**（疼痛難外展時改 **Velpeau view**）",
      ],
      specialViews: ["Velpeau axillary view（不需拿掉三角巾即可確認有無脫位）"],
      keyFeatures: [
        "確認肱骨頭是否在 glenoid 內（排除 fracture-dislocation，特別是後脫位！）",
        "Neer 4 個解剖部分：Head、Shaft、Greater tuberosity、Lesser tuberosity（移位定義：> 1 cm 或成角 > 45°；大結節 > 5 mm 即有臨床意義）",
        "看 Medial calcar hinge 是否完整（決定頭會不會 AVN 與內翻塌陷）",
      ],
      ctOrMriCriteria: [
        "複雜 3-part / 4-part、Head-split、Fracture-dislocation 或大結節移位量不確定 → **建議做 Shoulder CT（含 3D）** 規劃 ORIF vs RSA",
      ],
    },
    physicalExam: {
      inspectionAndDeformity: [
        "上臂近端明顯腫脹、24–48 小時常見大片瘀青沿胸壁擴散（Hennequin sign，屬正常血腫下降）",
        "檢查皮膚有無 tenting 或開放性傷口",
      ],
      neurovascular: [
        "**Axillary nerve（必查！）**：三角肌外側（regimental badge area）針刺/輕觸覺＋等長收縮",
        "Radial / Median / Ulnar nerve 與 **Radial pulse**（高齡骨鬆骨折偶傷 Axillary artery，注意膨大血腫或脈搏不對稱）",
      ],
      softTissueRedFlags: ["腋下快速膨大搏動性血腫或遠端脈搏減弱 → 高度懷疑 Axillary artery injury，立即 CTA"],
      specialTests: [
        "確認慣用手與受傷前肩部功能（能否舉手梳頭、有無既有的 rotator cuff arthropathy）",
        "給予 Sling / Velpeau 支撐止痛，避免讓手臂懸垂拉扯",
      ],
      youtubeLinks: [
        {
          title: "Axillary Nerve & Shoulder Trauma Exam",
          purpose: "近端肱骨骨折腋神經感覺檢查與上肢 NV 評估",
          url: yt("proximal humerus fracture axillary nerve exam orthopedic"),
        },
      ],
    },
    classifications: [
      {
        system: "Neer Classification（1-part 至 4-part）",
        summary: "以移位 > 1 cm 或成角 > 45° 計算 part 數（非骨折線條數！）；過半數為 1-part 無移位",
        decisionCutoff: "1-part（含輕微移位老人）保守治療（PROFHER trial）；大結節 > 5 mm / 年輕移位 2–3 part → ORIF；高齡複雜 3–4 part / head-split / 缺血高危 → 急性 **RSA（反式人工肩關節）** 優於 HA",
      },
    ],
    ageOrContextPearls: {
      elderly: "老人第三常見骨鬆骨折！多數 1–2 part 可保守（三角巾固定 1–2 週即開始鐘擺運動）；若為複雜 3/4-part 或 head-split 需開刀，急性 **Reverse Shoulder Arthroplasty (RSA)** 結果顯著優於 HA 與延遲置換。",
      youngOrHighEnergy: "年輕人盡力解剖復位保留自體肱骨頭（ORIF locking plate / IMN），特別重視還原 medial calcar 支撐與大結節位置。",
    },
    medicalAndEchoNote:
      "多數高齡患者不需急刀（Fracture-dislocation 除外），可在門診或住院完整評估慢性病、抗凝血與心超（若合併 CAD/CHF/AS 心雜音或 syncope 跌倒）。",
    visualAlgorithm: {
      diagramKind: "proximal_humerus",
      headerTag: "AO 11 • Proximal Humerus",
      aoCode: "AO/OTA 11A–C • Neer 1–4 Parts",
      anatomicalCallouts: [
        "1. 必照 Trauma Series 排脫位!",
        "2. 查 Axillary nerve + Radial pulse",
        "3. Neer 切點：> 1 cm / > 45°（GT > 5 mm）",
        "4. 老人複雜 3/4-part → 急性 RSA",
      ],
      entryStep: "Shoulder Trauma Series (True AP + Scapular Y + Axillary/Velpeau) + Axillary Nerve 檢查",
      imagingCheck: "是否合併脫位（Fracture-dislocation）？Neer 幾 part？患者年齡與功能需求？",
      branches: [
        {
          condition: "1-part 無移位或高齡低需求輕度移位",
          action: "保守治療（佔 > 50–80%）",
          fixationOrPlan: "Arm sling 保護 1–2 週，即早開始 Pendulum exercise，1–2 週追蹤 X-ray",
          tone: "ok",
        },
        {
          condition: "移位 2/3-part、大結節 > 5 mm 或年輕高功能患者",
          action: "補 Shoulder CT（3D）規劃",
          fixationOrPlan: "ORIF（Proximal humerus locking plate，重建 medial calcar 與大結節）",
          tone: "primary",
        },
        {
          condition: "高齡（> 65–70y）複雜 3/4-part、Head-split 或 Fracture-dislocation",
          action: "高 AVN 與螺釘穿透風險",
          fixationOrPlan: "補 CT，評估急性 Reverse Shoulder Arthroplasty (RSA)（脫位者切忌於 ER 暴力拉扯）",
          tone: "warn",
        },
      ],
      redFlagBanner: "紅旗提醒：必查 Axillary nerve 與 Radial pulse！Fracture-dislocation 勿在急診暴力閉鎖復位",
    },
    references: {
      orthoNoteLabel: "OrthoNote｜近端肱骨骨折整合筆記",
      orthoNoteSlug: "0.整合筆記/近端肱骨骨折",
      aoSurgeryRef: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/proximal-humerus",
      orthobullets: "https://www.orthobullets.com/trauma/1015/proximal-humerus-fractures",
      radiopaedia: "https://radiopaedia.org/articles/proximal-humeral-fracture",
    },
    reportTemplate: {
      defaultDxEn: "proximal humerus fracture",
      classificationOptions: [
        "Neer 1-part (minimally displaced)",
        "Neer 2-part (surgical neck)",
        "Neer 2-part (greater tuberosity > 5mm)",
        "Neer 3-part",
        "Neer 4-part",
        "Fracture-dislocation / Head-split",
      ],
      defaultPeLines: [
        "近端上臂腫脹壓痛，皮膚完整無 tenting",
        "Axillary nerve 感覺正常（badge area intact），遠端 Radial/Median/Ulnar nerve 與 Radial pulse 正常",
        "同側肘部與手腕無壓痛，已予 Arm sling 保護",
      ],
      extraPromptHints: [
        "Neer 幾 part？有無合併脫位（已照 Scapular Y / Axillary）？",
        "Axillary nerve 感覺是否正常？是否慣用手？",
        "高齡病患慢性病、抗凝血與心超評估？",
      ],
    },
  },
  {
    id: "humeral-shaft",
    domain: "upper_peds",
    domainLabel: "上肢與小兒骨折",
    titleZh: "肱骨幹骨折",
    titleEn: "Humeral Shaft Fracture",
    shortLabel: "Humeral Shaft Fx",
    aliases: [
      "humeral shaft",
      "humerus shaft",
      "肱骨幹",
      "肱骨幹骨折",
      "holstein-lewis",
      "radial nerve",
      "垂腕",
      "wrist drop",
      "12a",
      "12b",
      "12c",
    ],
    urgency: "standard",
    urgencyNote: "閉鎖骨折合併 Radial nerve palsy 原則上「先觀察」；但若為「復位後新出現神經缺損」、開放傷或血管傷則屬急症探查指標！",
    adjacentJoints: [
      "同側肩關節（Shoulder）與肘關節（Elbow）— 必照包含兩端關節的完整 X-ray，排除 Floating elbow",
    ],
    mustNotMiss: [
      "**Radial nerve palsy（發生率 ~12–14%，遠 1/3 螺旋 Holstein-Lewis 骨折最高）**— 復位/打 Coaptation splint **前與後**都要記錄！",
      "區分「原本就有 Radial palsy（多數 neurapraxia，70–90% 自行恢復，先觀察）」vs「復位上石膏後才新出現（需警惕神經卡入骨折端 → 討論探查）」",
      "Brachial artery 血管損傷或 Floating elbow（同側前臂雙骨骨折）→ 絕對手術指標",
      "低能量橫斷/溶骨病灶 → 排除 Pathologic fracture（骨轉移，上臂常見乳癌/肺癌/腎癌/骨髓瘤）",
    ],
    imaging: {
      standardViews: ["Humerus full-length AP + Lateral（必須含完整 Shoulder 與 Elbow 關節）"],
      specialViews: ["若無法照兩正交面，採 Transthoracic lateral view"],
      keyFeatures: [
        "判斷骨折位置（近/中/遠 1/3）與型態（Holstein-Lewis 遠 1/3 螺旋骨折特別易卡 radial nerve）",
        "量測原始成角與縮短，並檢查骨皮質有無溶骨破壞（Pathologic fx）",
      ],
      ctOrMriCriteria: [
        "單純骨幹通常不需 CT；若骨折線延伸至肩/肘關節內，或懷疑病理性骨折需評估範圍 → 加做 CT / MRI",
      ],
    },
    physicalExam: {
      inspectionAndDeformity: [
        "上臂不自然活動度（gross motion）、腫脹畸形；檢查有無開放性傷口",
      ],
      neurovascular: [
        "**Radial nerve（絕對必寫！）**：**Wrist extension（ECRL/B）、Thumb/MCP extension（PIN）、第一虎口背側感覺（superficial radial n.）**",
        "Radial pulse（必觸摸，排 brachial artery injury）＋ Median / Ulnar nerve",
      ],
      softTissueRedFlags: [
        "上 Coaptation splint 前與後都要重新確認 Radial nerve，若上石膏後突然變垂腕需立刻告知 VS！",
      ],
      specialTests: [
        "急診先上 **Coaptation splint（U-slab）** 或 Collar-and-cuff（靠重力自然拉直，待 1–2 週消腫換 Sarmiento functional brace）",
      ],
      youtubeLinks: [
        {
          title: "Radial Nerve Exam (Wrist Drop & First Web Space)",
          purpose: "肱骨幹骨折橈神經運動與感覺精準評估",
          url: yt("humeral shaft fracture radial nerve palsy physical exam wrist drop"),
        },
        {
          title: "Coaptation Splint Application for Humeral Shaft Fx",
          purpose: "急診肱骨幹骨折 Coaptation splint 打法教學",
          url: yt("coaptation splint humeral shaft fracture application"),
        },
      ],
    },
    classifications: [
      {
        system: "AO/OTA 12 & 保守治療容許度（Klenerman）",
        summary: "12A 簡單｜12B 楔形｜12C 複雜；保守容許度：**前後成角 < 20°、內外翻 < 30°、縮短 < 3 cm**",
        decisionCutoff: "單純閉鎖首選 Functional brace（但近端橫斷/長斜形 nonunion 率可達 17–30%，6 週仍會動需討論手術）；絕對開刀：開放骨折、血管傷、Floating elbow、雙側、病理性骨折、肥胖無法貼合護具",
      },
    ],
    ageOrContextPearls: {
      general: "閉鎖型合併原本就有的 Radial nerve palsy **不是**絕對開刀指標（約 70–90% 會在 3–4 個月自發恢復，記得配動態副木防垂腕攣縮）；但若為開放傷或 Holstein-Lewis 復位後新發則建議手術探查。",
    },
    medicalAndEchoNote:
      "若為低能量或中老年無明顯外傷史，務必追問癌症病史（排 Pathologic fracture）；需手術者依年齡與慢性病評估抗凝血與心超。",
    visualAlgorithm: {
      diagramKind: "humeral_shaft",
      headerTag: "AO 12 • Humeral Diaphysis",
      aoCode: "AO/OTA 12A–C",
      anatomicalCallouts: [
        "1. 復位前後必查 Radial nerve!",
        "2. 保守容許：前後<20° / 內外翻<30° / 縮短<3cm",
        "3. 閉鎖原有 Radial palsy → 先觀察",
        "4. 低能量必排 Pathologic fx",
      ],
      entryStep: "Humerus Full-length (含肩/肘) + 完整記錄 Radial Nerve & Radial Pulse",
      imagingCheck: "有無絕對手術指標（開放/血管傷/Floating elbow/雙側/病理/復位後新發神經傷）？",
      branches: [
        {
          condition: "孤立閉鎖骨折（即使合併原本就有的 Radial nerve palsy）",
          action: "先上 Coaptation splint，1–2 週換 Sarmiento functional brace",
          fixationOrPlan: "追蹤對位（<20°/<30°/<3cm）；若 6 週仍有 gross motion 或病人希望早恢復可討論 ORIF",
          tone: "ok",
        },
        {
          condition: "開放骨折、血管傷、Floating elbow、雙側、或復位後新發 Radial palsy",
          action: "手術治療（必要時探查 Radial nerve）",
          fixationOrPlan: "ORIF Compression Plate（首選，nonunion 低、不傷肩袖）或 Antegrade IMN（病理/骨鬆/多段）",
          tone: "danger",
        },
        {
          condition: "懷疑骨轉移 Pathologic Fracture",
          action: "完整分期檢查（切忌未診斷原發腫瘤就直接髓內釘污染）",
          fixationOrPlan: "補原發病灶 workup + MRI/切片，確認轉移瘤後行 IMN + Cement 或 Plate",
          tone: "warn",
        },
      ],
      redFlagBanner: "紅旗提醒：Coaptation splint 前後必寫 Radial nerve！垂腕者記得開立 cock-up wrist splint 防關節攣縮",
    },
    references: {
      orthoNoteLabel: "OrthoNote｜肱骨幹骨折整合筆記",
      orthoNoteSlug: "0.整合筆記/肱骨幹骨折",
      aoSurgeryRef: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/humeral-shaft",
      orthobullets: "https://www.orthobullets.com/trauma/1016/humeral-shaft-fractures",
      radiopaedia: "https://radiopaedia.org/articles/humeral-shaft-fracture",
    },
    reportTemplate: {
      defaultDxEn: "humeral shaft fracture",
      classificationOptions: [
        "AO 12A (simple)",
        "AO 12B (wedge)",
        "AO 12C (complex)",
        "Holstein-Lewis (distal 1/3 spiral)",
        "Suspected pathologic fracture",
      ],
      defaultPeLines: [
        "上臂腫脹變形，皮膚完整無 open wound（已予 Coaptation splint 固定）",
        "Radial nerve intact（wrist/thumb extension 正常、第一虎口感覺正常）；或已有 wrist drop（註明為原始/復位後新發）",
        "Radial pulse palpable，Median/Ulnar nerve intact，同側肩肘無明顯壓痛",
      ],
      extraPromptHints: [
        "Radial nerve（腕/拇指背屈＋虎口感覺）復位前後狀態？",
        "有無 Floating elbow、開放傷或癌症病史（病理性骨折）？",
      ],
    },
  },
  {
    id: "pediatric-supracondylar",
    domain: "upper_peds",
    domainLabel: "上肢與小兒骨折",
    titleZh: "兒童肱骨髁上骨折",
    titleEn: "Pediatric Supracondylar Humerus Fracture",
    shortLabel: "Peds Supracondylar Fx",
    aliases: [
      "supracondylar",
      "schf",
      "gartland",
      "肱骨髁上",
      "兒童手肘",
      "兒童肘骨折",
      "小兒髁上",
      "pink pulseless",
      "ain",
    ],
    urgency: "emergent",
    urgencyNote: "小兒最常見肘骨折（97–99% 伸直型）！**White pulseless hand / 開放性 / 皮膚 Puckering sign / Compartment 屬立即急刀！**",
    adjacentJoints: [
      "同側前臂與手腕（Distal radius）— 兒童跌倒合併 **Floating elbow** 會大幅提升 Compartment syndrome 風險！",
      "同側肩部與鎖骨（排多重小兒骨折）",
    ],
    mustNotMiss: [
      "**手部灌流評估（比脈搏更重要！）**：**Pale / Cold pulseless hand** = 血管急症，立即進刀房復位＋準備血管探查！**Pink pulseless hand** = 緊急 CRPP 復位後再評估 Doppler 與灌流！",
      "**AIN（Anterior Interosseous Nerve）是最常受傷的神經**（伸直型！）→ 叫小朋友比 **「OK sign」**（FPL + index FDP）！",
      "**Brachialis pucker sign**（肘前皮膚凹陷瘀青）→ 代表近端骨刺戳進前側肌層與皮膚，難復位且高度威脅神經血管",
      "肘部打石膏絕不可屈曲 > 90°（易壓迫 brachial artery 造成 Volkmann ischemic contracture！）",
    ],
    imaging: {
      standardViews: ["Elbow AP + True Lateral（必看是否為標準側面！）", "同側 Forearm / Wrist X-ray（只要前臂有壓痛就照，排 Floating elbow）"],
      specialViews: ["對側健側肘 X-ray（小兒骨化中心 CRITOE 混淆時對照用）"],
      keyFeatures: [
        "**Anterior humeral line**（True Lateral）：正常應切過 Capitellum 中 1/3（伸直型會跑到 capitellum 前方！）",
        "**Posterior fat pad sign（Sail sign）**：只要看到後方脂肪墊浮起，即使看不到骨折線，也幾乎確定有隱匿性骨折（Gartland I）",
        "**Baumann angle**（AP view）：正常 64°–81°（與對側差 > 5° 提示內翻畸形風險）",
        "確認是否為少見的 **Flexion type（1–3%）**（易傷 Ulnar nerve，復位難度高）",
      ],
      ctOrMriCriteria: ["兒童髁上骨折**不需要**做 CT（避免不必要輻射，進刀房用 C-arm 即時評估即可）"],
    },
    physicalExam: {
      inspectionAndDeformity: [
        "肘部腫脹 S-shaped deformity、確認肘前有無 **Pucker sign（皮膚凹陷瘀青）** 或開放傷口",
        "切記不要在急診室反覆拉扯復位（除非手已蒼白缺血）",
      ],
      neurovascular: [
        "**灌流優先**：手掌顏色（Pink vs White/Pale）、溫度、毛細血管充盈時間（< 2s）、Radial pulse（摸不到立刻用床邊 Doppler！）",
        "**三條神經必做「剪刀石頭布 OK」**：**AIN（比 OK sign，最常傷！）**、**Radial / PIN（比讚 thumbs up）**、**Ulnar（手指併攏張開 / 交叉）**",
      ],
      softTissueRedFlags: [
        "**前臂腫脹＋止痛藥壓不住的焦躁哭鬧（兒童 Compartment 3A：Anxiety, Agitation, increasing Analgesic requirement！）**",
        "急診暫時副木固定請擺在 **屈肘 30°–45°（切忌屈曲超過 90°！）**",
      ],
      specialTests: [
        "CRITOE 骨化中心口訣確認無合併內上髁或外髁骨折",
        "觸診整個前臂與遠端橈骨（排 Floating elbow）",
      ],
      youtubeLinks: [
        {
          title: "Pediatric Supracondylar Neuro Exam (OK Sign / Rock Paper Scissors)",
          purpose: "兒童手肘骨折用遊戲快速完成 AIN / PIN / Ulnar 神經檢查",
          url: yt("pediatric supracondylar fracture neurovascular exam OK sign rock paper scissors"),
        },
        {
          title: "Reading Pediatric Elbow X-ray (Anterior Humeral Line & Fat Pad)",
          purpose: "小兒手肘 X 光判讀（Anterior humeral line、Fat pad、CRITOE）",
          url: yt("pediatric elbow xray anterior humeral line fat pad sign CRITOE"),
        },
      ],
    },
    classifications: [
      {
        system: "Modified Gartland Classification（伸直型）",
        summary: "Type I: 無移位（Anterior humeral line 仍過 capitellum）｜Type II: 移位但後方皮質完整（IIA 無旋轉 / IIB 有旋轉）｜Type III: 完全移位前後皮質全斷｜Type IV: 多方向不穩（術中判定）",
        decisionCutoff: "Type I → 長臂石膏（屈肘 < 90°）3 週；Type II（尤其 IIB / Anterior humeral line 未過 capitellum）與所有 Type III → **CRPP（Divergent lateral pins）**",
      },
    ],
    ageOrContextPearls: {
      pediatric: "5–7 歲最高發！問清楚最後進食時間（小兒 NPO 時間是排急刀關鍵）。Gartland III 若手部紅潤有脈搏且無開放/compartment，實證顯示可於隔天白天（< 12–24h）排刀，但 **White pulseless hand / Open / Floating elbow / Pucker sign 必須立即急刀！**",
    },
    medicalAndEchoNote:
      "小兒重點不在成人心超，而在於確認**體重（算藥量）、近期有無上呼吸道感染/發燒（麻醉氣道風險）、先天性心臟病/氣喘史、以及精準 NPO 時間（清液 vs 牛奶 vs 固體食物）**。",
    visualAlgorithm: {
      diagramKind: "pediatric_supracondylar",
      headerTag: "AO 13-M/3 • Pediatric Elbow",
      aoCode: "Gartland I–IV (Extension 98%)",
      anatomicalCallouts: [
        "1. 手部灌流：Pink vs White Pulseless!",
        "2. 神經必考：AIN (OK sign) 最常傷",
        "3. Anterior humeral line + Posterior fat pad",
        "4. 副木屈肘 30–45°（禁用 > 90°!）",
      ],
      entryStep: "先看手掌顏色溫度脈搏 (Doppler) + 玩「OK/比讚/張指」查神經 + Elbow AP/Lat",
      imagingCheck: "血管灌流狀態（White vs Pink）＋ Gartland 分型（I vs II vs III）？",
      branches: [
        {
          condition: "White / Cold Pulseless Hand、Open Fx、或 Compartment 疑慮",
          action: "立即骨科急症進刀房！",
          fixationOrPlan: "Emergent CRPP 復位 → 若手仍白無灌流立即請血管外科/行前路 Brachial artery 探查",
          tone: "danger",
        },
        {
          condition: "Gartland II (移位) / III（手部 Pink 灌流佳）",
          action: "副木擺 30–45° 保護，確認 NPO",
          fixationOrPlan: "CRPP（2–3 支 Divergent lateral pins 避開 ulnar nerve）；Pink pulseless 復位後密切觀察 24–48h",
          tone: "primary",
        },
        {
          condition: "Gartland I（無移位，僅 Posterior fat pad sign）",
          action: "保守治療",
          fixationOrPlan: "Long arm cast / splint（屈肘 < 90°）3 週，1 週門診追蹤排次發移位",
          tone: "ok",
        },
      ],
      redFlagBanner: "紅旗提醒：White pulseless hand 立刻進 OR！石膏勿屈 > 90°！兒童 Compartment 看 3A（焦躁/哭鬧/止痛越要越多）",
    },
    references: {
      orthoNoteLabel: "OrthoNote｜兒童肱骨髁上骨折整合筆記",
      orthoNoteSlug: "0.整合筆記/兒童肱骨髁上骨折",
      aoSurgeryRef: "https://surgeryreference.aofoundation.org/orthopedic-trauma/pediatric-trauma/distal-humerus",
      orthobullets: "https://www.orthobullets.com/pediatrics/4007/supracondylar-fracture---pediatric",
      radiopaedia: "https://radiopaedia.org/articles/supracondylar-fracture-of-the-humerus",
    },
    reportTemplate: {
      defaultDxEn: "pediatric supracondylar humerus fracture",
      classificationOptions: [
        "Gartland Type I",
        "Gartland Type IIA",
        "Gartland Type IIB",
        "Gartland Type III (posteromedial)",
        "Gartland Type III (posterolateral)",
        "Flexion type",
      ],
      defaultPeLines: [
        "手部 Pink & warm，capillary refill < 2s，Radial pulse palpable（或 pink pulseless with Doppler+）",
        "神經檢查：AIN（OK sign）、PIN（thumbs up）、Ulnar nerve 均正常",
        "肘前無 pucker sign，前臂 soft，同側腕部無壓痛；已上 30–45° splint",
      ],
      extraPromptHints: [
        "手部灌流是 Pink 還是 White？Radial pulse / Doppler 結果？",
        "AIN（OK sign）/ PIN / Ulnar nerve 是否正常？",
        "體重、近期有無感冒咳嗽、精準 NPO 時間（最後喝水/喝奶/吃東西時間）？",
      ],
    },
  },
]
