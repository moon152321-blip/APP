import { ConsultPlaybook } from "../../types.js"

const yt = (q: string) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`

export const UPPER_EXTRA_PLAYBOOKS: ConsultPlaybook[] = [
  {
    id: "clavicle-ac-joint",
    domain: "upper_peds",
    domainLabel: "上肢與小兒骨折",
    titleZh: "鎖骨骨折與 AC / SC 關節脫位",
    titleEn: "Clavicle Fx & AC / SC Joint Dislocation",
    shortLabel: "Clavicle / AC / SC",
    aliases: [
      "clavicle",
      "clavicular",
      "collarbone",
      "ac joint",
      "acj",
      "acromioclavicular",
      "sc joint",
      "scj",
      "sternoclavicular",
      "distal clavicle",
      "鎖骨",
      "鎖骨骨折",
      "肩鎖關節",
      "胸鎖關節",
      "锁骨",
      "锁骨骨折",
      "肩锁关节",
      "胸锁关节",
    ],
    urgency: "urgent",
    urgencyNote:
      "**皮膚發白頂起（Skin tenting）、開放傷、神經血管壓迫或 Posterior SC joint dislocation（壓迫氣管/大血管！）屬急症！**",
    adjacentJoints: [
      "同側肩胛骨（排 **Floating shoulder**）與同側肋骨／肺部（氣血胸！）",
      "同側肩關節與臂神經叢（Brachial plexus）",
    ],
    mustNotMiss: [
      "**Skin tenting（鎖骨斷端快刺穿皮膚發白！）** → 急症手術防變開放骨折",
      "**Posterior Sternoclavicular (SC) dislocation**（吞嚥困難/呼吸困難/聲音沙啞/上肢無脈）→ 壓迫大血管氣管，需胸外備台立即 CT＋復位！",
      "同側氣血胸（Pneumothorax）與臂神經叢／鎖骨下血管傷",
    ],
    imaging: {
      standardViews: [
        "直立位 Clavicle AP + **20° Cephalic tilt**（看移位與縮短！）",
        "AC joint 疑脫位加照 **Zanca view（10–15° cephalic tilt）**＋雙側對照",
      ],
      specialViews: ["疑似 SC joint 脫位：**Serendipity view（40° cephalic tilt）＋必做 Chest CT with contrast**！"],
      keyFeatures: [
        "中 1/3（最常見 80%）：量縮短（Shortening）是否 **> 2 cm** 及是否 100% 完全移位",
        "遠端鎖骨（Neer Type II）：近端鎖骨往上翹代表 **CC ligament 斷裂**（極不穩、不癒合率高！）",
        "AC joint（Rockwood I–VI）：比較兩側 **CC distance**（增加 > 25–100%＝Type III/V）",
      ],
      ctOrMriCriteria: [
        "單純中段鎖骨不需 CT；**內側鎖骨／SC joint 脫位（尤 Posterior）一律做 Contrast Chest CT** 評估大血管與氣管！",
      ],
    },
    physicalExam: {
      inspectionAndDeformity: [
        "**第一眼看皮膚有無發白 Skin tenting！** 記錄局部腫脹與畸形、是否可壓下（AC piano key）",
      ],
      neurovascular: [
        "雙側 **Radial pulse 觸診比較**、臂神經叢（Axillary/Radial/Median/Ulnar）與肺音（排氣胸）",
      ],
      softTissueRedFlags: ["Posterior SC dislocation 合併呼吸／吞嚥困難或靜脈怒張＝立刻急會胸腔外科！"],
      specialTests: ["壓痛檢查同側肋骨與肩胛骨（排 Floating shoulder）"],
      youtubeLinks: [
        {
          title: "Clavicle & AC Joint Physical Exam",
          purpose: "檢查 Skin tenting、AC 分級與神經血管",
          url: yt("clavicle fracture ac joint dislocation physical exam"),
        },
      ],
    },
    classifications: [
      {
        system: "Allman / Robinson（鎖骨）& Neer（遠端）& Rockwood（AC I–VI）",
        summary: "中段 80%（縮短 > 2 cm 或 100% 移位保守不癒合率 15–24%）；遠端 Neer II 不穩；AC I–II 保守、IV–VI 手術、III 共同決策",
        decisionCutoff:
          "絕對開刀：Open、Skin tenting、血管神經傷、Floating shoulder、Posterior SC；相對開刀：中段完全移位/縮短 > 2 cm、Neer II 遠端鎖骨",
      },
    ],
    ageOrContextPearls: {
      general: "保守治療用簡單 **Arm sling（三角巾）1–2 週**即可，Figure-of-eight 繃帶沒有比較好且病人更不舒服。",
    },
    medicalAndEchoNote: "多數無絕對急刀者可門診追蹤共同決策（< 3 週內手術即可）；高能量必確認 CXR 排氣血胸。",
    visualAlgorithm: {
      diagramKind: "clavicle",
      headerTag: "AO 15 • Clavicle / AC / SC",
      aoCode: "Allman • Neer • Rockwood",
      anatomicalCallouts: [
        "1. 第一眼查 Skin tenting 頂皮發白!",
        "2. 必拍 AP + 20° Cephalic tilt + CXR",
        "3. 中段縮短 > 2 cm / Neer II 討論手術",
        "4. Posterior SC 脫位 → Contrast CT 急症!",
      ],
      entryStep: "查 Skin tenting / NV / 肺音 → Clavicle AP + 20° Cephalic tilt (± Zanca)",
      imagingCheck: "有無絕對開刀指標（頂皮/開放/NV/Posterior SC）？中段縮短 > 2 cm 或 Neer II？",
      branches: [
        {
          condition: "Skin tenting / 開放 / NV 傷 / Floating shoulder / Posterior SC",
          action: "急症處置",
          fixationOrPlan: "Posterior SC 立即 Contrast CT＋胸外備台復位；頂皮/開放/NV 立即清創或 ORIF",
          tone: "danger",
        },
        {
          condition: "中段完全移位縮短 > 2 cm / Neer II 遠端 / AC Type IV–VI",
          action: "ORIF（共同決策）",
          fixationOrPlan: "鎖骨鋼板 ORIF（遠端可 Hook plate / Distal plate + CC fixation）；非急刀可 2–3 週內安排",
          tone: "primary",
        },
        {
          condition: "無移位／輕微移位鎖骨、AC Type I–II（及多數低需求 Type III）",
          action: "保守 Arm Sling",
          fixationOrPlan: "簡單 Arm sling 1–2 週（勿用 8 字繃帶）→ 鐘擺運動 → 6 週追 X-ray",
          tone: "ok",
        },
      ],
      redFlagBanner:
        "鎖骨頂皮發白 (Skin tenting) 勿放回家！Posterior SC 脫位壓大血管必做 Contrast CT 並通知胸外",
    },
    references: {
      orthoNoteLabel: "OrthoNote：鎖骨骨折（Clavicle Fracture）",
      orthoNoteSlug: "0.整合筆記/鎖骨骨折",
      aoSurgeryRef: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/clavicle-fractures",
      orthobullets: "https://www.orthobullets.com/trauma/1011/clavicle-fractures",
      radiopaedia: "https://radiopaedia.org/articles/clavicular-fracture",
    },
    reportTemplate: {
      defaultDxEn: "clavicle fracture",
      classificationOptions: [
        "Midshaft clavicle fx (displaced / > 2 cm shortening)",
        "Midshaft clavicle fx (nondisplaced)",
        "Distal clavicle Neer Type II",
        "AC joint dislocation Rockwood Type III/V",
        "SC joint dislocation (Anterior / Posterior)",
      ],
      defaultPeLines: [
        "鎖骨處腫脹壓痛，皮膚完整無 skin tenting 發白或開放傷口",
        "遠端 Radial pulse、臂神經叢感覺運動正常，CXR 無明顯氣血胸，已上 Arm sling",
      ],
      extraPromptHints: ["有無 Skin tenting", "縮短是否 > 2 cm", "CXR 是否排除肋骨骨折／氣胸"],
    },
  },
  {
    id: "scapula-fracture",
    domain: "upper_peds",
    domainLabel: "上肢與小兒骨折",
    titleZh: "肩胛骨與浮動肩骨折",
    titleEn: "Scapula Fracture & Floating Shoulder",
    shortLabel: "Scapula Fx",
    aliases: [
      "scapula",
      "scapular",
      "glenoid",
      "acromion",
      "coracoid",
      "floating shoulder",
      "gpa",
      "肩胛骨",
      "肩胛骨骨折",
      "肩盂",
      "浮動肩",
      "肩胛",
    ],
    urgency: "urgent",
    urgencyNote:
      "**多見於高能量創傷（高能量時 > 80% 合併胸傷／肋骨／肺挫傷／氣血胸或臂神經叢傷）** → 依受傷機轉做 ATLS 排查！",
    adjacentJoints: [
      "同側鎖骨與 AC joint（兩處 SSSC 斷裂＝**Floating shoulder**！）",
      "胸腔（肋骨、氣血胸、主動脈）與頸胸椎",
    ],
    mustNotMiss: [
      "高能量合併傷：肋骨骨折、氣血胸、肺挫傷、顱腦傷、**Brachial plexus / Suprascapular nerve** 傷",
      "關節內 **Glenoid fossa / rim** 移位骨折（導致持續肩關節不穩或早發 OA）",
      "SSSC 雙處斷裂（同側鎖骨＋肩胛頸＝Floating shoulder）",
    ],
    imaging: {
      standardViews: ["Shoulder True AP (Grashey) + Scapular Y + Axillary + CXR"],
      specialViews: ["移位、關節內 Glenoid 或 Floating shoulder → **必做 3D Shoulder CT**（X-ray 易失真！）"],
      keyFeatures: [
        "評估 Glenoid rim（Ideberg I：> 25% 易脫位）與 Glenoid fossa 階差（**> 4 mm** 需手術）",
        "肩胛頸／體部手術參考指標：**GPA < 22°**、成角 **≥ 45°**、側移（Lateralization）**> 2 cm**",
      ],
      ctOrMriCriteria: [
        "只要涉及 **Glenoid 關節面**、明顯移位肩胛頸／體部或 Floating shoulder → **一律做 3D CT** 精準量 GPA 與關節面階差。",
      ],
    },
    physicalExam: {
      inspectionAndDeformity: ["先依 ATLS 確認呼吸血壓與胸壁壓痛；檢視肩背瘀血腫脹與開放傷"],
      neurovascular: ["完整 **Brachial plexus（Axillary / Suprascapular / Radial / Median / Ulnar）** 與雙側 Radial pulse"],
      softTissueRedFlags: ["高能量創傷常先住外傷加護病房穩定胸腦傷，骨科手術多於 2–3 週內執行"],
      specialTests: ["檢查同側鎖骨有無壓痛斷裂（排 Floating shoulder）"],
      youtubeLinks: [
        {
          title: "Scapula Fracture Evaluation & 3D CT",
          purpose: "認識 GPA 角度、SSSC 與 Glenoid 關節面評估",
          url: yt("scapula fracture GPA SSSC glenoid classification orthobullets"),
        },
      ],
    },
    classifications: [
      {
        system: "Ideberg（Glenoid I–VI）& SSSC 穩定概念",
        summary: "多數無移位肩胛體骨折靠周圍豐厚肌肉包裹保守癒合佳",
        decisionCutoff:
          "手術指標：Glenoid 階差 > 4 mm 或前緣 > 25% 不穩、肩胛頸 GPA < 22° / 成角 ≥ 45° / 側移 > 2 cm、明顯移位 Floating shoulder",
      },
    ],
    ageOrContextPearls: {
      youngOrHighEnergy: "肩胛骨有豐厚肌肉保護，會斷代表撞擊能量極大！永遠先排氣血胸、肺挫傷與頸椎傷。",
    },
    medicalAndEchoNote: "多屬高能量多重外傷，先確認 CXR/Chest CT 胸腔狀況與血色素；多非急診當晚急刀。",
    visualAlgorithm: {
      diagramKind: "scapula",
      headerTag: "AO 14 • Scapula & Glenoid",
      aoCode: "Ideberg • SSSC • GPA < 22°",
      anatomicalCallouts: [
        "1. 高能量標誌 → 先排氣血胸/腦/頸椎!",
        "2. 查 Brachial plexus + Suprascapular n.",
        "3. 移位或涉 Glenoid → 必做 3D CT",
        "4. 開刀：Glenoid >4mm / GPA <22° / >2cm",
      ],
      entryStep: "ATLS 排胸腦傷 + 查 Brachial plexus/鎖骨 → Trauma Series + CXR",
      imagingCheck: "是否涉及 Glenoid 關節面、SSSC 雙處斷裂或達移位手術門檻（3D CT）？",
      branches: [
        {
          condition: "無移位／輕微移位肩胛體、頸部（GPA ≥ 22°、關節平）",
          action: "保守 Arm Sling",
          fixationOrPlan: "Arm sling 2 週 → 1 個月內漸進被動 ROM → 2 個月主動活動（癒合率極高）",
          tone: "ok",
        },
        {
          condition: "移位 Glenoid (> 4 mm / 不穩)、GPA < 22°、側移 > 2 cm、Floating shoulder",
          action: "3D CT 規劃 ORIF",
          fixationOrPlan: "先穩生命徵象與胸傷 → 2–3 週內經 Judet 後路或前路解剖固定（Floating shoulder 視移位固定鎖骨/肩胛）",
          tone: "primary",
        },
      ],
      redFlagBanner:
        "看到肩胛骨骨折＝先找氣血胸、多根肋骨骨折與臂神經叢傷！關節內 Glenoid 骨折必做 3D CT",
    },
    references: {
      orthoNoteLabel: "OrthoNote：肩胛骨骨折",
      orthoNoteSlug: "0.整合筆記/肩胛骨骨折",
      aoSurgeryRef: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/scapula",
      orthobullets: "https://www.orthobullets.com/trauma/1013/scapula-fractures",
      radiopaedia: "https://radiopaedia.org/articles/scapular-fracture",
    },
    reportTemplate: {
      defaultDxEn: "scapula fracture",
      classificationOptions: [
        "Scapular body fx (nondisplaced)",
        "Scapular neck fx (GPA < 22°)",
        "Intra-articular glenoid fx (Ideberg)",
        "Floating shoulder (Scapula + Clavicle)",
        "Acromion / Coracoid fx",
      ],
      defaultPeLines: [
        "肩背腫脹壓痛、無開放傷口；CXR/胸部評估無氣血胸（或詳述合併肋骨傷）",
        "Brachial plexus（Axillary/Radial/Median/Ulnar）與 Radial pulse intact，已上 Arm sling",
      ],
      extraPromptHints: ["有無氣血胸/肋骨骨折", "3D CT 是否涉 Glenoid 或達手術指標", "同側鎖骨是否完整"],
    },
  },
  {
    id: "distal-humerus",
    domain: "upper_peds",
    domainLabel: "上肢與小兒骨折",
    titleZh: "成人遠端肱骨與 Capitellum 骨折",
    titleEn: "Adult Distal Humerus & Capitellum Fx",
    shortLabel: "Distal Humerus Fx",
    aliases: [
      "distal humerus",
      "intercondylar humerus",
      "bicolumn",
      "capitellum",
      "trochlea",
      "13a",
      "13b",
      "13c",
      "遠端肱骨",
      "肱骨遠端",
      "肱骨髁間",
      "肱骨小頭",
      "远端肱骨",
      "肱骨远端",
    ],
    urgency: "urgent",
    urgencyNote:
      "**術前必完整記錄 Ulnar nerve（尺神經！）**；後方微小穿刺傷（約 7% open）常合併 Triceps 撕裂！",
    adjacentJoints: ["同側前臂與腕部（排 Floating elbow 與前臂腔室）", "同側肩關節"],
    mustNotMiss: [
      "**Ulnar nerve palsy**（最常見併發症，急診沒寫術前紀錄會變醫療糾紛！）",
      "**Capitellum 冠狀面骨折**：Lat 見 **Double-arc sign**（軟骨下骨片滑向前上方，沒做 CT 易漏！）",
      "肘後方微小穿刺開放傷口（需緊急清創給抗生素）",
    ],
    imaging: {
      standardViews: ["Elbow AP + True Lateral（痛到拉不直先輕柔牽引拍）"],
      specialViews: ["關節內 C 型或 Capitellum 必做 CT"],
      keyFeatures: [
        "AO 13A（關節外）/ 13B（單柱或冠狀面 **Capitellum Double-arc sign**）/ 13C（雙柱關節內 T/Y 型）",
        "評估滑車與遠端骨量：判斷年輕重建 ORIF 還是高齡骨鬆嚴重粉碎改 **Linked TEA（全肘置換）**",
      ],
      ctOrMriCriteria: [
        "**幾乎全部需要 2D/3D Elbow CT**：分辨關節面粉碎度、抓出 Capitellum/Trochlea 冠狀面骨塊，並決定做 Bicolumn ORIF 還是直接 Linked TEA。",
      ],
    },
    physicalExam: {
      inspectionAndDeformity: [
        "肘部腫脹畸形、**Wrinkle sign (+/-)** 與水泡；仔細看肘後方有無小穿刺開放傷口",
      ],
      neurovascular: [
        "**Ulnar nerve（必記！）**：小指麻木、手內在肌張指（First dorsal interosseous）＋ Radial / Median nerve 與 Radial pulse",
      ],
      softTissueRedFlags: ["開放骨折立即 IV Abx；高能量合併前臂骨折（Floating elbow）高度警覺前臂腔室症候群"],
      specialTests: ["檢查腕部與手部排同側遠端合併傷"],
      youtubeLinks: [
        {
          title: "Distal Humerus Fracture CT & Ulnar Nerve Exam",
          purpose: "掌握雙柱概念與尺神經術前評估",
          url: yt("adult distal humerus fracture classification ulnar nerve exam"),
        },
      ],
    },
    classifications: [
      {
        system: "AO/OTA 13A / 13B (Capitellum) / 13C（雙柱關節內）",
        summary: "年輕高能量與高齡骨鬆雙峰分布",
        decisionCutoff:
          "年輕／可修復 → 雙柱解剖復位 ORIF（Parallel 或 Orthogonal plating）早活動；高齡嚴重粉碎骨鬆無法固定 → **Linked TEA**（預計 TEA 切忌做 Olecranon osteotomy!）",
      },
    ],
    ageOrContextPearls: {
      elderly: "高齡低需求且極粉碎（AO 13C3）無法穩定固定者，與 VS 討論 **Linked TEA**；> 75 歲確認半年內心超（TTE）。",
      youngOrHighEnergy: "雙柱剛性固定讓病人儘早做肘部主動屈伸（肘關節最怕僵硬！）。",
    },
    medicalAndEchoNote: "高齡病人 **> 75 歲確認半年內心超（TTE）**；確認抗凝血藥與是否有 RA／既有肘關節炎。",
    visualAlgorithm: {
      diagramKind: "distal_humerus",
      headerTag: "AO 13 • Adult Distal Humerus",
      aoCode: "AO/OTA 13A–C • Bicolumn",
      anatomicalCallouts: [
        "1. 術前必記 Ulnar nerve (小指/張指)!",
        "2. 查肘後方微小穿刺開放傷 (~7%)",
        "3. 必做 CT：辨 Capitellum 與粉碎度",
        "4. 決策：Bicolumn ORIF vs 老人 TEA",
      ],
      entryStep: "Elbow AP/Lat + 查後方開放傷 & Ulnar nerve + 排 2D/3D CT",
      imagingCheck: "關節面是否可修復？年齡／活動需求／骨質如何？",
      branches: [
        {
          condition: "開放骨折 / 血管傷 / Floating elbow",
          action: "急診清創保護",
          fixationOrPlan: "立即 IV Abx → 急診清創（軟組織極差先跨肘 Ex-fix）",
          tone: "danger",
        },
        {
          condition: "年輕／活躍或可修復關節面（13A / 13B / 13C）",
          action: "雙柱解剖 ORIF",
          fixationOrPlan: "Bicolumn locking plates（Parallel/Orthogonal）＋ Capitellum headless screws → 術後早活動",
          tone: "primary",
        },
        {
          condition: "高齡低需求、嚴重骨鬆粉碎無法重建（13C3）",
          action: "考慮 Linked TEA",
          fixationOrPlan: "採 Triceps-sparing / Paraolecranon approach 行 Linked Total Elbow Arthroplasty（禁做鷹嘴截骨!）",
          tone: "warn",
        },
      ],
      redFlagBanner:
        "急診必記 Ulnar nerve 基線！Lat 見 Double-arc sign＝Capitellum 骨折；預計做 TEA 不可做鷹嘴截骨",
    },
    references: {
      orthoNoteLabel: "OrthoNote：遠端肱骨骨折",
      orthoNoteSlug: "0.整合筆記/遠端肱骨骨折",
      aoSurgeryRef: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/distal-humerus",
      orthobullets: "https://www.orthobullets.com/trauma/1017/distal-humerus-fractures",
      radiopaedia: "https://radiopaedia.org/articles/distal-humeral-fracture",
    },
    reportTemplate: {
      defaultDxEn: "distal humerus fracture",
      classificationOptions: [
        "AO 13A (extra-articular)",
        "AO 13B3 (Capitellum fx)",
        "AO 13C1/C2 (bicolumn articular)",
        "AO 13C3 (comminuted articular)",
      ],
      defaultPeLines: [
        "肘部腫脹變形、Wrinkle sign 狀態已記錄，肘後方皮膚完整無穿刺開放傷口",
        "Ulnar / Radial / Median nerve 與 Radial pulse 均 intact，已上長臂後托 splint",
      ],
      extraPromptHints: ["Ulnar nerve 感覺運動基線", "CT 關節面粉碎度與是否涉 Capitellum", "高齡者活動需求（ORIF vs TEA）"],
    },
  },
  {
    id: "radial-head-olecranon",
    domain: "upper_peds",
    domainLabel: "上肢與小兒骨折",
    titleZh: "橈骨頭／頸與尺骨鷹嘴骨折",
    titleEn: "Radial Head & Olecranon Fracture",
    shortLabel: "Radial Head / Olecranon",
    aliases: [
      "radial head",
      "radial neck",
      "olecranon",
      "mason",
      "mayo",
      "essex-lopresti",
      "essex lopresti",
      "橈骨頭",
      "橈骨頸",
      "鷹嘴",
      "尺骨鷹嘴",
      "桡骨头",
      "桡骨颈",
      "鹰嘴",
    ],
    urgency: "standard",
    urgencyNote:
      "橈骨頭骨折**必摸同側腕部 DRUJ 與前臂（排 Essex-Lopresti 縱向不穩！）**＋測試前臂旋前旋後有沒有 **Mechanical block**！",
    adjacentJoints: [
      "**同側腕部 DRUJ 與前臂骨間膜**（橈骨頭斷必壓腕部排 **Essex-Lopresti**！）",
      "肘關節內側 MCL 與 Coronoid（排合併 Elbow dislocation / Terrible triad！）",
    ],
    mustNotMiss: [
      "**Essex-Lopresti 損傷**（橈骨頭骨折＋骨間膜斷＋DRUJ 脫位 → **嚴禁單純切除橈骨頭！**會導致橈骨近移腕痛！）",
      "**Mechanical block（機械性卡鎖）**：抽血腫打局麻後測前臂旋前/旋後若仍卡住 → 須手術！",
      "鷹嘴骨折合併前脫位（Trans-olecranon fracture-dislocation）與尺神經傷",
    ],
    imaging: {
      standardViews: ["Elbow AP + True Lateral", "手腕壓痛加照 **Wrist AP/Lat**（排 Essex-Lopresti DRUJ 脫位）"],
      specialViews: ["Radiocapitellar view（Greenspan view，45° 斜照看隱匿橈骨頭裂線）"],
      keyFeatures: [
        "無明顯骨折線但見 **Posterior fat pad sign（Sail sign）**＝成人最常見隱匿性橈骨頭骨折！",
        "確認 **Radiocapitellar line** 穿過 Capitellum 中心（排除合併脫位／Monteggia）",
        "鷹嘴骨折看 **Mayo 分型**：I 無移位、II 移位但尺肱關節穩、**III 合併肘關節不穩**（必用 Plate 禁 TBW!）",
      ],
      ctOrMriCriteria: [
        "粉碎橈骨頭（Mason III，≥ 3 片評估 ORIF vs 人工橈骨頭 RHA）或懷疑合併 Coronoid 骨折（Terrible triad）→ 安排 **Elbow CT**。",
      ],
    },
    physicalExam: {
      inspectionAndDeformity: [
        "鷹嘴看肘後凹陷、能否主動伸肘（抗重力 Triceps 功能）與後方皮膚擦傷；橈骨頭看外側壓痛腫脹",
      ],
      neurovascular: ["Ulnar nerve（鷹嘴必查）、PIN（比讚伸指，橈骨頭手術易傷）與 Radial pulse"],
      softTissueRedFlags: ["橈骨頭骨折若因血腫劇痛無法測旋轉，可關節抽吸＋打 2% Lidocaine 後測試有無 **Mechanical block**"],
      specialTests: ["**必壓同側前臂與手腕 DRUJ**（Essex-Lopresti screening）"],
      youtubeLinks: [
        {
          title: "Radial Head Mechanical Block & Essex-Lopresti",
          purpose: "測試前臂旋轉卡鎖與手腕 DRUJ 檢查",
          url: yt("radial head fracture mechanical block essex lopresti exam"),
        },
      ],
    },
    classifications: [
      {
        system: "Radial Head：Mason I–IV",
        summary: "I 無移位 (< 2mm)｜II 移位 > 2mm 或卡鎖｜III 粉碎｜IV 合併肘脫位",
        decisionCutoff: "I 無卡鎖 → 3–5 天早活動！II 卡鎖 → ORIF；III ≥ 3 片或無法復位 → **人工橈骨頭置換 RHA**（不穩禁單純切除！）",
      },
      {
        system: "Olecranon：Mayo I–III",
        summary: "I 無移位｜II 移位穩定（IIA 單純、IIB 粉碎）｜III 移位且肘不穩",
        decisionCutoff: "I 或低需求高齡老人可保守；IIA 橫形 → TBW / Plate；IIB 粉碎與 III 不穩 → **Locking Plate**",
      },
    ],
    ageOrContextPearls: {
      elderly: "低需求高齡老人（> 75 歲）移位鷹嘴骨折保守治療即使纖維不癒合，日常功能多可接受且省手術風險，可與家屬討論！",
    },
    medicalAndEchoNote: "多屬非急刀手術（開放傷或脫位除外）；高齡需手術者 > 75 歲確認半年內心超（TTE）。",
    visualAlgorithm: {
      diagramKind: "radial_head_olecranon",
      headerTag: "AO 2R1 / 2U1 • Elbow Fractures",
      aoCode: "Mason I–IV • Mayo I–III",
      anatomicalCallouts: [
        "1. 橈骨頭必壓手腕 DRUJ (排 Essex-Lopresti!)",
        "2. 測前臂旋轉有無 Mechanical block",
        "3. 橈骨頭 ≥ 3 片 → RHA（不穩禁切除!）",
        "4. 鷹嘴 Mayo IIA 橫形 TBW / IIB-III 鋼板",
      ],
      entryStep: "Elbow AP/Lat + 壓同側手腕 DRUJ + 測前臂旋轉卡鎖/主動伸肘",
      imagingCheck: "橈骨頭有無卡鎖或 ≥ 3 片？鷹嘴是否移位或肘不穩（Mayo III）？",
      branches: [
        {
          condition: "Mason I 橈骨頭（無卡鎖）或 Mayo I / 高齡低需求鷹嘴",
          action: "保守早活動",
          fixationOrPlan: "短暫 Sling 3–5 天止痛 → 儘早開始主動屈伸旋轉防肘僵硬（禁長期打石膏！）",
          tone: "ok",
        },
        {
          condition: "Mason II 卡鎖 (< 3 片) 或 Mayo II/III 移位鷹嘴",
          action: "解剖復位 ORIF",
          fixationOrPlan: "橈骨頭 → 無頭螺釘/微型板（Safe zone）；鷹嘴 → 橫形 TBW，粉碎/不穩用 Locking plate",
          tone: "primary",
        },
        {
          condition: "Mason III/IV 粉碎橈骨頭 (≥ 3 片) 或合併 Essex-Lopresti / Terrible Triad",
          action: "人工橈骨頭 RHA",
          fixationOrPlan: "補 CT → Radial Head Arthroplasty + 修補 LCL/Coronoid（絕不可單純切除！）",
          tone: "warn",
        },
      ],
      redFlagBanner:
        "橈骨頭骨折沒壓手腕會漏掉 Essex-Lopresti！不穩定肘關節嚴禁單純切除橈骨頭；Mason I 切忌石膏固定過久變僵硬",
    },
    references: {
      orthoNoteLabel: "OrthoNote：橈骨頭與鷹嘴骨折",
      orthoNoteSlug: "0.整合筆記/橈骨頭與鷹嘴骨折",
      aoSurgeryRef: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/proximal-forearm",
      orthobullets: "https://www.orthobullets.com/trauma/1018/radial-head-fractures",
      radiopaedia: "https://radiopaedia.org/articles/radial-head-fracture",
    },
    reportTemplate: {
      defaultDxEn: "radial head / olecranon fracture",
      classificationOptions: [
        "Radial head Mason I (no block)",
        "Radial head Mason II (mechanical block)",
        "Radial head Mason III (comminuted)",
        "Olecranon Mayo IIA (simple displaced)",
        "Olecranon Mayo IIB/III (comminuted/unstable)",
      ],
      defaultPeLines: [
        "肘部腫脹壓痛、無開放傷口；同側前臂與手腕 DRUJ 無壓痛（暫排 Essex-Lopresti）",
        "Ulnar / PIN / Median nerve 與 Radial pulse intact（註明前臂旋轉有無 mechanical block 或主動伸肘功能）",
      ],
      extraPromptHints: ["有無 Mechanical block", "手腕 DRUJ 有無壓痛", "鷹嘴主動伸肘與高齡需求"],
    },
  },
  {
    id: "forearm-shaft",
    domain: "upper_peds",
    domainLabel: "上肢與小兒骨折",
    titleZh: "前臂雙骨幹／Monteggia／Galeazzi 骨折",
    titleEn: "Forearm Shaft, Monteggia & Galeazzi Fx",
    shortLabel: "Forearm / Monteggia",
    aliases: [
      "forearm",
      "both bone",
      "both-bone",
      "bbfa",
      "radius shaft",
      "ulna shaft",
      "ulnar shaft",
      "nightstick",
      "monteggia",
      "galeazzi",
      "前臂",
      "前臂雙骨",
      "前臂骨折",
      "橈尺骨",
      "橈骨幹",
      "尺骨幹",
      "孟氏骨折",
      "蓋氏骨折",
      "桡尺骨",
      "桡骨干",
      "尺骨干",
    ],
    urgency: "urgent",
    urgencyNote:
      "**單一尺骨斷必看肘（Monteggia：橈骨頭脫位！）｜單一橈骨斷必看腕（Galeazzi：DRUJ 脫位！）** 嚴防前臂腔室！",
    adjacentJoints: [
      "**同側肘關節（Monteggia 必照 Elbow AP/Lat！）**",
      "**同側腕關節（Galeazzi 必照 Wrist AP/Lat！）**",
    ],
    mustNotMiss: [
      "**Monteggia fracture-dislocation**（尺骨近端骨折＋**橈骨頭脫位** → 查 **Radiocapitellar line** 與 **PIN 神經**！）",
      "**Galeazzi fracture-dislocation**（橈骨中遠端骨折＋**DRUJ 脫位** → 遠端 1/3 橈骨斷幾乎必伴 DRUJ 不穩！）",
      "**前臂腔室症候群（Forearm Compartment）**：掌側深腔室最易缺血變 Volkmann 攣縮！",
    ],
    imaging: {
      standardViews: ["**完整前臂含肘與腕 AP + Lat**（少了肘或腕一定會漏 Monteggia / Galeazzi！）"],
      specialViews: ["孤立尺骨幹確認 Elbow True Lat **Radiocapitellar line**；孤立橈骨幹確認 Wrist Lat 尺骨頭無背/掌移"],
      keyFeatures: [
        "前臂是一個「功能性關節」：成人雙骨幹骨折幾乎一律手術恢復 **Radial bow**（才保 ≥ 80% 旋轉！）",
        "**Nightstick fracture（孤立遠端 2/3 尺骨幹）**：移位 < 50%、成角 < 10° 且肘腕正常才有保守空間",
      ],
      ctOrMriCriteria: [
        "多數 X-ray 即可規劃 ORIF；若懷疑合併關節內延伸或複雜 DRUJ/肘部骨塊加做 CT。",
      ],
    },
    physicalExam: {
      inspectionAndDeformity: [
        "檢查開放傷口、前臂腫脹緊繃程度與 **Wrinkle sign**，上 Sugar-tong 或長臂副木",
      ],
      neurovascular: [
        "**PIN（比讚伸指/拇指，Monteggia 最常傷！）**、AIN（OK sign）、Ulnar nerve、Radial/Ulnar pulse 與**被動伸直手指痛（排前臂腔室！）**",
      ],
      softTissueRedFlags: ["前臂掌側緊繃＋被動伸指劇痛 → 立即懷疑前臂腔室症候群！"],
      specialTests: ["孤立單骨骨折必分別觸診肘部橈骨頭與腕部 DRUJ"],
      youtubeLinks: [
        {
          title: "Monteggia vs Galeazzi Radiographic Recognition",
          purpose: "快速辨認 Radiocapitellar line 脫位與 DRUJ 脫位",
          url: yt("monteggia vs galeazzi fracture radiology orthobullets"),
        },
      ],
    },
    classifications: [
      {
        system: "AO 2R2/2U2 • Bado I–IV（Monteggia）• Galeazzi",
        summary: "成人雙骨幹、Monteggia、Galeazzi 均屬「必要手術骨折（Fractures of necessity）」",
        decisionCutoff:
          "3.5 mm Compression plate 解剖復位（兩側各 ≥ 6 cortices）恢復 Radial bow；僅穩定遠端 2/3 Nightstick 尺骨 (<50% 移位、<10° 成角) 可保守",
      },
    ],
    ageOrContextPearls: {
      pediatric: "注意！**兒童前臂雙骨幹**塑形能力強，多數以閉鎖復位長臂石膏或彈性髓內釘 (TEN) 治療，不同於成人必打鋼板！",
      youngOrHighEnergy: "成人幾乎一律 3.5 mm 鋼板解剖復位；Monteggia 只要把尺骨解剖對齊，橈骨頭多自動歸位！",
    },
    medicalAndEchoNote: "確認開放傷口與前臂腔室（若腫脹嚴重先冰敷抬高）；> 75 歲手術者查半年內心超。",
    visualAlgorithm: {
      diagramKind: "forearm_shaft",
      headerTag: "AO 22 • Forearm / Monteggia / Galeazzi",
      aoCode: "Bado I–IV • Radial Bow",
      anatomicalCallouts: [
        "1. 尺骨斷查肘 (Monteggia + PIN)!",
        "2. 橈骨斷查腕 (Galeazzi + DRUJ)!",
        "3. 必查前臂腔室 (被動伸指痛!)",
        "4. 成人雙骨一律 3.5 mm Plate 復 Radial bow",
      ],
      entryStep: "完整前臂含肘腕 X-ray + 查 PIN/AIN/前臂腔室",
      imagingCheck: "是否為雙骨幹、Monteggia 或 Galeazzi？抑或穩定 Nightstick 單純尺骨？",
      branches: [
        {
          condition: "開放骨折 / 前臂腔室症候群 / Monteggia 脫位壓迫 PIN",
          action: "急診優先處置",
          fixationOrPlan: "開放立即 IV Abx＋清創；腔室立即掌側切開減壓；Monteggia 儘早解剖固定尺骨使橈骨頭復位",
          tone: "danger",
        },
        {
          condition: "成人雙骨幹 / 移位橈骨 / Monteggia / Galeazzi",
          action: "解剖復位 ORIF",
          fixationOrPlan: "3.5 mm Compression plate（兩側各 ≥ 6 cortices）恢復 Radial bow；Galeazzi 術中必測 DRUJ 穩定度",
          tone: "primary",
        },
        {
          condition: "穩定孤立遠端 2/3 尺骨幹 Nightstick (< 50% 移位、< 10° 成角、肘腕正常)",
          action: "保守功能護具",
          fixationOrPlan: "短臂副木／Functional brace 早期肘腕活動，每週追 X-ray 防移位",
          tone: "ok",
        },
      ],
      redFlagBanner:
        "沒拍到肘與腕絕不能下診斷！尺骨單斷必查 Radiocapitellar line（Monteggia），橈骨單斷必查 DRUJ（Galeazzi）",
    },
    references: {
      orthoNoteLabel: "OrthoNote：成人前臂骨幹骨折",
      orthoNoteSlug: "0.整合筆記/成人前臂骨幹骨折",
      aoSurgeryRef: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/forearm-shaft",
      orthobullets: "https://www.orthobullets.com/trauma/1022/both-bone-forearm-fractures",
      radiopaedia: "https://radiopaedia.org/articles/monteggia-fracture-dislocation",
    },
    reportTemplate: {
      defaultDxEn: "forearm shaft fracture",
      classificationOptions: [
        "Both-bone forearm fracture (BBFA)",
        "Monteggia fracture-dislocation (Bado I-IV)",
        "Galeazzi fracture-dislocation",
        "Isolated ulna shaft (Nightstick) fx",
      ],
      defaultPeLines: [
        "前臂腫脹變形、皮膚完整無開放傷口，已上長臂/Sugar-tong splint",
        "前臂掌背腔室 soft、無被動伸指痛；PIN / AIN / Ulnar nerve 與 Radial pulse intact",
      ],
      extraPromptHints: ["是否拍齊肘與腕並確認有無 Monteggia/Galeazzi", "前臂腔室狀態", "PIN 伸指功能"],
    },
  },
  {
    id: "carpal-perilunate",
    domain: "upper_peds",
    domainLabel: "上肢與小兒骨折",
    titleZh: "舟狀骨／腕骨骨折與月骨周圍脫位",
    titleEn: "Scaphoid / Carpal Fx & Perilunate Disloc",
    shortLabel: "Scaphoid / Perilunate",
    aliases: [
      "scaphoid",
      "lunate",
      "perilunate",
      "carpal",
      "triquetrum",
      "hamate",
      "capitate",
      "trapezium",
      "pisiform",
      "snuffbox",
      "spilled teapot",
      "gilula",
      "舟狀骨",
      "腕骨",
      "月骨",
      "月骨脫位",
      "月骨周圍脫位",
      "舟状骨",
      "月骨脱位",
    ],
    urgency: "emergent",
    urgencyNote:
      "**Perilunate / Lunate dislocation 初診漏診率 16–25%！沒復位不准離開急診**（必查 **Median nerve / Acute CTS**）！",
    adjacentJoints: [
      "遠端橈骨（排合併 Radial styloid / Chauffeur fx）與同側肘關節",
    ],
    mustNotMiss: [
      "**Perilunate / Lunate Dislocation**：Lat 見 **Spilled teapot sign（月骨掌傾與頭狀骨脫離）**＋PA 見 **Gilula 3 條弧線中斷**、月骨變三角形！",
      "**Acute Carpal Tunnel Syndrome（Median nerve 壓迫）** → 立即鎮靜復位（Tavernier maneuver），復位失敗急開減壓！",
      "**隱匿性 Scaphoid 骨折**：FOOSH 後 **Anatomical snuffbox / Scaphoid tubercle 壓痛**即使初診 X-ray 陰性，也要先上副木＋排早期 MRI！",
    ],
    imaging: {
      standardViews: [
        "Wrist PA + **True Lateral** + Oblique + **Scaphoid View（20° Ulnar deviation）**",
      ],
      specialViews: ["Hook of hamate 疑骨折加 Carpal tunnel view 或 CT"],
      keyFeatures: [
        "PA 必畫 **Gilula 3 條平滑弧線**＋看 Scapholunate gap（**> 3 mm＝Terry Thomas sign**）",
        "True Lateral 必看 **蘋果在杯子裡（Radius–Lunate–Capitate 同軸）**：月骨往掌側倒＝**Spilled teapot sign**！",
        "Scaphoid 血供逆行（遠端流向近端）：**Proximal pole 骨折極高 AVN 與不癒合風險** → 一律建議手術！",
      ],
      ctOrMriCriteria: [
        "**Perilunate 復位後必做 Wrist CT** 找 Greater arc 合併骨折（舟狀骨/橈骨莖突/三角骨）；**疑似隱匿 Scaphoid 骨折首選早期 MRI**；評估 Scaphoid 移位/Humpback 做沿舟狀骨長軸 CT。",
      ],
    },
    physicalExam: {
      inspectionAndDeformity: ["腕部腫脹（Perilunate 常見正中腫脹不見得如 Colles 明顯餐叉變形，易被輕忽！）"],
      neurovascular: [
        "**必查 Median nerve（大拇指–中指掌側感覺＋大魚際肌力，排 Acute CTS！）**＋ Radial/Ulnar pulse",
      ],
      softTissueRedFlags: ["Perilunate 合併進行性 Median nerve 麻木 → 立即復位，無法復位急開 Carpal tunnel release！"],
      specialTests: ["**Anatomical snuffbox 壓痛**＋**Scaphoid tubercle 壓痛**＋拇指軸向擠壓痛（三者陽性高度提示舟狀骨骨折）"],
      youtubeLinks: [
        {
          title: "Perilunate Dislocation Gilula Arcs & Spilled Teapot",
          purpose: "1 分鐘認出漏診率最高的腕骨脫位與 Tavernier 復位法",
          url: yt("perilunate dislocation gilula lines spilled teapot radiology"),
        },
        {
          title: "Scaphoid Snuffbox Physical Exam",
          purpose: "正確觸診 Snuffbox 與 Scaphoid tubercle",
          url: yt("scaphoid fracture physical exam anatomical snuffbox tubercle"),
        },
      ],
    },
    classifications: [
      {
        system: "Mayfield I–IV（Perilunate）& Herbert（Scaphoid）",
        summary: "Perilunate（Lesser arc 純韌帶 vs Greater arc 伴骨折）；Scaphoid 分 Tubercle / Waist / Proximal pole",
        decisionCutoff:
          "Perilunate → 急診立刻 Tavernier 復位＋幾乎一律手術修補固定；Scaphoid 移位 > 1 mm / Proximal pole → Headless screw；無移位 Waist → Below-elbow 石膏 6–8 週（或討論經皮釘）",
      },
    ],
    ageOrContextPearls: {
      youngOrHighEnergy: "年輕人 FOOSH 切勿把腕扭傷隨便放走！Snuffbox 痛就當 Scaphoid 處理先固定＋排追蹤/MRI。",
    },
    medicalAndEchoNote: "Perilunate 急診復位需足夠鎮靜或區域阻斷（單純局麻不夠），確認 NPO 時間；多數為年輕族群。",
    visualAlgorithm: {
      diagramKind: "carpal_perilunate",
      headerTag: "AO 71–76 • Carpus / Perilunate",
      aoCode: "Gilula 3 Arcs • Mayfield I–IV",
      anatomicalCallouts: [
        "1. PA 畫 Gilula 3 弧線（斷＝脫位!）",
        "2. Lat 看 Spilled teapot + 查 Median n.!",
        "3. Perilunate 急診必先 Tavernier 復位",
        "4. Snuffbox 痛 X-ray 陰性 → 先固定+MRI",
      ],
      entryStep: "Wrist PA/True Lat/Scaphoid view + 查 Median n. & Snuffbox 壓痛",
      imagingCheck: "Gilula 弧線斷或 Spilled teapot（Perilunate）？抑或 Scaphoid 部位與移位度？",
      branches: [
        {
          condition: "Perilunate / Lunate 脫位（Spilled teapot / Acute CTS）",
          action: "急診立即復位＋手術",
          fixationOrPlan: "鎮靜行 Tavernier 閉鎖復位（失敗或嚴重 CTS 立刻急開減壓）→ 復位後 CT → 確定 ORIF＋韌帶修補",
          tone: "danger",
        },
        {
          condition: "Scaphoid 移位 (> 1 mm) / Proximal pole / Humpback / 粉碎",
          action: "Headless Screw ORIF",
          fixationOrPlan: "長軸 CT 規劃 → Headless compression screw 固定（降 AVN 與 SNAC 風險）",
          tone: "primary",
        },
        {
          condition: "無移位 Scaphoid Waist / Tubercle / 臨床懷疑 X-ray 陰性",
          action: "先固定＋早期 MRI",
          fixationOrPlan: "Below-elbow splint/cast（懷疑者排早期 MRI；確診無移位 Waist 固定 6–8 週後 CT 確認 >50% 癒合）",
          tone: "ok",
        },
      ],
      redFlagBanner:
        "Perilunate 初診漏診率 16–25%！每張 Wrist Lat 必確認 Radius–Lunate–Capitate 同軸；Snuffbox 痛陰性先當骨折固定",
    },
    references: {
      orthoNoteLabel: "OrthoNote：舟狀骨與腕骨骨折 & 月骨周圍脫位",
      orthoNoteSlug: "0.整合筆記/舟狀骨與其他腕骨骨折",
      aoSurgeryRef: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/carpal-bones",
      orthobullets: "https://www.orthobullets.com/hand/6034/scaphoid-fracture",
      radiopaedia: "https://radiopaedia.org/articles/perilunate-dislocation",
    },
    reportTemplate: {
      defaultDxEn: "scaphoid / carpal fracture or perilunate dislocation",
      classificationOptions: [
        "Perilunate / Lunate dislocation (Mayfield)",
        "Scaphoid waist fx (nondisplaced / displaced)",
        "Scaphoid proximal pole fx",
        "Suspected occult scaphoid fx",
        "Triquetrum / Hamate / Other carpal fx",
      ],
      defaultPeLines: [
        "腕部腫脹、Snuffbox / Scaphoid tubercle 壓痛，無開放傷口",
        "Median nerve（1–3 指掌側感覺與大魚際肌力，無 acute CTS）及 Radial pulse intact",
      ],
      extraPromptHints: ["有無 Gilula 中斷 / Spilled teapot", "Median nerve 狀態", "Perilunate 是否已完成閉鎖復位"],
    },
  },
  {
    id: "hand-metacarpal-phalanx",
    domain: "upper_peds",
    domainLabel: "上肢與小兒骨折",
    titleZh: "掌骨／指骨骨折與手指關節脫位",
    titleEn: "Metacarpal / Phalanx Fx & Finger Disloc",
    shortLabel: "Hand / Finger Fx",
    aliases: [
      "metacarpal",
      "phalanx",
      "phalangeal",
      "finger",
      "thumb",
      "boxer",
      "boxer's",
      "bennett",
      "rolando",
      "mallet",
      "jersey finger",
      "stener",
      "skier's thumb",
      "gamekeeper",
      "pip dislocation",
      "mcp dislocation",
      "kaplan",
      "cmc dislocation",
      "seymour",
      "掌骨",
      "指骨",
      "手指",
      "拇指",
      "大拇指",
      "拳擊手骨折",
      "手指脫臼",
      "手指脫位",
      "槌狀指",
      "手部骨折",
      "手指脱臼",
    ],
    urgency: "urgent",
    urgencyNote:
      "**必查手指握拳 Cascade 排旋轉變形（Malrotation 一點都不能忍！）**；第 4–5 MCP 背側開放傷口＝當 **Fight bite（人咬傷）** 處理！",
    adjacentJoints: [
      "CMC joint（第 4–5 掌骨基部極易漏掉 CMC 背側脫位！）",
    ],
    mustNotMiss: [
      "**Malrotation（旋轉變形 / Scissoring）**：X-ray 看不出來，必須叫病人微彎手指看指甲平面與是否指向舟狀骨！",
      "**Fight bite（打架咬傷）**：4–5 MCP 背側小傷口＝高機率通關節＋口腔菌（Eikenella），必給 Augmentin/Unasyn＋清創沖洗！",
      "**PIP 掌側唇骨折 > 40%（背側 V-sign 半脫位）**、**Complex MCP 脫位（Kaplan，卡 Volar plate 切忌猛拉！）**、**拇指 UCL Stener lesion**、**兒童 Seymour 開放骨骺骨折**",
    ],
    imaging: {
      standardViews: ["Hand AP + Oblique + **單指 True Lateral**（多指疊在一起會完全漏掉 PIP 背側 V-sign 半脫位！）"],
      specialViews: ["拇指基部加 **Robert / Bett view** 看 Bennett / Rolando 關節面"],
      keyFeatures: [
        "**Boxer's fx（第 5 掌骨頸）**：掌側成角容忍度大（< 40–50° 且無旋轉可保守！勿過度開刀）；第 2–3 掌骨容忍度極小（< 10–15°）",
        "**Bennett（第 1 掌骨基部 2 片關節內脫位）** / **Rolando（T/Y 粉碎）**：受 APL 拉扯極不穩 → 必手術！",
        "**PIP 掌側唇 > 40%**＋側位背側 **V-sign**＝不穩；**Mallet finger** 找遠端指骨背側撕脫與 DIP 是否半脫位",
      ],
      ctOrMriCriteria: [
        "粉碎關節內 Pilon（PIP）、Rolando 或懷疑 CMC 骨折脫位 → 加做 Hand CT；懷疑拇指 UCL **Stener lesion** → 超音波或 MRI。",
      ],
    },
    physicalExam: {
      inspectionAndDeformity: [
        "**第一要事：檢查握拳 Cascade（指甲平面、有無交疊 Scissoring 排 Malrotation！）**＋檢查 4–5 MCP 背側傷口（Fight bite）與甲床撕裂（Seymour）",
      ],
      neurovascular: ["指神經 2-point discrimination（兩側指腹感覺）與指尖微血管充填 CRT < 2s"],
      softTissueRedFlags: [
        "Complex MCP 背側脫位（掌側皮膚凹陷 Dimpling、X-ray 見籽骨卡關節內）切忌暴力縱向牽引（會鎖死套索！須開放復位）",
      ],
      specialTests: ["主動測 FDS / FDP / 伸肌腱連續性（排 Mallet / Jersey finger / Central slip）"],
      youtubeLinks: [
        {
          title: "Hand Fracture Cascade Malrotation Exam",
          purpose: "30 秒看懂手指握拳 Cascade 與旋轉變形檢查",
          url: yt("finger fracture malrotation scissoring cascade physical exam"),
        },
        {
          title: "Thumb UCL Stener Lesion & PIP Dislocation Exam",
          purpose: "測試拇指外展穩定度與 PIP 關節穩定度",
          url: yt("thumb UCL skier thumb stener lesion physical exam"),
        },
      ],
    },
    classifications: [
      {
        system: "掌骨（Bennett/Rolando/Boxer）& 指骨 / PIP / Thumb UCL",
        summary: "手術絕對指標：開放/Fight bite、任何旋轉變形、移位關節內、不穩（Bennett、PIP >40%、Stener、Kaplan）",
        decisionCutoff:
          "單純穩定指骨/掌骨 → **Intrinsic plus splint**（MCP 屈 70–90°、IP 伸 0°）3–4 週防攣縮＋早活動；Boxer's 無旋轉 < 40–50° 保守",
      },
    ],
    ageOrContextPearls: {
      pediatric: "遠端指骨甲床出血＋骨骺分離＝**Seymour fracture（視同開放性骨折！）** 必沖洗給抗生素並復位卡住的甲母質！",
    },
    medicalAndEchoNote: "多數單純閉鎖手部骨折不需當晚急刀（可副木保護、門診或隔日手術），唯開放傷／Fight bite／指尖缺血／卡死脫位須急診處置。",
    visualAlgorithm: {
      diagramKind: "hand_phalanx",
      headerTag: "AO 77–78 • Hand & Digits",
      aoCode: "Cascade • Bennett • PIP > 40%",
      anatomicalCallouts: [
        "1. 必查握拳 Cascade（旋轉一律開!）",
        "2. 單指 True Lat 看 PIP 背側 V-sign",
        "3. 4–5 MCP 傷口＝Fight bite 急清創!",
        "4. 副木必擺 Intrinsic Plus 防攣縮",
      ],
      entryStep: "Hand AP/Obl + 單指 True Lat + 查 Cascade 旋轉/肌腱/2-pt 感覺",
      imagingCheck: "有無 Fight bite/開放、Malrotation、Bennett、PIP > 40% 或不可復位脫位？",
      branches: [
        {
          condition: "Fight bite / 開放 / 指尖缺血 / Kaplan 卡鎖 / 兒童 Seymour",
          action: "急診清創與抗生素",
          fixationOrPlan: "Fight bite 立即 Augmentin/Unasyn＋清創沖洗（禁直接縫死！）；Kaplan 開放復位",
          tone: "danger",
        },
        {
          condition: "任何 Malrotation / Bennett-Rolando / PIP > 40% V-sign / Stener / 移位關節內",
          action: "手術固定或修補",
          fixationOrPlan: "CRPP (K-wire) / Headless IM screw / Lag screw / Plate / Hemi-hamate 或 UCL 修補 → 早期手復健",
          tone: "primary",
        },
        {
          condition: "無旋轉之穩定指骨、Boxer's (< 40–50°)、純 Mallet / 穩定復位脫位",
          action: "保守固定早活動",
          fixationOrPlan: "Intrinsic plus splint（MCP 70–90°、IP 0°）3–4 週 → Buddy taping（Mallet 持續伸直副木 6–8 週）",
          tone: "ok",
        },
      ],
      redFlagBanner:
        "任何角度都能談，唯獨 Malrotation 零容忍！打架傷口一律當 Fight bite；副木永遠擺 Intrinsic Plus 防關節攣縮",
    },
    references: {
      orthoNoteLabel: "OrthoNote：掌骨與指骨骨折及手指關節脫位",
      orthoNoteSlug: "0.整合筆記/指骨骨折與手指關節脫位",
      aoSurgeryRef: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/metacarpals",
      orthobullets: "https://www.orthobullets.com/hand/6038/metacarpal-fractures",
      radiopaedia: "https://radiopaedia.org/articles/bennett-fracture",
    },
    reportTemplate: {
      defaultDxEn: "metacarpal / phalangeal fracture",
      classificationOptions: [
        "5th metacarpal neck (Boxer's fx)",
        "1st metacarpal base (Bennett / Rolando)",
        "Proximal/Middle phalanx fx (P1/P2)",
        "PIP fracture-dislocation (volar lip _%)",
        "Mallet / Jersey finger",
        "Thumb MCP UCL injury (r/o Stener)",
      ],
      defaultPeLines: [
        "患指腫脹壓痛、無開放傷口或 Fight bite；手指屈曲 Cascade 正常無 malrotation/scissoring",
        "FDS/FDP 與伸肌腱連續性正常，指尖 CRT < 2s、兩側感覺正常，已上 Intrinsic plus splint",
      ],
      extraPromptHints: ["有無 Malrotation 旋轉變形", "Boxer's 成角度數或 PIP 骨片比例", "有無 Fight bite 或肌腱斷裂"],
    },
  },
]
