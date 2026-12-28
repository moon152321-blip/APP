import { ConsultPlaybook } from "../../types.js"

const yt = (q: string) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`

export const LOWER_EXTREMITY_PLAYBOOKS: ConsultPlaybook[] = [
  {
    id: "femoral-neck",
    domain: "lower_extremity",
    domainLabel: "下肢與髖部骨折",
    titleZh: "股骨頸骨折",
    titleEn: "Femoral Neck Fracture",
    shortLabel: "Femoral Neck Fx",
    aliases: [
      "femoral neck",
      "femur neck",
      "fnf",
      "neck of femur",
      "nof",
      "股骨頸",
      "股骨頸骨折",
      "garden",
      "pauwels",
      "basicervical",
      "basal neck",
      "subcapital",
      "囊內髖部骨折",
    ],
    urgency: "urgent",
    urgencyNote: "年輕移位者屬骨科急症（儘速解剖復位降 AVN）；高齡者目標 < 48 小時內手術以降低死亡率",
    adjacentJoints: [
      "同側膝關節（Knee）：壓痛／腫脹／活動度，排除同側 femoral shaft 或膝部合併傷",
      "骨盆與恥骨支（Pelvis / Pubic rami）及下腰椎：低能量跌倒常合併 pubic rami 或 L1 VCF",
      "對側髖部與上肢（常見跌倒撐地合併 distal radius / proximal humerus fx）",
    ],
    mustNotMiss: [
      "斷裂位置是否為 Basal neck（basicervical）→ 生物力學似轉子間，不宜單打 3 支 cannulated screws",
      "看似 Nondisplaced（Garden I/II）卻在 Lateral / CT 有 Posterior tilt ≥ 20°（FAITH trial 轉置換率 22.4%）",
      "年輕高能量傷者合併同側 Femoral shaft fracture（必補照 femur full-length）",
      "跌倒起因為 Syncope / 心律不整 / 疑似中重度 Aortic Stenosis 心雜音",
    ],
    imaging: {
      standardViews: [
        "Pelvis AP（雙側髖關節對照 Shenton's line 與 neck-shaft angle）",
        "患側 Hip AP（輕微內轉 15° 抵消 anteversion，但勿暴力扭轉）",
        "患側 Cross-table Lateral（必看！用來評估 posterior tilt 與後方皮質粉碎）",
      ],
      specialViews: [
        "年輕高能量傷者加照 Ipsilateral femur full-length AP/Lat",
        "懷疑合併其他跌倒撞擊部位（肩/腕/膝/腰）同步補片",
      ],
      keyFeatures: [
        "Shenton's line 是否連續中斷？Primary compressive / tensile trabeculae 排列是否失連續？",
        "判斷骨折位置：Subcapital / Transcervical（囊內）vs Basal neck / Basicervical（囊外邊界，固定方式完全不同）",
        "Nondisplaced（Garden I/II）必量 Cross-table Lateral 上的 Posterior tilt angle（≥ 20° 固定失敗風險暴增）",
        "年輕人評估 Pauwels angle（垂直剪力 > 50° 屬 Pauwels III，內翻剪脫風險高）",
      ],
      ctOrMriCriteria: [
        "AP 看似 Nondisplaced 但 Cross-table Lat 看不清、或懷疑有 Posterior tilt ≥ 20° / 後方粉碎 / 延伸至 basicervical → 建議加做 Hip CT",
        "X-ray 看似正常但病患完全無法負重、log roll 劇痛（Occult fracture）→ 首選 MRI（若 MRI 無法即時排檢則先做薄切 CT）",
      ],
    },
    physicalExam: {
      inspectionAndDeformity: [
        "經典外觀：患側下肢 Shortening + External rotation（若為 valgus impacted 可能外觀不明顯）",
        "檢查股骨大轉子外側皮膚、有無 open wound、瘀青或壓瘡（老人倒地太久需查橫紋肌溶解）",
      ],
      neurovascular: [
        "足背動脈 DP / 脛後動脈 PT pulse（或 Doppler）與毛細血管充盈",
        "Sciatic nerve（Peroneal: 腳趾/足背屈＋第一趾縫感覺；Tibial: 足蹠屈＋足底感覺）與 Femoral nerve（股四頭肌收縮）",
      ],
      softTissueRedFlags: [
        "大腿或小腿 compartment 軟硬度（高能量合併股骨幹時警惕）",
        "詢問倒地時間長短（> 數小時需驗 CK / 腎功能排 rhabdomyolysis）",
      ],
      specialTests: [
        "Gentle Log Roll Test（輕柔內外旋下肢誘發鼠蹊痛，切忌暴力屈曲）",
        "檢查其他所有撞擊後疼痛或 limited ROM 的關節（常見右/左肩、手腕、膝）",
        "心肺聽診：確認有無明顯 systolic murmur（排疑似 severe AS）與肺部囉音",
      ],
      youtubeLinks: [
        {
          title: "Hip Fracture Bedside Exam & Log Roll Test",
          purpose: "急診髖部骨折外觀、Log roll 與神經血管快速檢查",
          url: yt("hip fracture physical exam log roll shortening external rotation"),
        },
        {
          title: "Measuring Posterior Tilt on Lateral Hip X-ray",
          purpose: "判讀 Cross-table Lateral 的 Posterior tilt angle 教學",
          url: yt("femoral neck fracture posterior tilt measurement lateral xray"),
        },
      ],
    },
    classifications: [
      {
        system: "Garden Classification（臨床核心：有無移位）",
        summary: "I: Incomplete / Valgus impacted｜II: Complete nondisplaced｜III: Complete partially displaced｜IV: Complete fully displaced",
        decisionCutoff: "重點二分法 Nondisplaced (I–II) vs Displaced (III–IV)；注意 I–II 若 Posterior tilt ≥ 20° 視為高失敗風險",
      },
      {
        system: "Anatomic Location & AO/OTA 31B",
        summary: "31B1 Subcapital｜31B2 Transcervical｜31B3 Basicervical（Basal neck）",
        decisionCutoff: "Basicervical（31B3）行為近轉子間骨折，應選 fixed-angle（SHS + anti-rotation screw 或 CMN），避免單打 3 支 cannulated screws",
      },
      {
        system: "Pauwels Classification（年輕人剪力評估）",
        summary: "I: < 30°｜II: 30–50°｜III: > 50°（骨折線與水平夾角）",
        decisionCutoff: "Pauwels III（> 50°）高垂直剪力 → 建議 fixed-angle（SHS / FNS）或加 medial buttress plate（單純 screws 失敗率高達 55%）",
      },
    ],
    ageOrContextPearls: {
      elderly: "高齡（≥ 60–65y）：目標 < 48 小時手術＋術後立即 WBAT。移位型首選 Cemented Hemiarthroplasty（WHiTE 5 降假體周圍骨折 0.5% vs 2.1%）；健康獨立行走、認知佳或合併 OA 者考慮 THA（須衡量 HEALTH trial 較高脫位率 4.7% vs 2.4%）。",
      youngOrHighEnergy: "年輕人（< 60y）：即使完全移位仍以保留自體股骨頭為主，儘速解剖復位（Lowell S-curve、Garden alignment index 160°–180°）＋強化固定（SHS/FNS＋抗旋轉釘或 medial buttress plate），避免 varus malreduction（失敗風險增 4 倍）。",
    },
    medicalAndEchoNote:
      "高齡股骨頸骨折必問慢性病（CAD/CHF/AF/AS/DM/ESRD）、抗凝血藥與受傷前活動力。若有心雜音（疑 AS）、失代償心衰或跌倒起因為 syncope 需評估術前心超（TTE）；但若臨床穩定無心臟紅旗，依 AAOS 指引勿為了常規心超延誤 48 小時手術。",
    visualAlgorithm: {
      diagramKind: "proximal_femur",
      headerTag: "AO 31B • Proximal Femur",
      aoCode: "AO/OTA 31B1–B3 • Garden / Pauwels",
      anatomicalCallouts: [
        "1. Shenton's line 連續性",
        "2. Subcapital vs Basal neck (31B3)",
        "3. Lat / CT 看 Posterior tilt ≥ 20°",
        "4. MFCA retinacular blood supply",
      ],
      entryStep: "Pelvis AP + Hip AP / Cross-table Lat（檢查 Shenton's line、骨折線位置）",
      imagingCheck: "分流判斷：是否移位（Garden I–II vs III–IV）？是否 Basicervical？有無 Posterior tilt ≥ 20°？",
      branches: [
        {
          condition: "Nondisplaced (Garden I–II) 且 Posterior tilt < 20°（非 Basal neck）",
          action: "保留股骨頭內固定",
          fixationOrPlan: "3 支 Inverted Triangle Cannulated Screws 或 SHS（若為 Basal neck 選 SHS + anti-rotation screw / CMN）",
          tone: "ok",
        },
        {
          condition: "Nondisplaced 但 Lat/CT 見 Posterior tilt ≥ 20°（高齡）",
          action: "高固定失敗風險（FAITH 22.4% 轉置換）",
          fixationOrPlan: "高齡者建議與 VS 討論直接行 Cemented Hemiarthroplasty",
          tone: "warn",
        },
        {
          condition: "Displaced (Garden III–IV) ＋ 年輕患者（< 60y）",
          action: "儘速解剖復位（驗 Pauwels 角度）",
          fixationOrPlan: "Fixed-angle（SHS/FNS + 抗旋轉釘），Pauwels III 考慮加 Medial Buttress Plate",
          tone: "primary",
        },
        {
          condition: "Displaced (Garden III–IV) ＋ 高齡患者（≥ 60–65y）",
          action: "目標 < 48 小時手術 + 術後 WBAT",
          fixationOrPlan: "多數選 Cemented Bipolar HA；高功能獨立行走 / 合併 OA 者考慮 THA",
          tone: "danger",
        },
      ],
      redFlagBanner: "紅旗提醒：AP 看似無移位一定要看 Lat/CT 排後倒 ≥ 20°；高能量排同側 femoral shaft fx；確認心雜音/syncope 與抗凝血藥",
    },
    references: {
      orthoNoteLabel: "OrthoNote｜股骨頸骨折整合筆記",
      orthoNoteSlug: "0.整合筆記/股骨頸骨折",
      aoSurgeryRef: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/proximal-femur",
      orthobullets: "https://www.orthobullets.com/trauma/1037/femoral-neck-fractures",
      radiopaedia: "https://radiopaedia.org/articles/femoral-neck-fracture",
    },
    reportTemplate: {
      defaultDxEn: "femoral neck fracture",
      classificationOptions: [
        "Garden I (valgus impacted)",
        "Garden II (nondisplaced, posterior tilt < 20°)",
        "Garden II (posterior tilt ≥ 20° on Lat/CT)",
        "Garden III",
        "Garden IV",
        "Basicervical (AO 31B3)",
        "Pauwels III",
      ],
      defaultPeLines: [
        "患側下肢輕度 shortening & external rotation，鼠蹊部壓痛，皮膚完整無 open wound",
        "鄰近關節（同側膝、骨盆）無明顯壓痛",
        "遠端 NV intact（DP/PT palpable，腳趾活動與感覺正常），compartment soft",
      ],
      extraPromptHints: [
        "是否為 basal neck？",
        "若 nondisplaced，Lat/CT 後倒（posterior tilt）幾度？",
        "受傷前行走能力（獨立走／助行器／臥床）？",
        "慢性病、抗凝血藥、是否需心超（心雜音/CHF/syncope）？",
      ],
    },
  },
  {
    id: "intertrochanteric",
    domain: "lower_extremity",
    domainLabel: "下肢與髖部骨折",
    titleZh: "股骨轉子間骨折",
    titleEn: "Intertrochanteric Femur Fracture",
    shortLabel: "Intertrochanteric Fx",
    aliases: [
      "intertrochanteric",
      "it fx",
      "trochanteric",
      "股骨轉子間",
      "轉子間骨折",
      "轉子下",
      "subtrochanteric",
      "31a",
      "evans",
      "reverse obliquity",
    ],
    urgency: "urgent",
    urgencyNote: "高齡囊外髖部骨折，隱性失血多（常掉 Hb 2–3 g/dL），目標 < 48 小時手術",
    adjacentJoints: [
      "同側膝關節（Knee）與股骨幹（Femoral shaft）",
      "骨盆與腰椎（老年跌倒合併傷）",
      "同側/對側上肢（手腕、肩部）",
    ],
    mustNotMiss: [
      "Lateral femoral wall 完整性（厚度 < 20.5 mm 屬不穩定，禁用單純 SHS）",
      "Reverse obliquity（AO 31A3）或 Subtrochanteric extension → 必用 Cephalomedullary Nail (CMN)",
      "囊外血腫大 → 追蹤 Hb/Hct（可能需備血）與術前水分電解質矯正",
    ],
    imaging: {
      standardViews: [
        "Pelvis AP + 患側 Hip AP & Cross-table Lateral",
        "若骨折線往遠端延伸，加照 Femur full-length（評估長釘 vs 短釘與股骨前弓）",
      ],
      specialViews: ["Traction internal rotation view（必要時釐清粉碎型態）"],
      keyFeatures: [
        "確認 Posteromedial cortex（lesser trochanter）是否粉碎？",
        "評估 Lateral wall thickness（< 20.5 mm 易術後外側壁崩塌）",
        "確認是否為 Reverse obliquity（骨折線由近端內側斜向遠端外側）或 Subtrochanteric extension",
        "確認有無同側 femoral neck 延伸",
      ],
      ctOrMriCriteria: [
        "X-ray 正常但高度懷疑轉子間骨折（Occult IT fx）→ MRI（或薄切 CT）確認是否為單純 greater trochanter fx 抑或延伸至轉子間",
        "嚴重粉碎不確定 lateral wall / 轉子下延伸範圍 → CT 輔助術前規劃",
      ],
    },
    physicalExam: {
      inspectionAndDeformity: [
        "顯著下肢 Shortening + External rotation（比囊內股骨頸骨折通常更明顯）、大轉子外側腫脹瘀青",
        "確認皮膚完整度與壓瘡",
      ],
      neurovascular: ["DP/PT pulse、遠端足趾 motor & sensation（Sciatic / Peroneal / Tibial n.）"],
      softTissueRedFlags: [
        "大腿明顯腫脹緊繃時注意血腫失血（查生命徵象、Hb、凝血功能）",
      ],
      specialTests: [
        "Gentle Log Roll Test 與大轉子局部壓痛",
        "確認鄰近關節與其他撞擊部位 ROM",
        "心肺聽診（排 AS murmur / 心衰）",
      ],
      youtubeLinks: [
        {
          title: "Intertrochanteric Fracture Exam & Classification",
          purpose: "轉子間骨折評估與穩定度判讀",
          url: yt("intertrochanteric femur fracture assessment classification orthopedic"),
        },
      ],
    },
    classifications: [
      {
        system: "AO/OTA 31A（2018 新版核心看 Lateral Wall）",
        summary: "31A1: 穩定型（lateral wall > 20.5 mm）｜31A2: 不穩定粉碎型（lateral wall ≤ 20.5 mm）｜31A3: Reverse obliquity / Transverse",
        decisionCutoff: "31A1 可選 SHS 或 CMN；31A2 / 31A3（不穩定、lateral wall 薄、reverse obliquity、subtrochanteric 延伸）首選 CMN，術中守住 TAD ≤ 25 mm",
      },
    ],
    ageOrContextPearls: {
      elderly: "幾乎皆為高齡骨鬆跌倒，重點在 48 小時內手術、積極術前補液/備血（隱性失血比股骨頸多）、確認抗凝血藥與心臟/心超風險，術後即早 WBAT。",
      youngOrHighEnergy: "年輕人罕見，多為高能量車禍/墜落，必依 ATLS 排多重外傷與同側股骨幹/膝傷。",
    },
    medicalAndEchoNote:
      "轉子間骨折隱性失血量大（術前/術後易貧血誘發心肌缺血），需確認 Hb、抗凝血藥（Warfarin INR / DOAC / Plavix）與心肺共病；若有心雜音（疑 AS）、CHF 惡化或 syncope 跌倒再安排心超，穩定者勿延誤 48h 手術。",
    visualAlgorithm: {
      diagramKind: "intertrochanteric",
      headerTag: "AO 31A • Trochanteric Region",
      aoCode: "AO/OTA 31A1–A3",
      anatomicalCallouts: [
        "1. Lateral wall 厚度 (> 20.5 mm?)",
        "2. Posteromedial / Lesser trochanter 粉碎",
        "3. Reverse obliquity (31A3)",
        "4. 術中目標 TAD ≤ 25 mm",
      ],
      entryStep: "Pelvis AP + Hip AP / Cross-table Lat（評估 Lateral wall 與骨折線走向）",
      imagingCheck: "穩定度分流：Lateral wall 完整 (> 20.5 mm)？有無 Reverse obliquity / Subtrochanteric 延伸？",
      branches: [
        {
          condition: "31A1 穩定型（2-part，Lateral wall > 20.5 mm 完整）",
          action: "閉鎖復位＋內固定",
          fixationOrPlan: "Sliding Hip Screw (SHS/DHS) 或 Short CMN（均具良好實證）",
          tone: "ok",
        },
        {
          condition: "31A2 不穩定粉碎型（Posteromedial 粉碎 / Lateral wall ≤ 20.5 mm）",
          action: "防外側壁崩塌與過度滑移",
          fixationOrPlan: "Cephalomedullary Nail (CMN / PFNA / Gamma nail)，守住 TAD ≤ 25 mm",
          tone: "warn",
        },
        {
          condition: "31A3 Reverse Obliquity 或合併 Subtrochanteric 延伸",
          action: "高內翻與內移剪力，禁用 SHS",
          fixationOrPlan: "Long Cephalomedullary Nail（必要時小切口 clamp 復位防 varus）",
          tone: "danger",
        },
      ],
      redFlagBanner: "紅旗提醒：隱性失血多記得備血驗 Hb；31A3 Reverse obliquity 切忌用 SHS；高齡評估抗凝血與心超紅旗",
    },
    references: {
      orthoNoteLabel: "OrthoNote｜股骨轉子間骨折整合筆記",
      orthoNoteSlug: "0.整合筆記/股骨轉子間骨折",
      aoSurgeryRef: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/proximal-femur",
      orthobullets: "https://www.orthobullets.com/trauma/1038/intertrochanteric-fractures",
      radiopaedia: "https://radiopaedia.org/articles/intertrochanteric-fracture",
    },
    reportTemplate: {
      defaultDxEn: "intertrochanteric femur fracture",
      classificationOptions: [
        "AO 31A1 (stable)",
        "AO 31A2 (unstable / comminuted)",
        "AO 31A3 (reverse obliquity)",
        "with subtrochanteric extension",
      ],
      defaultPeLines: [
        "患側下肢 shortening & external rotation，大轉子腫脹壓痛，皮膚完整",
        "鄰近膝關節與骨盆無明顯壓痛",
        "遠端 NV intact（DP/PT palpable），compartment soft",
      ],
      extraPromptHints: [
        "Lateral wall 是否完整？有無 subtrochanteric 延伸？",
        "目前 Hb 與抗凝血用藥？是否需備血？",
        "有無心雜音/CHF/syncope 需評估心超？",
      ],
    },
  },
  {
    id: "femoral-shaft",
    domain: "lower_extremity",
    domainLabel: "下肢與髖部骨折",
    titleZh: "成人股骨幹骨折",
    titleEn: "Adult Femoral Shaft Fracture",
    shortLabel: "Femoral Shaft Fx",
    aliases: [
      "femoral shaft",
      "femur shaft",
      "股骨幹",
      "股骨幹骨折",
      "大腿骨骨折",
      "diaphyseal femur",
      "winquist",
      "32a",
      "32b",
      "32c",
    ],
    urgency: "emergent",
    urgencyNote: "股骨幹出血量大（大腿可藏血 1–1.5L）、警惕 Fat embolism 與同側 Femoral neck fx 漏診（低能量骨折需排 AFF／病理性骨折）",
    adjacentJoints: [
      "同側髖關節（Hip）— 絕對必照！同側 femoral neck fx 合併率 1–9% 且極易漏診",
      "同側膝關節（Knee）— 術後麻醉下仍需測韌帶（ACL/PCL/PLC 合併傷可達 20–30%）",
    ],
    mustNotMiss: [
      "同側 Ipsilateral Femoral Neck Fracture（1–9%，多為垂直無移位，必看 Pelvis AP + Dedicated hip views / CT）",
      "低血容積休克與 Fat Embolism Syndrome（查 SpO2、意識、皮膚出血點）",
      "雙側股骨幹骨折 / 多重外傷 → Damage Control Orthopaedics（暫時 Ex-fix vs Early Total Care）",
      "老人低能量橫斷＋外側皮質增厚（beaking）→ 警惕 Bisphosphonate 相關 Atypical Femur Fracture（記得照對側股骨！）",
    ],
    imaging: {
      standardViews: [
        "Femur full-length AP + Lateral（必須包含完整 Hip 與 Knee 兩關節）",
        "Dedicated Pelvis AP + 患側 Hip AP / Internal rotation view（專門排除同側股骨頸骨折！）",
        "Knee AP + Lateral",
      ],
      specialViews: ["懷疑 Atypical femur fx（長期吃骨鬆藥）→ 必照對側 Femur X-ray"],
      keyFeatures: [
        "先盯著同側股骨頸看（是否有一條細微垂直裂痕？）",
        "判斷骨折型態（AO 32A 簡單 / 32B 楔形 / 32C 複雜粉碎）與有無延伸至轉子下或髁上",
        "低能量橫斷合併外側皮質 beak → 疑似 Atypical femur fx",
      ],
      ctOrMriCriteria: [
        "高能量股骨幹骨折強烈建議做 **Fine-cut Pelvis/Hip CT（2 mm 切面）** 排除無移位同側股骨頸骨折",
        "懷疑股動脈損傷（脈搏減弱/膨大血腫）→ 緊急 CTA",
      ],
    },
    physicalExam: {
      inspectionAndDeformity: [
        "大腿明顯腫脹、縮短變形；確認是否為 Open fracture（Gustilo-Anderson 分級）",
        "評估生命徵象（BP/HR/SpO2）與意識狀態",
      ],
      neurovascular: [
        "DP/PT pulse（必要時測 ABI）與毛細血管充盈",
        "Sciatic / Common peroneal / Tibial nerve motor & sensation",
      ],
      softTissueRedFlags: [
        "大腿張力過高警惕 Thigh compartment syndrome",
        "雙側股骨骨折或合併胸腹部外傷留意 Lactate / Base deficit（決定 ETC vs DCO）",
      ],
      specialTests: [
        "急診先上 Traction splint / Skin traction 或考慮 Skeletal traction（減少出血與疼痛）",
        "檢查膝部有無積液或明顯不穩（待固定後再完整測韌帶）",
      ],
      youtubeLinks: [
        {
          title: "Femoral Shaft Fracture & Traction Splint Exam",
          purpose: "股骨幹骨折急診評估與牽引固定示範",
          url: yt("femoral shaft fracture traction splint orthopedic exam"),
        },
      ],
    },
    classifications: [
      {
        system: "AO/OTA 32 & Winquist-Hansen",
        summary: "32A 簡單（螺旋/斜/橫）｜32B 楔形碎片｜32C 複雜多段粉碎",
        decisionCutoff: "標準治療為 Reamed statically locked IMN；若合併同側股骨頸骨折須改為優先解剖固定股骨頸＋逆行髓內釘或重建釘",
      },
    ],
    ageOrContextPearls: {
      youngOrHighEnergy: "高能量首重 ATLS 復甦＋排除同側股骨頸骨折（1–9%）＋Lactate 評估 ETC vs DCO。",
      elderly: "低能量橫斷骨折務必問有無長期使用 Bisphosphonates / Denosumab（Atypical femur fx）並照對側股骨；合併慢性病需評心超/抗凝血。",
    },
    medicalAndEchoNote:
      "注意失血與 Hb、Lactate、凝血功能；若為高齡低能量或 Atypical femur fx 需補問骨鬆用藥史、慢性病、抗凝血與心超需求。",
    visualAlgorithm: {
      diagramKind: "femoral_shaft",
      headerTag: "AO 32 • Femoral Diaphysis",
      aoCode: "AO/OTA 32A–C",
      anatomicalCallouts: [
        "1. 必排同側 Femoral neck fx (1–9%)",
        "2. 評估失血 / Lactate / 多重外傷",
        "3. 低能量橫斷＋Beaking → 查對側 (AFF)",
        "4. 膝韌帶損傷合併率高",
      ],
      entryStep: "ATLS 復甦 + Femur Full-length + Dedicated Hip Views / Fine-cut Hip CT",
      imagingCheck: "三大關鍵分流：生理穩定？有無合併同側股骨頸骨折？是否開放性？",
      branches: [
        {
          condition: "生理穩定、孤立性閉鎖股骨幹骨折",
          action: "24 小時內早期固定（Early Total Care）",
          fixationOrPlan: "Antegrade / Retrograde Reamed Statically Locked IMN（防旋轉不良）",
          tone: "ok",
        },
        {
          condition: "合併同側 Femoral Neck Fracture（1–9%）",
          action: "優先保護股骨頭血供！",
          fixationOrPlan: "先解剖固定 Femoral neck（Screws/SHS）＋ Retrograde IMN（或 Reconstruction nail）",
          tone: "warn",
        },
        {
          condition: "多重外傷生理不穩（Borderline / In Extremis，Lactate 高）",
          action: "Damage Control Orthopaedics (DCO)",
          fixationOrPlan: "暫時 External Fixation 穩定骨折，待復甦穩定後（約 5–14 天）轉 IMN",
          tone: "danger",
        },
      ],
      redFlagBanner: "紅旗提醒：沒照過 Hip X-ray / Fine-cut CT 別直接說只有股骨幹斷！注意失血與 Fat embolism",
    },
    references: {
      orthoNoteLabel: "OrthoNote｜成人股骨幹骨折整合筆記",
      orthoNoteSlug: "0.整合筆記/成人股骨幹骨折",
      aoSurgeryRef: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/femoral-shaft",
      orthobullets: "https://www.orthobullets.com/trauma/1040/femoral-shaft-fractures",
      radiopaedia: "https://radiopaedia.org/articles/femoral-shaft-fracture",
    },
    reportTemplate: {
      defaultDxEn: "femoral shaft fracture",
      classificationOptions: ["AO 32A (simple)", "AO 32B (wedge)", "AO 32C (complex)", "Atypical femur fracture"],
      defaultPeLines: [
        "大腿明顯腫脹變形，皮膚完整無 open wound",
        "已確認同側 hip 影像無合併 femoral neck fx（或待 CT 確認）",
        "遠端 NV intact（DP/PT palpable，腳趾活動與感覺正常），compartment soft",
      ],
      extraPromptHints: [
        "是否已做 Hip CT 排除同側 femoral neck fx？",
        "目前 Hb / Lactate / 生命徵象穩定度？",
        "已上 skin traction 或 splint？",
      ],
    },
  },
  {
    id: "tibial-plateau",
    domain: "lower_extremity",
    domainLabel: "下肢與髖部骨折",
    titleZh: "脛骨平台骨折",
    titleEn: "Tibial Plateau Fracture",
    shortLabel: "Tibial Plateau Fx",
    aliases: [
      "tibial plateau",
      "tibia plateau",
      "schatzker",
      "脛骨平台",
      "脛骨平台骨折",
      "近端脛骨",
      "proximal tibia",
      "41b",
      "41c",
    ],
    urgency: "emergent",
    urgencyNote: "高能量 Schatzker IV–VI（尤其內側脫位型）高度危險：Compartment syndrome 與 Popliteal artery injury！",
    adjacentJoints: [
      "同側踝關節與全脛腓骨（確認有無延伸至骨幹或合併踝傷）",
      "同側髖與股骨（儀表板撞擊需查髖關節後脫位）",
    ],
    mustNotMiss: [
      "Acute Compartment Syndrome（小腿四個腔室張力、被動伸展腳趾劇痛）",
      "Schatzker IV（Medial plateau）其實屬於「膝關節脫位等價傷」→ 必測 ABI 排 Popliteal artery injury 與 Peroneal nerve！",
      "軟組織起水泡（fracture blisters）/ 嚴重腫脹 → 切忌硬開 ORIF，應採 Span-Scan-Plan（跨膝外固定分期手術）",
      "Posteromedial coronal shear fragment（X-ray 易漏看，CT 才能看清）",
    ],
    imaging: {
      standardViews: [
        "Knee AP + Cross-table Lateral（注意有無 Lipohemarthrosis fat-fluid level！）",
        "Tibia/Fibula full-length AP + Lat",
      ],
      specialViews: ["10°–15° Caudal tilt plateau view（更準確呈現關節面塌陷深度）"],
      keyFeatures: [
        "關節面塌陷深度（Articular depression）與平台變寬（Condylar widening）",
        "Cross-table Lateral 出現 Lipohemarthrosis 幾乎確定有隱匿性關節內骨折",
        "Schatzker IV（medial）/ V / VI 評估有無膝關節半脫位或幹骺端分離（metaphyseal-diaphyseal dissociation）",
      ],
      ctOrMriCriteria: [
        "幾乎所有移位或懷疑關節面受累之 Tibial plateau fx **一律建議做 CT（含 3D 重組）**，依三柱理論（外側/內側/後柱）規劃切口與鋼板",
        "高能量嚴重縮短移位者：建議先「跨膝外固定牽開（Span）」再做「CT（Scan）」更能看清骨塊分布",
        "ABI < 0.9 或脈搏不對稱 → 立即 CTA",
      ],
    },
    physicalExam: {
      inspectionAndDeformity: [
        "膝關節明顯 hemarthrosis、內/外翻變形",
        "仔細記錄軟組織狀態：腫脹程度、有無 fracture blisters（清澈 vs 血泡）、皮膚皺摺（wrinkle sign）",
      ],
      neurovascular: [
        "DP/PT pulse 並與對側比對；Schatzker IV/V/VI 建議直接測 **ABI**（< 0.9 立即 CTA）",
        "Common peroneal nerve（ankle/great toe dorsiflexion + 第一趾縫感覺）",
      ],
      softTissueRedFlags: [
        "連續追蹤小腿 Compartment（anterior/lateral/posterior 是否緊繃、pain out of proportion、passive toe stretch pain）",
      ],
      specialTests: [
        "切勿在急診暴力做 Varus/Valgus stress test 造成二次位移或神經血管拉傷",
        "記錄足趾主動背屈/蹠屈與小腿張力基準值（供後續交班追蹤）",
      ],
      youtubeLinks: [
        {
          title: "Lower Leg Compartment Syndrome & Peroneal Nerve Exam",
          purpose: "小腿腔室症候群臨床評估與腓神經檢查",
          url: yt("lower leg compartment syndrome physical exam peroneal nerve orthopedic"),
        },
        {
          title: "How to Measure ABI in Lower Extremity Trauma",
          purpose: "急診床邊測量 ABI 排除膕動脈損傷",
          url: yt("ankle brachial index ABI knee dislocation trauma exam"),
        },
      ],
    },
    classifications: [
      {
        system: "Schatzker Classification（I–VI）",
        summary: "I: 外側劈裂｜II: 外側劈裂+塌陷（最常見）｜III: 純外側中央塌陷｜IV: 內側平台（高危！）｜V: 雙側平台｜VI: 延伸至幹骺端分離",
        decisionCutoff: "手術指標：關節面塌陷/階差 > 2–3 mm、平台變寬 > 5 mm、內/外翻不穩 > 10°、所有 Schatzker IV–VI 或開放性骨折",
      },
      {
        system: "Luo Three-Column Concept（CT 軸切面）",
        summary: "將平台分 Lateral / Medial / Posterior 三柱，後內冠狀骨片需獨立後內側 buttress plate 支撐",
        decisionCutoff: "決定體位與手術入路（前外側 vs 後內側雙鋼板）",
      },
    ],
    ageOrContextPearls: {
      elderly: "骨鬆患者低能量易見 Schatzker II/III 嚴重塌陷，注意軟組織脆弱、糖尿病/周邊血管（PAD）與心肺共病；極度粉碎合併重度 OA 可與 VS 討論急性 TKA 可能性。",
      youngOrHighEnergy: "高能量（機車車禍）首重軟組織保護與排除 compartment syndrome / 血管傷，嚴格執行 Span-Scan-Plan。",
    },
    medicalAndEchoNote:
      "確認有無 DM（傷口感染高危）、PAD（必確認足部循環）、抽菸史、抗凝血藥與心肺共病；若為高齡或有心雜音/CHF 評估術前心超。",
    visualAlgorithm: {
      diagramKind: "tibial_plateau",
      headerTag: "AO 41B/C • Schatzker I–VI",
      aoCode: "AO/OTA 41B–C • Three-Column",
      anatomicalCallouts: [
        "1. Cross-table Lat 看 Lipohemarthrosis",
        "2. Schatzker IV = 膝脫位等價傷 → 測 ABI!",
        "3. CT 三柱理論必查後內冠狀骨片",
        "4. 高能量軟組織腫 → Span-Scan-Plan",
      ],
      entryStep: "Knee AP / Cross-table Lat + 全脛腓 X-ray + 血管(ABI)/神經/Compartment 評估",
      imagingCheck: "關節面塌陷 > 2–3 mm 或不穩？高能量軟組織是否腫脹起泡？",
      branches: [
        {
          condition: "無移位／穩定（塌陷 < 2 mm、無不穩、Schatzker I–III 輕微）",
          action: "保守治療",
          fixationOrPlan: "Hinged knee brace、早期 ROM、NWB 6–8 週＋密切追蹤 X-ray 防次發塌陷",
          tone: "ok",
        },
        {
          condition: "低能量移位、軟組織良好（Schatzker I–III）",
          action: "CT 規劃後直接內固定",
          fixationOrPlan: "Anterolateral ORIF（Rafting locking plate + 補骨填充塌陷空腔）",
          tone: "primary",
        },
        {
          condition: "高能量 Schatzker IV–VI / 嚴重腫脹或水泡",
          action: "Span → Scan → Plan（保護軟組織！）",
          fixationOrPlan: "先跨膝 External Fixator 牽開 → 補 CT → 待 7–14 天出現 wrinkle sign 後行雙切口/雙鋼板 ORIF",
          tone: "danger",
        },
      ],
      redFlagBanner: "紅旗提醒：Schatzker IV 必測 ABI 排血管傷！隨時警惕小腿 Compartment syndrome，腫脹水泡切忌急開 ORIF",
    },
    references: {
      orthoNoteLabel: "OrthoNote｜脛骨平台骨折整合筆記",
      orthoNoteSlug: "0.整合筆記/脛骨平台骨折",
      aoSurgeryRef: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/proximal-tibia",
      orthobullets: "https://www.orthobullets.com/trauma/1045/tibial-plateau-fractures",
      radiopaedia: "https://radiopaedia.org/articles/tibial-plateau-fracture",
    },
    reportTemplate: {
      defaultDxEn: "tibial plateau fracture",
      classificationOptions: [
        "Schatzker I",
        "Schatzker II",
        "Schatzker III",
        "Schatzker IV (medial - high vascular risk)",
        "Schatzker V (bicondylar)",
        "Schatzker VI (metaphyseal-diaphyseal dissociation)",
      ],
      defaultPeLines: [
        "膝關節明顯 hemarthrosis，皮膚完整無 blister（或已出現清澈/血性水泡）",
        "小腿四腔室 soft，被動伸展腳趾無劇痛",
        "DP/PT palpable（ABI > 0.9），Common peroneal nerve 正常（腳趾背屈與感覺正常）",
      ],
      extraPromptHints: [
        "Schatzker 分型與 CT 是否已安排？",
        "軟組織腫脹程度、有無 blisters？",
        "若 Schatzker IV–VI：是否已測 ABI 與評估跨膝外固定需求？",
      ],
    },
  },
  {
    id: "ankle-fracture",
    domain: "lower_extremity",
    domainLabel: "下肢與髖部骨折",
    titleZh: "成人踝關節骨折",
    titleEn: "Adult Ankle Fracture",
    shortLabel: "Ankle Fx",
    aliases: [
      "ankle",
      "malleolus",
      "bimalleolar",
      "trimalleolar",
      "weber",
      "lauge-hansen",
      "maisonneuve",
      "踝骨折",
      "腳踝骨折",
      "內踝",
      "外踝",
      "三踝骨折",
      "44a",
      "44b",
      "44c",
    ],
    urgency: "urgent",
    urgencyNote: "若合併踝關節脫位（Fracture-dislocation）→ 屬皮膚威脅急症！必須於 ER 立即復位打石膏護皮！",
    adjacentJoints: [
      "近端腓骨與膝外側（Proximal fibula）— 必壓！沒壓近端腓骨會漏掉 Maisonneuve fracture！",
      "中足與第五蹠骨基部（Base of 5th MT / Lisfranc）— 扭傷常合併斷裂",
    ],
    mustNotMiss: [
      "Ankle fracture-dislocation 造成內側皮膚 tenting/發白 → **不等 CT、不等主治，立即鎮靜復位＋U-splint！**",
      "孤立性內側壓痛或 Medial clear space 變寬但踝部無腓骨骨折 → 必照全脛腓排 **Maisonneuve fx**",
      "看起來像單純外踝（SER II）卻其實是 **SER IV（合併 Deltoid ligament 斷裂）** → 需做 Gravity stress view 區分穩定度",
      "糖尿病神經病變（DM neuropathy）患者之踝骨折 → 癒合慢、感染與 Charcot 風險極高（常需強化固定或 TTC nail）",
    ],
    imaging: {
      standardViews: ["Ankle AP + Mortise view（內轉 15°–20°）+ True Lateral"],
      specialViews: [
        "孤立性外踝骨折（Weber B）懷疑不穩定 → **Gravity stress view** 或站立 Weight-bearing AP（看 Medial clear space 是否 ≥ 4–5 mm）",
        "懷疑 Maisonneuve / 高位腓骨骨折 → Full-length Tibia/Fibula AP + Lat",
      ],
      keyFeatures: [
        "Mortise view 檢核：Medial clear space（正常 ≤ 4 mm 且應約等於 superior clear space）、Tibiofibular clear space（< 6 mm）、Tibiofibular overlap（> 1 mm on Mortise / > 6 mm on AP）",
        "Lateral view 檢核：Talar subluxation（距骨有無往後脫位？）與 **Posterior malleolus** 碎片大小/關節面受累",
        "復位後必重照 X-ray 確認 Tibiotalar joint 是否同心復位（concentric reduction）",
      ],
      ctOrMriCriteria: [
        "合併 **Posterior malleolus fracture**、懷疑 Chaput / Wagstaffe 撕脫骨片、關節內游離體或 Pilon 變異型 → **強烈建議做 CT**（決定後踝需不需要獨立後外側入路固定）",
        "單純 Weber A/B 無後踝受累通常不需 CT",
      ],
    },
    physicalExam: {
      inspectionAndDeformity: [
        "評估有無明顯畸形脫位、內側皮膚是否 **tenting / blanching**（發白缺血需立刻復位！）",
        "記錄軟組織腫脹、水泡（blister）與有無開放性傷口",
      ],
      neurovascular: ["DP/PT pulse（復位前與復位後都要記錄！）、足底感覺（Tibial n.）與足背感覺"],
      softTissueRedFlags: [
        "皮膚 tenting 超過數小時即可能壞死潰瘍；嚴重腫脹起血泡需延遲手術至 wrinkle sign 出現",
      ],
      specialTests: [
        "觸診 **Proximal fibula**（排 Maisonneuve）、Medial malleolus / Deltoid region（內側壓痛＋瘀青提示 SER IV）",
        "Squeeze test（壓迫中段小腿誘發下脛腓痛）與 External rotation test（若懷疑 syndesmosis 傷）",
        "DM 病患必查足部保護性感覺（是否合併周邊神經病變）",
      ],
      youtubeLinks: [
        {
          title: "Ankle Fracture Reduction & Splinting Technique",
          purpose: "急診踝關節骨折脫位立即復位與 U-splint 固定技巧",
          url: yt("ankle fracture dislocation closed reduction splinting emergency"),
        },
        {
          title: "Syndesmosis Squeeze Test & Maisonneuve Exam",
          purpose: "下脛腓聯合擠壓測試與近端腓骨觸診示範",
          url: yt("ankle syndesmosis squeeze test maisonneuve physical exam"),
        },
      ],
    },
    classifications: [
      {
        system: "Danis-Weber（依腓骨骨折相對於 Syndesmosis 高度）",
        summary: "A: 下脛腓以下｜B: 下脛腓水平（最常見）｜C: 下脛腓以上（含 Maisonneuve，幾乎必傷 Syndesmosis）",
        decisionCutoff: "Weber B 看內側穩定度（MCS ≥ 4 mm 需手術）；Weber C / 雙踝 / 三踝多需手術＋術中測 syndesmosis 穩定度",
      },
      {
        system: "Lauge-Hansen（依足部姿勢＋外力方向）",
        summary: "SER（最常見 80%：II 穩定 vs IV 不穩定）、PER、SAD、PAB",
        decisionCutoff: "SER II（孤立外踝、內側完整）可保守；SER IV（Bimalleolar 或外踝+Deltoid 斷）須手術",
      },
    ],
    ageOrContextPearls: {
      elderly: "高齡骨鬆或合併 DM 神經病變/軟組織極差者，術後傷口裂開與鋼板鬆脫率高，部分嚴重不穩老人可與 VS 討論改用 **TTC Nail**（Retrograde tibiotalocalcaneal nail）。",
      general: "若已脫位務必先做 **Closed reduction + Well-padded U-splint & posterior slab** 並重照 X-ray 確認復位，再談後續手術時機。",
    },
    medicalAndEchoNote:
      "踝骨折特別重視 **DM（驗 HbA1c 與周邊神經病變）**、抽菸、周邊動脈疾病（PAD / 脈搏）與靜脈鬱積皮膚狀況；高齡或合併心臟病史依紅旗評估心超。",
    visualAlgorithm: {
      diagramKind: "ankle",
      headerTag: "AO 44 • Malleolar Segment",
      aoCode: "AO/OTA 44A–C • Weber / Lauge-Hansen",
      anatomicalCallouts: [
        "1. 脫位/皮膚 tenting → 立即復位!",
        "2. 壓近端腓骨排 Maisonneuve",
        "3. Mortise 量 Medial clear space ≥ 4mm?",
        "4. 後踝骨折 → 補 CT 規劃",
      ],
      entryStep: "評估皮膚有無脫位 Tenting → Ankle AP / Mortise / Lat + 觸診近端腓骨",
      imagingCheck: "先確認脫位是否已復位；再看單踝穩定度（MCS / Gravity stress）與有無雙踝/三踝/後踝",
      branches: [
        {
          condition: "合併脫位 / 皮膚發白 Tenting",
          action: "急診第一優先！",
          fixationOrPlan: "立即鎮靜 Closed Reduction + U-splint → 重照 X-ray 確認同心復位 → 再評估 CT 與開刀",
          tone: "danger",
        },
        {
          condition: "孤立外踝（Weber B / SER II）且 Gravity stress 正常（MCS < 4 mm）",
          action: "穩定型，保守治療",
          fixationOrPlan: "CAM boot / Short leg cast，可依耐受 WBAT，1–2 週回診追 X-ray",
          tone: "ok",
        },
        {
          condition: "不穩定（SER IV / 雙踝 / 三踝 / Weber C / Maisonneuve）",
          action: "有後踝先做 CT；待軟組織消腫（wrinkle sign）",
          fixationOrPlan: "ORIF（外踝+內踝/後踝固定＋術中 Cotton/ER test 測 Syndesmosis；嚴重骨鬆 DM 老人可考慮 TTC nail）",
          tone: "primary",
        },
      ],
      redFlagBanner: "紅旗提醒：骨折脫位皮膚發白立刻復位！必壓近端腓骨排 Maisonneuve；DM 必記錄神經病變與足背脈搏",
    },
    references: {
      orthoNoteLabel: "OrthoNote｜成人踝部骨折整合筆記",
      orthoNoteSlug: "0.整合筆記/成人踝部骨折",
      aoSurgeryRef: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/malleoli",
      orthobullets: "https://www.orthobullets.com/trauma/1047/ankle-fractures",
      radiopaedia: "https://radiopaedia.org/articles/ankle-fractures",
    },
    reportTemplate: {
      defaultDxEn: "ankle fracture",
      classificationOptions: [
        "Weber A",
        "Weber B (SER II - stable)",
        "Weber B (SER IV - bimalleolar equivalent)",
        "Bimalleolar fx",
        "Trimalleolar fx",
        "Weber C / Maisonneuve fx",
        "Ankle fracture-dislocation (reduced in ER)",
      ],
      defaultPeLines: [
        "踝部腫脹，皮膚完整無 tenting / blister（若有脫位註明已於 ER 復位＋U-splint）",
        "近端腓骨無壓痛（排除 Maisonneuve）",
        "遠端 DP/PT palpable，足趾活動與感覺正常",
      ],
      extraPromptHints: [
        "是否合併脫位？已在 ER 復位並確認復位後 X-ray？",
        "Medial clear space 與有無 Posterior malleolus（是否已排 CT）？",
        "有無 DM / 神經病變 / 抽菸 / 皮膚水泡？",
      ],
    },
  },
  {
    id: "pilon-calcaneus",
    domain: "lower_extremity",
    domainLabel: "下肢與髖部骨折",
    titleZh: "脛骨 Pilon 與跟骨骨折",
    titleEn: "Tibial Pilon & Calcaneus Fracture",
    shortLabel: "Pilon / Calcaneus Fx",
    aliases: [
      "pilon",
      "plafond",
      "calcaneus",
      "calcaneal",
      "跟骨",
      "跟骨骨折",
      "脛骨pilon",
      "高處墜落",
      "tongue type",
      "sanders",
      "bohler",
      "talus",
      "距骨",
    ],
    urgency: "emergent",
    urgencyNote: "**Tongue-type calcaneus 壓迫後方皮膚屬立即急症**；Pilon 軟組織極度脆弱需分期外固定（若屬高處墜落／軸向受力，務必加排胸腰椎與對側跟骨）",
    adjacentJoints: [
      "胸腰椎（Thoracolumbar spine，特別是 T12–L2）— 若為高處墜落／軸向受力必查腰背壓痛（合併率 10–15%）",
      "對側跟骨（高能量軸向受力雙側可達 10%）與同側膝／髖／骨盆（低能量滑倒／扭傷另排前突骨折 Anterior process fx 與第五蹠骨基底）",
    ],
    mustNotMiss: [
      "**Tongue-type calcaneus fracture** 造成阿基里斯腱後方皮膚發白壓迫（skin blanching）→ **緊急手術減壓/撬撥復位防皮膚全層壞死！**",
      "若為高處墜落／軸向受力：合併 **Thoracolumbar burst / compression fracture（L1 最常見）** 與對側跟骨骨折",
      "足部 **Foot Compartment Syndrome**（嚴重張力、足趾被動背屈劇痛）",
      "Pilon 骨折在軟組織水腫起泡時急開 ORIF → 傷口壞死感染災難（須採跨踝 Ex-fix 分期）",
    ],
    imaging: {
      standardViews: [
        "Pilon：Ankle AP + Mortise + Lateral + Full-length Tibia/Fibula",
        "Calcaneus：Foot Lateral + **Harris Axial view** + Foot AP/Oblique",
      ],
      specialViews: [
        "Broden view（觀察 posterior facet，現多由 CT 取代）",
        "若屬高處墜落／軸向受力且有背痛 → 補照 Thoracolumbar Spine X-ray / CT",
      ],
      keyFeatures: [
        "Calcaneus Lateral：量 **Böhler's angle**（正常 20°–40°，變小代表 posterior facet 塌陷）與 **Critical angle of Gissane**（正常 120°–145°）；辨識是否為 **Tongue-type**（後方骨塊往上翹頂皮膚！）",
        "Pilon：看遠端脛骨關節面（plafond）爆裂粉碎程度、Chaput / Volkmann / Medial 骨塊與距骨縮短嵌入",
      ],
      ctOrMriCriteria: [
        "**幾乎所有 Pilon 與關節內 Calcaneus 骨折一律必做 CT**（Calcaneus 依 **Sanders classification** 看 posterior facet 斷裂線；Pilon 建議跨踝外固定牽開後做 CT 更清楚）",
      ],
    },
    physicalExam: {
      inspectionAndDeformity: [
        "**第一眼檢查跟骨後方阿基里斯腱處皮膚有無發白/張力（Tongue-type 急症！）**",
        "檢查足跟變寬變扁、足底瘀青（Mondor sign）、踝部水泡與有無 wrinkle sign",
      ],
      neurovascular: ["DP/PT pulse、足底感覺（Tibial n.）與足趾毛細血管充盈"],
      softTissueRedFlags: [
        "足部與小腿 Compartment 軟硬度（Calcaneus 合併 foot compartment syndrome 可達 10%）",
        "Pilon 軟組織為最強併發症預測因子（OR 3.63），詳細記錄腫脹與水泡位置",
      ],
      specialTests: [
        "若為高處墜落／軸向受力：Log-roll 觸診 **胸腰椎棘突** 排除合併脊椎壓迫性骨折",
        "依受傷機轉檢查對側足跟與同側踝／膝／髖（低能量扭傷滑倒確認有無 Anterior process 壓痛）",
      ],
      youtubeLinks: [
        {
          title: "Calcaneus Fracture Bohler Angle & Tongue-Type Red Flag",
          purpose: "跟骨骨折影像判讀與 Tongue-type 皮膚威脅辨識",
          url: yt("calcaneus fracture bohler angle tongue type orthopedic exam"),
        },
      ],
    },
    classifications: [
      {
        system: "Calcaneus: Essex-Lopresti & Sanders (CT)",
        summary: "Essex-Lopresti：Joint depression vs Tongue-type（皮膚威脅！）｜Sanders（CT 冠狀面 posterior facet）：I 無移位、II 2-part、III 3-part、IV 粉碎",
        decisionCutoff: "Tongue-type 頂皮立即急診減壓復位；Sanders II/III 待消腫後以 Sinus tarsi 微創或 Extensile lateral ORIF；Sanders IV 考慮 primary subtalar fusion",
      },
      {
        system: "Pilon: AO/OTA 43B–C & Rüedi-Allgöwer",
        summary: "43B 部分關節面｜43C 完全關節面粉碎（C3 最嚴重）",
        decisionCutoff: "高能量 Pilon 採兩階段 Span-Scan-Plan：先跨踝 Ex-fix 恢復長度護軟組織，待 10–14 天 wrinkle sign 出現再行 ORIF",
      },
    ],
    ageOrContextPearls: {
      general: "抽菸與糖尿病在 Calcaneus（特別是 Extensile lateral approach）與 Pilon 的傷口壞死風險極高，會診時**必問抽菸包數、DM 與周邊血管**！",
    },
    medicalAndEchoNote:
      "抽菸與 DM 是 Pilon / Calcaneus 決定「保守 vs 微創 sinus tarsi vs 外固定」的核心變數；高齡或有心肺慢性病依心超紅旗評估。",
    visualAlgorithm: {
      diagramKind: "pilon_calcaneus",
      headerTag: "AO 43 / 82 • Axial Load Trauma",
      aoCode: "AO/OTA 43B–C • Sanders I–IV",
      anatomicalCallouts: [
        "1. 高處墜落必查胸腰椎 L1 + 對側跟骨",
        "2. Tongue-type 頂後方皮膚 = 緊急開刀!",
        "3. Böhler angle (< 20°) + CT Sanders",
        "4. Pilon 腫脹水泡 → 先跨踝 Ex-fix",
      ],
      entryStep: "檢查後方皮膚有無發白頂壓 + 觸診胸腰椎 + Ankle/Calcaneus X-ray",
      imagingCheck: "是否 Tongue-type 皮膚威脅？Pilon 軟組織是否腫脹？CT 分型為何？",
      branches: [
        {
          condition: "Calcaneus Tongue-type 合併後方皮膚發白壓迫",
          action: "骨科急症！防全層皮膚壞死",
          fixationOrPlan: "立即進刀房緊急復位減壓（Percutaneous reduction + Screws）",
          tone: "danger",
        },
        {
          condition: "高能量 Tibial Pilon（43C）合併嚴重軟組織腫脹",
          action: "兩階段 Span → Scan → Plan",
          fixationOrPlan: "先跨踝 External Fixator → 做 CT → 10–14 天待 wrinkle sign 後確定性 ORIF",
          tone: "warn",
        },
        {
          condition: "關節內移位 Calcaneus（Sanders II–III）無皮膚威脅",
          action: "補 CT、冰敷抬高待消腫",
          fixationOrPlan: "首選微創 Sinus Tarsi Approach ORIF（大幅降傷口併發症；重度抽菸/DM 慎選保守或微創）",
          tone: "primary",
        },
      ],
      redFlagBanner: "紅旗提醒：高處墜落沒檢查腰椎＝大忌！Tongue-type 頂皮立刻報 VS 排急刀；必問抽菸與 DM",
    },
    references: {
      orthoNoteLabel: "OrthoNote｜距骨與跟骨骨折整合筆記",
      orthoNoteSlug: "0.整合筆記/距骨與跟骨骨折",
      aoSurgeryRef: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/calcaneous",
      orthobullets: "https://www.orthobullets.com/trauma/1051/calcaneus-fractures",
      radiopaedia: "https://radiopaedia.org/articles/calcaneal-fracture",
    },
    reportTemplate: {
      defaultDxEn: "calcaneus / tibial pilon fracture",
      classificationOptions: [
        "Calcaneus - Tongue-type (skin at risk!)",
        "Calcaneus - Joint depression (Sanders II/III/IV)",
        "Tibial Pilon AO 43B",
        "Tibial Pilon AO 43C",
      ],
      defaultPeLines: [
        "足踝腫脹，後方跟腱皮膚無發白頂壓（no blanching/tenting），無開放性傷口",
        "胸腰椎無壓痛，對側足跟無壓痛",
        "足部/小腿 compartment soft，DP/PT palpable，遠端感覺運動正常",
      ],
      extraPromptHints: [
        "是否為 Tongue-type？後方皮膚有沒有發白？",
        "是否已檢查胸腰椎與對側跟骨？",
        "抽菸史、DM、CT 是否已安排？",
      ],
    },
  },
]
