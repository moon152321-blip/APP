import { ConsultPlaybook } from "../../types.js"

const yt = (q: string) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`

export const INFECTION_PLAYBOOKS: ConsultPlaybook[] = [
  {
    id: "hip-infection",
    domain: "infection",
    domainLabel: "骨科感染急症",
    titleZh: "髖關節感染（Native Septic Hip vs 人工髖關節 PJI）",
    titleEn: "Hip Infection (Native Septic Arthritis vs Prosthetic Hip PJI)",
    shortLabel: "Hip Infection / PJI",
    aliases: [
      "hip infection",
      "septic hip",
      "hip pji",
      "prosthetic hip infection",
      "tha infection",
      "pji",
      "髖關節感染",
      "人工髖感染",
      "人工關節感染",
      "化膿性髖關節炎",
      "kocher",
      "dair",
      "msis",
    ],
    urgency: "emergent",
    urgencyNote: "**Native Septic Hip 屬外科急症**（軟骨 8 小時–2 天即不可逆流失！）；**抽關節液培養前若無敗血性休克，請先 Hold 抗生素！**",
    adjacentJoints: [
      "腰椎／薦髂關節（Spine / SI joint）與骨盆後腹腔（Iliopsoas abscess 常偽裝成髖部感染！）",
      "同側膝關節（髖部病變常轉移痛至膝內側，小兒更常主訴膝痛！）",
    ],
    mustNotMiss: [
      "**第一秒先分清楚：Native Hip（原生髖）還是 Prosthetic Hip（THA / Hemiarthroplasty PJI）！** 兩者的抽水切點與手術策略完全不同！",
      "**Hold Antibiotics before Aspiration**（若病人血流動力學穩定無 septic shock）：先抽到關節液＋抽 2 套 Blood culture 再給抗生素，否則假陰性培養會害後面治療極度棘手！",
      "**Hip 位置太深不可在急診盲抽** → 須安排 **Ultrasound-guided（或 Fluoroscopy-guided）Hip Aspiration**！",
      "兒童急性跛行/拒負重＋發燒 → 立即算 **Kocher + Caird Criteria**（> 3 項機率 > 90%！）",
    ],
    imaging: {
      standardViews: [
        "Pelvis AP + 患側 Hip AP & Lateral（原生髖看關節間隙變窄/骨侵蝕；人工髖必看 **Periprosthetic radiolucency > 2 mm、假體鬆脫、骨膜反應、異位骨化或軟組織氣體**）",
      ],
      specialViews: ["務必調出「過去的舊 X-ray」做對比，才能判斷人工關節是否有新發鬆脫（loosening）！"],
      keyFeatures: [
        "Native Hip：早期 X-ray 常正常（偶見關節囊膨隆/半脫位）；重點靠 **Hip Ultrasound** 確認有無 joint effusion（左右雙側比對！）",
        "Prosthetic Hip (PJI)：確認假體是否鬆脫（Stem subsidence、骨水泥界線透亮帶）、有無竇道（Sinus tract）或軟組織腫塊/氣體",
      ],
      ctOrMriCriteria: [
        "**Hip Ultrasound**：首選用來確認關節積液並同步導引 **US-guided Aspiration**",
        "**Pelvis/Hip CT with contrast 或 MRI（MARS 減金屬偽影）**：懷疑合併 **Iliopsoas abscess、骨盆內膿瘍、鄰近骨髓炎（兒童 AHO）** 或壞死性軟組織感染時必做！",
      ],
    },
    physicalExam: {
      inspectionAndDeformity: [
        "原生髖經典姿勢：**Flexion + Abduction + External rotation**（關節囊容積最大最不痛的位置）",
        "人工髖必看**原本手術疤痕**：有無紅腫熱痛、滲液、傷口裂開或 **Sinus tract（只要有直通關節的竇道＝確診 PJI Major criterion！）**",
      ],
      neurovascular: ["確認遠端 DP/PT pulse 與 Sciatic/Femoral nerve 完整度；評估全身敗血症徵象（qSOFA / 血壓 / 心跳 / 體溫 / Lactate）"],
      softTissueRedFlags: [
        "休克（低血壓/Lactate 高）→ **不可等待抽水，立即抽血培養＋給廣效抗生素並復甦！**",
        "大腿廣泛紅腫、皮膚發黑起血泡、捻髮音（crepitus）→ 立即轉往 Necrotizing Fasciitis 急刀路徑",
      ],
      specialTests: [
        "**Micromotion / Gentle Log Roll Pain**：極輕微內外旋即劇痛（幾乎無法忍受被動活動＝高度懷疑關節內感染！）",
        "**必抽實驗室檢驗**：WBC/DC、**CRP、ESR**、Procalcitonin、Lactate、2 套 Blood culture、凝血/肝腎（若抽到關節液必送：**Cell count with PMN%、Gram stain、Aerobic/Anaerobic/Fungal/TB culture、Crystals**）",
      ],
      youtubeLinks: [
        {
          title: "Septic Hip Physical Exam & Kocher Criteria",
          purpose: "化膿性髖關節炎理學檢查（Log roll / FABER 姿勢）與 Kocher 評估",
          url: yt("septic hip arthritis physical exam log roll kocher criteria"),
        },
        {
          title: "Ultrasound-Guided Hip Joint Aspiration Overview",
          purpose: "超音波導引髖關節穿刺抽吸流程概念",
          url: yt("ultrasound guided hip joint aspiration technique"),
        },
      ],
    },
    classifications: [
      {
        system: "Native Septic Hip 抽水切點 & 兒童 Kocher-Caird",
        summary: "關節液 **WBC > 50,000 /µL、PMN > 75–90%**（排 Crystals 痛風/假痛風）；兒童 Kocher-Caird 5 項：發燒 > 38.5°C、無法負重、ESR > 40、WBC > 12,000、CRP > 2.0 mg/dL",
        decisionCutoff: "確診或高度懷疑 Native Septic Hip → **緊急手術引流清創（Arthrotomy / Arthroscopic I&D）**＋經驗性 IV 抗生素（涵蓋 MRSA + GNB）",
      },
      {
        system: "Prosthetic Hip PJI（2018 ICM / MSIS Criteria + Tsukayama 時機）",
        summary: "Major Criteria（任一確診）：(1) 兩套培養同菌；(2) 與假體相通之 **Sinus tract**。抽水切點：**Acute (< 90d)：WBC > 10,000、PMN > 90%**；**Chronic (> 90d)：WBC > 3,000、PMN > 80%**（CRP > 10 mg/L、ESR > 30）",
        decisionCutoff: "**Acute PJI（術後 < 4 週或急性血行症狀 < 3 週、假體穩固、無竇道）→ DAIR**（清創＋抗生素＋換 liner/head）；**Chronic PJI（> 4 週、成熟 biofilm、假體鬆脫或有竇道）→ 移除假體（1-stage 或標準 2-stage antibiotic spacer 翻修）**",
      },
    ],
    ageOrContextPearls: {
      pediatric: "兒童髖關節化膿性關節炎 **8 小時即開始軟骨 GAG 流失**！若 Kocher ≥ 3 項立即安排 US-guided aspiration；且須以 MRI 留意是否合併近端股骨骨髓炎（AHO）。",
      elderly: "人工髖關節（THA/HA）患者常合併 DM、免疫抑制、腎病或心臟病；切記追問「**何時開刀換關節、哪一家醫院、什麼廠牌假體**（DAIR 換 liner 需要調零件！）」以及最近有無拔牙/泌尿道/肺炎感染源。",
    },
    medicalAndEchoNote:
      "感染急症必查 **Sepsis 狀態（BP/Lactate/Procalcitonin）**、DM（血糖控制極關鍵）、肝硬化/ESRD/免疫抑制劑；若為菌血症合併人工關節或新發心雜音，須安排 **心超（TTE/TEE）排除感染性心內膜炎（IE）** 及評估開刀風險！",
    visualAlgorithm: {
      diagramKind: "hip_infection",
      headerTag: "Hip Infection • Native vs PJI",
      aoCode: "Kocher-Caird • MSIS / ICM 2018",
      anatomicalCallouts: [
        "1. 先分流：Native Hip vs Prosthetic (THA/HA)",
        "2. 穩定者先 Hold Abx → US-guided Aspiration!",
        "3. 抽水切點不同：50k vs 10k(急)/3k(慢)",
        "4. 查舊片鬆脫 + 有無 Sinus tract",
      ],
      entryStep: "驗血 (WBC/CRP/ESR/BCx2/Lactate) + Pelvis/Hip X-ray + 穩定者 Hold Abx 排 US-guided Aspiration",
      imagingCheck: "分流：Native Hip 還是 Prosthetic Hip？症狀時間（< 4 週 vs > 4 週）？假體是否穩固？",
      branches: [
        {
          condition: "Native Septic Hip（成人抽水 > 50k / 兒童 Kocher ≥ 3 + 積液）",
          action: "外科急症（防軟骨不可逆破壞）",
          fixationOrPlan: "立即抽水送檢後給廣效 IV Abx（涵蓋 MRSA/GNB）→ **緊急 Arthrotomy / Arthroscopic I&D**",
          tone: "danger",
        },
        {
          condition: "Acute Hip PJI（術後 < 4 週或血行症狀 < 3 週、假體穩固、無 Sinus tract）",
          action: "確認原假體廠牌尺寸（換 Liner / Head 用）",
          fixationOrPlan: "**DAIR**（徹底清創＋更換可拆元件 Head/Liner＋保留穩固假體＋6 週以上標靶抗生素）",
          tone: "warn",
        },
        {
          condition: "Chronic Hip PJI（> 4 週、成熟 Biofilm、假體鬆脫、或見 Sinus tract）",
          action: "DAIR 失敗率極高，不可只清創留假體",
          fixationOrPlan: "停抗生素培養確認菌種（穩定者）→ **移除假體行 2-Stage Revision（抗生素骨水泥 Spacer）**",
          tone: "primary",
        },
      ],
      redFlagBanner: "紅旗提醒：穩定病人沒抽水前勿先打抗生素！休克則先救命給藥！菌血症＋心雜音必排心超排除心內膜炎",
    },
    references: {
      orthoNoteLabel: "OrthoNote｜人工關節感染 (PJI) 整合筆記",
      orthoNoteSlug: "0.整合筆記/人工關節感染",
      aoSurgeryRef: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/further-reading/infection",
      orthobullets: "https://www.orthobullets.com/recon/5009/tha-periprosthetic-joint-infection",
      radiopaedia: "https://radiopaedia.org/articles/septic-arthritis",
    },
    reportTemplate: {
      defaultDxEn: "suspected hip infection (Native septic hip vs Prosthetic hip PJI)",
      classificationOptions: [
        "Native septic hip arthritis",
        "Pediatric septic hip (Kocher score = /4)",
        "Acute postoperative Hip PJI (< 4 weeks)",
        "Acute hematogenous Hip PJI (< 3 weeks symptoms)",
        "Chronic Hip PJI (> 4 weeks / loose implant / sinus tract)",
      ],
      defaultPeLines: [
        "生命徵象穩定（或發燒 __°C、HR __，無 septic shock）",
        "患側髖部拒動（micromotion / log roll 劇痛）；傷口疤痕紅腫滲液 / 無 sinus tract",
        "已抽 WBC/CRP/ESR/Blood culture x2（穩定已先 Hold antibiotics 等 US-guided aspiration）",
      ],
      extraPromptHints: [
        "Native 還是 THA/HA？若是人工關節：哪一年開的、什麼廠牌、有無 sinus tract？",
        "目前 WBC / CRP / ESR / Lactate 數值與是否已先 Hold 抗生素？",
        "US-guided aspiration 結果（WBC / PMN% / Gram stain / Crystals）？",
        "有無菌血症/心雜音需心超排 IE？DM 血糖控制與抗凝血藥？",
      ],
    },
  },
  {
    id: "msk-infection",
    domain: "infection",
    domainLabel: "骨科感染急症",
    titleZh: "骨科軟組織／關節／手部／脊椎感染急症",
    titleEn: "MSK Infection (Septic Arthritis / Necrotizing Fasciitis / Hand / Spine)",
    shortLabel: "MSK Infection",
    aliases: [
      "infection",
      "septic arthritis",
      "septic knee",
      "knee infection",
      "knee pji",
      "tka infection",
      "necrotizing fasciitis",
      "nec fasc",
      "lrinec",
      "kanavel",
      "tenosynovitis",
      "osteomyelitis",
      "cellulitis",
      "epidural abscess",
      "spondylodiscitis",
      "nonunion",
      "骨不連",
      "感染",
      "化膿性關節炎",
      "化膿性膝關節炎",
      "膝關節感染",
      "膝蓋感染",
      "壞死性筋膜炎",
      "手部感染",
      "脊椎感染",
      "蜂窩性組織炎",
      "骨髓炎",
    ],
    urgency: "emergent",
    urgencyNote: "**感染與 Nonunion 一律必抽 CRP、ESR！Septic Knee 必問有無抽關節液及 PMN ratio (%)；Necrotizing Fasciitis 屬救命急刀！**",
    adjacentJoints: [
      "全身其他關節（排除多發性敗血性關節炎或遠端感染源如足潰瘍/導管/心內膜炎）",
      "感染肢體遠端血管循環（特別是糖尿病足 PAD 與手部筋膜間隙延伸）",
    ],
    mustNotMiss: [
      "**Necrotizing Fasciitis 紅旗**：Pain out of proportion（劇痛與外觀不成比例）、超出紅斑邊界的壓痛、出血性水泡（hemorrhagic bullae）、皮膚暗紫壞死、皮下捻髮音（crepitus）、低血壓/休克/Lactate 飆高 → **不要等 MRI 或 LRINEC 分數，立刻報 VS 進刀房廣範圍清創（Fasciotomy/Debridement）＋經驗性三聯抗生素（Vancomycin + Pip-Tazo/Meropenem + Clindamycin 抗毒素）！**",
      "**Native Septic Arthritis（膝/肩/踝）**：抽關節液必送 **Cell count (> 50,000, PMN > 75–90%) + Gram stain + Culture + Crystals**（注意：有痛風結晶**不能**完全排除同時合併細菌感染！）",
      "**Hand Pyogenic Flexor Tenosynovitis — Kanavel's 4 Signs**：(1) 手指微彎姿勢（flexed posture）、(2) 香腸狀梭形腫脹（fusiform swelling）、(3) 沿屈肌腱鞘壓痛、(4) **被動伸直劇痛（最敏感！）** → 急診引流沖洗防肌腱壞死！",
      "**Spinal Epidural Abscess / Spondylodiscitis**：背痛＋發燒＋神經缺損/尿滯留 → **急做 Contrast MRI**；無休克且神經完好者先 CT-guided biopsy 抓菌再給藥，有神經缺損立即手術減壓！",
    ],
    imaging: {
      standardViews: [
        "患部 X-ray AP + Lateral（**第一眼找皮下軟組織氣體 Subcutaneous gas**、異物、骨侵蝕或人工植入物！）",
      ],
      specialViews: ["糖尿病足加 Foot 3-views 確認骨髓炎（probe-to-bone）與氣體範圍"],
      keyFeatures: [
        "軟組織出現氣體（Subcutaneous emphysema）幾乎確診壞死性軟組織感染（但**沒看到氣體絕不能排除 Nec Fasc！**）",
        "化膿性關節炎早期 X-ray 常只見關節積液；骨髓炎骨破壞常要 10–14 天才在 X-ray 顯影",
      ],
      ctOrMriCriteria: [
        "**懷疑 Necrotizing Fasciitis 臨床高度確定時：絕不要為了等 CT/MRI 延誤進刀房！**（僅在不確定深層膿瘍時做 Contrast CT）",
        "**懷疑 Spine Infection / Epidural Abscess / 深部骨髓炎**：**MRI with contrast** 為黃金標準",
        "**Native Knee / Ankle / Shoulder 積液**：可於急診床邊無菌抽吸（Hip 需超音波導引）",
      ],
    },
    physicalExam: {
      inspectionAndDeformity: [
        "**用油性筆畫出紅斑邊界並寫上時間！**（1–2 小時後若快速外擴＝壞死性筋膜炎強烈警訊）",
        "檢查傷口（咬傷 fight bite、穿刺傷、糖尿病足潰瘍做 Probe-to-bone test）、出血性水泡、皮膚黑斑壞死",
      ],
      neurovascular: [
        "四肢脈搏（DP/PT 或 Radial/Ulnar）、皮膚溫度、毛細血管充盈、感覺是否反而變麻木（皮膚神經壞死徵象！）",
        "若為脊椎感染必做完整 ASIA + Rectal tone + PVR",
      ],
      softTissueRedFlags: [
        "**Pain out of proportion**、木板般硬腫（wooden induration）、出血性水泡、crepitus、血壓不穩/代謝性酸中毒（高 Lactate / 低鈉 Na < 135）",
      ],
      specialTests: [
        "**手部感染**：逐項檢查 **Kanavel's 4 signs** 與確認是否為 **Fight bite**（MCP 背側齒痕傷＝常穿透關節囊，須清創＋Ampicillin-Sulbactam 蓋 *Eikenella*！）",
        "**關節感染**：無菌關節穿刺抽吸（避開表面蜂窩性組織炎區域進針）",
        "**LRINEC Score**（CRP ≥ 150 +4, WBC, Hb, Na < 135 +2, Cr > 1.6 +2, Glucose > 180 +1；≥ 6 分高度警示，但低分不可排除！）",
      ],
      youtubeLinks: [
        {
          title: "Kanavel's 4 Signs Hand Infection Exam",
          purpose: "手部化膿性屈肌腱鞘炎 Kanavel 四徵象檢查教學",
          url: yt("Kanavel signs pyogenic flexor tenosynovitis physical exam"),
        },
        {
          title: "Knee Arthrocentesis (Joint Aspiration) Technique",
          purpose: "急診膝關節穿刺抽吸進針點與無菌操作示範",
          url: yt("knee arthrocentesis joint aspiration superolateral approach"),
        },
      ],
    },
    classifications: [
      {
        system: "四大急診骨科感染分流",
        summary: "(1) **Necrotizing Fasciitis**（救命急刀）｜(2) **Native Septic Arthritis**（WBC > 50k，急診關節清創）｜(3) **Hand Infection**（Kanavel / Felon / Fight bite）｜(4) **Spine Infection / Epidural Abscess**（Contrast MRI）",
        decisionCutoff: "核心原則：**抽到檢體再給藥（除非敗血性休克或 Nec Fasc 立即給藥！）**，明確積膿或壞死即早手術引流清創",
      },
    ],
    ageOrContextPearls: {
      general: "台灣急診極常見**肝硬化／沿海接觸海水生食海鮮（*Vibrio vulnificus* 創傷弧菌！）**或**糖尿病足**引起之猛爆性壞死性筋膜炎，務必追問「**肝硬化、接觸海水/魚蝦刺傷、洗腎、免疫抑制、靜脈藥癮（IVDU）**」！",
    },
    medicalAndEchoNote:
      "必驗 WBC/CRP/ESR/Lactate/Na/Cr/Glucose（算 LRINEC）+ Blood culture x2 + 凝血功能！若為 *S. aureus* 菌血症、IVDU 或聽診有心雜音，**必安排心超（TTE/TEE）排除感染性心內膜炎**；DM/肝硬化/ESRD 患者進急刀前快速評估心肺復甦狀態。",
    visualAlgorithm: {
      diagramKind: "msk_infection",
      headerTag: "Ortho Infection • Triage",
      aoCode: "Nec Fasc • Septic Joint • Kanavel • Spine",
      anatomicalCallouts: [
        "1. 畫紅斑邊界寫時間 + 查水泡/捻髮音/休克",
        "2. 問肝硬化/海水魚蝦(Vibrio)/DM/IVDU",
        "3. 抽關節液送 WBC/PMN/Gram/Culture/Crystals",
        "4. Nec Fasc 絕不為等 MRI 延誤進刀房!",
      ],
      entryStep: "生命徵象(Sepsis/Lactate) + 畫紅斑邊界 + X-ray 找皮下氣體 + 驗血 (LRINEC + BCx2)",
      imagingCheck: "有無 Necrotizing Fasciitis 紅旗？是否為關節內積膿、手部 Kanavel 或脊椎硬膜外膿瘍？",
      branches: [
        {
          condition: "疑似 Necrotizing Fasciitis（劇痛/水泡/黑斑/皮下氣體/休克/快速擴張）",
          action: "最高級急症！勿等 MRI！",
          fixationOrPlan: "立即 IV 廣效＋Clindamycin（海產加 Doxy/Ceftazidime 蓋 Vibrio）→ **立刻進刀房廣範圍清創**",
          tone: "danger",
        },
        {
          condition: "Native Septic Arthritis（抽水 WBC > 50k）或手部 Kanavel (+) / Fight Bite",
          action: "抽完培養後給 IV 抗生素（蓋 MRSA）",
          fixationOrPlan: "儘速手術引流沖洗（Arthroscopic / Open I&D；手部肌腱鞘切開灌洗）",
          tone: "warn",
        },
        {
          condition: "懷疑 Spine Infection（Spondylodiscitis / Epidural Abscess）",
          action: "急做 Whole Spine Contrast MRI + 完整 ASIA",
          fixationOrPlan: "神經完好且穩定 → 先 Hold Abx 做 CT-guided biopsy；**有神經缺損或膿瘍壓迫 → 急開減壓引流**",
          tone: "primary",
        },
      ],
      redFlagBanner: "紅旗提醒：台灣急診必問肝硬化＋海鮮/海水刺傷（Vibrio）！Nec Fasc 畫邊界＋絕不等 MRI 延刀！",
    },
    references: {
      orthoNoteLabel: "OrthoNote｜成人化膿性關節炎與手部感染整合筆記",
      orthoNoteSlug: "0.整合筆記/成人化膿性關節炎",
      aoSurgeryRef: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/further-reading/infection",
      orthobullets: "https://www.orthobullets.com/trauma/1058/necrotizing-fasciitis",
      radiopaedia: "https://radiopaedia.org/articles/necrotising-fasciitis",
    },
    reportTemplate: {
      defaultDxEn: "musculoskeletal infection / septic knee",
      classificationOptions: [
        "Native Septic Knee Arthritis",
        "Prosthetic Knee PJI (TKA)",
        "Suspected Necrotizing Fasciitis (LRINEC = )",
        "Hand Pyogenic Flexor Tenosynovitis (Kanavel _/4) / Fight bite",
        "Spinal Spondylodiscitis / Epidural Abscess",
        "Infected Nonunion / FRI / Osteomyelitis",
      ],
      defaultPeLines: [
        "生命徵象：T __°C, BP __/__, HR __（有無 septic shock）",
        "局部紅腫熱痛（Septic knee 註明積液與被動活動受限度；蜂窩/壞死已用筆畫邊界標時間）",
        "抽血必驗：WBC __、**CRP __、ESR __**（已抽 Blood culture x2，註明穩定先 Hold 或已給抗生素）",
        "關節液抽吸（Septic knee 必報）：已抽／未抽；**WBC __ /µL、PMN ratio __%**、Gram stain __、Crystals __",
      ],
      extraPromptHints: [
        "感染／Nonunion 是否已抽 **CRP、ESR**？數值各是多少？",
        "Septic knee：**有沒有抽關節液？WBC 與 PMN ratio (%) 為何？**（Native >50k / PMN >75–90%；TKA PJI 急 >10k/90%、慢 >3k/80%）",
        "有無肝硬化、海水/海鮮暴露（Vibrio）、DM、洗腎、或 Nec Fasc 紅旗（水泡/黑斑/捻髮音）？",
      ],
    },
  },
]
