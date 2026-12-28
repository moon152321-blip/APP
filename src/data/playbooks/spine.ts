import { ConsultPlaybook } from "../../types.js"

const yt = (q: string) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`

export const SPINE_PLAYBOOKS: ConsultPlaybook[] = [
  {
    id: "cervical-spine-fx",
    domain: "spine",
    domainLabel: "脊椎骨折與外傷",
    titleZh: "頸椎骨折與脫位（上頸椎 C0–C2 / 下頸椎 C3–C7）",
    titleEn: "Cervical Spine Fracture / Dislocation",
    shortLabel: "C-Spine Fx / SCI",
    aliases: [
      "cervical spine",
      "c-spine",
      "cspine",
      "odontoid",
      "dens",
      "hangman",
      "jefferson",
      "c1",
      "c2",
      "subaxial",
      "facet dislocation",
      "slic",
      "頸椎",
      "頸椎骨折",
      "齒狀突",
      "上頸椎",
      "下頸椎",
    ],
    urgency: "emergent",
    urgencyNote: "全程硬式頸圈固定（Hard collar）！若合併脊髓損傷／Facet dislocation 屬神經減壓急症（目標 < 24h 減壓、維持 MAP 80–90 mmHg）！",
    adjacentJoints: [
      "全脊椎檢查（Skip lesion 發生率 10–15%！）— 看到一節頸椎斷裂必做全脊椎評估／胸腰椎掃描",
      "顱顏外傷（頭部外傷）與上肢神經根壓迫檢查",
    ],
    mustNotMiss: [
      "**僵直性脊椎（Ankylosing Spondylitis / DISH）**：即使是極低能量跌倒，X-ray 幾乎看不出來，**一律必做薄切 CT（甚至 MRI）**，因像長骨斷裂極度不穩、切勿隨便拿掉頸圈或用力墊高枕頭！",
      "**Vertebral Artery Injury (BCVI)**：橫突孔（foramen transversarium）骨折、C1–C3 骨折或 facet subluxation → **加做 Neck CTA**！",
      "**Atlanto-occipital dislocation (CCD)**：嚴禁頭顱牽引（Traction contraindicated！）",
      "**Neurogenic shock**（低血壓＋心搏過緩 bradycardia＋皮膚暖）勿誤當成低血容積休克猛灌水；維持 **MAP 80–90 mmHg**",
    ],
    imaging: {
      standardViews: [
        "急診頸椎外傷首選直接做 **Thin-cut Cervical Spine CT（含矢狀/冠狀重組）**（傳統 X-ray 漏診率高且常看不到 C7–T1）",
        "確認所有 4 條線（前縱、後縱、棘板線、棘突線）與 Prevertebral soft tissue swelling",
      ],
      specialViews: [
        "若發現頸椎骨折 → 補檢 **Thoracolumbar CT** 排除 10–15% Skip lesion",
        "Foramen transversarium 骨折 / Facet dislocation / C1–C3 損傷 → **Neck CTA** 排椎動脈剝離",
      ],
      keyFeatures: [
        "C1 Jefferson：看 **ADI（> 3 mm 成人異常）** 與 Rule of Spence（側塊外移總和 > 6.9–8.1 mm 提示 TAL 斷裂）",
        "C2 Odontoid（Anderson-D'Alonzo）：Type II（基部，nonunion 率最高！）vs Type III（進 C2 椎體）；看移位量（> 5 mm）與成角（> 10°）",
        "C2 Hangman（Levine-Edwards）：Pars interarticularis 雙側斷裂，看 C2–C3 前移與成角",
        "Subaxial C3–C7：Facet perched / jumped（Unilateral 滑脫 ~25%、Bilateral 滑脫 > 50%）、Teardrop flexion fx（高度不穩！）",
      ],
      ctOrMriCriteria: [
        "**薄切 CT**：幾乎所有疑似頸椎骨折必做（尤其老人、高能量、AS/DISH）",
        "**Cervical MRI**：只要有任何神經缺損（四肢麻無力/Central cord）、懷疑 **DLC（Discoligamentous Complex）** 或 **TAL** 斷裂、意識不清無法評估神經學、或準備前路/後路復位前懷疑椎間盤突出 → **必做 MRI**！",
      ],
    },
    physicalExam: {
      inspectionAndDeformity: [
        "保持 **Hard C-collar（Miami J / Philadelphia）** 中立位固定；檢查有無氣道壓迫（頸前血腫）",
      ],
      neurovascular: [
        "**完整 ISNCSCI / ASIA 神經學紀錄（必寫各節段肌力 0–5 分！）**：C5 屈肘、C6 伸腕、C7 伸肘、C8 中指屈指、T1 小指外展；L2 屈髖、L3 伸膝、L4 足背屈、L5 大趾背屈、S1 足蹠屈",
        "**Sacral Sparing（決定 Complete ASIA A vs Incomplete！）**：必查 **Rectal tone（肛門括約肌張力）、Perianal/Saddle sensation、主動肛門收縮（VAC）**",
        "**Bulbocavernosus Reflex (BCR)**：確認是否還在 **Spinal Shock**（BCR 未回前不可判定為完全性脊髓損傷！）",
      ],
      softTissueRedFlags: [
        "高頸椎（C3–C5）受傷警惕膈神經麻痺造成呼吸衰竭（看呼吸速率、SpO2、血氣）",
        "注意 Neurogenic shock（低血壓＋心跳慢）與自律神經異常",
      ],
      specialTests: [
        "Log-roll 觸診全胸腰椎棘突排 skip lesion",
        "辨識 **Central Cord Syndrome**（高齡頸椎退化伸展傷：上肢無力 > 下肢無力、手部精細動作差）",
      ],
      youtubeLinks: [
        {
          title: "ASIA / ISNCSCI Complete Neurological Exam Demo",
          purpose: "脊椎外傷 ASIA 肌力/皮節與 Sacral sparing 標準檢查示範",
          url: yt("ASIA ISNCSCI spinal cord injury neurological exam demonstration"),
        },
        {
          title: "Bulbocavernosus Reflex & Spinal Shock Explained",
          purpose: "球海綿體反射（BCR）檢查與脊髓休克判讀",
          url: yt("bulbocavernosus reflex spinal shock orthopedic exam"),
        },
      ],
    },
    classifications: [
      {
        system: "SLIC（Subaxial C3–C7，總分決定手術）",
        summary: "Morphology（壓迫1 / 爆裂2 / 牽張3 / 旋轉脫位4）＋ DLC（完整0 / 不確定1 / 斷裂2）＋ Neurology（正常0 / 根傷1 / 完全SCI 2 / 不完全SCI 3 / 持續壓迫+1）",
        decisionCutoff: "SLIC **≤ 3 分保守（頸圈）**｜**4 分灰色地帶**｜**≥ 5 分手術**；AO Spine Type B/C 一律手術",
      },
      {
        system: "Odontoid（Anderson-D'Alonzo）",
        summary: "Type I 尖端｜Type II 齒狀突基部（血供差易不癒合）｜Type III 延伸至 C2 椎體",
        decisionCutoff: "Type II 若移位 > 5 mm、成角 > 10°、> 50 歲（年輕/健康者）常考慮手術（Anterior odontoid screw 或 Posterior C1–C2 fusion）；極高齡 frail 老人多可硬頸圈接受穩定 fibrous union",
      },
    ],
    ageOrContextPearls: {
      elderly: "高齡（> 70y）平地跌倒撞額頭極常見 **Type II Odontoid fx** 與 **Central Cord Syndrome**；務必評估 frailty、抗凝血藥（防硬膜外血腫！）與心超風險。",
      youngOrHighEnergy: "年輕高能量 Facet dislocation（清醒合作者）可在嚴密監控下考慮儘早閉鎖牽引復位或 MRI 後手術減壓（24 小時內減壓顯著改善神經預後）。",
    },
    medicalAndEchoNote:
      "脊椎外傷合併神經缺損須維持 **MAP 80–90 mmHg（OrthoNote）**，若患者合併嚴重 CAD/CHF/AS 或使用抗凝血藥（增脊椎硬膜外血腫風險！）需特別評估心超、凝血反轉與 ICU 監護。",
    visualAlgorithm: {
      diagramKind: "cervical_spine",
      headerTag: "AO Spine • Cervical (C0–C7)",
      aoCode: "SLIC Score • Anderson-D'Alonzo • AO",
      anatomicalCallouts: [
        "1. 全程 Hard Collar + 排 10–15% Skip lesion",
        "2. AS / DISH 低能量跌倒一律做 CT!",
        "3. 必記 ASIA + Rectal tone + BCR",
        "4. 橫突孔/脫位 → CTA 排椎動脈傷",
      ],
      entryStep: "Hard Collar 固定 + 完整 ASIA / Rectal / BCR 紀錄 + Thin-cut C-Spine CT",
      imagingCheck: "有無神經缺損/DLC 斷裂（做 MRI）？上頸椎（TAL/Odontoid）或下頸椎 SLIC 分數？",
      branches: [
        {
          condition: "無神經缺損、穩定骨折（SLIC ≤ 3 / 單純 Type I/III Odontoid / TAL 完整 C1）",
          action: "保守治療",
          fixationOrPlan: "Hard Cervical Collar 固定 6–12 週＋門診直立位 X-ray 追蹤穩定度",
          tone: "ok",
        },
        {
          condition: "SLIC ≥ 5、Facet Dislocation、不穩定 Type II Odontoid、或 AS/DISH 骨折",
          action: "補 MRI（看脊髓/椎間盤/DLC）+ 必要時 CTA",
          fixationOrPlan: "手術復位減壓固定（ACDF / Corpectomy / 後路 LMS-PS 固定；AS/DISH 須長節段後路）",
          tone: "warn",
        },
        {
          condition: "合併急性 Spinal Cord Injury（尤其不完全 SCI 進行性惡化）",
          action: "神經保護急症！",
          fixationOrPlan: "維持 MAP 80–90 mmHg、SpO2 > 95%，目標 **< 24 小時內緊急手術減壓＋固定**",
          tone: "danger",
        },
      ],
      redFlagBanner: "紅旗提醒：BCR 未恢復（Spinal shock）前勿宣判完全癱瘓！AS/DISH 切忌放寬枕頭或只看 X-ray 放回家",
    },
    references: {
      orthoNoteLabel: "OrthoNote｜上／下頸椎損傷整合筆記",
      orthoNoteSlug: "0.整合筆記/下頸椎損傷",
      aoSurgeryRef: "https://surgeryreference.aofoundation.org/spine/trauma/subaxial-cervical",
      orthobullets: "https://www.orthobullets.com/spine/2003/cervical-spine-trauma-evaluation",
      radiopaedia: "https://radiopaedia.org/articles/cervical-spine-injury",
    },
    reportTemplate: {
      defaultDxEn: "cervical spine fracture",
      classificationOptions: [
        "C1 Jefferson fx (TAL intact / disrupted)",
        "C2 Odontoid fx Type II / III",
        "C2 Hangman fx",
        "Subaxial C3-C7 fx (SLIC score = )",
        "Unilateral / Bilateral facet dislocation",
        "Central cord syndrome",
      ],
      defaultPeLines: [
        "已全程配戴 Hard C-collar，生命徵象穩定（無 neurogenic shock）",
        "ASIA 神經學：四肢肌力均 5/5（或詳列各節段），感覺平面正常，Rectal tone / Saddle sensation 正常，BCR (+)",
        "全胸腰椎 log-roll 無壓痛（或已安排全脊椎 CT 排 skip lesion）",
      ],
      extraPromptHints: [
        "ASIA 分級（A–E）、最遠端正常節段、Rectal tone 與 BCR？",
        "SLIC 分數或 Odontoid 分型？是否已排 MRI / Neck CTA？",
        "有無 AS/DISH、抗凝血藥或心超/血壓維持風險？",
      ],
    },
  },
  {
    id: "thoracolumbar-fx",
    domain: "spine",
    domainLabel: "脊椎骨折與外傷",
    titleZh: "胸腰椎骨折與脊髓損傷（含骨鬆壓迫性骨折）",
    titleEn: "Thoracolumbar Fracture & Spinal Cord Injury",
    shortLabel: "TL-Spine Fx / VCF",
    aliases: [
      "thoracolumbar",
      "tlics",
      "burst fracture",
      "compression fracture",
      "vcf",
      "chance fracture",
      "cauda equina",
      "馬尾症候群",
      "胸腰椎",
      "胸腰椎骨折",
      "腰椎骨折",
      "胸椎骨折",
      "壓迫性骨折",
      "爆裂性骨折",
      "脊髓損傷",
      "sci",
      "t12",
      "l1",
      "l2",
      "spine",
    ],
    urgency: "emergent",
    urgencyNote: "若有 **Cauda Equina Syndrome（尿滯留/鞍部麻木/肛門鬆弛）** 或進行性神經缺損 → **立即 MRI＋急診手術減壓！**",
    adjacentJoints: [
      "頸椎與其他脊椎節段（10–15% Skip lesion！）",
      "雙側跟骨與骨盆（高處墜落極常合併 Calcaneus / Pelvic ring fracture）",
      "腹腔臟器（安全帶 Chance fracture 常合併空腔臟器/腸繫膜損傷！）",
    ],
    mustNotMiss: [
      "**Cauda Equina Syndrome（馬尾症候群）**：必查 **Post-void residual（PVR 膀胱餘尿 > 100–200 mL）**、Saddle anesthesia、Rectal tone、雙下肢無力！",
      "**PLC（Posterior Ligamentous Complex）是否斷裂** — 決定 TLICS 是否進開刀房（X-ray/CT 看棘突間距拉開、MRI STIR 看後方韌帶高訊號）",
      "**骨鬆 VCF vs 惡性轉移病理性骨折（Pathologic VCF）**：有癌症史、T1–T4 上胸椎、椎弓根（pedicle）破壞（winking owl sign）、夜間痛 → 必排脊椎轉移（算 SINS score + MRI）！",
      "Burst fracture 單純看「椎管侵占百分比（canal compromise）」但神經完全正常時，**本身不是絕對開刀指標**（重點在神經學＋PLC 完整度）",
    ],
    imaging: {
      standardViews: ["Thoracolumbar Spine AP + Lateral（若可站立且穩定，後續追 Standing film 看後凸進展）"],
      specialViews: ["高處墜落加查 Calcaneus / Pelvis；懷疑 skip lesion 補全脊椎 CT"],
      keyFeatures: [
        "辨識 **Compression（僅前柱）vs Burst（前＋中柱 posterior wall 破壞、骨片 retropulsion 入椎管、AP 見 interpedicular distance 變寬！）**",
        "看有無 **Translation / Dislocation（AO Type C）** 或 **Chance / Flexion-distraction（AO Type B：棘突間距拉開）**",
        "量測椎體塌陷比例（anterior height loss %）與局部後凸角（Local kyphosis angle）",
      ],
      ctOrMriCriteria: [
        "**Thoracolumbar CT**：評估中柱 posterior wall、retropulsion、pedicle 完整度與區分 Compression vs Burst",
        "**Thoracolumbar MRI（含 STIR 序列）**：(1) 有任何下肢神經症狀或疑似 Cauda Equina；(2) 懷疑 **PLC 斷裂**（決定 TLICS 分數）；(3) 骨鬆老人要區分**急性（STIR 高訊號）vs 陳舊性 VCF** 或懷疑**惡性腫瘤/脊椎感染**",
      ],
    },
    physicalExam: {
      inspectionAndDeformity: [
        "維持 Log-roll 翻身原則；觸診全背部棘突有無 **midline tenderness、step-off 或棘突間距變寬**（提示 PLC 斷裂）",
        "檢視腹部有無安全帶瘀青（Seatbelt sign → 警惕 Chance fx + 腸穿孔）",
      ],
      neurovascular: [
        "**完整下肢 ASIA 肌力（0–5 分）**：L2 屈髖、L3 伸膝、L4 足背屈、L5 大趾背屈、S1 足蹠屈；加上 L1–S5 皮節感覺",
        "**Cauda Equina / Conus 三大必做**：**Rectal tone（肛門張力）＋ Perianal / Saddle sensation ＋ Bladder scan 測 PVR（排尿後餘尿）**",
        "**Bulbocavernosus Reflex (BCR)** 與下肢 DTR / Babinski sign",
      ],
      softTissueRedFlags: [
        "急性尿滯留（無法自解或 PVR > 200 mL）、進行性垂足或雙下肢無力 = 急症減壓指標",
      ],
      specialTests: [
        "高處墜落者順便觸診雙側跟骨與骨盆",
        "記錄站姿/翻身疼痛分數（骨鬆 VCF 決定是否住院止痛/背架/灌骨水泥）",
      ],
      youtubeLinks: [
        {
          title: "Thoracolumbar Spine Trauma Exam & Cauda Equina Check",
          purpose: "胸腰椎外傷下肢肌節、Log-roll 與馬尾紅旗檢查",
          url: yt("thoracolumbar spine fracture physical exam cauda equina ASIA"),
        },
      ],
    },
    classifications: [
      {
        system: "TLICS（Thoracolumbar Injury Classification & Severity Score）",
        summary: "Morphology（Compression 1 / Burst 2 / Translation-Rotation 3 / Distraction 4）＋ PLC（完整 0 / 不確定 2 / 斷裂 3）＋ Neurology（正常 0 / 神經根 2 / 完全SCI 2 / 不完全SCI 或 Cauda equina 3）",
        decisionCutoff: "**TLICS ≤ 3 保守（背架 TLSO）**｜**4 分灰色地帶（依病患與後凸決定）**｜**≥ 5 分手術**",
      },
      {
        system: "AO Spine Thoracolumbar（Type A / B / C）",
        summary: "Type A 壓縮（A1 楔形 / A3 不完全爆裂 / A4 完全爆裂）｜Type B 前後張力帶斷裂（Chance / PLC 斷）｜Type C 移位脫位",
        decisionCutoff: "Type B 與 Type C **一律手術**；神經完好之 A1/A3 多數可保守（背架＋站立追蹤）",
      },
    ],
    ageOrContextPearls: {
      elderly: "高齡骨鬆 **VCF（壓迫性骨折）**：多數先保守（止痛藥＋TLSO/Taylor 背架＋骨鬆治療＋排除癌症轉移）；若嚴重頑固疼痛數週未改善、且 MRI STIR 證實為急性水腫骨折，可與 VS 討論 **Vertebroplasty / Kyphoplasty（灌骨水泥）**。",
      youngOrHighEnergy: "年輕高能量 Burst / Chance 骨折：必做 CT＋MRI 確認 PLC 完整度並精準算 TLICS；有脊髓損傷維持 MAP 80–90 mmHg 並力拚 24 小時內減壓。",
    },
    medicalAndEchoNote:
      "高齡骨鬆 VCF 需確認抗凝血藥（防脊椎血腫）、骨鬆用藥史、癌症篩檢；若需全身麻醉脊椎手術（尤其俯臥位 prone position 對心肺負荷大），有 CAD/CHF/AS 心雜音或低活動力者務必提早評估心超（TTE）。",
    visualAlgorithm: {
      diagramKind: "thoracolumbar_spine",
      headerTag: "AO Spine • Thoracolumbar",
      aoCode: "TLICS Score • AO Type A / B / C",
      anatomicalCallouts: [
        "1. 必查 ASIA + Rectal + Saddle + PVR!",
        "2. CT 分辨 Compression vs Burst",
        "3. MRI STIR 確認 PLC 與急性/轉移",
        "4. AO Type B / C 或 TLICS ≥ 5 → 手術",
      ],
      entryStep: "Log-roll 觸診棘突 + 下肢 ASIA / Rectal / PVR + TL-Spine CT（高能量排 Skip lesion）",
      imagingCheck: "有無 Cauda Equina / 神經缺損？MRI 確認 PLC 是否斷裂？計算 TLICS 分數",
      branches: [
        {
          condition: "TLICS ≤ 3（AO A1/A3 穩定壓縮/爆裂、PLC 完整、神經完全正常）",
          action: "保守治療（骨鬆 VCF 確認非癌症轉移）",
          fixationOrPlan: "止痛＋TLSO 背架保護＋追蹤站立 X-ray 防後凸；高齡 VCF 頑痛不緩解討論 Kyphoplasty",
          tone: "ok",
        },
        {
          condition: "TLICS ≥ 5 或 AO Type B (PLC 斷/Chance) / Type C (脫位)",
          action: "高度不穩，補 MRI 規劃節段",
          fixationOrPlan: "後路椎弓釘固定（Posterior pedicle screw fixation ± 減壓融合）",
          tone: "warn",
        },
        {
          condition: "Cauda Equina Syndrome 或不完全 SCI 進行性惡化",
          action: "脊椎減壓急症！",
          fixationOrPlan: "立即 MRI → **< 24 小時（馬尾越快越好）緊急手術減壓＋固定**（SCI 維持 MAP 80–90）",
          tone: "danger",
        },
      ],
      redFlagBanner: "紅旗提醒：必測膀胱餘尿 PVR 與 Rectal tone 排馬尾！高處墜落順查雙跟骨；老年 VCF 必排癌症轉移",
    },
    references: {
      orthoNoteLabel: "OrthoNote｜胸腰椎骨折與脊髓損傷整合筆記",
      orthoNoteSlug: "0.整合筆記/胸腰椎骨折",
      aoSurgeryRef: "https://surgeryreference.aofoundation.org/spine/trauma/thoracolumbar",
      orthobullets: "https://www.orthobullets.com/spine/2027/thoracolumbar-burst-fractures",
      radiopaedia: "https://radiopaedia.org/articles/thoracolumbar-spinal-fractures",
    },
    reportTemplate: {
      defaultDxEn: "thoracolumbar spine fracture",
      classificationOptions: [
        "Osteoporotic VCF (AO A1, TLICS 1)",
        "Burst fracture (AO A3/A4, TLICS = )",
        "Flexion-distraction / Chance fx (AO Type B)",
        "Fracture-dislocation (AO Type C)",
        "Pathologic fracture / Spinal metastasis",
      ],
      defaultPeLines: [
        "胸腰交界（註明節段）棘突局部壓痛，無明顯 step-off",
        "下肢 ASIA 肌力 L2–S1 雙側均 5/5，皮節感覺對稱正常",
        "無馬尾紅旗：無尿滯留（PVR < 100 mL）、Saddle sensation intact、Rectal tone intact、BCR (+)",
      ],
      extraPromptHints: [
        "確切節段（如 T12/L1）與 TLICS 分數？MRI 是否已確認 PLC / 急性水腫？",
        "下肢肌力、Saddle sensation、Rectal tone、PVR 結果？",
        "有無癌症病史、抗凝血藥、或俯臥手術前心超需求？",
      ],
    },
  },
]
