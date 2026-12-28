import { ConsultPlaybook } from "../../types.js"

const yt = (q: string) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`

export const PELVIS_AND_LOWER_EXTRA_PLAYBOOKS: ConsultPlaybook[] = [
  {
    id: "acetabulum-fracture",
    domain: "lower_extremity",
    domainLabel: "骨盆與下肢骨折",
    titleZh: "髖臼骨折",
    titleEn: "Acetabulum Fracture",
    shortLabel: "Acetabulum Fx",
    aliases: [
      "acetabulum",
      "acetabular",
      "letournel",
      "judet",
      "posterior wall",
      "both column",
      "both-column",
      "gull sign",
      "spur sign",
      "marginal impaction",
      "quadrilateral plate",
      "髖臼",
      "髖臼骨折",
      "髖臼後壁",
      "髋臼",
      "髋臼骨折",
    ],
    urgency: "emergent",
    urgencyNote:
      "若合併 Hip dislocation（尤其 Posterior wall）屬急症 → **立即鎮靜復位＋牽引維持**，並先記錄 **Sciatic nerve**！",
    adjacentJoints: [
      "同側膝關節（Dashboard injury 常併 PCL 斷裂與髕骨／股骨幹骨折！）",
      "骨盆後環 SI joint 與對側恥骨枝",
      "胸腰椎（高能量車禍／墜落）",
    ],
    mustNotMiss: [
      "Sciatic nerve palsy（尤其 Peroneal division：垂足＋足背感覺，復位前後必記！）",
      "合併 Hip dislocation 或關節內游離骨片卡住（Non-concentric reduction）",
      "Marginal impaction（關節軟骨翻轉塌陷，沒頂起植骨會快速 PTOA）",
      "Morel-Lavallée lesion（大轉子外側潛在筋膜下血腫，切忌直接劃過！）",
    ],
    imaging: {
      standardViews: [
        "Pelvis AP（判讀 **6 條基準線**：Iliopectineal、Ilioischial、Teardrop、Roof、Anterior wall、Posterior wall）",
        "Judet 45° Oblique Views（Obturator oblique + Iliac oblique）",
        "合併膝痛補照 Knee AP/Lat",
      ],
      specialViews: [
        "Obturator Oblique：看 **Anterior column + Posterior wall**（Both-column 可見 **Spur sign**！）",
        "Iliac Oblique：看 **Posterior column + Anterior wall**",
      ],
      keyFeatures: [
        "AP 六線：Iliopectineal line 斷＝Anterior column；Ilioischial line 斷＝Posterior column",
        "老人側跌大轉子：常見 Anterior column–posterior hemitransverse 併股骨頭內移與 **Gull sign**",
        "Both-column 特徵：**Spur sign**（完整髂骨翼在 Obturator oblique 像馬刺突出）",
        "Axial CT 最上 10 mm（Weight-bearing dome）移位 > 2 mm、Marginal impaction 或關節內碎片 → 需手術",
      ],
      ctOrMriCriteria: [
        "**幾乎全部需要 2D/3D Pelvis CT**（< 2 mm 薄切）：精準分型 Letournel、揪出 **Marginal impaction**、關節內游離骨片與後壁缺損比例（Posterior wall < 20% 仍須 EUA 測動態不穩）。",
      ],
    },
    physicalExam: {
      inspectionAndDeformity: [
        "評估下肢短縮／內外旋（排合併股骨頭脫位）、患側髖周腫脹與 **Morel-Lavallée lesion**（外側波動感瘀血）",
      ],
      neurovascular: [
        "**Sciatic nerve（必考！）**：大腳趾背屈（EHL/L5）、腳踝背屈（TA，peroneal div. 最易傷）與足底屈曲、足背感覺；觸診 DP/PT 脈搏",
      ],
      softTissueRedFlags: [
        "Morel-Lavallée 軟組織剝離血腫增高術後感染風險，需先清創引流；排會陰／骨盆合併開放傷",
      ],
      specialTests: [
        "同側膝蓋查 PCL posterior sag 與髕骨壓痛（Dashboard triad）",
      ],
      youtubeLinks: [
        {
          title: "Acetabulum AP 6 Lines & Judet Views",
          purpose: "一次看懂骨盆 AP 六條基準線與 Judet 斜位判讀",
          url: yt("acetabular fracture 6 lines judet views radiology orthobullets"),
        },
        {
          title: "Sciatic Nerve Lower Extremity Exam",
          purpose: "急診床邊 30 秒確認 Peroneal / Tibial branch",
          url: yt("sciatic nerve examination peroneal tibial motor sensory"),
        },
      ],
    },
    classifications: [
      {
        system: "Letournel-Judet（5 Elementary + 5 Associated）",
        summary:
          "Elementary：Post wall（最常見）、Post col、Ant wall、Ant col、Transverse；Associated：Both-column、T-type、Ant col–post hemitransverse、Transverse+Post wall、Post col+Post wall",
        decisionCutoff:
          "Matta roof arc（> 45° / dome 位移 ≤ 2 mm 且同心穩定）可保守；不穩、移位 > 2 mm、Marginal impaction → 目標 1 mm 內解剖復位 ORIF",
      },
      {
        system: "老人脆弱性髖臼骨折（Gull sign / 重度骨鬆）",
        summary: "常見 Anterior column–posterior hemitransverse 併 dome 塌陷（Gull sign）",
        decisionCutoff: "嚴重 marginal impaction / 既有 OA / 股骨頭傷 → 討論急性 Fix-and-Replace THA",
      },
    ],
    ageOrContextPearls: {
      elderly:
        "超過 60 歲延遲手術併發症逐日上升；骨鬆合併 Gull sign／嚴重 dome 塌陷或既有 OA 可與 VS 討論急性 THA（穩柱卡 cup）。",
      youngOrHighEnergy:
        "年輕高能量車禍必查 Dashboard 同側膝蓋（PCL/Patella）與 Sciatic nerve；若合併脫位立刻復位＋骨牽引，目標 48h 內穩定開刀。",
    },
    medicalAndEchoNote:
      "髖臼前路（Ilioinguinal / Modified Stoppa）失血量可達 1,500–2,000 mL！務必備血、查抗凝血藥，**超過 75 歲需確認半年內心超（TTE）**並注意 DVT 預防（術前不停 LMWH）。",
    visualAlgorithm: {
      diagramKind: "acetabulum",
      headerTag: "AO 62 • Letournel-Judet",
      aoCode: "AO/OTA 62A–C • 6 AP Lines",
      anatomicalCallouts: [
        "1. AP 六線：Iliopectineal + Ilioischial!",
        "2. 合併脫位 → 立即復位＋牽引",
        "3. 必記 Sciatic nerve (EHL/足背屈)",
        "4. 必做 CT 找 Marginal impaction",
      ],
      entryStep: "查 Sciatic nerve + 排合併脫位 → Pelvis AP + Judet + 2D/3D CT",
      imagingCheck: "是否合併脫位？Roof arc / Dome 位移 > 2 mm、不穩或 Marginal impaction？",
      branches: [
        {
          condition: "合併 Hip Dislocation（尤 Posterior wall）",
          action: "急症優先",
          fixationOrPlan: "立即鎮靜閉鎖復位 → 重照 X-ray/CT 確認同心與無卡骨片 → 骨牽引維持 → ORIF",
          tone: "danger",
        },
        {
          condition: "穩定同心、Dome 位移 ≤ 2 mm、EUA 穩定（或 Both-column 二次吻合）",
          action: "保守治療",
          fixationOrPlan: "早期下床（年輕 Toe-touch / 老人 WBAT），前 4 週每週追 X-ray 防次發位移",
          tone: "ok",
        },
        {
          condition: "不穩 / 移位 > 2 mm / Posterior wall / Marginal impaction",
          action: "手術重建",
          fixationOrPlan: "解剖復位 ORIF（前路 Modified Stoppa / 後路 K-L）；嚴重骨鬆 Gull sign 老人討論急性 THA",
          tone: "primary",
        },
      ],
      redFlagBanner:
        "復位前後必記 Sciatic nerve！Dashboard 傷必摸同側膝蓋；前路手術易大失血需提早備血與評心超",
    },
    references: {
      orthoNoteLabel: "OrthoNote：髖臼骨折（Acetabular Fractures）",
      orthoNoteSlug: "0.整合筆記/髖臼骨折",
      aoSurgeryRef: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/acetabulum",
      orthobullets: "https://www.orthobullets.com/trauma/1031/acetabular-fractures",
      radiopaedia: "https://radiopaedia.org/articles/acetabular-fracture",
    },
    reportTemplate: {
      defaultDxEn: "acetabulum fracture",
      classificationOptions: [
        "Posterior wall fracture",
        "Anterior column-posterior hemitransverse (Gull sign)",
        "Associated Both-column (Spur sign)",
        "Transverse + Posterior wall",
        "T-type fracture",
      ],
      defaultPeLines: [
        "患側髖部壓痛、未見開放傷口或明顯 Morel-Lavallée 波動血腫",
        "Sciatic nerve（EHL/TA 背屈與足背感覺）及 DP/PT pulse intact；同側膝關節無明顯壓痛",
      ],
      extraPromptHints: [
        "是否合併 Hip dislocation（復位了嗎？）",
        "CT 有無 Marginal impaction、Gull sign 或游離骨片",
        "血色素、備血與抗凝血藥／心超狀態",
      ],
    },
  },
  {
    id: "pelvic-ring",
    domain: "lower_extremity",
    domainLabel: "骨盆與下肢骨折",
    titleZh: "骨盆環／薦骨／尾椎骨折",
    titleEn: "Pelvic Ring, Sacrum & Coccyx Fx",
    shortLabel: "Pelvic Ring / Sacrum",
    aliases: [
      "pelvis",
      "pelvic",
      "pelvic ring",
      "young-burgess",
      "young burgess",
      "apc",
      "lc1",
      "lc2",
      "lc3",
      "vertical shear",
      "sacrum",
      "sacral",
      "spinopelvic",
      "pubic ramus",
      "pubic rami",
      "symphysis",
      "ilium",
      "iliac wing",
      "ischium",
      "coccyx",
      "ffp",
      "open book",
      "骨盆",
      "骨盆骨折",
      "骨盆環",
      "薦骨",
      "骶骨",
      "恥骨",
      "耻骨",
      "坐骨",
      "髂骨",
      "尾椎",
      "尾骨",
    ],
    urgency: "emergent",
    urgencyNote:
      "**血行動力學不穩（休克）立即於 Greater trochanter 高度綁 Pelvic binder**＋啟動大量輸血與 Angioembolization / PPP！",
    adjacentJoints: [
      "胸腰椎與 L5/S1 節段（高處墜落排 Spinopelvic dissociation）",
      "雙側髖臼與股骨近端",
      "泌尿道／直腸／陰道（必查隱匿性開放傷 Occult open pelvic fx！）",
    ],
    mustNotMiss: [
      "腹膜後大出血（90% 靜脈叢＋骨面、10–15% 動脈，APC III 休克率 67%！）",
      "尿道口出血／血尿／高浮前列腺 → 禁強插 Foley，做 CT cystography / RUG",
      "會陰、直腸或陰道撕裂（Open pelvic fracture 死亡率極高！）",
      "雙側薦骨骨折伴 S1/S2 橫行骨折（Spinopelvic dissociation，馬尾神經傷 33%）",
    ],
    imaging: {
      standardViews: [
        "Pelvis AP（看恥骨聯合 > 2.5 cm、SI joint 張開、垂直移位）",
        "Pelvis Inlet（看前後移位與內旋）+ Outlet（看垂直移位與薦骨孔 Sacral foramina）",
      ],
      specialViews: [
        "Lateral Sacrum / Sagittal CT（抓 Spinopelvic dissociation 的 S1/S2 橫斷與後凸）",
        "老人 LC1 / FFP 若不確定穩定度 → Lateral stress X-ray 或 EUA",
      ],
      keyFeatures: [
        "看到單純 Pubic rami 骨折：**90% 藏有後環薦骨或 SI joint 損傷**，必須做 CT 確認後環！",
        "Symphysis diastasis **> 2.5 cm** 代表骨盆底韌帶（SSp/ST）與前 SI 韌帶撕裂（APC II+）",
        "Young-Burgess：APC（開書外旋，最易休克）、LC（側壓內旋，最常見）、VS（垂直剪力）",
        "CT 若見 Contrast extravasation → 不論血壓皆建議 Angioembolization（無滲漏 NPV 100%）",
      ],
      ctOrMriCriteria: [
        "**骨盆環骨折幾乎全部必做 Pelvis CT（休克者加做 Contrast CT 找動脈出血點）**；CT 同時確認 Sacral dysmorphism（11–44%）以規劃 S1/S2 螺釘通道。",
        "單純坐跌尾椎痛（Coccyx）若無神經症狀通常不需 CT，保守止痛坐墊為主。",
      ],
    },
    physicalExam: {
      inspectionAndDeformity: [
        "先看 **BP / HR / Lactate**！嚴禁反覆用力搖晃骨盆（最多輕壓一次，防震破血塊！）",
        "檢查會陰瘀青、尿道口出血、直腸／陰道有無骨刺穿出（Open injury）及外側 Morel-Lavallée",
      ],
      neurovascular: [
        "檢查 **L5 nerve root**（走 Sacral ala 前方：EHL 背屈）、S1 蹠屈、**Saddle sensation 與 Rectal tone**（排 Cauda equina）",
      ],
      softTissueRedFlags: [
        "Pelvic binder 必須綁在 **Greater trochanter（大轉子）高度**而非髂骨嵴（綁太高反而越撐越開！）",
      ],
      specialTests: ["尿道口有血或會陰血腫先照會泌尿科做 RUG，勿盲插導尿管"],
      youtubeLinks: [
        {
          title: "Correct Pelvic Binder Placement (Greater Trochanter)",
          purpose: "確認骨盆帶正確綁在大轉子高度＋下肢內旋",
          url: yt("pelvic binder placement greater trochanter trauma"),
        },
        {
          title: "Young-Burgess Pelvic Fracture Classification",
          purpose: "快速判讀 APC / LC / VS 與 Inlet Outlet X-ray",
          url: yt("young burgess pelvic ring fracture classification radiology"),
        },
      ],
    },
    classifications: [
      {
        system: "Young-Burgess（APC / LC / VS / CM）",
        summary: "APC1 (<2.5cm 穩) / APC2 (>2.5cm 後環部分斷) / APC3 (全斷高休克)；LC1–3；VS 垂直不穩",
        decisionCutoff: "Symphysis > 2.5 cm、SI 全斷、垂直移位、移位完全薦骨骨折 → 需前後環同步固定",
      },
      {
        system: "FFP（老人脆弱性骨盆骨折 I–IV）",
        summary: "FFP I 僅前環；II 非移位後環；III/IV 移位單/雙側後環",
        decisionCutoff: "FFP I 多保守 WBAT；若痛到無法下床（~22%）或 FFP III/IV → 前後環微創經皮螺釘固定",
      },
    ],
    ageOrContextPearls: {
      elderly:
        "低能量跌倒恥骨枝骨折必做 CT 確認後環（FFP）；1 年死亡率達 15–20%，止痛無法下床者可評估經皮前後環固定降臥床併發症。",
      youngOrHighEnergy:
        "休克型死亡多源於頭胸腹合併傷！先依 ATLS 復甦＋大轉子綁 Binder＋Contrast CT → 有出血點 60 分鐘內 Angioembolization。",
    },
    medicalAndEchoNote:
      "高能量骨盆出血首重 Massive transfusion、TXA、凝血功能（TEG/INR/Fibrinogen）與抗凝血反轉；高齡 FFP 需手術者 **> 75 歲確認半年內心超（TTE）**。",
    visualAlgorithm: {
      diagramKind: "pelvic_ring",
      headerTag: "AO 61 • Young-Burgess / FFP",
      aoCode: "AO/OTA 61A–C • Denis Sacrum",
      anatomicalCallouts: [
        "1. 休克先綁 Binder 在大轉子高度!",
        "2. 查尿道出血＋會陰/直腸排開放",
        "3. 前環斷 90% 藏後環傷 → 必做 CT",
        "4. 手術原則：前後環同步固定",
      ],
      entryStep: "ATLS 血壓＋大轉子綁 Binder＋查會陰/尿道/L5-S1 → Pelvis AP + CT",
      imagingCheck: "血行動力學穩不穩？後環（SI/Sacrum）是否完全斷裂或垂直移位？",
      branches: [
        {
          condition: "血行動力學不穩 / Contrast CT 見動脈滲漏",
          action: "救命止血優先",
          fixationOrPlan: "Binder + 大量輸血 + Angioembolization（< 60 min）或 Ex-fix + Preperitoneal Packing",
          tone: "danger",
        },
        {
          condition: "APC I (< 2.5 cm)、穩定 LC1 / FFP I（無後環不穩）",
          action: "保守早下床",
          fixationOrPlan: "依疼痛 WBAT＋止痛＋1–2 週追 X-ray（FFP 頑痛無法下床改微創手術）",
          tone: "ok",
        },
        {
          condition: "APC II/III (> 2.5 cm)、不穩 LC2/3、VS、Spinopelvic dissociation",
          action: "48h 內確定固定",
          fixationOrPlan: "前後環同步固定（經皮 IS/Transsacral screw + Symphysis plate / Ex-fix / INFIX）",
          tone: "primary",
        },
      ],
      redFlagBanner:
        "Binder 必綁大轉子高度！尿道口出血禁盲插 Foley；切忌反覆搖晃骨盆！雙側薦骨斷必看 Sagittal CT 排馬尾壓迫",
    },
    references: {
      orthoNoteLabel: "OrthoNote：骨盆環損傷（Pelvic Ring Injuries）",
      orthoNoteSlug: "0.整合筆記/骨盆環損傷",
      aoSurgeryRef: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/pelvic-ring",
      orthobullets: "https://www.orthobullets.com/trauma/1030/pelvic-ring-fractures",
      radiopaedia: "https://radiopaedia.org/articles/pelvic-ring-fracture",
    },
    reportTemplate: {
      defaultDxEn: "pelvic ring fracture",
      classificationOptions: [
        "Young-Burgess LC1 / FFP I-II",
        "Young-Burgess APC II (> 2.5 cm)",
        "Young-Burgess APC III (unstable)",
        "Vertical shear (VS)",
        "Spinopelvic dissociation",
        "Isolated pubic ramus / Coccyx fx",
      ],
      defaultPeLines: [
        "生命徵象穩定（或註明 BP/HR，已於大轉子高度綁 Pelvic binder）",
        "無尿道口出血／會陰直腸開放傷；雙下肢 L5/S1 肌力感覺、Saddle sensation 與 DP/PT pulse intact",
      ],
      extraPromptHints: ["BP/HR/Hb/Lactate 與是否已綁 Binder", "有無血尿或會陰開放傷", "CT 後環 SI/Sacrum 狀態"],
    },
  },
  {
    id: "subtrochanteric-femur",
    domain: "lower_extremity",
    domainLabel: "骨盆與下肢骨折",
    titleZh: "股骨轉子下與非典型骨折（AFF）",
    titleEn: "Subtrochanteric & Atypical Femur Fx",
    shortLabel: "Subtroch / AFF",
    aliases: [
      "subtrochanteric",
      "subtroch",
      "atypical femur",
      "atypical femoral",
      "aff",
      "bisphosphonate",
      "dreaded black line",
      "轉子下",
      "股骨轉子下",
      "非典型股骨",
      "非典型骨折",
      "转子下",
    ],
    urgency: "urgent",
    urgencyNote:
      "若為低能量橫形＋外側皮質增厚（**AFF**）：**務必加照對側全股骨 X-ray（28–54% 雙側！）**並停用雙磷酸鹽！",
    adjacentJoints: [
      "**對側全股骨**（AFF 必照！沒照會漏掉對側不完全骨折！）",
      "同側股骨頸（排除合併頸部骨折）與膝關節",
    ],
    mustNotMiss: [
      "雙側 Atypical Femur Fracture（AFF 合併對側率 28–54%，看外側皮質增厚 Beaking 與 Dreaded black line）",
      "骨轉移 Pathologic fracture（低能量轉子下非 AFF 者必問癌症史！）",
      "典型移位力：近端骨塊被 Iliopsoas/Gluteus medius 拉成 **屈曲＋外展＋外旋**，易內翻不良癒合！",
    ],
    imaging: {
      standardViews: [
        "Pelvis AP + 患側全股骨 AP/Lat（含髖與膝）",
        "疑似 AFF → **加照對側全股骨 AP/Lat**！",
      ],
      specialViews: ["對側有大腿前外側隱痛但 X-ray 不明 → 加排對側股骨 MRI"],
      keyFeatures: [
        "定義：小轉子下緣往下 **5 cm 內**之骨折（受力極大，內側壓力/外側張力）",
        "ASBMR AFF 特徵：低能量、橫形／短斜、**外側皮質增厚（Lateral cortical beaking）**、內側尖刺（Medial spike）、無粉碎",
        "不完全 AFF 找 **Dreaded black line**（外側皮質透亮裂縫）",
      ],
      ctOrMriCriteria: [
        "多數 X-ray 即可診斷；若懷疑合併同側 Femoral neck 骨折或 Pathologic lesion（骨轉移）加做 CT；對側隱痛排不完全 AFF 做 MRI。",
      ],
    },
    physicalExam: {
      inspectionAndDeformity: [
        "患肢短縮外旋、近端大腿腫脹變形；確認皮膚完整無開放傷口、評估 **Wrinkle sign** 與大腿張力",
      ],
      neurovascular: ["遠端 DP/PT 脈搏、足背屈／蹠屈與感覺正常"],
      softTissueRedFlags: ["問清 **Bisphosphonate / Denosumab** 使用年數，以及過去數週有無**雙側大腿前外側前驅痛（Prodromal thigh pain）**"],
      specialTests: ["壓痛檢查對側大腿前外側"],
      youtubeLinks: [
        {
          title: "Subtrochanteric Fracture Deforming Forces & Reduction",
          purpose: "理解近端屈曲外展外旋的變形力與復位要訣",
          url: yt("subtrochanteric femur fracture deforming forces reduction"),
        },
      ],
    },
    classifications: [
      {
        system: "AO/OTA 32（轉子下）& ASBMR AFF 診斷條件",
        summary: "所有完全性轉子下／AFF 骨折一律手術（Long reamed CMN）",
        decisionCutoff:
          "不完全 AFF 若有頑固痛、Dreaded black line 或轉子下位置 → 預防性 Long CMN；AFF 立即停用雙磷酸鹽＋補 Ca/Vit D",
      },
    ],
    ageOrContextPearls: {
      elderly:
        "必問骨鬆用藥史（Alendronate/Zoledronate/Denosumab）與癌症史；**超過 75 歲確認半年內心超（TTE）**並 24–48h 內盡早手術。",
      youngOrHighEnergy: "年輕人多屬高能量創傷，依 ATLS 排多處傷與大量失血（可失血 1,000–1,500 mL）。",
    },
    medicalAndEchoNote:
      "轉子下出血量大需備血、查抗凝血藥，**> 75 歲確認半年內心超（TTE）**；AFF 術後會診內分泌停 BP 並評估 Teriparatide。",
    visualAlgorithm: {
      diagramKind: "subtrochanteric",
      headerTag: "AO 32 • Subtrochanteric / AFF",
      aoCode: "Subtroch (≤ 5 cm) • ASBMR AFF",
      anatomicalCallouts: [
        "1. 典型變形：近端屈曲＋外展＋外旋",
        "2. AFF 必照對側全股骨 (28–54% 雙側!)",
        "3. 問骨鬆藥 (BP/Prolia) 與癌症史",
        "4. 必用 Long CMN（禁短釘/SHS!）",
      ],
      entryStep: "全股骨 AP/Lat + 問 BP 骨鬆藥/癌症史 + 疑 AFF 必照對側全股骨",
      imagingCheck: "是否為完全骨折？有無對側 AFF（Dreaded black line）或骨轉移？",
      branches: [
        {
          condition: "完全性 Subtrochanteric / AFF 骨折",
          action: "一律手術固定",
          fixationOrPlan: "解剖復位防內翻 (Varus!) → Long Reamed Cephalomedullary Nail (CMN)；AFF 立即停 BP",
          tone: "primary",
        },
        {
          condition: "不完全 AFF（有痛 / Dreaded black line / 轉子下）",
          action: "預防性內固定",
          fixationOrPlan: "預防性 Long CMN（癒合率 100%，免拖成完全斷裂）＋停 BP＋補 Ca/Vit D",
          tone: "warn",
        },
        {
          condition: "懷疑骨轉移 Pathologic Fracture",
          action: "分期確認非原發肉瘤",
          fixationOrPlan: "術中切片＋Long CMN（保護全股骨頸到遠端）± 術後放療",
          tone: "danger",
        },
      ],
      redFlagBanner:
        "AFF 沒照對側全股骨是大忌！切忌內翻 (Varus) 固定（極易斷釘不癒合）；轉子下禁用短釘與單純 SHS",
    },
    references: {
      orthoNoteLabel: "OrthoNote：股骨轉子下與非典型骨折",
      orthoNoteSlug: "0.整合筆記/股骨轉子下與非典型骨折",
      aoSurgeryRef: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/femoral-shaft",
      orthobullets: "https://www.orthobullets.com/trauma/1039/subtrochanteric-fractures",
      radiopaedia: "https://radiopaedia.org/articles/atypical-femoral-fracture",
    },
    reportTemplate: {
      defaultDxEn: "subtrochanteric femur fracture",
      classificationOptions: [
        "Atypical femur fracture (AFF, complete)",
        "Incomplete AFF (dreaded black line)",
        "High-energy subtrochanteric fx",
        "Pathologic subtrochanteric fx",
      ],
      defaultPeLines: [
        "大腿近端腫脹短縮變形，皮膚完整無 open wound，大腿軟室可壓（compartment soft）",
        "遠端 DP/PT pulse 及感覺運動 intact；已確認對側大腿有無壓痛及照對側 X-ray",
      ],
      extraPromptHints: ["有無長期使用 Bisphosphonate / Denosumab", "對側股骨 X-ray 結果", "是否已備血與心超評估"],
    },
  },
  {
    id: "periprosthetic-fracture",
    domain: "lower_extremity",
    domainLabel: "骨盆與下肢骨折",
    titleZh: "人工關節周圍骨折（THA / TKA）",
    titleEn: "Periprosthetic Fracture (THA / TKA)",
    shortLabel: "Periprosthetic Fx",
    aliases: [
      "periprosthetic",
      "vancouver",
      "ppf",
      "tha fracture",
      "tka fracture",
      "unified classification",
      "人工關節周圍骨折",
      "人工髖骨折",
      "人工膝骨折",
      "假體周圍骨折",
      "人工关节周围骨折",
    ],
    urgency: "urgent",
    urgencyNote:
      "核心決策：**判斷假體穩不穩（B1 vs B2/B3）**＋追問**原開刀醫院/年份/假體廠牌**＋排除潛在 PJI 感染！",
    adjacentJoints: [
      "同側整根股骨／脛骨（確認有無另一端假體形成 Interprosthetic fracture！）",
    ],
    mustNotMiss: [
      "把鬆動假體（Vancouver B2）誤判為穩定（B1）只做鋼板 ORIF → 極高失敗率！",
      "漏問**骨折前有無大腿痛（Start-up thigh pain）**（代表骨折前假體就已鬆動！）",
      "漏查原假體廠牌型號（若需換頭/liner 或長柄翻修必須先叫對廠商器械）",
      "潛在低度感染 PJI（若骨折前反覆紅腫滲液，抽血＋考慮抽關節液）",
    ],
    imaging: {
      standardViews: [
        "整根患骨全場 AP/Lat（必包含整個假體柄與遠近端關節！）",
        "**調閱骨折前舊 X-ray 對比**（最關鍵！看有沒有原本就存在的 Radiolucent line、Osteolysis 或 Subsidence）",
      ],
      specialViews: ["必要時補 Oblique view 看假體與水泥鞘有無裂縫"],
      keyFeatures: [
        "Vancouver A（轉子區）、**B1（柄周圍、假體穩）**、**B2（柄周圍、假體鬆、骨量夠）**、**B3（假體鬆＋骨量極差）**、C（柄尖遠端）",
        "找 **Subsidence（下沉）**、**Cement mantle fracture（骨水泥裂）**、寬 > 2 mm 透亮帶＝假體鬆動（B2/B3）",
        "TKA 周圍（Lewis-Rorabeck / Su）：看股骨組件穩不穩、遠端骨塊夠不夠打 Retrograde nail 或 Locking plate",
      ],
      ctOrMriCriteria: [
        "若 X-ray 無法判斷假體是否鬆動、骨缺損範圍或關節面/TKA box 完整性 → 安排 **Metal-artifact-reduction (MAR) CT**。",
      ],
    },
    physicalExam: {
      inspectionAndDeformity: [
        "檢視舊開刀疤痕位置（規劃切口）、局部腫脹與 **Wrinkle sign**、有無舊竇道或紅腫滲液",
      ],
      neurovascular: ["遠端 DP/PT 脈搏與 Sciatic / Peroneal nerve 感覺運動功能"],
      softTissueRedFlags: ["務必追問：**骨折前走路就會痛嗎？（Start-up pain）**＋原假體開刀年份、醫院與廠牌"],
      specialTests: ["若有感染疑慮確認 CRP/ESR（但急性骨折也會高，需配合病史與抽關節液）"],
      youtubeLinks: [
        {
          title: "Vancouver Classification Periprosthetic Hip Fx",
          purpose: "快速分辨 B1（固定）vs B2/B3（長柄翻修）",
          url: yt("vancouver classification periprosthetic femur fracture orthobullets"),
        },
      ],
    },
    classifications: [
      {
        system: "Vancouver（THA）& UCS（通用人工關節周圍分型）",
        summary: "B1（假體穩）vs B2（假體鬆、骨量足）vs B3（假體鬆、骨量差）vs C（柄尖遠端）",
        decisionCutoff: "穩定（B1/C）→ 保護整骨 ORIF（Locking plate + Cable）；鬆動（B2/B3）→ 跨骨折長柄 Revision THA（或 DFR）",
      },
      {
        system: "TKA 周圍股骨骨折（Lewis-Rorabeck / Su）",
        summary: "Type I 無移位穩 / Type II 移位穩 / Type III 假體鬆動",
        decisionCutoff: "穩固 → Distal femur locking plate 或 Retrograde nail（確認 open-box 設計）；鬆動/骨極少 → Revision / DFR",
      },
    ],
    ageOrContextPearls: {
      elderly:
        "這類病人多高齡且合併症多，目標是能**術後早期負重**；務必提早備血、**> 75 歲確認半年內心超（TTE）**並查清原假體廠牌。",
    },
    medicalAndEchoNote:
      "翻修手術時間長、出血量高：**> 75 歲確認半年內心超（TTE）**、完整凝血與抗凝血藥停藥時間、提早備血（PRBC）。",
    visualAlgorithm: {
      diagramKind: "periprosthetic",
      headerTag: "UCS • Vancouver A–C",
      aoCode: "Vancouver B1 vs B2/B3",
      anatomicalCallouts: [
        "1. 第一關鍵：假體穩 (B1) 還是鬆 (B2)?",
        "2. 必問：骨折前有大腿痛嗎？調舊片!",
        "3. 必查：原假體廠牌、年份與開刀醫院",
        "4. 必問原傷口有無紅腫排 PJI",
      ],
      entryStep: "全骨 X-ray + 調舊片 + 問骨折前痛與假體廠牌 + NV/疤痕檢查",
      imagingCheck: "假體是否鬆動（透亮帶/下沉/水泥裂）？骨量是否足夠？",
      branches: [
        {
          condition: "假體穩固（Vancouver B1 / C 或 TKA Type I–II 穩）",
          action: "保護整骨 ORIF",
          fixationOrPlan: "Locking Plate + Cable/Cerclage（跨足假體避開應力集中；TKA 穩定亦可評 Retrograde nail）",
          tone: "primary",
        },
        {
          condition: "假體鬆動（Vancouver B2 / TKA Type III）",
          action: "跨骨折長柄翻修",
          fixationOrPlan: "取出鬆動假體 → 長柄翻修假體（Modular tapered fluted stem 跨過骨折 ≥ 2 倍骨徑）＋鋼纜",
          tone: "warn",
        },
        {
          condition: "假體鬆動＋骨量極差（B3 / 極粉碎低位 TKA）或合併 PJI",
          action: "腫瘤型置換或兩階段",
          fixationOrPlan: "無感染 → Proximal/Distal Femoral Replacement (PFR/DFR)；合併 PJI → 先清創＋抗生素 Spacer",
          tone: "danger",
        },
      ],
      redFlagBanner:
        "把 B2（鬆動）當 B1 只鎖鋼板＝高失敗！務必調舊片、問骨折前疼痛，並提早查清原假體廠牌叫貨",
    },
    references: {
      orthoNoteLabel: "OrthoNote：人工關節周圍骨折",
      orthoNoteSlug: "0.整合筆記/人工關節周圍骨折",
      aoSurgeryRef: "https://surgeryreference.aofoundation.org/orthopedic-trauma/periprosthetic-fractures/hip",
      orthobullets: "https://www.orthobullets.com/recon/5007/tha-periprosthetic-fracture",
      radiopaedia: "https://radiopaedia.org/articles/vancouver-classification-of-periprosthetic-femoral-fractures",
    },
    reportTemplate: {
      defaultDxEn: "periprosthetic fracture",
      classificationOptions: [
        "THA Vancouver B1 (stable stem)",
        "THA Vancouver B2 (loose stem)",
        "THA Vancouver B3 (loose + poor bone)",
        "THA Vancouver C",
        "TKA periprosthetic distal femur (Rorabeck II/III)",
      ],
      defaultPeLines: [
        "原手術疤痕癒合良好無滲液紅腫，患肢腫脹變形、Wrinkle sign 狀態已記錄",
        "遠端 DP/PT pulse 及感覺運動 intact；已確認骨折前有無疼痛及原假體開刀年份／廠牌",
      ],
      extraPromptHints: ["假體判斷穩定 (B1) 或鬆動 (B2)", "原開刀醫院/年份/廠牌", "是否已有舊片比對與備血"],
    },
  },
  {
    id: "distal-femur",
    domain: "lower_extremity",
    domainLabel: "骨盆與下肢骨折",
    titleZh: "遠端股骨骨折（含 Hoffa）",
    titleEn: "Distal Femur Fracture (incl. Hoffa)",
    shortLabel: "Distal Femur Fx",
    aliases: [
      "distal femur",
      "supracondylar femur",
      "intercondylar femur",
      "hoffa",
      "33a",
      "33b",
      "33c",
      "遠端股骨",
      "股骨遠端",
      "股骨髁",
      "远端股骨",
      "股骨远端",
    ],
    urgency: "urgent",
    urgencyNote:
      "**40% 合併冠狀面 Hoffa fracture（X-ray 極易漏診！）→ 常規做 Knee CT**，並必測雙腳血管 **ABI / AAI**！",
    adjacentJoints: [
      "同側髖與股骨頸（全股骨 X-ray 排雙層骨折）",
      "同側脛骨平台與膝韌帶（排 Floating knee，血管傷 21%！）",
    ],
    mustNotMiss: [
      "Popliteal artery 血管損傷（股骨遠端骨塊被 Gastrocnemius 往後拉頂迫膕動脈！必測 ABI/AAI）",
      "冠狀面 **Hoffa fracture**（發生率高達 40%，尤其外側髁，沒做 CT 幾乎必漏！）",
      "膝前微小穿刺開放傷口（Saline load test 排關節腔相通）",
    ],
    imaging: {
      standardViews: ["Knee AP + Lat + 全股骨含髖 AP/Lat"],
      specialViews: ["必要時牽引下 X-ray 看關節面復位度"],
      keyFeatures: [
        "典型變形：Gastrocnemius 把遠端骨塊拉向**後方屈曲（Recurvatum/Apex posterior）**，威脅膕動脈！",
        "AO 33A（關節外）/ 33B（部分關節，33B3＝**Hoffa 冠狀面**）/ 33C（完全關節內）",
      ],
      ctOrMriCriteria: [
        "**常規做 2D/3D Knee CT**：幾乎所有遠端股骨骨折都建議做 CT，用來揪出 **40% 隱匿 Hoffa 骨折**與規劃關節面復位螺釘方向！",
      ],
    },
    physicalExam: {
      inspectionAndDeformity: [
        "膝關節腫脹積血、**Wrinkle sign (+/-)**、找膝前微小開放傷口（若有疑慮考慮 Saline load）",
      ],
      neurovascular: [
        "**必測遠端脈搏＋雙腳 ABI / AAI**（差異 > 10% 或 ABI < 0.9 → 立刻 CTA！）＋ Common peroneal nerve（足背屈）",
      ],
      softTissueRedFlags: ["合併血管傷必先上跨膝 Ex-fix 穩住長度再修補血管，防操作扯斷吻合口"],
      specialTests: ["確認同側小腿 Compartment soft、無 Floating knee"],
      youtubeLinks: [
        {
          title: "Distal Femur & Hoffa Fracture Imaging",
          purpose: "辨識 AO 33 分型與冠狀面 Hoffa 骨片",
          url: yt("distal femur fracture hoffa fracture CT classification"),
        },
      ],
    },
    classifications: [
      {
        system: "AO/OTA 33A / 33B (B3 = Hoffa) / 33C",
        summary: "距關節面 15 cm 內之遠端股骨骨折；40% 伴 Hoffa 冠狀面裂線",
        decisionCutoff: "幾乎一律手術（目標 24–48h 內）：關節面先解剖復位（含 Hoffa lag screws）再橋接固定（Lateral locking plate / Retrograde IMN / 骨鬆雙板或 Nail-Plate / DFR）",
      },
    ],
    ageOrContextPearls: {
      elderly:
        "骨鬆老人遠端股骨骨折死亡率接近髖部骨折！趨勢為早期手術並追求**立即負重**（Nail-Plate combination、雙鋼板或 Distal Femoral Replacement）；**> 75 歲確認半年內心超**。",
      youngOrHighEnergy: "高能量必排血管傷、Floating knee 與 ACL/韌帶合併傷。",
    },
    medicalAndEchoNote:
      "老人遠端股骨屬高危脆弱性骨折：**> 75 歲確認半年內心超（TTE）**、抗凝血藥停藥時間與備血，目標 24–48h 內固定。",
    visualAlgorithm: {
      diagramKind: "distal_femur",
      headerTag: "AO 33 • Distal Femur / Hoffa",
      aoCode: "AO/OTA 33A–C • 40% Hoffa",
      anatomicalCallouts: [
        "1. 必做 CT 抓 40% 冠狀面 Hoffa!",
        "2. Gastrocnemius 往後拉 → 必測 ABI!",
        "3. 照全股骨排同側髖/膝雙層傷",
        "4. 復位目標：6–7° Valgus + 關節平",
      ],
      entryStep: "全股骨+膝 X-ray + 測 ABI/Peroneal n. + 常規做 2D/3D Knee CT",
      imagingCheck: "有無血管傷/開放/嚴重腫脹？有無 Hoffa 冠狀面骨折？骨質如何？",
      branches: [
        {
          condition: "血管傷 (ABI < 0.9) / 嚴重開放 IIIB-C / 多創傷延遲 > 24–36h",
          action: "先跨膝外固定",
          fixationOrPlan: "立即 Spanning Ex-fix（先穩長度再血管修補）→ 軟組織穩定後確定固定",
          tone: "danger",
        },
        {
          condition: "一般閉鎖 33A / 33B / 33C（含 Hoffa）",
          action: "24–48h 內 ORIF / IMN",
          fixationOrPlan: "先直視復位關節面＋Hoffa countersunk lag screws → Lateral locking plate 或 Retrograde IMN",
          tone: "primary",
        },
        {
          condition: "重度骨鬆老人極粉碎無法固定",
          action: "立即負重策略",
          fixationOrPlan: "Nail-Plate combination / 雙鋼板，或直接行 Distal Femoral Replacement (DFR)",
          tone: "warn",
        },
      ],
      redFlagBanner:
        "沒做 CT 會漏掉 40% Hoffa 骨折！必測雙腳 ABI 排膕動脈傷；開放/血管傷先跨膝 Ex-fix",
    },
    references: {
      orthoNoteLabel: "OrthoNote：遠端股骨骨折",
      orthoNoteSlug: "0.整合筆記/遠端股骨骨折",
      aoSurgeryRef: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/distal-femur",
      orthobullets: "https://www.orthobullets.com/trauma/1041/distal-femur-fractures",
      radiopaedia: "https://radiopaedia.org/articles/distal-femoral-fracture",
    },
    reportTemplate: {
      defaultDxEn: "distal femur fracture",
      classificationOptions: [
        "AO 33A (extra-articular)",
        "AO 33B3 (Hoffa coronal fx)",
        "AO 33C (complete articular)",
      ],
      defaultPeLines: [
        "膝周腫脹積血，Wrinkle sign 狀態已記錄，無開放性穿刺傷口",
        "雙腳 ABI ≥ 0.9、DP/PT pulse 正常，Common peroneal nerve 正常，小腿 compartment soft",
      ],
      extraPromptHints: ["CT 有無 Hoffa fracture", "ABI 數值與是否已做全股骨片", "軟組織是否適合直接 ORIF"],
    },
  },
  {
    id: "patella-extensor",
    domain: "lower_extremity",
    domainLabel: "骨盆與下肢骨折",
    titleZh: "髕骨骨折／脫位與伸肌機制損傷",
    titleEn: "Patella Fx / Dislocation & Extensor Injury",
    shortLabel: "Patella / Extensor",
    aliases: [
      "patella",
      "patellar",
      "quadriceps tendon",
      "patellar tendon",
      "extensor mechanism",
      "bipartite patella",
      "insall-salvati",
      "髕骨",
      "臏骨",
      "膝蓋骨",
      "髕骨骨折",
      "髕骨脫位",
      "股四頭肌斷裂",
      "髕腱斷裂",
      "髌骨",
      "髌骨骨折",
      "髌骨脱位",
    ],
    urgency: "standard",
    urgencyNote:
      "床邊唯一關鍵 PE：**能不能主動伸直抬腿（Active SLR）？** 若開放擦傷疑通關節做 Saline load test！",
    adjacentJoints: [
      "同側髖臼與股骨幹（Dashboard 撞擊常合併！）",
    ],
    mustNotMiss: [
      "伸直機制斷裂（無法 Active SLR）：即便 X-ray 沒明顯骨折，看 **Patella alta（髕腱斷）** 或 **Patella baja（股四頭肌腱斷）**！",
      "把先天 **Bipartite patella**（雙側常見、位在 **Superolateral**、邊緣平滑）誤當骨折開刀！",
      "髕骨脫位復位後必找 **Osteochondral fracture（股骨外髁/髕骨內側游離骨片）**",
    ],
    imaging: {
      standardViews: ["Knee AP + **True Lateral** + Skyline / Sunrise（髕骨脫位必照）"],
      specialViews: ["對側膝 X-ray（懷疑 Bipartite patella 時對照）"],
      keyFeatures: [
        "True Lateral 量 **Insall-Salvati ratio（髕腱長/髕骨長，正常 0.8–1.2）**：> 1.2＝Patella alta（髕腱斷）；< 0.8＝Patella baja（股四頭肌腱斷）",
        "關節面階差 **> 2 mm** 或骨折縫隙 **> 3 mm** → 需手術固定",
        "Bipartite patella 位在 **Superolateral（外上角）** 且皮質圓滑，勿誤判！",
      ],
      ctOrMriCriteria: [
        "嚴重粉碎／下極撕脫（Inferior pole）評估骨塊大小 → 加做 **Knee CT**；懷疑肌腱斷裂或髕骨脫位找 MPFL/軟骨碎片 → 排超音波或 MRI。",
      ],
    },
    physicalExam: {
      inspectionAndDeformity: [
        "觸診髕骨表面凹陷或上下極肌腱缺口；檢視膝前皮膚擦傷（防開放通關節）、腫脹與 **Wrinkle sign**",
      ],
      neurovascular: ["遠端 DP/PT 脈搏與足背屈正常"],
      softTissueRedFlags: [
        "若因關節血腫劇痛無法測 SLR → 可無菌抽血腫＋打關節內局麻後再重測 **Active SLR**！",
      ],
      specialTests: ["**Active Straight Leg Raise (SLR)**：能否抗重力主動伸直抬腿（決定手術與否最核心！）"],
      youtubeLinks: [
        {
          title: "Patella & Extensor Mechanism Exam (SLR)",
          purpose: "正確測試伸直機制與分辨股四頭肌/髕腱斷裂",
          url: yt("patellar fracture extensor mechanism straight leg raise exam"),
        },
      ],
    },
    classifications: [
      {
        system: "AO 34（髕骨骨折）與伸肌機制損傷",
        summary: "橫形（最常見）、粉碎星狀、下極撕脫、垂直形；以及股四頭肌腱 / 髕腱斷裂",
        decisionCutoff:
          "能主動 SLR＋位移 < 3 mm＋階差 < 2 mm → Hinged brace 鎖伸直保守；無法 SLR 或移位 ≥ 3 mm → ORIF（空心釘穿纜／縫線張力帶或鎖定網板）；肌腱斷裂 2–3 週內修補",
      },
    ],
    ageOrContextPearls: {
      elderly: "股四頭肌腱斷裂好發 > 40 歲（或類固醇/DM/洗腎）；骨鬆髕骨骨折改用鎖定網板或縫線張力帶減低鋼絲刺激拆除率。",
      youngOrHighEnergy: "髕腱斷裂好發 < 40 歲；Dashboard 傷必查同側髖臼與 PCL。",
    },
    medicalAndEchoNote:
      "膝前軟組織若嚴重擦傷水泡，閉鎖骨折可等 1–2 週待皮膚改善再開；> 75 歲需手術者確認半年內心超（TTE）。",
    visualAlgorithm: {
      diagramKind: "patella",
      headerTag: "AO 34 • Patella & Extensor",
      aoCode: "Insall-Salvati 0.8–1.2 • SLR",
      anatomicalCallouts: [
        "1. 必測主動 SLR（伸直機制完整嗎?）",
        "2. 縫隙 > 3 mm 或階差 > 2 mm → 手術",
        "3. Lat 查 Insall-Salvati (Alta / Baja)",
        "4. 外上角平滑勿誤認 Bipartite!",
      ],
      entryStep: "Knee AP/True Lat/Skyline + 膝前皮膚查開放 + 測主動 SLR",
      imagingCheck: "能不能主動 SLR？骨折縫隙 ≥ 3 mm / 階差 ≥ 2 mm？有無肌腱斷裂？",
      branches: [
        {
          condition: "能主動 SLR 且移位 < 3 mm / 階差 < 2 mm / 垂直骨折",
          action: "保守鎖伸直",
          fixationOrPlan: "Hinged knee brace 鎖 0° 伸直（老人可用 Cylinder cast）、立即 PWB→WBAT、追蹤 X-ray",
          tone: "ok",
        },
        {
          condition: "無法 SLR 或移位 ≥ 3 mm / 階差 ≥ 2 mm",
          action: "解剖復位 ORIF",
          fixationOrPlan: "空心螺釘穿纜/高強縫線張力帶或鎖定網板（下極粉碎可 Krackow 縫合或 Partial patellectomy）",
          tone: "primary",
        },
        {
          condition: "股四頭肌腱（Patella baja）或髕腱斷裂（Patella alta）",
          action: "2–3 週內修補",
          fixationOrPlan: "經骨隧道／錨釘修補肌腱（排延遲攣縮；開放性髕骨骨折則急診清創固定）",
          tone: "warn",
        },
      ],
      redFlagBanner:
        "必測主動 SLR！血腫太痛可抽吸局麻再測；勿把外上角 Bipartite patella 當骨折開！",
    },
    references: {
      orthoNoteLabel: "OrthoNote：髕骨骨折與伸肌機制損傷",
      orthoNoteSlug: "0.整合筆記/髕骨骨折與伸肌機制損傷",
      aoSurgeryRef: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/patella",
      orthobullets: "https://www.orthobullets.com/trauma/1043/patella-fracture",
      radiopaedia: "https://radiopaedia.org/articles/patellar-fracture",
    },
    reportTemplate: {
      defaultDxEn: "patella fracture",
      classificationOptions: [
        "Transverse patella fx (displaced)",
        "Comminuted / Stellate patella fx",
        "Nondisplaced patella fx",
        "Quadriceps tendon rupture (Patella baja)",
        "Patellar tendon rupture (Patella alta)",
        "Patellar dislocation",
      ],
      defaultPeLines: [
        "膝前腫脹、皮膚完整無開放傷口；主動 SLR 無法抬起（或完整可抗重力抬腿）",
        "遠端 DP/PT pulse 與神經感覺正常，已上 Knee immobilizer 固定",
      ],
      extraPromptHints: ["主動 SLR 結果（陽性/陰性）", "移位/階差 mm 數", "膝前擦傷/水泡狀態"],
    },
  },
  {
    id: "tibia-fibula-shaft",
    domain: "lower_extremity",
    domainLabel: "骨盆與下肢骨折",
    titleZh: "脛腓骨骨幹骨折（與腔室症候群）",
    titleEn: "Tibia & Fibula Shaft Fracture",
    shortLabel: "Tibia/Fibula Shaft",
    aliases: [
      "tibia shaft",
      "tibial shaft",
      "fibula shaft",
      "tibia and fibula",
      "tib fib",
      "tib-fib",
      "compartment syndrome",
      "floating knee",
      "脛骨幹",
      "脛腓骨",
      "脛骨骨幹",
      "小腿骨折",
      "腓骨幹",
      "腔室症候群",
      "胫骨",
      "胫腓骨",
      "小腿骨折",
    ],
    urgency: "emergent",
    urgencyNote:
      "**腔室症候群（Compartment syndrome）頭號好發部位！** 見 Skin tenting 立即復位上 Splint，環周必找小開放傷！",
    adjacentJoints: [
      "同側膝關節（排 Floating knee & 近端 1/3 隱匿 Tibial plateau 延伸）",
      "同側踝關節（**遠端 1/3 螺旋脛骨幹骨折極高機率合併 Posterior malleolus 骨折！**）",
    ],
    mustNotMiss: [
      "**Acute Compartment Syndrome**（前腔室最常見！連續評估疼痛不成比例、被動腳趾伸展痛、小腿緊繃；勿等沒脈搏才救！）",
      "內側皮下微小穿刺傷口＝**Open tibia fracture**（立即給 IV Cefazolin ± Gentamicin、破傷風、急診清創）",
      "遠端 1/3 螺旋骨折合併 **Posterior malleolus 骨折**（常規補 Ankle CT！）",
    ],
    imaging: {
      standardViews: ["整支 Tibia/Fibula 含膝與踝 AP + Lat"],
      specialViews: ["若僅孤立近端腓骨斷 → 檢查踝關節排 **Maisonneuve**！"],
      keyFeatures: [
        "遠端 1/3 螺旋脛骨幹骨折：高發同側 **Posterior malleolus**（術前先固定後踝防打釘位移！）",
        "近端 1/3 骨折易產生 **Valgus + Apex anterior** 變形；腓骨完整時單純脛骨幹易晚期內翻（Varus）",
        "保守容許度（Sarmiento brace）：冠狀 < 5°、矢狀 < 10°、旋轉 < 10°、短縮 ≤ 12 mm",
      ],
      ctOrMriCriteria: [
        "**遠端 1/3 螺旋脛骨幹骨折：常規加做 Ankle CT** 排除 Posterior malleolus 關節內延伸；近端 1/3 疑延伸至關節面做 Knee CT。",
      ],
    },
    physicalExam: {
      inspectionAndDeformity: [
        "360° 環周檢查小腿內側皮膚有無微小開放傷口、Skin tenting、局部腫脹與 **Wrinkle sign**",
      ],
      neurovascular: [
        "**連續追蹤 Compartment 4 腔室軟硬度＋被動伸展腳趾痛**＋ DP/PT 脈搏＋ Deep/Superficial peroneal（第一趾縫感覺、EHL）",
      ],
      softTissueRedFlags: [
        "疑腔室症候群立刻剪開所有繃帶敷料、腳擺心臟高度（勿抬太高降灌流）、量腔室壓（ΔP = DBP − ICP < 30 mmHg → 立即四腔室 Fasciotomy！）",
      ],
      specialTests: ["孤立腓骨骨折必查踝內側壓痛與 Mortise 排 Maisonneuve"],
      youtubeLinks: [
        {
          title: "Leg Compartment Syndrome Clinical Exam",
          purpose: "急診床邊辨識前/外側/後腔室症候群與被動伸展測試",
          url: yt("acute compartment syndrome lower leg physical exam passive stretch"),
        },
      ],
    },
    classifications: [
      {
        system: "AO/OTA 42A–C & Gustilo-Anderson（開放分型 I–IIIC）",
        summary: "閉鎖與 Gustilo I–IIIA 移位脛骨幹首選 Reamed IMN＋早期負重",
        decisionCutoff:
          "低能量閉鎖、短縮 ≤ 12 mm、對位 < 5°/10°/10° 可 Sarmiento brace；開放、短縮 > 12 mm、移位不穩 → Reamed IMN（IIIB/C 須皮瓣）",
      },
    ],
    ageOrContextPearls: {
      youngOrHighEnergy: "機車車禍常併開放傷與 Floating knee（血管傷 21%！），務必提早給抗生素並連續追蹤腔室。",
      elderly: "骨鬆遠端螺旋骨折必做 Ankle CT，術後以可早期負重固定為主。",
    },
    medicalAndEchoNote:
      "開放性骨折黃金時間給 IV 抗生素（I/II 給 Cefazolin；III 級加 Gentamicin/Ceftriaxone；農田污水加蓋厭氧菌）；> 75 歲查半年內心超。",
    visualAlgorithm: {
      diagramKind: "tibia_shaft",
      headerTag: "AO 42 • Tibia & Fibula Shaft",
      aoCode: "AO/OTA 42A–C • Gustilo I–III",
      anatomicalCallouts: [
        "1. 連續查 Compartment (ΔP < 30 急開!)",
        "2. 360° 找微小開放傷 → 立刻打 Abx!",
        "3. 遠端 1/3 螺旋 → 必做 Ankle CT!",
        "4. 移位首選 Reamed IMN (可早負重)",
      ],
      entryStep: "整支脛腓骨含膝踝 X-ray + 360° 查開放傷 + 連續評 Compartment & NV",
      imagingCheck: "有無腔室症候群/開放傷？遠端 1/3 螺旋（補 Ankle CT）？對位是否達標？",
      branches: [
        {
          condition: "Acute Compartment Syndrome 或 Skin Tenting / Open IIIB-C",
          action: "立即急症處置",
          fixationOrPlan: "腔室 → 立即雙切口四腔室 Fasciotomy；開放 → 立刻 IV Abx＋急診清創（IIIB/C 跨組皮瓣）",
          tone: "danger",
        },
        {
          condition: "移位閉鎖或 Gustilo I–IIIA 開放骨折",
          action: "Reamed IMN（主流）",
          fixationOrPlan: "清創＋Reamed Tibial IMN（若遠端 1/3 併後踝先固定後踝；術後立即依耐受負重）",
          tone: "primary",
        },
        {
          condition: "低能量閉鎖、短縮 ≤ 12 mm、對位佳 (< 5°/10°/10°)",
          action: "保守 Sarmiento Brace",
          fixationOrPlan: "Long leg splint 消腫後換 Functional brace 早負重，前 4 週每週追 X-ray 防內翻",
          tone: "ok",
        },
      ],
      redFlagBanner:
        "小腿骨折最怕漏掉 Compartment Syndrome！勿等沒脈搏才處理；遠端 1/3 螺旋必做 Ankle CT 排後踝骨折",
    },
    references: {
      orthoNoteLabel: "OrthoNote：成人脛腓骨骨幹骨折",
      orthoNoteSlug: "0.整合筆記/成人脛腓骨骨幹骨折",
      aoSurgeryRef: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/tibial-shaft",
      orthobullets: "https://www.orthobullets.com/trauma/1045/tibial-shaft-fractures",
      radiopaedia: "https://radiopaedia.org/articles/tibial-shaft-fracture",
    },
    reportTemplate: {
      defaultDxEn: "tibia and fibula shaft fracture",
      classificationOptions: [
        "Closed AO 42A/B/C",
        "Open Gustilo Type I/II",
        "Open Gustilo Type IIIA/B",
        "Distal 1/3 spiral + posterior malleolus",
        "Isolated fibula shaft fx",
      ],
      defaultPeLines: [
        "小腿腫脹變形、360° 檢視無開放傷口（或詳述 Gustilo 分級，已給 IV Abx），已復位上長腿 splint",
        "小腿四腔室 soft、無被動腳趾伸展痛，DP/PT pulse 與 Peroneal/Tibial nerve intact",
      ],
      extraPromptHints: ["Compartment 狀態與疼痛程度", "是否開放傷口與給藥時間", "遠端 1/3 螺旋是否已做 Ankle CT"],
    },
  },
  {
    id: "talus-fracture",
    domain: "lower_extremity",
    domainLabel: "骨盆與下肢骨折",
    titleZh: "距骨骨折與距下脫位",
    titleEn: "Talus Fracture & Subtalar Dislocation",
    shortLabel: "Talus Fx / Disloc",
    aliases: [
      "talus",
      "talar",
      "talar neck",
      "talar body",
      "hawkins",
      "subtalar dislocation",
      "canale view",
      "snowboarder",
      "距骨",
      "距骨骨折",
      "距骨頸",
      "距下脫位",
      "距骨颈",
    ],
    urgency: "emergent",
    urgencyNote:
      "**合併距下／踝關節脫位（Hawkins IIB/III/IV）頂迫皮膚＝骨科急症！立即復位防皮膚壞死**（復位後可待消腫再確定固定）！",
    adjacentJoints: [
      "內踝（常伴 Medial malleolus 骨折）與跟骨",
      "胸腰椎（高能量軸向衝擊／車禍踏板）",
    ],
    mustNotMiss: [
      "脫位距骨體頂迫皮膚發白壞死 → 閉鎖復位失敗須立刻進刀房急開復位！",
      "距骨頸血供逆行（Artery of tarsal canal），Hawkins III/IV 股骨頭級別超高 **AVN 風險（70–100%）**",
      "Lateral process fracture（Snowboarder's fracture，常誤當單純踝扭傷！）",
    ],
    imaging: {
      standardViews: ["Ankle AP/Mortise/Lat + Foot AP/Oblique/Lat"],
      specialViews: [
        "**Canale View**（足平放旋前 15°、球管斜 75°）：專看距骨頸內側粉碎與防內翻（Varus）！",
      ],
      keyFeatures: [
        "Hawkins 分型（距骨頸）：**I** 無移位；**II** 距下脫位；**III** 距下＋踝脫位；**IV** 距下＋踝＋距舟三關節脫位",
        "區分 Talar neck（骨折線在外側突前方）vs Talar body（涉及踝與距下關節面）",
        "術後 6–8 週追蹤 **Hawkins sign**（距骨圓頂軟骨下透亮帶＝血供正常、好預後！）",
      ],
      ctOrMriCriteria: [
        "**幾乎全部需要 Foot/Ankle CT**：距骨造型複雜，X-ray 嚴重低估關節面粉碎、距下關節涉入與內側頸壓縮。",
      ],
    },
    physicalExam: {
      inspectionAndDeformity: [
        "立刻檢查皮膚有無發白 **Tenting**、開放傷口、嚴重腫脹、水泡與 **Wrinkle sign (+/-)**",
      ],
      neurovascular: ["DP/PT 脈搏（若脫位壓迫脛後神經血管束立刻復位！）、足底/足背感覺與腳趾活動"],
      softTissueRedFlags: ["脫位已復位且無皮膚威脅時，確定 ORIF 可等腫脹消退（研究顯示延遲確定固定不增加 AVN，硬開反而傷口壞死！）"],
      specialTests: ["懷疑外側突骨折按壓外踝尖端前下方 1 cm"],
      youtubeLinks: [
        {
          title: "Talus Neck Fracture Hawkins Classification",
          purpose: "掌握 Hawkins I–IV、Canale view 與急診復位重點",
          url: yt("talar neck fracture hawkins classification orthobullets"),
        },
      ],
    },
    classifications: [
      {
        system: "Hawkins Classification（距骨頸 I–IV）",
        summary: "I 無移位 (AVN <15%)｜II 距下脫位 (20–50%)｜III 雙關節脫位 (70–100%)｜IV 三關節脫位 (~100%)",
        decisionCutoff: "僅完全無移位 Hawkins I 保守 NWB 6–8 週；Hawkins II–IV 與移位體/頭/外側突 → 雙切口解剖復位 ORIF（防 Varus malunion！）",
      },
    ],
    ageOrContextPearls: {
      youngOrHighEnergy: "多為車禍踩煞車或高處墜落；急診首要任務是**解除脫位壓迫皮膚**＋冰敷抬高＋補 CT。",
    },
    medicalAndEchoNote: "必問抽菸與糖尿病（極高傷口壞死率）；需急診復位者確認 NPO 時間。",
    visualAlgorithm: {
      diagramKind: "talus",
      headerTag: "AO 81 • Talus / Hawkins I–IV",
      aoCode: "Hawkins I–IV • Canale View",
      anatomicalCallouts: [
        "1. 脫位頂皮 → 急診立刻復位防壞死!",
        "2. 拍 Canale view + 必做 2D/3D CT",
        "3. 僅無移位 Hawkins I 保守",
        "4. 復位後等消腫 (Wrinkle+) 雙切口 ORIF",
      ],
      entryStep: "查皮膚發白 Tenting & NV → Ankle/Foot X-ray + Canale view + CT",
      imagingCheck: "是否合併脫位（Hawkins II–IV / Subtalar dislocation）？皮膚受威脅嗎？",
      branches: [
        {
          condition: "合併脫位 / 皮膚發白 Tenting / 開放骨折",
          action: "立即急症復位",
          fixationOrPlan: "鎮靜閉鎖復位（失敗立刻進 OR 開放復位）→ 上 Splint 抬高冰敷＋補 CT",
          tone: "danger",
        },
        {
          condition: "完全無移位 Hawkins I（CT 確認關節面平）",
          action: "保守非負重",
          fixationOrPlan: "Short leg cast NWB 6–8 週＋追蹤 X-ray 看 6–8 週 Hawkins sign",
          tone: "ok",
        },
        {
          condition: "Hawkins II–IV / 移位距骨體或外側突骨折",
          action: "雙切口解剖 ORIF",
          fixationOrPlan: "待軟組織消腫（Wrinkle sign+）行雙切口 ORIF（防內側壓縮 Varus 變形）",
          tone: "primary",
        },
      ],
      redFlagBanner:
        "距骨脫位頂皮不復位幾小時就會全層皮膚壞死！復位後確定固定可等消腫（不增 AVN）",
    },
    references: {
      orthoNoteLabel: "OrthoNote：距骨與跟骨骨折",
      orthoNoteSlug: "0.整合筆記/距骨與跟骨骨折",
      aoSurgeryRef: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/talus",
      orthobullets: "https://www.orthobullets.com/trauma/1048/talar-neck-fractures",
      radiopaedia: "https://radiopaedia.org/articles/talar-neck-fracture",
    },
    reportTemplate: {
      defaultDxEn: "talus fracture",
      classificationOptions: [
        "Talar neck Hawkins I (nondisplaced)",
        "Talar neck Hawkins II (subtalar disloc)",
        "Talar neck Hawkins III/IV",
        "Talar body / Lateral process fx",
        "Subtalar dislocation",
      ],
      defaultPeLines: [
        "足踝腫脹、無皮膚發白 tenting 或開放傷口（Wrinkle sign 狀態已記錄）",
        "DP/PT pulse 及足部感覺運動 intact，已冰敷抬高並上短腿 splint",
      ],
      extraPromptHints: ["是否合併脫位及復位狀態", "CT Hawkins 分型與粉碎度", "抽菸/DM 病史"],
    },
  },
  {
    id: "midfoot-forefoot",
    domain: "lower_extremity",
    domainLabel: "骨盆與下肢骨折",
    titleZh: "中足 Lisfranc 與前足蹠骨／趾骨骨折",
    titleEn: "Midfoot (Lisfranc) & Forefoot Fx",
    shortLabel: "Lisfranc / Foot Fx",
    aliases: [
      "lisfranc",
      "midfoot",
      "forefoot",
      "metatarsal",
      "5th metatarsal",
      "fifth metatarsal",
      "jones",
      "jones fracture",
      "pseudo-jones",
      "navicular",
      "cuboid",
      "cuneiform",
      "chopart",
      "toe",
      "toes",
      "hallux",
      "great toe",
      "foot fracture",
      "中足",
      "前足",
      "蹠骨",
      "跖骨",
      "第五蹠骨",
      "第五跖骨",
      "足舟狀骨",
      "骰骨",
      "楔狀骨",
      "趾骨",
      "腳趾",
      "脚趾",
      "足部骨折",
    ],
    urgency: "urgent",
    urgencyNote:
      "**足底瘀青（Plantar ecchymosis）＋中足痛＝高度懷疑 Lisfranc（初診漏診率高！）**；高能量壓砸傷警惕 **Foot Compartment Syndrome**！",
    adjacentJoints: [
      "同側踝關節（扭傷常併外踝撕脫與第五蹠骨基部）",
    ],
    mustNotMiss: [
      "**Lisfranc 損傷**：漏診率 20%！必查 **M2 內緣對齊內側楔狀骨內緣**、**M1–M2 間隙 > 2 mm** 與 **Fleck sign**！",
      "**Foot Compartment Syndrome**（壓砸傷／高能量 Lisfranc：腳背緊繃劇痛、被動伸展腳趾劇痛）",
      "**第五蹠骨基部 Zone 2 (Jones fracture)** 處於血供分水嶺，保守不癒合率高，勿當普通 Zone 1 撕脫放走！",
    ],
    imaging: {
      standardViews: [
        "Foot AP + **30° Internal Oblique** + Lateral",
        "懷疑隱匿 Lisfranc → **雙側負重（Weight-bearing）AP/Lat X-ray** 或透視壓力測試！",
      ],
      specialViews: ["雙側對照負重片（看兩腳 M1–M2 間距差 > 2 mm）"],
      keyFeatures: [
        "**Lisfranc 對位鐵律**：AP 看 **M2 內緣＝中間楔狀骨內緣**；30° Oblique 看 **M4 內緣＝骰骨內緣**；Lat 看蹠骨背側無半脫位",
        "**Fleck sign**：M1–M2 基部間小撕脫骨片＝Lisfranc 韌帶斷裂確診徵象！",
        "**第五蹠骨基部 3 區**：Zone 1（結節撕脫，保守）；**Zone 2（Jones，血供差易不癒合）**；Zone 3（幹部疲勞骨折）",
      ],
      ctOrMriCriteria: [
        "高能量中足／Chopart（舟狀骨、骰骨 Nutcracker）／粉碎 Lisfranc → **必做 Foot CT**；普通 X-ray 陰性但高度懷疑純韌帶 Lisfranc → 負重片或 MRI。",
      ],
    },
    physicalExam: {
      inspectionAndDeformity: [
        "翻開腳底看有沒有 **足底瘀青（Plantar ecchymosis＝Lisfranc 紅旗！）**、腳背腫脹程度、**Wrinkle sign (+/-)** 與皮膚張力",
      ],
      neurovascular: ["DP/PT 脈搏、腳趾微血管充填（CRT < 2s）與感覺；壓砸傷警覺 **Foot Compartment**"],
      softTissueRedFlags: ["高能量壓砸傷腳背極度腫脹起水泡 → 先冰敷抬高待消腫，開放傷或腔室立即處理"],
      specialTests: ["Lisfranc 測試：固定後足，輕柔旋前/外展前足或按壓 M1–M2 基部（Piano key test）誘發劇痛"],
      youtubeLinks: [
        {
          title: "Lisfranc Injury X-ray Alignment & Exam",
          purpose: "一眼看懂 M2/M4 對位線、Fleck sign 與足底瘀青",
          url: yt("lisfranc injury xray alignment fleck sign exam"),
        },
      ],
    },
    classifications: [
      {
        system: "Lisfranc（穩定 vs 不穩 > 2 mm）& 第五蹠骨 Lawrence-Botte (Zone 1–3)",
        summary: "Lisfranc 任何不穩皆須解剖復位（內中柱 ORIF 或融合；外側柱 4–5 TMT 嚴禁融合！）",
        decisionCutoff:
          "Lisfranc > 2 mm → ORIF / Primary arthrodesis；5th MT Zone 1 保守硬底鞋，Zone 2 Jones 運動員優先 IM screw；單純趾骨 Buddy taping（大趾關節內 > 2 mm 例外）",
      },
    ],
    ageOrContextPearls: {
      general: "DM 患者中足腫脹無痛或輕微外傷要鑑別 **Charcot arthropathy**（必記錄神經病變與足背脈搏）。",
    },
    medicalAndEchoNote: "DM 與周邊血管病（PAD）患者足部切口併發症極高，務必問 HbA1c、抽菸與量足背脈搏。",
    visualAlgorithm: {
      diagramKind: "midfoot_forefoot",
      headerTag: "AO 83–88 • Midfoot / Forefoot",
      aoCode: "Lisfranc • 5th MT Zone 1–3",
      anatomicalCallouts: [
        "1. 翻腳底看 Plantar ecchymosis!",
        "2. AP: M2 內緣對齊 C2；查 Fleck sign",
        "3. 疑 Lisfranc 必照雙側負重片 / CT",
        "4. 5th MT 分 Zone 1(穩) vs Zone 2 Jones",
      ],
      entryStep: "翻腳底看瘀青 + 查 Foot Compartment/NV → Foot AP / 30° Obl / Lat",
      imagingCheck: "M1–M2 間距 > 2 mm / Fleck sign？為 5th MT Zone 2 Jones 還是單純趾骨？",
      branches: [
        {
          condition: "不穩 Lisfranc (> 2 mm / Fleck sign) 或移位 Chopart 舟狀骨/骰骨",
          action: "解剖復位 ORIF / 融合",
          fixationOrPlan: "補 CT → 腫脹先冰敷抬高（極不穩先暫時 K-wire/Ex-fix）→ 內中柱 ORIF/融合（外側 4–5 柱禁融合!）",
          tone: "danger",
        },
        {
          condition: "5th MT Zone 2 (Jones) / 多根移位蹠骨 (> 10° 或 > 3–4 mm) / 大趾關節內",
          action: "視活動量手術或嚴格 NWB",
          fixationOrPlan: "Jones 運動員/活躍者優先 IM 螺釘（保守須 NWB 6–8 週）；移位多蹠骨 K-wire/Plate",
          tone: "warn",
        },
        {
          condition: "穩定無移位 Lisfranc / 5th MT Zone 1 / 單純趾骨骨折",
          action: "保守治療",
          fixationOrPlan: "硬底鞋或 CAM boot（穩定 Lisfranc 須 NWB 並追負重片；小趾 Buddy taping 3–4 週）",
          tone: "ok",
        },
      ],
      redFlagBanner:
        "中足痛＋足底瘀青沒排除 Lisfranc 絕不能只當腳扭傷放走！壓砸傷隨時警覺 Foot Compartment Syndrome",
    },
    references: {
      orthoNoteLabel: "OrthoNote：Lisfranc 損傷 & 中足與前足骨折",
      orthoNoteSlug: "0.整合筆記/Lisfranc損傷",
      aoSurgeryRef: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/midfoot",
      orthobullets: "https://www.orthobullets.com/trauma/1051/lisfranc-injury",
      radiopaedia: "https://radiopaedia.org/articles/lisfranc-injury",
    },
    reportTemplate: {
      defaultDxEn: "midfoot / forefoot fracture",
      classificationOptions: [
        "Lisfranc injury (unstable > 2 mm)",
        "5th metatarsal Zone 1 (avulsion)",
        "5th metatarsal Zone 2 (Jones fx)",
        "Central metatarsal shaft/neck fx",
        "Navicular / Cuboid (Chopart) fx",
        "Toe phalanx fx",
      ],
      defaultPeLines: [
        "足背腫脹、Wrinkle sign 狀態已記錄（註明有無足底瘀青 plantar ecchymosis）",
        "足部腔室 soft、DP/PT pulse 及腳趾 CRT < 2s、感覺正常",
      ],
      extraPromptHints: ["有無足底瘀青與負重片/CT 結果", "第五蹠骨分區 (Zone 1/2/3)", "DM / 抽菸史"],
    },
  },
]
