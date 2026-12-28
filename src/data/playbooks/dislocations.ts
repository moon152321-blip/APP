import { ConsultPlaybook } from "../../types.js"

const yt = (q: string) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`

export const DISLOCATION_PLAYBOOKS: ConsultPlaybook[] = [
  {
    id: "hip-dislocation",
    domain: "dislocation",
    domainLabel: "關節脫位急症",
    titleZh: "髖關節脫位（Native Hip & 人工髖 THA 脫位）",
    titleEn: "Hip Dislocation (Native & Prosthetic THA)",
    shortLabel: "Hip Dislocation",
    aliases: [
      "hip dislocation",
      "tha dislocation",
      "prosthetic hip dislocation",
      "pipkin",
      "髖脫臼",
      "髖關節脫位",
      "人工髖脫臼",
      "人工髖脫位",
      "後脫臼",
      "股骨頭骨折",
    ],
    urgency: "emergent",
    urgencyNote: "**Native Hip Dislocation 屬 6 小時內緊急復位急症！**（超過 6 小時股骨頭 AVN 機率從 ~5% 暴增至 > 40%！）",
    adjacentJoints: [
      "同側膝關節（儀表板撞擊 Dashboard injury 必查 PCL / Patella / Tibial plateau！）",
      "股骨幹與骨盆髖臼（Acetabulum posterior wall）",
    ],
    mustNotMiss: [
      "**復位前必看 Pelvis AP 排除「無移位 Femoral Neck Fracture」**！沒看清楚硬拉會把無移位拉斷成完全移位災難（Pipkin III）！",
      "**Sciatic Nerve Injury（高達 10–20%，以 Peroneal branch 最常受影響）**— 復位**前**與復位**後**都要記錄腳趾/足背屈！",
      "**復位後必做 Thin-cut Pelvis/Hip CT（Native hip）**：排除關節內卡住骨碎片（intra-articular loose body）、Posterior wall 骨折與 **Pipkin 股骨頭骨折**！",
      "**Prosthetic THA 脫位**：確認是否為重複脫位、拉前檢查有無假體周圍骨折或 liner dissociation，復位後評估穩定度（Safe zone / abduction brace）",
    ],
    imaging: {
      standardViews: [
        "復位前：Pelvis AP（先看股骨頭大小：後脫位顯得較小、前脫位顯得較大；**最重要：確認沒有 Femoral neck fx！**）",
        "復位後：立即重照 Pelvis AP + 患側 Hip AP/Lat（確認雙側關節間隙對稱、無骨塊卡入）",
      ],
      specialViews: ["Judet views（若懷疑髖臼前後壁骨折，現多直接以 CT 取代）"],
      keyFeatures: [
        "Native Posterior Dislocation（佔 90%）：股骨頭往後上跑、看似較小、lesser trochanter 內旋被遮蔽",
        "Prosthetic THA Dislocation：確認 head 是否完全脫出 acetabular cup、cup 傾斜角是否過大/過平、stem 是否鬆脫或合併 periprosthetic fx",
      ],
      ctOrMriCriteria: [
        "**所有 Native Hip Dislocation 復位後一律必做 Thin-cut Pelvis/Hip CT（2 mm）**！尋找關節內碎片（non-concentric reduction）、髖臼後壁大小（> 20–40% 不穩需 ORIF）與 Pipkin 分型",
        "THA 脫位若懷疑假體角度不良（malposition）或隱匿性骨折，擇期補 CT 評估 cup anteversion",
      ],
    },
    physicalExam: {
      inspectionAndDeformity: [
        "後脫位（90%）經典姿勢：**Flexion + Adduction + Internal rotation**（FADIR）",
        "前脫位（10%）：**Flexion + Abduction + External rotation**（FABER）",
      ],
      neurovascular: [
        "**復位前與復位後都要完整記錄 Sciatic nerve**（特別是 **Peroneal division**：足背屈、大趾背屈 EHL、第一趾縫感覺）與 Tibial division",
        "前脫位須特別檢查 **Femoral nerve & Femoral artery/DP/PT pulse**",
      ],
      softTissueRedFlags: [
        "若在急診深度鎮靜下復位嘗試 1–2 次失敗（Irreducible dislocation）或復位後關節間隙仍不對稱 → **不可暴力反覆硬拉**，立即通知 VS 進刀房 Open reduction！",
      ],
      specialTests: [
        "確認復位後穩定度（屈髖 90° 輕微內收是否又脫出？但勿暴力誘發再脫位）",
        "儀表板撞擊必順便檢查**同側膝關節（膝前傷口、PCL posterior sag、髕骨）**",
      ],
      youtubeLinks: [
        {
          title: "Hip Dislocation Closed Reduction (Allis / Captain Morgan)",
          purpose: "急診髖關節脫位閉鎖復位手法（Allis / Captain Morgan）示範",
          url: yt("hip dislocation closed reduction allis captain morgan technique"),
        },
        {
          title: "Sciatic / Peroneal Nerve Exam in Hip Dislocation",
          purpose: "髖脫位復位前後坐骨神經與腓神經快速檢查",
          url: yt("hip dislocation sciatic peroneal nerve exam orthopedic"),
        },
      ],
    },
    classifications: [
      {
        system: "Pipkin Classification（合併股骨頭骨折）",
        summary: "Type I: Fovea 以下（非負重區）｜Type II: Fovea 以上（負重區）｜Type III: 合併 Femoral neck fx（最慘高 AVN！）｜Type IV: 合併 Acetabular wall fx",
        decisionCutoff: "復位後同心且無移位可保守；移位 Pipkin I 切除或固定、Pipkin II 解剖固定、Pipkin III/IV 或關節內碎片卡住 → 手術（常採 Ganz surgical hip dislocation）",
      },
      {
        system: "Prosthetic THA Dislocation 評估",
        summary: "初次脫位（早發 < 3 月 vs 晚發）vs 反覆脫位；檢查軟組織張力、Implant position、Liner wear",
        decisionCutoff: "初次且假體位置佳 → 急診鎮靜閉鎖復位＋防脫位衛教/Hip abduction brace；復位失敗/夾鎖/反覆脫位 → 進刀房探查或翻修（Dual mobility / Constrained liner）",
      },
    ],
    ageOrContextPearls: {
      elderly: "高齡多為 **Prosthetic THA 脫位**（常因坐太矮椅子、蹲下或彎腰撿東西），復位鎮靜前必確認 NPO 時間、心肺共病（尤其氣道與心超風險）及是否反覆脫位。",
      youngOrHighEnergy: "年輕高能量 Native Hip Dislocation 屬 6 小時賽跑，同時依 ATLS 排除骨盆/腹部/同側膝傷。",
    },
    medicalAndEchoNote:
      "急診執行深度鎮靜復位（Procedural sedation）或需進刀房全麻復位前，必確認 **NPO 時間**、高齡 THA 患者之慢性病（CAD/CHF/AS/COPD）與抗凝血藥。",
    visualAlgorithm: {
      diagramKind: "hip_dislocation",
      headerTag: "Hip Dislocation • < 6h Rule",
      aoCode: "Native (Pipkin I–IV) vs Prosthetic THA",
      anatomicalCallouts: [
        "1. 復位前必看 X-ray 排 Femoral neck fx!",
        "2. 復位前後必記 Sciatic / Peroneal nerve",
        "3. Native 目標 < 6 小時內復位防 AVN",
        "4. Native 復位後一律做 Thin-cut CT",
      ],
      entryStep: "Pelvis AP（確認無 Femoral neck fx）+ 記錄復位前 Sciatic Nerve + 確認 NPO",
      imagingCheck: "是否合併股骨頸骨折？ER 鎮靜復位（Allis / Captain Morgan）是否成功且同心？",
      branches: [
        {
          condition: "Native Hip 單純脫位（無 Femoral neck fx）",
          action: "目標 < 6 小時內急診鎮靜閉鎖復位",
          fixationOrPlan: "復位 → 立即重測 NV + Pelvis AP → **一律補做 Thin-cut CT** 排 loose body / Posterior wall / Pipkin",
          tone: "danger",
        },
        {
          condition: "合併 Femoral Neck Fx (Pipkin III) / 復位失敗 / CT 見關節內碎片卡住",
          action: "切勿在 ER 暴力反覆硬拉！",
          fixationOrPlan: "立即進刀房 Open Reduction + 內固定（Pipkin / Posterior wall ORIF）",
          tone: "warn",
        },
        {
          condition: "Prosthetic THA Dislocation（無假體周圍骨折）",
          action: "急診鎮靜閉鎖復位（確認復位後 X-ray 頭杯同心）",
          fixationOrPlan: "初次位置正常 → 衛教 hip precautions ± abduction brace；反覆/卡住 → 進刀房評估翻修",
          tone: "primary",
        },
      ],
      redFlagBanner: "紅旗提醒：沒看 X-ray 確認無 Femoral neck fx 絕不硬拉！Native 復位後必做 CT；必記錄復位前後 Sciatic nerve",
    },
    references: {
      orthoNoteLabel: "OrthoNote｜髖脫臼與股骨頭骨折整合筆記",
      orthoNoteSlug: "0.整合筆記/髖脫臼與股骨頭骨折",
      aoSurgeryRef: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/proximal-femur",
      orthobullets: "https://www.orthobullets.com/trauma/1035/hip-dislocation",
      radiopaedia: "https://radiopaedia.org/articles/hip-dislocation",
    },
    reportTemplate: {
      defaultDxEn: "hip dislocation",
      classificationOptions: [
        "Native posterior hip dislocation",
        "Native anterior hip dislocation",
        "Hip fracture-dislocation (Pipkin / Posterior wall)",
        "Prosthetic THA posterior dislocation",
      ],
      defaultPeLines: [
        "患側呈典型 FADIR 姿勢（後脫位），皮膚完整",
        "復位前 Sciatic nerve（含 Peroneal 背屈/感覺）與 DP/PT 正常；無同側膝部明顯壓痛",
        "（若已復位）已於 ER 鎮靜下完成閉鎖復位，復位後 NV intact、Pelvis AP 同心復位，已排 CT",
      ],
      extraPromptHints: [
        "Native 還是 THA？受傷時間（距今幾小時，搶 6 小時內）？",
        "復位前 X-ray 是否已排除 Femoral neck fx？",
        "復位前後 Sciatic / Peroneal nerve 狀態？Native 是否已排 CT？",
      ],
    },
  },
  {
    id: "shoulder-dislocation",
    domain: "dislocation",
    domainLabel: "關節脫位急症",
    titleZh: "肩關節脫位（前脫位／後脫位）",
    titleEn: "Glenohumeral (Shoulder) Dislocation",
    shortLabel: "Shoulder Dislocation",
    aliases: [
      "shoulder dislocation",
      "anterior shoulder dislocation",
      "posterior shoulder dislocation",
      "gh dislocation",
      "bankart",
      "hill-sachs",
      "肩脫臼",
      "肩關節脫位",
      "肩膀脫臼",
      "肩關節脫臼",
    ],
    urgency: "urgent",
    urgencyNote: "確認無外科頸骨折後儘速鎮靜/關節內止痛閉鎖復位！**注意：> 40 歲老人脫位極常合併 Rotator Cuff Tear！**",
    adjacentJoints: [
      "同側肘部與手腕",
      "鎖骨與肩鎖關節（AC joint）",
    ],
    mustNotMiss: [
      "**復位前必看 X-ray 排除 Proximal humerus surgical neck fx**（單純 Greater tuberosity avulsion 可輕柔復位，但 surgical neck fracture-dislocation 切勿於 ER 暴力拉扯！）",
      "**後脫位（Posterior dislocation，常見於癲癇發作或電擊！）**在單純 AP 容易漏診 → 必看 **Scapular Y / Axillary view** 與 **Lightbulb sign**！",
      "**Axillary Nerve Injury**（復位**前與後**都必記錄三角肌外側 badge area 感覺！）",
      "**> 40 歲初次脫位**合併 **Rotator Cuff Tear** 機率高達 35–80% → 門診必追舉手無力並排超音波/MRI",
    ],
    imaging: {
      standardViews: [
        "復位前 & 復位後皆須完整 Trauma Series：True AP (Grashey) + **Scapular Y view** + Axillary / Velpeau view",
      ],
      specialViews: ["Stryker notch / West Point view（門診追蹤 Hill-Sachs / Bony Bankart 用）"],
      keyFeatures: [
        "前脫位（95%）：肱骨頭跑至喙突下方（subcoracoid）；復位後看有無 **Hill-Sachs lesion（後外側凹陷）**、**Bony Bankart（前下盂緣骨折）** 與 **Greater tuberosity fracture**（復位後大結節通常會跟著回來，若仍移位 > 5 mm 需手術）",
        "後脫位（2–4%）：AP 見 **Lightbulb sign**（固定內旋）＋ Vacant glenoid sign；Scapular Y / Axillary 一目了然",
      ],
      ctOrMriCriteria: [
        "復位後見明顯 **Bony Bankart（glenoid bone loss）**、大片 Hill-Sachs 或合併複雜近端肱骨骨折 → **CT（3D）**",
        "門診評估 Labral tear（年輕運動員）或 Rotator cuff tear（> 40 歲復位後舉不起來）→ **MRI**",
      ],
    },
    physicalExam: {
      inspectionAndDeformity: [
        "前脫位：手臂輕度外展外旋、肩峰下明顯凹陷（Squared-off shoulder / Sulcus）",
        "後脫位：手臂固定於**內收內旋且完全無法外旋（loss of external rotation！）**",
      ],
      neurovascular: [
        "**復位前後必寫 Axillary nerve**（deltoid 外側 badge area 感覺）＋ Radial / Median / Ulnar nerve ＋ **Radial pulse**（高齡患者注意 Axillary artery 損傷！）",
      ],
      softTissueRedFlags: [
        "若合併 Luxatio erecta（下脫位，手臂高舉放不下來）→ 血管神經傷比例極高，務必仔細確認 Radial pulse 與臂神經叢",
      ],
      specialTests: [
        "ER 復位手法（搭配靜脈鎮靜或 **Intra-articular lidocaine 注射**）：FARES、External rotation (Hennepin)、Traction-countertraction、Milch 或 Scapular manipulation",
        "復位後必重照 X-ray 確認同心復位，並戴 Arm sling",
      ],
      youtubeLinks: [
        {
          title: "Shoulder Dislocation Reduction Techniques (FARES / Cunningham / Traction)",
          purpose: "急診肩關節脫位溫和閉鎖復位手法教學",
          url: yt("shoulder dislocation reduction FARES external rotation technique emergency"),
        },
        {
          title: "Axillary Nerve Check Before & After Shoulder Reduction",
          purpose: "肩脫位復位前後腋神經檢查示範",
          url: yt("shoulder dislocation axillary nerve physical exam"),
        },
      ],
    },
    classifications: [
      {
        system: "方向與骨缺損（Glenoid Track / Instability）",
        summary: "Anterior（95%，常見 Bankart + Hill-Sachs）｜Posterior（2–4%，癲癇/電擊，Reverse Hill-Sachs）｜Inferior（Luxatio erecta < 1%）",
        decisionCutoff: "急診閉鎖復位成功後予 Sling 保護 1–2 週轉門診；年輕高復發風險（< 25y 運動員）或明顯雙極骨缺損（Off-track）門診討論 Bankart / Remplissage / Latarjet；合併大結節移位 > 5 mm 需 ORIF",
      },
    ],
    ageOrContextPearls: {
      elderly: "> 40–60 歲初次脫位：復位手法務必溫和（骨鬆易拉斷外科頸！），必衛教門診追蹤 **Rotator cuff tear**；若合併血管搏動減弱警惕 Axillary artery tear。",
      youngOrHighEnergy: "< 20–25 歲年輕運動員初次前脫位復發率極高（> 70%），門診可與 VS 討論早期關節鏡修補。",
    },
    medicalAndEchoNote:
      "若在 ER 使用 **Intra-articular lidocaine**（無須全身鎮靜），特別適合剛吃飽（未 NPO）或高齡心肺共病多、鎮靜風險高的患者！若需靜脈鎮靜仍須確認 NPO 與心肺狀態。",
    visualAlgorithm: {
      diagramKind: "shoulder_dislocation",
      headerTag: "Shoulder Dislocation • GH Joint",
      aoCode: "Anterior 95% • Posterior 4% • Inferior",
      anatomicalCallouts: [
        "1. 復位前必看 Scapular Y + 排外科頸骨折",
        "2. 復位前後必記 Axillary nerve & Radial pulse",
        "3. 癲癇/電擊必查後脫位 (Lightbulb sign)",
        "4. > 40y 必追 Rotator cuff tear",
      ],
      entryStep: "Shoulder Trauma Series + 復位前 Axillary Nerve / Radial Pulse 記錄",
      imagingCheck: "是否合併 Surgical neck fracture？是否為前脫位或後脫位？",
      branches: [
        {
          condition: "單純前脫位（或合併無移位 Greater tuberosity avulsion）",
          action: "ER 溫和閉鎖復位（IV sedation 或 Intra-articular lidocaine）",
          fixationOrPlan: "FARES / ER / Traction-countertraction 復位 → 重測 NV + 重照 X-ray → Arm sling 轉門診",
          tone: "ok",
        },
        {
          condition: "合併 Surgical Neck Fracture-Dislocation 或 ER 復位失敗",
          action: "切勿暴力硬拉防腋動脈與骨頭壞死！",
          fixationOrPlan: "補 Shoulder CT → 進刀房麻醉下輕柔復位或 Open Reduction + ORIF / RSA",
          tone: "danger",
        },
        {
          condition: "後脫位（Posterior）或復位後見大片 Bony Bankart / GT 移位 > 5 mm",
          action: "確認復位後同心與骨缺損程度",
          fixationOrPlan: "補 Shoulder CT 評估 Reverse Hill-Sachs / Glenoid bone loss 與手術需求",
          tone: "warn",
        },
      ],
      redFlagBanner: "紅旗提醒：復位前後必寫 Axillary nerve！未 NPO 或高齡心肺差可考慮關節內打 Lidocaine 減低鎮靜風險",
    },
    references: {
      orthoNoteLabel: "OrthoNote｜肩關節不穩定整合筆記",
      orthoNoteSlug: "0.整合筆記/肩關節不穩定",
      aoSurgeryRef: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/proximal-humerus",
      orthobullets: "https://www.orthobullets.com/shoulder-and-elbow/3047/anterior-shoulder-instability",
      radiopaedia: "https://radiopaedia.org/articles/shoulder-dislocation",
    },
    reportTemplate: {
      defaultDxEn: "shoulder dislocation",
      classificationOptions: [
        "Anterior glenohumeral dislocation (first-time / recurrent)",
        "Posterior glenohumeral dislocation",
        "Shoulder dislocation with greater tuberosity fracture",
        "Proximal humerus fracture-dislocation",
      ],
      defaultPeLines: [
        "復位前呈 squared-off shoulder，Axillary nerve 感覺與遠端 Radial pulse 正常",
        "已確認 X-ray 無 surgical neck fx，於 ER 順利閉鎖復位（方法：__）",
        "復位後重測 Axillary/Radial/Median/Ulnar nerve 均正常，復位後 X-ray 確認同心復位，已戴 Arm sling",
      ],
      extraPromptHints: [
        "初次還是習慣性脫位？前脫位還是後脫位？",
        "復位前後 Axillary nerve 與 Radial pulse？",
        "復位後 X-ray 有無 Bony Bankart / Hill-Sachs / 大結節殘餘移位？",
      ],
    },
  },
  {
    id: "elbow-dislocation",
    domain: "dislocation",
    domainLabel: "關節脫位急症",
    titleZh: "肘關節脫位與恐怖三聯徵（Terrible Triad）",
    titleEn: "Elbow Dislocation & Terrible Triad",
    shortLabel: "Elbow Dislocation",
    aliases: [
      "elbow dislocation",
      "terrible triad",
      "肘脫臼",
      "肘脫位",
      "手肘脫臼",
      "手肘脫位",
      "恐怖三聯徵",
      "coronoid",
      "monteggia",
    ],
    urgency: "emergent",
    urgencyNote: "儘速鎮靜復位並測穩定度！若合併 **Brachial artery 缺血、開放傷或復位後即刻再脫位（Terrible triad）** 屬急症手術！",
    adjacentJoints: [
      "同側手腕與 DRUJ（必壓手腕排除 **Essex-Lopresti injury**！）",
      "同側肩關節",
    ],
    mustNotMiss: [
      "**Terrible Triad（恐怖三聯徵）＝ Elbow dislocation + Radial head fracture + Coronoid process fracture**（極度不穩定，幾乎必開刀，復位後必做 CT！）",
      "**Brachial artery injury**（尤其開放性或劇烈腫脹脫位）→ 必摸 Radial pulse + 毛細血管充盈",
      "**Ulnar nerve（最常傷）與 Median / AIN nerve**（有時會卡入關節內導致無法完全復位！）— 復位前後都必記！",
      "**復位後測試「伸直穩定度（Drop sign / Extension block）」**：屈肘至 30°–45° 以上就再脫出 → 高度不穩定，需石膏固定 90° 並排 CT / 手術！",
    ],
    imaging: {
      standardViews: ["復位前 & 復位後：Elbow AP + True Lateral（核對 **Radiocapitellar line** 與 Ulnohumeral joint 是否完全同心！）"],
      specialViews: ["若主訴腕痛加照 Wrist AP/Lat（排 Essex-Lopresti）"],
      keyFeatures: [
        "最常見為 **Posterolateral dislocation（> 80%）**",
        "復位後睜大眼睛找兩個小骨塊：**Radial head 邊緣骨折** 與 **Coronoid tip / anteromedial facet 骨折**（合起來就是 Terrible triad！）",
        "Lateral view 看有無 **Drop sign**（ulnohumeral 間隙增寬 > 4 mm，提示韌帶極度鬆弛不穩）",
      ],
      ctOrMriCriteria: [
        "**只要合併任何 Radial head 或 Coronoid 骨折（Terrible triad / Fracture-dislocation）→ 復位後一律必做 Elbow CT（含 3D）** 規劃固定順序（Coronoid → Radial head → LCL ± MCL）",
      ],
    },
    physicalExam: {
      inspectionAndDeformity: [
        "肘後鷹嘴明顯突出、腫脹；確認有無開放性傷口（內側皮膚常被拉裂）",
      ],
      neurovascular: [
        "**Radial pulse & 毛細血管充盈**（排除 Brachial artery injury）",
        "**三條神經復位前後必查**：**Ulnar nerve**（小指感覺＋骨間肌）、**Median / AIN**（OK sign）、**Radial / PIN**（手腕/拇指背屈）",
      ],
      softTissueRedFlags: [
        "前臂腫脹緊繃（警惕 Forearm compartment syndrome）或手部蒼白無脈搏",
      ],
      specialTests: [
        "ER 鎮靜閉鎖復位（先矯正內外移位 → 肘屈 30° 沿前臂牽引 → 往前推 olecranon 導入）",
        "**復位後穩定度測試**：在鎮靜下溫和測試屈伸範圍（看伸到幾度會再脫位）及前臂旋轉（外側 LCL 傷為主時 pronation 較穩），再上 90° Posterior long arm splint",
      ],
      youtubeLinks: [
        {
          title: "Posterior Elbow Dislocation Closed Reduction",
          purpose: "急診後外側肘脫位閉鎖復位與穩定度測試教學",
          url: yt("posterior elbow dislocation closed reduction technique emergency"),
        },
        {
          title: "Elbow Neurovascular Exam (Ulnar / AIN / PIN)",
          purpose: "肘部外傷三條神經快速檢查示範",
          url: yt("elbow dislocation ulnar median radial nerve physical exam"),
        },
      ],
    },
    classifications: [
      {
        system: "Simple vs Complex (Fracture-Dislocation / Terrible Triad)",
        summary: "Simple（純韌帶，無骨折，由外往內斷 LCL → Capsule → MCL）｜Complex（合併 Radial head / Coronoid / Olecranon 骨折）",
        decisionCutoff: "Simple 復位後穩定 → 副木固定 **≤ 7–10 天即開始早期活動**（固定太久必僵硬！）；**Terrible Triad 或屈肘 > 30°–45° 仍不穩 → 手術重建（依序 Coronoid → Radial head [勿單純切除！] → LCL ± MCL）**",
      },
    ],
    ageOrContextPearls: {
      general: "單純肘脫位最大的敵人是「石膏打太久造成關節僵硬」；恐怖三聯徵則是「漏看小 coronoid 碎片以為是單純脫位結果在石膏裡再脫位」！復位後一定要看仔細 X-ray 並重照。",
    },
    medicalAndEchoNote:
      "ER 鎮靜復位或進刀房前確認 NPO 時間；高齡患者依慢性病與心雜音評估麻醉風險。",
    visualAlgorithm: {
      diagramKind: "elbow_dislocation",
      headerTag: "Elbow Dislocation • Stability",
      aoCode: "Simple vs Terrible Triad (LCL→Cap→MCL)",
      anatomicalCallouts: [
        "1. 復位前後必查 Brachial a. + Ulnar/AIN/PIN",
        "2. 找兩塊小骨頭：Radial head + Coronoid!",
        "3. 測復位後伸直穩定度（>30–45° 脫 = 不穩）",
        "4. 查手腕 DRUJ 排 Essex-Lopresti",
      ],
      entryStep: "Elbow AP/Lat + 記錄復位前 NV & 腕部 DRUJ → ER 鎮靜閉鎖復位",
      imagingCheck: "復位後 X-ray 是否同心？是否合併 Radial head / Coronoid 骨折（Terrible triad）？伸直穩定嗎？",
      branches: [
        {
          condition: "Simple Elbow Dislocation 且復位後同心穩定（伸到 < 30° 不脫）",
          action: "保守治療＋防僵硬！",
          fixationOrPlan: "Posterior splint (90°) 僅固定 **5–10 天** → 門診儘早開始 Active ROM（不可固定 4 週！）",
          tone: "ok",
        },
        {
          condition: "Terrible Triad（脫位 + Radial head + Coronoid）或復位後不穩（> 30–45° 再脫）",
          action: "先上 90° splint 保護＋**必做 Elbow CT (3D)**",
          fixationOrPlan: "手術依序重建：**Coronoid → Radial head（固定或置換，禁單純切除！）→ LCL（仍不穩修 MCL / 動態外固定）**",
          tone: "danger",
        },
        {
          condition: "復位後關節仍不對稱（骨塊/內上髁/神經卡入）或血管缺血",
          action: "骨科急症！",
          fixationOrPlan: "立即進刀房 Open Reduction + 探查血管神經",
          tone: "warn",
        },
      ],
      redFlagBanner: "紅旗提醒：復位後看到小小一塊 Coronoid + Radial head＝Terrible Triad，必排 CT 與手術評估！",
    },
    references: {
      orthoNoteLabel: "OrthoNote｜肘脫位與 Terrible Triad 整合筆記",
      orthoNoteSlug: "0.整合筆記/肘脫位與terrible_triad",
      aoSurgeryRef: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/proximal-forearm",
      orthobullets: "https://www.orthobullets.com/trauma/1021/elbow-dislocation",
      radiopaedia: "https://radiopaedia.org/articles/elbow-dislocation",
    },
    reportTemplate: {
      defaultDxEn: "elbow dislocation",
      classificationOptions: [
        "Simple posterolateral elbow dislocation (stable after reduction)",
        "Simple elbow dislocation (unstable > 30-45° extension)",
        "Terrible triad injury (dislocation + radial head + coronoid fx)",
        "Monteggia / Trans-olecranon fracture-dislocation",
      ],
      defaultPeLines: [
        "復位前肘部變形腫脹，皮膚完整，Radial pulse 與 Ulnar/Median(AIN)/Radial(PIN) nerve 正常",
        "已於 ER 鎮靜閉鎖復位，復位後穩定度測試（於 __° 內穩定），已上 90° posterior splint",
        "復位後重測 NV intact，同側手腕 DRUJ 無壓痛",
      ],
      extraPromptHints: [
        "是 Simple 還是 Terrible triad（有看到 radial head / coronoid 骨折嗎）？",
        "復位後伸直穩定角度？復位後 CT 是否已安排？",
        "復位前後 Radial pulse 與 Ulnar/AIN/PIN 狀態？",
      ],
    },
  },
  {
    id: "knee-dislocation",
    domain: "dislocation",
    domainLabel: "關節脫位急症",
    titleZh: "膝關節脫位（血管急症！）",
    titleEn: "Knee Dislocation (Multiligament / Vascular Emergency)",
    shortLabel: "Knee Dislocation",
    aliases: [
      "knee dislocation",
      "tibiofemoral dislocation",
      "multiligament knee",
      "schenck",
      "popliteal artery",
      "膝脫臼",
      "膝關節脫位",
      "膝蓋脫臼",
      "多條韌帶斷裂",
      "abi",
    ],
    urgency: "emergent",
    urgencyNote: "**救肢第一優先（Limb-Threatening Emergency）！高達 20–40% 合併 Popliteal Artery 損傷（含無脈搏或內膜撕裂延遲血栓），6–8 小時內未通血截肢率極高！**",
    adjacentJoints: [
      "同側髖與股骨（高能量車禍）",
      "同側小腿腔室與踝關節（缺血再灌流高度引發 Compartment syndrome！）",
    ],
    mustNotMiss: [
      "**約 50% 膝脫位在到急診前已「自行復位（Spontaneously reduced）」**！只要看到極度鬆動（多向不穩）或肥胖者低能量跌倒膝部劇腫，**一律當作膝脫位啟動血管評估！**",
      "**不可只憑「摸得到 DP/PT 脈搏」就放心！** 內膜撕裂（Intimal flap）初期可能還有脈搏 → **一律測量 ABI（Ankle-Brachial Index）！**",
      "**ABI < 0.9 或硬徵象（無脈搏/蒼白冰冷/搏動血腫/雜音）→ 立即做 CTA 並即刻照會血管外科（Vascular Surgery）！**",
      "**Common Peroneal Nerve Injury（發生率 25–40%）**— 特別常見於後外側角（PLC）受傷，務必記錄垂足/背屈與第一趾縫感覺！",
    ],
    imaging: {
      standardViews: ["復位前（若尚未復位且無即時缺血）與復位後：Knee AP + Lateral（確認 Tibiofemoral 同心、排撕脫骨折如 Segond / 腓骨頭 Arcuate sign / Tibial spine）"],
      specialViews: ["必要時加全股骨/全脛腓 X-ray 排鄰近骨折"],
      keyFeatures: [
        "確認方向（Anterior 最常見 40%，易拉扯膕動脈；Posterior 33%，易直接撞斷動脈）",
        "即使 X-ray 看起來「已在位」，若關節間隙不對稱或見腓骨頭撕脫（Arcuate sign）/ Segond fx → 高度懷疑自行復位的膝脫位！",
      ],
      ctOrMriCriteria: [
        "**Lower Extremity CTA**：**只要 ABI < 0.9、脈搏不對稱、或任何血管異常 → 立即緊急 CTA！**（若有顯著缺血硬徵象，直接進刀房術中血管攝影＋重建，勿拖延超過 6–8 小時！）",
        "**Knee MRI**：待血管安全且膝穩定後（數天內）安排，完整評估 ACL / PCL / MCL / PLC / 半月板以規劃韌帶重建",
      ],
    },
    physicalExam: {
      inspectionAndDeformity: [
        "若呈現明顯脫位畸形或足部蒼白缺血 → **立即縱向牽引閉鎖復位**（切勿等 X-ray 才拉！）",
        "檢查內側膝關節皮膚有無 **Dimple sign**（內側關節囊/股骨內髁穿出卡住皮膚＝不可閉鎖復位，須開刀！）",
      ],
      neurovascular: [
        "**第一優先：雙側比較 DP / PT pulse（必要時 Doppler）＋ 實測 ABI（患側腳踝收縮壓 ÷ 健側手臂收縮壓）**",
        "**Common Peroneal Nerve（25–40% 受損）**：足背屈（TA）、大趾背屈（EHL）與第一趾縫感覺；以及 Tibial nerve（足蹠屈＋足底感覺）",
        "**即使初始 ABI ≥ 0.9，仍須住院觀察 24–48 小時並每 2–4 小時重覆檢查脈搏／ABI（Serial vascular exam）** 防延遲性血栓！",
      ],
      softTissueRedFlags: [
        "血管重建後或高能量腫脹高度警惕 **Acute Compartment Syndrome**（常須預防性 Fasciotomy）",
        "肥胖患者（BMI > 40）低能量跌倒即可能發生 **Ultra-low velocity knee dislocation**，血管傷比率甚至更高！",
      ],
      specialTests: [
        "復位後輕柔確認多向穩定度（Lachman / Posterior sag / Varus-Valgus at 0° & 30°），切勿暴力測試拉傷血管",
        "若復位後極度不穩定（無法在膝護具 Knee immobilizer 維持對位）或合併血管修補 → 須上跨膝 **Spanning External Fixator**",
      ],
      youtubeLinks: [
        {
          title: "How to Measure ABI in Knee Dislocation (Vascular Check)",
          purpose: "膝關節脫位急診床邊 ABI 測量排除膕動脈損傷",
          url: yt("ankle brachial index ABI measurement knee dislocation emergency"),
        },
        {
          title: "Multiligament Knee & Peroneal Nerve Exam",
          purpose: "多條韌帶膝傷穩定度與總腓神經檢查教學",
          url: yt("knee dislocation multiligament peroneal nerve physical exam"),
        },
      ],
    },
    classifications: [
      {
        system: "Schenck Classification（KD I–V）",
        summary: "KD I: 單條十字韌帶 + 側副韌帶｜KD II: ACL + PCL（側副完整）｜KD III: ACL + PCL + MCL（IIIM）或 PLC（IIIL，最常見！）｜KD IV: 四條全斷｜KD V: 合併關節周圍骨折",
        decisionCutoff: "急診首重「血管救肢（ABI/CTA）＋穩定復位（Knee immobilizer vs 跨膝 Ex-fix）」；後續多於 2–3 週內規劃分期或一期多韌帶重建（特別是 PLC 應重建不單純修補）",
      },
    ],
    ageOrContextPearls: {
      general: "請把這句話刻在心裡：**「沒有做過 ABI（或 CTA），絕不能放疑似膝脫位的病人回家！」** 肥胖低能量跌倒造成的 Ultra-low velocity 膝脫位是急診最著名的醫療糾紛陷阱。",
    },
    medicalAndEchoNote:
      "若有血管缺血需立即與血管外科聯合急刀，速確認 NPO、備血與抗凝血藥（血管修補常需 Heparin）；肥胖高風險族群注意氣道與心肺狀態。",
    visualAlgorithm: {
      diagramKind: "knee_dislocation",
      headerTag: "Knee Dislocation • Vascular!",
      aoCode: "Schenck KD I–V • ABI < 0.9 → CTA",
      anatomicalCallouts: [
        "1. 明顯脫位 → 立即復位再測脈搏與 ABI!",
        "2. ABI < 0.9 / 缺血硬徵 → 立即 CTA + 血管外科",
        "3. ABI ≥ 0.9 仍須住院 Serial Exam 24–48h!",
        "4. 必查 Common peroneal nerve (25–40%)",
      ],
      entryStep: "立即確認是否脫位（優先縱向牽引復位）→ 實測雙側脈搏 + ABI + Peroneal Nerve",
      imagingCheck: "血管硬徵象（無脈搏/冰冷蒼白）或 ABI < 0.9？復位後膝關節是否穩定？",
      branches: [
        {
          condition: "血管缺血硬徵象（無脈搏/蒼白/膨大血腫）",
          action: "救肢最高急症（黃金 6–8 小時！）",
          fixationOrPlan: "立即聯絡血管外科進刀房（術中血管攝影＋膕動脈重建）＋跨膝 External Fixator＋預防性 Fasciotomy",
          tone: "danger",
        },
        {
          condition: "無硬徵象但 ABI < 0.9（或脈搏不對稱）",
          action: "立即做 Lower Extremity CTA！",
          fixationOrPlan: "CTA 確認內膜撕裂/阻塞 → 血管外科評估修補或介入；若陰性則跨膝保護＋密切監測",
          tone: "warn",
        },
        {
          condition: "復位同心且 ABI ≥ 0.9（脈搏對稱）",
          action: "不可直接放回家！住院 Serial vascular check 24–48h",
          fixationOrPlan: "穩定者上 Hinged knee brace（鎖定 20°）；極度不穩上跨膝 Ex-fix → 排 Knee MRI 規劃韌帶重建",
          tone: "ok",
        },
      ],
      redFlagBanner: "紅旗提醒：50% 到急診前已自行復位！摸得到脈搏不代表沒傷動脈，必測 ABI！肥胖低能量跌倒亦高度警惕",
    },
    references: {
      orthoNoteLabel: "OrthoNote｜膝脫位與多韌帶損傷整合筆記",
      orthoNoteSlug: "0.整合筆記/後十字韌帶側副韌帶與膝脫位",
      aoSurgeryRef: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/proximal-tibia",
      orthobullets: "https://www.orthobullets.com/knee-and-sports/3010/knee-dislocation",
      radiopaedia: "https://radiopaedia.org/articles/knee-dislocation",
    },
    reportTemplate: {
      defaultDxEn: "knee dislocation (suspected multiligament knee injury)",
      classificationOptions: [
        "Anterior knee dislocation",
        "Posterior knee dislocation",
        "Spontaneously reduced knee dislocation (high suspicion)",
        "Fracture-dislocation (Schenck KD V)",
      ],
      defaultPeLines: [
        "（已復位／疑似自行復位）膝關節明顯腫脹不穩，無內側皮膚 dimple sign",
        "血管評估：DP/PT palpable，實測 **ABI = __**（若 < 0.9 已急排 CTA 並準備通知血管外科）",
        "神經評估：Common peroneal nerve（足/大趾背屈與第一趾縫感覺）正常（或出現 drop foot），小腿 compartment soft",
      ],
      extraPromptHints: [
        "實測 ABI 數值是多少？（一定要有具體數字！）",
        "是否已安排 CTA 或照會血管外科？",
        "Common peroneal nerve 狀態？復位後 Knee immobilizer 穩不穩（是否需 Ex-fix）？",
      ],
    },
  },
]
