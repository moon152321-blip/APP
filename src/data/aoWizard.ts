export interface AoSubOption {
  label: string
  aoCode: string
  treatmentCue: string
}

export interface AoBranch {
  id: string
  label: string
  desc: string
  step2Prompt: string
  subOptions: AoSubOption[]
}

export interface LineCheckItem {
  id: string
  label: string
  detail: string
  abnormalLabel: string
}

export interface RefGalleryLink {
  label: string
  url: string
}

export interface AoWizardSpec {
  guideTitle: string
  ctOrXrayGuide?: string[]
  lineChecks?: LineCheckItem[]
  refGalleries: RefGalleryLink[]
  step1Prompt: string
  branches: AoBranch[]
}

const DEFAULT_AO_URL = "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma"

export const AO_WIZARD_BY_PLAYBOOK: Record<string, AoWizardSpec> = {
  "acetabulum-fracture": {
    guideTitle: "髖臼判讀 Algorithm（Ly/Stover 決策樹：IP/IS 兩柱 → 閉孔環 → 後壁 → 髂骨翼 → Spur）",
    ctOrXrayGuide: [
      "三張必看 X 光：Pelvis AP（6 條線：IP=前柱、IS=後柱、Roof、Teardrop、Ant/Post wall）＋ Iliac Oblique (IO) ＋ Obturator Oblique (OO)。",
      "共筆心法：有累及 Quadrilateral plate → Column 骨折；沒有 → Wall 骨折。OO view 完整看 4 結構：1. Iliopectineal line 2. Post. wall 3. Roof 4. Obturator foramen。",
      "Ly/Stover 決策樹：先看 AP 的 IP & IS line（0條→查後壁；1條→查坐骨支/閉孔環→後壁→髂骨翼；2條→查閉孔環→若無=Transverse±PW；若有→查髂骨翼→無=T-shaped；有→看 OO Spur sign＝Both-column，無＝AC-PHT）！",
    ],
    lineChecks: [
      { id: "iliopectineal", label: "1a. AP：Iliopectineal line（IP＝前柱）", detail: "骨盆緣弧線至恥骨上支", abnormalLabel: "IP 斷（前柱）" },
      { id: "ilioischial", label: "1b. AP：Ilioischial line（IS＝後柱）", detail: "坐骨切跡垂直至坐骨結節", abnormalLabel: "IS 斷（後柱）" },
      { id: "ct_obturator", label: "2. OO / CT：Ischial ramus（閉孔環）", detail: "Obturator oblique 或 CT 看坐骨支／閉孔環", abnormalLabel: "閉孔環斷裂" },
      { id: "post_wall", label: "3. OO：Posterior wall（後壁）", detail: "Obturator oblique 看後壁輪廓缺損", abnormalLabel: "後壁斷裂" },
      { id: "ilium", label: "4. IO / CT：骨折延伸至 Ilium（髂骨翼）", detail: "Iliac oblique 或 CT 看是否裂上髂骨翼", abnormalLabel: "累及髂骨翼" },
      { id: "spur", label: "5. OO：Spur sign（Both-column 專屬！）", detail: "仍連於軸向骨骼的負重支柱下端露出", abnormalLabel: "Spur sign (+)" },
      { id: "gull", label: "老人：Gull sign（前內側穹頂塌陷）", detail: "高齡骨鬆塌陷，評估 Acute THA", abnormalLabel: "Gull sign (+)" },
    ],
    refGalleries: [
      { label: "AO 髖臼 62 分級圖譜", url: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/acetabulum" },
      { label: "Radiopaedia Judet 6 Lines 圖解", url: "https://radiopaedia.org/articles/acetabular-fractures" },
      { label: "Radiopaedia Letournel 10 型判讀", url: "https://radiopaedia.org/articles/letournel-classification-of-acetabular-fractures" },
    ],
    step1Prompt: "1️⃣ 或直接依 AO/OTA 62（對應 Letournel）點選分級：",
    branches: [
      {
        id: "62A",
        label: "AO 62A｜單壁或單柱（部分關節）",
        desc: "僅傷及單一壁（後壁最常見）或單一柱",
        step2Prompt: "2️⃣ 碎裂形態／壁柱位置？",
        subOptions: [
          { label: "62A1 Posterior wall（後壁）", aoCode: "AO 62A1 (Posterior wall)", treatmentCue: "查脫位與關節內碎片；缺損 >20–40% 或不穩 → Kocher-Langenbeck ORIF" },
          { label: "62A2 Posterior column（後柱）", aoCode: "AO 62A2 (Posterior column)", treatmentCue: "IS 斷＋閉孔環斷、無髂骨翼；移位 >2 mm → 後側入路 ORIF" },
          { label: "62A2.3 Post column + Post wall（後柱＋後壁）", aoCode: "AO 62A2 + 62A1 (Post col + Post wall)", treatmentCue: "高能量後脫位常見；Kocher-Langenbeck 同步復位後柱＋後壁" },
          { label: "62A3.1 Anterior wall（前壁）", aoCode: "AO 62A3.1 (Anterior wall)", treatmentCue: "IP 斷但閉孔環完整；移位 >2 mm → Stoppa / Ilioinguinal ORIF" },
          { label: "62A3.2 Anterior column（前柱）", aoCode: "AO 62A3.2 (Anterior column)", treatmentCue: "IP 斷＋閉孔環斷＋累及髂骨翼；移位 >2 mm → 前側入路 ORIF" },
        ],
      },
      {
        id: "62B",
        label: "AO 62B｜橫斷 / T-type / 前柱＋後半橫斷",
        desc: "IP & IS 雙線皆斷，但部分關節面仍連在軸向髂骨",
        step2Prompt: "2️⃣ 依閉孔環、後壁與髂骨翼細選？",
        subOptions: [
          { label: "62B1 Transverse（雙線斷、閉孔環完整）", aoCode: "AO 62B1 (Transverse)", treatmentCue: "Roof arc <45° 或頂部移位 >2 mm → 依高低位選前/後入路 ORIF" },
          { label: "62B1 + Posterior wall（橫斷併後壁）", aoCode: "AO 62B1 (Transverse + Post wall)", treatmentCue: "常見高能量後脫位；多採 Kocher-Langenbeck 同步修後壁" },
          { label: "62B2 T-type（雙線斷＋閉孔環斷、無髂骨翼）", aoCode: "AO 62B2 (T-shaped)", treatmentCue: "常需單/雙入路解剖復位關節面" },
          { label: "62B3 Ant col–Post hemitransverse（累及髂骨翼、無 Spur）", aoCode: "AO 62B3 (AC-PHT)", treatmentCue: "高齡骨鬆見 Gull sign 塌陷者，可評估 ORIF + Acute THA (Fix & Replace)" },
        ],
      },
      {
        id: "62C",
        label: "AO 62C｜Associated Both-Column（雙柱）",
        desc: "OO view 見 Spur sign (+)，關節面與軸向骨骼完全分離",
        step2Prompt: "2️⃣ 雙柱碎裂程度？",
        subOptions: [
          { label: "62C1/C2 雙柱（高/低前柱，Spur sign +）", aoCode: "AO 62C1/C2 (Both-column)", treatmentCue: "常伴 Secondary congruence；年輕移位者採前側/合併入路 ORIF" },
          { label: "62C3 雙柱延伸至 SI joint / 嚴重粉碎", aoCode: "AO 62C3 (Both-column w/ SI)", treatmentCue: "高能量出血風險；CT 3D 規劃分期或雙入路固定" },
        ],
      },
    ],
  },

  "pelvic-ring": {
    guideTitle: "WSES 骨盆創傷處置 Algorithm（先分血流動力學穩定度 → FAST-E / CT Blush / 機械穩定度）",
    ctOrXrayGuide: [
      "到院第一步：疑機械不穩即上 Pelvic Binder（大轉子平面）＋ FAST-E ＋ CXR / Pelvis AP ＋ 視病況置放 Femoral A-line。",
      "🚨 血流動力學不穩（WSES IV）：啟動 MTP 大量輸血 → Preperitoneal Pelvic Packing (PPP) ± 暫時機械固定 (Binder/Ex-fix/C-clamp) ± REBOA ± Angioembolization (TAE) → 穩定後補 CT。",
      "✅ 血流動力學穩定：先做 CT-Scan → 機械穩定 (WSES I) 採 NOM 保守；機械不穩 (WSES II–III) 上暫時固定，若 CT 有 Positive Blush → Angioembolization (TAE) → 追蹤穩定後 Definitive Fixation。",
      "🔪 任何分支若出現 FAST-E (+) / 腹膜炎 / Evisceration / Impalement / 會陰破損 / Free air → 緊急 Laparotomy（± TAE）！",
    ],
    lineChecks: [
      { id: "hemo_unstable", label: "1. 血流動力學不穩（SBP <90 / 休克）", detail: "WSES IV 紅旗 → 啟動 MTP + PPP ± REBOA/TAE", abnormalLabel: "不穩 (WSES IV!)" },
      { id: "laparotomy_flag", label: "2. FAST-E (+) / 腹膜炎 / 會陰破 / Free air", detail: "腹腔內出血或中空器官穿孔紅旗", abnormalLabel: "陽性 → Laparotomy!" },
      { id: "mech_unstable", label: "3. 機械性不穩（Symphysis >2.5cm / 後環斷 / 垂直移位）", detail: "APC II–III / LC II–III / VS / 61B–61C", abnormalLabel: "機械不穩 (WSES II–III)" },
      { id: "ct_blush", label: "4. CT 顯影劑外滲 (Positive Blush)", detail: "穩定病患做完 CT 確認動脈出血點", abnormalLabel: "Blush (+) → TAE 栓塞" },
    ],
    refGalleries: [
      { label: "AO 骨盆環 61 分級圖譜", url: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/pelvic-ring" },
      { label: "Radiopaedia Pelvic Ring & Young-Burgess", url: "https://radiopaedia.org/articles/young-burgess-classification-of-pelvic-ring-fractures" },
    ],
    step1Prompt: "1️⃣ 依後環穩定度選 AO/OTA 61（對應 WSES I–IV）大類？",
    branches: [
      {
        id: "61A",
        label: "AO 61A｜後環完全完整（穩定）",
        desc: "單純撕脫、髂骨翼或單純前環（無後環損傷）",
        step2Prompt: "2️⃣ 細項位置？",
        subOptions: [
          { label: "61A1 撕脫骨折 (ASIS/AIIS/坐骨結節)", aoCode: "AO 61A1 (Avulsion)", treatmentCue: "多數保守保護負重" },
          { label: "61A2.1 單純髂骨翼 (Duverney)", aoCode: "AO 61A2.1 (Iliac wing)", treatmentCue: "多數保守；嚴重移位或開放傷才 ORIF" },
          { label: "61A2.2 單純恥骨支 / FFP I（CT 確認後環完整）", aoCode: "AO 61A2.2 (Isolated rami / FFP I)", treatmentCue: "止痛＋早期下床負重；老人必用 CT 確認非 FFP II" },
          { label: "61A3 薦骨橫斷 (S3 以下) / 尾椎", aoCode: "AO 61A3 (Distal sacrum / Coccyx)", treatmentCue: "排除直腸穿孔與馬尾；多數保守" },
        ],
      },
      {
        id: "61B",
        label: "AO 61B｜旋轉不穩・垂直穩定（後環部分斷）",
        desc: "Open-book (APC2) 或側方壓迫 (LC1–LC2)",
        step2Prompt: "2️⃣ 依受力機制與碎裂形態選？",
        subOptions: [
          { label: "61B1 Open-book / APC2（Symphysis >2.5cm，前 SI 斷）", aoCode: "AO 61B1 (APC2)", treatmentCue: "立刻上 Pelvic binder（大轉子平面）→ 前環 Symphysis plate ± 後環 SI screw" },
          { label: "61B2.1 側方壓迫 LC1 / FFP II（前環＋薦骨壓迫）", aoCode: "AO 61B2.1 (LC1 / FFP II)", treatmentCue: "穩定者保守；若完全薦骨斷裂痛無法翻身/下床 → 經皮 SI screw" },
          { label: "61B2.2 LC2（Crescent fracture 髂骨後部）", aoCode: "AO 61B2.2 (LC2 Crescent)", treatmentCue: "多須後側 ORIF 或經皮螺釘固定" },
          { label: "61B3 雙側部分後環不穩（LC3 Windswept）", aoCode: "AO 61B3 (LC3)", treatmentCue: "高能量出血風險；常須前後環固定" },
        ],
      },
      {
        id: "61C",
        label: "AO 61C｜旋轉＋垂直完全不穩（後環全斷）",
        desc: "APC3 / Vertical shear / Spinopelvic dissociation",
        step2Prompt: "2️⃣ 單側或雙側後環全斷？",
        subOptions: [
          { label: "61C1 單側後環全斷（Vertical shear / APC3）", aoCode: "AO 61C1 (Unilateral VS/APC3)", treatmentCue: "生命徵象優先（Binder/TAE/Packing）→ 骨骼牽引＋前後環手術固定" },
          { label: "61C2/C3 雙側完全不穩 / H-type 薦骨 (Spinopelvic)", aoCode: "AO 61C3 (Spinopelvic dissoc)", treatmentCue: "查馬尾神經 (L5/S1/Saddle) → Lumbopelvic fixation (Triangular osteosynthesis)" },
        ],
      },
    ],
  },

  "femoral-neck": {
    guideTitle: "近端股骨頸 AO 31B：位置（Subcapital vs Basal）＋ Lat 後倒 ≥20°",
    ctOrXrayGuide: [
      "AP 看 Shenton line、骨折線位置（Subcapital 31B1 / Transcervical 31B2 / Basicervical 31B3）與 Pauwels 角度。",
      "必看 Cross-table Lateral（或 CT）：看似 Nondisplaced 的 Garden I/II，若 Posterior tilt ≥20° 內固定失敗率 >22%！",
    ],
    lineChecks: [
      { id: "shenton", label: "Shenton line 中斷", detail: "閉孔上緣至股骨頸內下緣", abnormalLabel: "中斷（移位）" },
      { id: "post_tilt_20", label: "Cross-table Lat：Posterior tilt ≥ 20°", detail: "股骨頭向後倒角度", abnormalLabel: "後倒 ≥20°（高失敗風險！）" },
      { id: "basal", label: "位於股骨頸基底 (Basicervical)", detail: "囊外生物力學近轉子間", abnormalLabel: "Basal neck (31B3)" },
    ],
    refGalleries: [
      { label: "AO 近端股骨 31B 圖譜", url: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/proximal-femur" },
      { label: "Radiopaedia Femoral Neck & Posterior Tilt", url: "https://radiopaedia.org/articles/femoral-neck-fracture" },
    ],
    step1Prompt: "1️⃣ 骨折位置像 AO/OTA 31B 哪一段？",
    branches: [
      {
        id: "31B1",
        label: "AO 31B1｜Subcapital（頭下型）",
        desc: "最靠股骨頭，囊內血供影響最大",
        step2Prompt: "2️⃣ 移位程度與 Lat 後倒？",
        subOptions: [
          { label: "31B1.1 Valgus impacted（Garden I，後倒 <20°）", aoCode: "AO 31B1.1 (Garden I, tilt <20°)", treatmentCue: "In-situ 3x Cannulated screws / DHS（高齡後倒 ≥20° 改 Hemi）" },
          { label: "31B1.2 Nondisplaced（Garden II，後倒 <20°）", aoCode: "AO 31B1.2 (Garden II, tilt <20°)", treatmentCue: "3x Cannulated screws / FNS（確認 Lat 後倒 <20°）" },
          { label: "31B1.2 後倒 ≥20°（FAITH 高失敗群）", aoCode: "AO 31B1.2 (Garden II, post tilt ≥20°)", treatmentCue: "高齡建議直接 Cemented Hemiarthroplasty（避免內固定失敗）" },
          { label: "31B1.3 Displaced（Garden III / IV）", aoCode: "AO 31B1.3 (Garden III/IV)", treatmentCue: "<60–65y 急診解剖復位內固定；高齡 Cemented Hemi 或 THA" },
        ],
      },
      {
        id: "31B2",
        label: "AO 31B2｜Transcervical（經頸型）",
        desc: "位於股骨頸中段，年輕人必看 Pauwels 角度",
        step2Prompt: "2️⃣ 剪力形態（Pauwels）與移位？",
        subOptions: [
          { label: "31B2.1 Simple / Pauwels I–II (<50°)", aoCode: "AO 31B2.1 (Transcervical)", treatmentCue: "無移位固定；高齡移位採 Hemi/THA" },
          { label: "31B2.3 Vertical shear / Pauwels III (>50°)", aoCode: "AO 31B2.3 (Pauwels III)", treatmentCue: "高剪力！年輕人勿只打平行釘 → 採 SHS + 抗旋轉釘或 FNS" },
        ],
      },
      {
        id: "31B3",
        label: "AO 31B3｜Basicervical（基底型 Basal neck）",
        desc: "股骨頸與轉子間交界，抗旋轉差",
        step2Prompt: "2️⃣ 確認固定原則？",
        subOptions: [
          { label: "31B3 Basicervical（無移位／移位）", aoCode: "AO 31B3 (Basicervical)", treatmentCue: "禁單打 3 支平行螺釘！採 SHS + 抗旋轉釘或 CMN" },
        ],
      },
    ],
  },

  intertrochanteric: {
    guideTitle: "轉子間骨折 AO 31A：核心看 Lateral Wall (>20.5 mm) 與 Reverse Obliquity",
    ctOrXrayGuide: [
      "2018 AO/OTA 新版關鍵：量測外側皮質壁厚度 (Lateral wall thickness) 是否 >20.5 mm！",
      "≤20.5 mm 屬不穩定 31A2，單純 DHS 易塌陷外移，首選 Cephalomedullary Nail (CMN)。",
    ],
    lineChecks: [
      { id: "lw_thin", label: "Lateral wall ≤ 20.5 mm（或粉碎）", detail: "大轉子下外側皮質支撐不足", abnormalLabel: "不穩（31A2 → CMN）" },
      { id: "reverse_obl", label: "Reverse obliquity / 橫斷轉子下", detail: "骨折線由近端內側斜向遠端外側", abnormalLabel: "31A3（必用 Long CMN）" },
    ],
    refGalleries: [
      { label: "AO 轉子間 31A 圖譜", url: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/proximal-femur" },
      { label: "Radiopaedia Intertrochanteric 31A", url: "https://radiopaedia.org/articles/intertrochanteric-fracture" },
    ],
    step1Prompt: "1️⃣ 骨折線走向與外側壁完整度？",
    branches: [
      {
        id: "31A1",
        label: "AO 31A1｜Simple Pertrochanteric（外側壁 >20.5 mm）",
        desc: "兩部分穩定型，外側皮質壁厚實完整",
        step2Prompt: "2️⃣ 細項形態？",
        subOptions: [
          { label: "31A1.2 2-part 穩定（小轉子完整）", aoCode: "AO 31A1.2 (Stable)", treatmentCue: "SHS (DHS) 或 Short CMN 皆佳" },
          { label: "31A1.3 外側壁完整 (>20.5 mm)", aoCode: "AO 31A1.3 (Stable LW >20.5mm)", treatmentCue: "SHS (DHS) 或 CMN，注意 TAD <25 mm" },
        ],
      },
      {
        id: "31A2",
        label: "AO 31A2｜Multifragmentary（外側壁 ≤20.5 mm 不穩）",
        desc: "內後側（小轉子）粉碎、外側壁薄弱",
        step2Prompt: "2️⃣ 粉碎程度？",
        subOptions: [
          { label: "31A2.2 含 1 塊中間碎片（LW ≤20.5 mm）", aoCode: "AO 31A2.2 (Unstable)", treatmentCue: "首選 Cephalomedullary Nail (CMN)" },
          { label: "31A2.3 ≥2 塊中間碎片（重度粉碎）", aoCode: "AO 31A2.3 (Comminuted unstable)", treatmentCue: "CMN（確保前內側皮質正性支撐）" },
        ],
      },
      {
        id: "31A3",
        label: "AO 31A3｜Reverse Obliquity / 橫斷轉子間",
        desc: "外側壁已斷裂，股骨幹易向內側滑脫",
        step2Prompt: "2️⃣ 碎裂形態？",
        subOptions: [
          { label: "31A3.1 / A3.2 簡單斜行或橫斷", aoCode: "AO 31A3.1/A3.2 (Reverse obliquity)", treatmentCue: "禁用 DHS！一律採 Long CMN" },
          { label: "31A3.3 粉碎併轉子下延伸", aoCode: "AO 31A3.3 (Subtroch extension)", treatmentCue: "Long CMN + 必要時 Clamp/Cerclage 復位（防外翻不足）" },
        ],
      },
    ],
  },

  "subtrochanteric-femur": {
    guideTitle: "轉子下與 AFF：檢查外側皮質 Beaking + 對側全長股骨 X-ray",
    ctOrXrayGuide: [
      "查 ASBMR AFF 特徵：低能量、外側皮質增厚凸起 (beaking)、橫斷/短斜行、內側刺突 (medial spike)。",
      "AFF 高達 25–40% 雙側！必補照對側全長股骨排除 Dreaded black line。",
    ],
    refGalleries: [
      { label: "AO 股骨幹/轉子下 32 圖譜", url: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/femoral-shaft" },
      { label: "Radiopaedia Atypical Femoral Fracture", url: "https://radiopaedia.org/articles/atypical-femoral-fracture" },
    ],
    step1Prompt: "1️⃣ 屬於哪一種轉子下骨折？",
    branches: [
      {
        id: "AFF",
        label: "AFF｜非典型股骨骨折（雙磷酸鹽/Denosumab）",
        desc: "低能量＋外側皮質 Beaking＋橫斷",
        step2Prompt: "2️⃣ 完全或不完全斷裂？",
        subOptions: [
          { label: "Complete AFF（完全斷裂）", aoCode: "AO 32A3(a) (Complete AFF)", treatmentCue: "Long reamed CMN＋停雙磷酸鹽＋必照對側股骨！" },
          { label: "Incomplete AFF（Dreaded black line）", aoCode: "Incomplete AFF", treatmentCue: "有大腿痛＋裂線 → 預防性 Long CMN" },
        ],
      },
      {
        id: "32_sub",
        label: "高能量轉子下骨折 (AO 32 subtroch)",
        desc: "近端碎塊典型屈曲、外展、外旋變形",
        step2Prompt: "2️⃣ 碎裂形態？",
        subOptions: [
          { label: "AO 32A (Simple 螺旋/斜/橫)", aoCode: "AO 32A (Subtroch simple)", treatmentCue: "Long CMN（防 Varus 內翻，切勿只靠 Nail 強行復位）" },
          { label: "AO 32B / 32C (Wedge / Multifragmentary)", aoCode: "AO 32B/C (Subtroch complex)", treatmentCue: "Long CMN + 經皮或小傷口復位，排除病理性病灶" },
        ],
      },
    ],
  },

  "femoral-shaft": {
    guideTitle: "股骨幹 AO 32：必含髖＋膝關節（防漏 2–9% 同側股骨頸骨折！）",
    ctOrXrayGuide: [
      "股骨幹骨折必補同側 Hip AP/Lat（或 CT 細切股骨頸），避免漏掉同側 Femoral neck fx！",
    ],
    refGalleries: [
      { label: "AO 股骨幹 32 分級圖譜", url: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/femoral-shaft" },
      { label: "Radiopaedia Femoral Shaft AO 32", url: "https://radiopaedia.org/articles/femoral-shaft-fracture" },
    ],
    step1Prompt: "1️⃣ 股骨幹碎裂形態（AO 32）？",
    branches: [
      {
        id: "32A",
        label: "AO 32A｜Simple（單純兩段）",
        desc: "單一骨折線，皮質接觸面積 >90%",
        step2Prompt: "2️⃣ 骨折線走向？",
        subOptions: [
          { label: "32A1 Spiral（螺旋）", aoCode: "AO 32A1 (Spiral)", treatmentCue: "Antegrade / Retrograde Reamed IMN" },
          { label: "32A2 Oblique（斜行 ≥30°）", aoCode: "AO 32A2 (Oblique)", treatmentCue: "Reamed IMN（多重外傷休克先 Ex-fix DCO）" },
          { label: "32A3 Transverse（橫斷 <30°）", aoCode: "AO 32A3 (Transverse)", treatmentCue: "Reamed IMN（低能量老人注意排除 AFF）" },
        ],
      },
      {
        id: "32B",
        label: "AO 32B｜Wedge（蝶形楔塊）",
        desc: "復位後主碎塊間仍有皮質接觸",
        step2Prompt: "2️⃣ 楔塊碎裂度？",
        subOptions: [
          { label: "32B2 Intact wedge（完整楔塊）", aoCode: "AO 32B2 (Intact wedge)", treatmentCue: "Reamed IMN（注意旋轉與長度對齊）" },
          { label: "32B3 Fragmentary wedge（碎裂楔塊）", aoCode: "AO 32B3 (Fragmentary wedge)", treatmentCue: "Reamed IMN（橋接固定，保護骨膜血供）" },
        ],
      },
      {
        id: "32C",
        label: "AO 32C｜Multifragmentary（多段／粉碎）",
        desc: "主碎塊間無直接皮質接觸",
        step2Prompt: "2️⃣ 多段或粉碎？",
        subOptions: [
          { label: "32C2 Segmental（雙節段）", aoCode: "AO 32C2 (Segmental)", treatmentCue: "Reamed IMN（注意中間段防旋轉）" },
          { label: "32C3 Irregular / Comminuted（高度粉碎）", aoCode: "AO 32C3 (Comminuted)", treatmentCue: "Reamed IMN 維持長度/力線/旋轉；不穩先 Ex-fix" },
        ],
      },
    ],
  },

  "periprosthetic-fracture": {
    guideTitle: "人工關節周圍骨折 AO/OTA UCS（Vancouver / Rorabeck）",
    ctOrXrayGuide: [
      "第一問：假體柄／假體本體穩不穩？（看 >2 mm radiolucent line、下沉 subsidence、水泥破裂）",
      "必問病史：多久以前開？在哪家醫院開？給哪位醫師開？（調原手術紀錄查假體廠牌型號！）",
    ],
    refGalleries: [
      { label: "AO Periprosthetic UCS 分級圖譜", url: "https://surgeryreference.aofoundation.org/orthopedic-trauma/periprosthetic-fractures" },
      { label: "Radiopaedia Vancouver Classification", url: "https://radiopaedia.org/articles/vancouver-classification-of-periprosthetic-hip-fractures" },
    ],
    step1Prompt: "1️⃣ 骨折相對假體位置（AO UCS）？",
    branches: [
      {
        id: "UCS_B",
        label: "UCS Type B｜假體柄周圍或尖端（最關鍵！）",
        desc: "決定 ORIF vs Revision 的核心區",
        step2Prompt: "2️⃣ 假體穩不穩＋骨量好不好？",
        subOptions: [
          { label: "UCS B1 / Vancouver B1（假體穩）", aoCode: "UCS B1 (Vancouver B1 - Stable stem)", treatmentCue: "ORIF（Locking plate + Cables/Allograft strut）" },
          { label: "UCS B2 / Vancouver B2（假體鬆、骨量足）", aoCode: "UCS B2 (Vancouver B2 - Loose stem)", treatmentCue: "Revision 長柄人工關節（跨骨折遠端 ≥2 倍骨幹徑）± ORIF" },
          { label: "UCS B3 / Vancouver B3（假體鬆、骨量極差）", aoCode: "UCS B3 (Vancouver B3 - Poor bone)", treatmentCue: "長柄翻修＋異體骨或腫瘤假體置換" },
        ],
      },
      {
        id: "UCS_AC",
        label: "UCS Type A / C / TKA Rorabeck",
        desc: "粗隆撕脫、遠離假體、或 TKA 遠端股骨",
        step2Prompt: "2️⃣ 細項位置？",
        subOptions: [
          { label: "UCS A (AG/AL 大/小粗隆)", aoCode: "UCS A (Vancouver AG/AL)", treatmentCue: "無移位保守；大轉子移位 >2 cm 影響外展肌 → Hook plate/Cable" },
          { label: "UCS C / Vancouver C（遠離柄尖）", aoCode: "UCS C (Vancouver C)", treatmentCue: "ORIF（鋼板須重疊假體柄避免 Stress riser！）" },
          { label: "TKA Rorabeck II（假體穩，移位）", aoCode: "UCS B1 / TKA Rorabeck II", treatmentCue: "Retrograde IMN（看 Box 設計）或 Distal femur locking plate" },
          { label: "TKA Rorabeck III（假體鬆動）", aoCode: "UCS B2 / TKA Rorabeck III", treatmentCue: "Revision TKA（長柄 Stemmed revision）" },
        ],
      },
    ],
  },

  "distal-femur": {
    guideTitle: "遠端股骨 AO 33：40% 伴冠狀面 Hoffa（必排 CT！）",
    ctOrXrayGuide: [
      "AP/Lat 看不清冠狀面裂線：所有遠端股骨關節內骨折必排薄切 CT 排 Hoffa (33B3)！",
      "高能量移位必量 ABI（<0.9 立即 CTA 排膕動脈損傷）。",
    ],
    refGalleries: [
      { label: "AO 遠端股骨 33 分級圖譜", url: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/distal-femur" },
      { label: "Radiopaedia Hoffa Fracture", url: "https://radiopaedia.org/articles/hoffa-fracture" },
    ],
    step1Prompt: "1️⃣ 骨折是否進關節面（AO 33）？",
    branches: [
      {
        id: "33A",
        label: "AO 33A｜Extra-articular（關節外）",
        desc: "未延伸至股骨髁關節面",
        step2Prompt: "2️⃣ 幹骺端碎裂度？",
        subOptions: [
          { label: "33A2 Simple（簡單）", aoCode: "AO 33A2 (Extra-art simple)", treatmentCue: "Lateral locking plate 或 Retrograde IMN" },
          { label: "33A3 Wedge / Multifragmentary（粉碎）", aoCode: "AO 33A3 (Extra-art comminuted)", treatmentCue: "橋接 Locking plate（內側缺損考慮雙板或 Nail-plate）" },
        ],
      },
      {
        id: "33B",
        label: "AO 33B｜Partial Articular（單髁／Hoffa）",
        desc: "部分關節面仍連於股骨幹",
        step2Prompt: "2️⃣ 冠狀面或矢狀面？",
        subOptions: [
          { label: "33B1 / B2 外髁或內髁矢狀劈裂", aoCode: "AO 33B1/B2 (Unicondylar)", treatmentCue: "解剖復位＋Buttress plate / Lag screws" },
          { label: "33B3 Hoffa（冠狀面後髁骨折）", aoCode: "AO 33B3 (Hoffa coronal)", treatmentCue: "必做 CT！前後或後前向 Headless/Lag screws + 必要時後側抗滑板" },
        ],
      },
      {
        id: "33C",
        label: "AO 33C｜Complete Articular（雙髁完全關節）",
        desc: "關節面與股骨幹完全分離",
        step2Prompt: "2️⃣ 關節面碎裂程度？",
        subOptions: [
          { label: "33C1 / C2 簡單關節面（T/Y 型）", aoCode: "AO 33C1/C2 (Simple articular)", treatmentCue: "先解剖復位關節面再橋接骨幹（Lateral locking plate）" },
          { label: "33C3 關節面高度粉碎（常併 Hoffa）", aoCode: "AO 33C3 (Comminuted articular)", treatmentCue: "CT 3D 規劃；常需 Dual plating 或 Nail-plate 組合" },
        ],
      },
    ],
  },

  "patella-extensor": {
    guideTitle: "髕骨 AO 34 與伸肌機制：必測能否直抬腿 (SLR) + Insall-Salvati",
    ctOrXrayGuide: [
      "Lateral 看 Insall-Salvati ratio (0.8–1.2)：>1.2 Patella alta＝髕腱斷；<0.8 Patella baja＝股四頭肌腱斷。",
    ],
    refGalleries: [
      { label: "AO 髕骨 34 分級圖譜", url: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/patella" },
    ],
    step1Prompt: "1️⃣ 髕骨骨折（AO 34）或肌腱斷裂？",
    branches: [
      {
        id: "34_fx",
        label: "AO 34｜髕骨骨折",
        desc: "依關節面與形態分 A/B/C",
        step2Prompt: "2️⃣ 碎裂形態與移位（>3 mm 或關節面 >2 mm）？",
        subOptions: [
          { label: "34A / B 撕脫或垂直形（無移位且可 SLR）", aoCode: "AO 34A/B (Nondisplaced)", treatmentCue: "可 SLR 且移位 <3 mm → 伸膝護具保守" },
          { label: "34C1 Transverse（橫形移位）", aoCode: "AO 34C1 (Transverse)", treatmentCue: "無法 SLR 或 gap >3 mm → 張力帶 (TBW) 或 Cannulated screws + TBW" },
          { label: "34C2/C3 Comminuted / Stellate（星狀粉碎）", aoCode: "AO 34C3 (Comminuted)", treatmentCue: "Patella locking plate / Krackow + Cerclage，盡量保髕骨" },
        ],
      },
      {
        id: "extensor",
        label: "伸肌肌腱斷裂（Quad / Patellar tendon）",
        desc: "無法直抬腿＋Patella baja / alta",
        step2Prompt: "2️⃣ 哪一條肌腱？",
        subOptions: [
          { label: "Quadriceps tendon rupture (Patella baja)", aoCode: "Quad tendon rupture", treatmentCue: "早期直接縫合（穿骨隧道或 Anchors）" },
          { label: "Patellar tendon rupture (Patella alta)", aoCode: "Patellar tendon rupture", treatmentCue: "早期縫合＋保護性鋼絲/縫線加強" },
        ],
      },
    ],
  },

  "tibial-plateau": {
    guideTitle: "脛骨平台 AO 41 + Schatzker + Luo 3-Column（CT 必看後內柱！）",
    ctOrXrayGuide: [
      "軟組織腫脹 (Wrinkle sign -) 或高能量雙髁 (41C / Schatzker V–VI)：先跨膝 Ex-fix 消腫分期！",
      "Schatzker IV（內側平台）屬膝脫位等價傷 → 必測 ABI（<0.9 立即 CTA）！",
    ],
    refGalleries: [
      { label: "AO 脛骨平台 41 分級圖譜", url: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/proximal-tibia" },
      { label: "Radiopaedia Schatzker & Three-Column", url: "https://radiopaedia.org/articles/schatzker-classification-of-tibial-plateau-fractures" },
    ],
    step1Prompt: "1️⃣ 單側平台（AO 41B）或雙髁完全關節（AO 41C）？",
    branches: [
      {
        id: "41B",
        label: "AO 41B｜Partial Articular（單側平台：Schatzker I–IV）",
        desc: "外側 I–III 或內側高危 IV",
        step2Prompt: "2️⃣ 劈裂或塌陷形態？",
        subOptions: [
          { label: "41B1 純劈裂（Schatzker I 外側）", aoCode: "AO 41B1 (Schatzker I)", treatmentCue: "解剖復位＋拉力釘或外側 Buttress plate（排半月板夾入）" },
          { label: "41B2 純塌陷（Schatzker III 外側）", aoCode: "AO 41B2 (Schatzker III)", treatmentCue: "關節面塌陷 >2–3 mm 或不穩 → 開窗頂起植骨＋Rafting 支撐" },
          { label: "41B3 劈裂＋塌陷（Schatzker II 外側，最常見）", aoCode: "AO 41B3 (Schatzker II)", treatmentCue: "CT 規劃 → 頂起關節面植骨＋外側 Locking rafting plate" },
          { label: "41B3 內側平台（Schatzker IV — 必測 ABI！）", aoCode: "AO 41B3 Medial (Schatzker IV)", treatmentCue: "高危血管/神經！內側或後內側 Buttress plate" },
        ],
      },
      {
        id: "41C",
        label: "AO 41C｜Complete Articular（雙髁：Schatzker V–VI）",
        desc: "雙側平台或幹骺分離，高度腫脹與腔室風險",
        step2Prompt: "2️⃣ 幹骺端延伸與碎裂度？",
        subOptions: [
          { label: "41C1/C2 雙髁（Schatzker V）", aoCode: "AO 41C1/C2 (Schatzker V)", treatmentCue: "腫脹先 Spanning Ex-fix → CT → 消腫後 Dual plating" },
          { label: "41C3 幹骺分離高度粉碎（Schatzker VI）", aoCode: "AO 41C3 (Schatzker VI)", treatmentCue: "優先 Spanning Ex-fix 護軟組織＋查 6P，消腫後雙板/三柱固定" },
        ],
      },
    ],
  },

  "tibia-fibula-shaft": {
    guideTitle: "脛腓骨幹 AO 42 + Gustilo（腔室 6P 頭號高危！）",
    ctOrXrayGuide: [
      "遠端 1/3 螺旋脛骨幹：高達 30–50% 合併隱匿 Posterior malleolus 骨折 → 必看踝關節或排 CT！",
    ],
    refGalleries: [
      { label: "AO 脛骨幹 42 分級圖譜", url: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/tibial-shaft" },
    ],
    step1Prompt: "1️⃣ 脛骨幹碎裂形態（AO 42）？",
    branches: [
      {
        id: "42A",
        label: "AO 42A｜Simple（螺旋 / 斜 / 橫）",
        desc: "單一骨折線",
        step2Prompt: "2️⃣ 位置與開放性？",
        subOptions: [
          { label: "42A1 Spiral（遠端 1/3 必排後踝！）", aoCode: "AO 42A1 (Spiral)", treatmentCue: "Reamed IMN（若有後踝先固定後踝再打 Nail）" },
          { label: "42A2/A3 Oblique / Transverse", aoCode: "AO 42A2/A3", treatmentCue: "移位者首選 Reamed IMN；嚴密追 6P 腔室症候群" },
        ],
      },
      {
        id: "42BC",
        label: "AO 42B / 42C｜Wedge / Multifragmentary 或 Open",
        desc: "楔形、多段粉碎或開放性 Gustilo I–IIIC",
        step2Prompt: "2️⃣ 碎裂度與 Gustilo？",
        subOptions: [
          { label: "42B Wedge（閉鎖或 Gustilo I–II）", aoCode: "AO 42B (Wedge)", treatmentCue: "Reamed IMN；開放傷 1h 內 IV Abx + 急診清創" },
          { label: "42C Multifragmentary / Gustilo IIIA–C", aoCode: "AO 42C / Open Gustilo III", treatmentCue: "污染/軟組織缺損先 Ex-fix + 整形會診皮瓣；IIIC 立刻血管修補" },
        ],
      },
    ],
  },

  "ankle-fracture": {
    guideTitle: "踝關節 AO 44（Weber / Lauge-Hansen）：核心看 MCS ≥4mm 與 Syndesmosis",
    ctOrXrayGuide: [
      "Mortise view 看 Medial clear space (<4 mm 且 ≤ 頂部間隙)；若單純外側 Weber B 伴內側壓痛 → 考慮 Gravity stress view 區分 SER II vs IV。",
      "若單純內踝骨折或 MCS 增寬但踝部腓骨沒斷 → 必補照全小腿排近端腓骨 Maisonneuve (AO 44C3)！",
    ],
    lineChecks: [
      { id: "mcs_wide", label: "Medial clear space ≥ 4 mm", detail: "Mortise view 內踝間隙增寬", abnormalLabel: "Deltoid 斷（不穩！）" },
      { id: "syndesmosis", label: "Syndesmosis 撐開 (TFCS ≥6mm)", detail: "下脛腓聯合分離", abnormalLabel: "聯合不穩" },
      { id: "post_mall", label: "Posterior malleolus（後踝）", detail: "Lateral view 脛骨後緣骨折", abnormalLabel: "併後踝（建議 CT）" },
    ],
    refGalleries: [
      { label: "AO 踝關節 44 分級圖譜", url: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/malleoli" },
      { label: "Radiopaedia Ankle AO 44 / Weber", url: "https://radiopaedia.org/articles/danis-weber-classification-for-ankle-fractures" },
    ],
    step1Prompt: "1️⃣ 腓骨骨折高度相對 Syndesmosis（AO 44）？",
    branches: [
      {
        id: "44A",
        label: "AO 44A｜Infrasyndesmotic（下脛腓以下 / Weber A）",
        desc: "內翻撕脫（SAD）",
        step2Prompt: "2️⃣ 單踝或併內踝垂直骨折？",
        subOptions: [
          { label: "44A1 單純外踝撕脫", aoCode: "AO 44A1 (Weber A)", treatmentCue: "穩定者多保守護具" },
          { label: "44A2/A3 併垂直內踝（SAD 內側壓縮）", aoCode: "AO 44A2/A3 (SAD)", treatmentCue: "CT 排脛骨穹頂內側壓縮 → 內側抗滑板固定" },
        ],
      },
      {
        id: "44B",
        label: "AO 44B｜Transsyndesmotic（下脛腓水平 / Weber B，最常見）",
        desc: "核心區分：內側穩 (SER II) vs 不穩 (SER IV)",
        step2Prompt: "2️⃣ 內側穩定度與後踝？",
        subOptions: [
          { label: "44B1 單純外踝（MCS <4mm 穩 / SER II）", aoCode: "AO 44B1 (SER II stable)", treatmentCue: "無距骨移位且內側穩 → 保守行走靴追蹤" },
          { label: "44B2 雙踝或等價雙踝（MCS ≥4mm / SER IV）", aoCode: "AO 44B2 (SER IV / Bimalleolar)", treatmentCue: "ORIF（解剖復位腓骨＋內踝）＋術中測 Syndesmosis" },
          { label: "44B3 三踝骨折（Trimalleolar）", aoCode: "AO 44B3 (Trimalleolar)", treatmentCue: "排 CT 評估後踝形態與關節面壓縮 → ORIF" },
        ],
      },
      {
        id: "44C",
        label: "AO 44C｜Suprasyndesmotic（下脛腓以上 / Weber C）",
        desc: "幾乎必傷 Syndesmosis，含 Maisonneuve",
        step2Prompt: "2️⃣ 腓骨斷裂高度？",
        subOptions: [
          { label: "44C1/C2 遠端或中段腓骨幹（PER）", aoCode: "AO 44C1/C2 (Weber C)", treatmentCue: "ORIF 復位腓骨長度旋轉＋Syndesmosis 固定" },
          { label: "44C3 近端腓骨 Maisonneuve", aoCode: "AO 44C3 (Maisonneuve)", treatmentCue: "固定 Syndesmosis（兩釘或 TightRope）＋修內踝，近端腓骨不需開" },
        ],
      },
    ],
  },

  "pilon-calcaneus": {
    guideTitle: "Pilon (AO 43) & Calcaneus (AO 82 / Sanders)：先護軟組織＋排 Tongue-type 皮膚壞死！",
    ctOrXrayGuide: [
      "Calcaneus Lateral：量 Böhler angle (20°–40°) 與 Gissane angle (120°–145°)；見 Tongue-type 後結節上翹壓迫跟腱皮膚 → 急診立刻復位固定防壞死！",
      "高處墜落 Calcaneus 必查對側跟骨與 TL-spine 爆裂骨折！",
    ],
    refGalleries: [
      { label: "AO Pilon 43 圖譜", url: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/distal-tibia" },
      { label: "AO Calcaneus 82 圖譜", url: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/calcaneous" },
    ],
    step1Prompt: "1️⃣ 屬於 Pilon（脛骨遠端）還是 Calcaneus（跟骨）？",
    branches: [
      {
        id: "43_pilon",
        label: "Pilon｜AO/OTA 43（遠端脛骨穹頂）",
        desc: "高能量軸向壓傷，軟組織腫脹極易壞死",
        step2Prompt: "2️⃣ 關節面碎裂程度？",
        subOptions: [
          { label: "AO 43B Partial articular（部分關節）", aoCode: "AO 43B (Pilon partial art)", treatmentCue: "Wrinkle sign (-) 先跨踝 Ex-fix → CT → 消腫後 ORIF" },
          { label: "AO 43C1/C2 Complete articular（完全關節）", aoCode: "AO 43C1/C2 (Pilon)", treatmentCue: "分期治療：先 Spanning Ex-fix 7–14 天等 Wrinkle (+) 再 ORIF" },
          { label: "AO 43C3 關節面嚴重粉碎", aoCode: "AO 43C3 (Pilon comminuted)", treatmentCue: "分期 Spanning Ex-fix → CT 3D 規劃多切口保護軟組織" },
        ],
      },
      {
        id: "82_calc",
        label: "Calcaneus｜AO/OTA 82 & Sanders (CT)",
        desc: "跟骨骨折，CT 冠狀面看 Posterior facet 碎裂數",
        step2Prompt: "2️⃣ 形態（Tongue-type 急症！）與 Sanders 分級？",
        subOptions: [
          { label: "AO 82A / Tongue-type（皮膚蒼白壓迫急症！）", aoCode: "AO 82B Tongue-type (SKIN AT RISK!)", treatmentCue: "急症！立刻進刀房復位固定防後跟皮膚全層壞死！" },
          { label: "AO 82C / Sanders I（無移位 <2mm）", aoCode: "AO 82C (Sanders I)", treatmentCue: "保守抬高冰敷＋非負重" },
          { label: "AO 82C / Sanders II–III（2–3 部分移位）", aoCode: "AO 82C (Sanders II/III)", treatmentCue: "等 Wrinkle (+) 採 Sinus tarsi 微創或 Extensile lateral ORIF" },
          { label: "AO 82C / Sanders IV（高度粉碎）", aoCode: "AO 82C (Sanders IV)", treatmentCue: "ORIF 或 Primary subtalar arthrodesis" },
        ],
      },
    ],
  },

  "talus-fracture": {
    guideTitle: "距骨骨折 AO 81 & Hawkins：關注 AVN 風險與脫位復位急迫性",
    refGalleries: [
      { label: "AO Talus 81 分級圖譜", url: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/talus" },
    ],
    step1Prompt: "1️⃣ 距骨骨折位置（AO 81）？",
    branches: [
      {
        id: "81B",
        label: "AO 81B｜Talar Neck（距骨頸 — Hawkins I–IV）",
        desc: "依距下／踝／距舟關節脫位數定級",
        step2Prompt: "2️⃣ Hawkins 級數？",
        subOptions: [
          { label: "Hawkins I（無移位，AVN <15%）", aoCode: "AO 81B (Hawkins I)", treatmentCue: "CT 確認真無移位 → 短腿石膏非負重（或經皮螺釘）" },
          { label: "Hawkins II（併距下脫位，AVN 20–50%）", aoCode: "AO 81B (Hawkins II)", treatmentCue: "急診復位脫位→ 雙切口解剖 ORIF（防內翻！）" },
          { label: "Hawkins III / IV（雙／三關節脫位，AVN 70–100%）", aoCode: "AO 81B (Hawkins III/IV)", treatmentCue: "急症復位（若卡住/皮膚張力立刻進刀房！）＋雙切口 ORIF" },
        ],
      },
      {
        id: "81AC",
        label: "AO 81A / 81C｜Talar Body / Lateral Process",
        desc: "滑雪板骨折 (Lateral process) 或距骨體",
        step2Prompt: "2️⃣ 細項？",
        subOptions: [
          { label: "AO 81A Lateral / Posterior process", aoCode: "AO 81A (Process fx)", treatmentCue: "CT 評估大小與移位 >2 mm → ORIF 或小碎片切除" },
          { label: "AO 81C Talar body（雙關節面受累）", aoCode: "AO 81C (Talar body)", treatmentCue: "CT 規劃解剖 ORIF（常需內/外踝截骨入路）" },
        ],
      },
    ],
  },

  "midfoot-forefoot": {
    guideTitle: "中前足 AO 87/88：Lisfranc 對齊線（2nd MT 內緣）＆ 5th MT Zones 1–3",
    ctOrXrayGuide: [
      "Lisfranc AP：2nd MT 內緣必對齊 Middle cuneiform 內緣；1st–2nd TMT 間距 >2 mm 或見 Fleck sign ＝ 不穩！",
      "無移位疑純韌帶 Lisfranc → 必照雙側 Weight-bearing AP/Lat 或排 CT。",
    ],
    refGalleries: [
      { label: "AO Midfoot / Forefoot 圖譜", url: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/midfoot" },
      { label: "Radiopaedia Lisfranc Injury", url: "https://radiopaedia.org/articles/lisfranc-injury" },
    ],
    step1Prompt: "1️⃣ 中足（Lisfranc / Chopart）或前足（蹠骨／趾骨）？",
    branches: [
      {
        id: "lisfranc",
        label: "Lisfranc (TMT) / Navicular / Cuboid",
        desc: "中足穩定度關鍵；足底瘀血為紅旗",
        step2Prompt: "2️⃣ 穩定度？",
        subOptions: [
          { label: "Lisfranc Stable（WB X-ray <2 mm）", aoCode: "Lisfranc Stable", treatmentCue: "非負重保護靴 6 週＋追蹤 WB X-ray" },
          { label: "Lisfranc Unstable（>2 mm / Fleck sign）", aoCode: "Lisfranc Unstable (>2mm)", treatmentCue: "內中柱解剖 ORIF 或 Primary arthrodesis（外側 4–5 TMT 嚴禁融合！）" },
          { label: "Navicular / Cuboid (AO 83/84)", aoCode: "AO 83/84 (Chopart)", treatmentCue: "CT 評估足柱長度與關節面 → 塌陷須撐開植骨固定" },
        ],
      },
      {
        id: "5mt",
        label: "5th Metatarsal（AO 87.5 Zones 1–3）& 其他蹠趾骨",
        desc: "Zone 2 Jones 血供差易不癒合",
        step2Prompt: "2️⃣ Zone 位置？",
        subOptions: [
          { label: "Zone 1 結節撕脫 (Pseudo-Jones)", aoCode: "AO 87.5 Zone 1", treatmentCue: "多數硬底鞋保守即可" },
          { label: "Zone 2 Jones fx（4–5 MT 關節交界）", aoCode: "AO 87.5 Zone 2 (Jones)", treatmentCue: "易不癒合！運動員/移位優先髓內螺釘 (Intramedullary screw)" },
          { label: "Zone 3 疲勞骨折 / 其他蹠趾骨 (AO 87/88)", aoCode: "AO 87/88 (MT / Phalanx)", treatmentCue: "查旋轉與矢狀面成角 (>10°)；多根移位或第 1 蹠骨不穩考慮 ORIF" },
        ],
      },
    ],
  },

  "clavicle-ac-joint": {
    guideTitle: "鎖骨 AO 15 & AC Joint Rockwood / SC Joint",
    refGalleries: [
      { label: "AO Clavicle 15 分級圖譜", url: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/clavicle-fractures" },
    ],
    step1Prompt: "1️⃣ 鎖骨位置（AO 15）或 AC / SC 關節脫位？",
    branches: [
      {
        id: "15_clav",
        label: "AO 15｜鎖骨骨折（內/中/遠端）",
        desc: "中段佔 80%；遠端看 CC 韌帶穩定度",
        step2Prompt: "2️⃣ 位置與移位（縮短 >2 cm / Tenting）？",
        subOptions: [
          { label: "15.2A/B 中段無移位或輕移位", aoCode: "AO 15.2 (Nondisplaced)", treatmentCue: "三角巾保守癒合佳" },
          { label: "15.2B/C 中段移位 100% / 縮短 >2 cm / 皮膚 Tenting", aoCode: "AO 15.2B/C (Displaced >2cm)", treatmentCue: "皮膚 Tenting 急刀；高度移位/縮短與病人討論 ORIF 降不癒合率" },
          { label: "15.3 遠端 Neer Type II（不穩）", aoCode: "AO 15.3 (Neer II unstable)", treatmentCue: "CC 韌帶斷不癒合率高 → 遠端鎖骨板 ± CC 懸吊／Hook plate" },
        ],
      },
      {
        id: "ac_sc",
        label: "AC Joint (Rockwood I–VI) / SC Joint",
        desc: "後側 SC 脫位壓迫氣管大血管為急症！",
        step2Prompt: "2️⃣ 級數或方向？",
        subOptions: [
          { label: "AC Rockwood I–II", aoCode: "AC Rockwood I–II", treatmentCue: "保守冰敷＋三角巾" },
          { label: "AC Rockwood III（灰區共同決策）", aoCode: "AC Rockwood III", treatmentCue: "多數先保守，高需求/勞力者討論重建" },
          { label: "AC Rockwood IV–VI（高移位）", aoCode: "AC Rockwood IV–VI", treatmentCue: "手術復位＋CC 韌帶重建" },
          { label: "SC Posterior dislocation（急症！）", aoCode: "Posterior SC Dislocation", treatmentCue: "立刻 CT angiography＋胸外待命下復位！" },
        ],
      },
    ],
  },

  "scapula-fracture": {
    guideTitle: "肩胛骨 AO 14（Ideberg / SSSC）：必看 GPA <22° 與關節盂移位",
    refGalleries: [
      { label: "AO Scapula 14 分級圖譜", url: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/scapula" },
    ],
    step1Prompt: "1️⃣ 肩胛骨位置（AO 14）？",
    branches: [
      {
        id: "14BF",
        label: "AO 14A/B/F｜肩胛體、頸、關節盂",
        desc: "高能量必排氣血胸與肋骨骨折",
        step2Prompt: "2️⃣ 是否牽涉 Glenoid 或 Floating shoulder？",
        subOptions: [
          { label: "14B 肩胛體（未達手術切點）", aoCode: "AO 14B (Scapular body)", treatmentCue: "肌肉包覆佳，多數保守（內側位移 >20 mm 或成角 >45° 才手術）" },
          { label: "14F0 肩胛頸（GPA <22°）或 Floating shoulder", aoCode: "AO 14F0 (GPA <22° / Floating)", treatmentCue: "CT 3D 評估 → 鎖骨/肩胛 ORIF 恢復 SSSC 穩定" },
          { label: "14F1/F2 關節盂關節內（Ideberg I–VI）", aoCode: "AO 14F (Glenoid Ideberg)", treatmentCue: "關節面 step >4–5 mm 或伴不穩 → ORIF" },
        ],
      },
    ],
  },

  "proximal-humerus": {
    guideTitle: "近端肱骨 AO 11 & Neer：移位 >1 cm 或成角 >45° 才算 1 Part！",
    ctOrXrayGuide: [
      "必照 True AP + Scapular Y + Axillary（防漏 Posterior dislocation 或 Head-split）。",
      "大結節 (GT) 移位 >5 mm 即有肩峰夾擠風險，多須手術！",
    ],
    refGalleries: [
      { label: "AO 近端肱骨 11 分級圖譜", url: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/proximal-humerus" },
    ],
    step1Prompt: "1️⃣ 屬於 AO 11 哪一大類（Neer parts）？",
    branches: [
      {
        id: "11A",
        label: "AO 11A｜單部分／兩部分關節外",
        desc: "1-part 無移位或單純外科頸/大結節",
        step2Prompt: "2️⃣ 移位程度？",
        subOptions: [
          { label: "11A / Neer 1-part（無明顯移位）", aoCode: "AO 11A (Neer 1-part)", treatmentCue: "三角巾保守＋2 週開始鐘擺復健" },
          { label: "11A1 大結節移位 >5 mm", aoCode: "AO 11A1 (GT >5mm)", treatmentCue: "ORIF 或關節鏡縫合復位（防夾擠）" },
          { label: "11A2/A3 外科頸移位（Neer 2-part）", aoCode: "AO 11A2/A3 (Neer 2-part SN)", treatmentCue: "年輕/高移位 ORIF (PHILOS / IMN)；高齡低需求可討論保守" },
        ],
      },
      {
        id: "11BC",
        label: "AO 11B / 11C｜3-part・4-part・Head-split・脫位骨折",
        desc: "高 AVN 風險（內側 calcar hinge <8 mm）",
        step2Prompt: "2️⃣ 碎裂度與年齡？",
        subOptions: [
          { label: "11B / Neer 3-part", aoCode: "AO 11B (Neer 3-part)", treatmentCue: "年輕 ORIF (Locking plate + Fibular strut)；高齡骨鬆可評估 RSA" },
          { label: "11C / Neer 4-part / Head-split / Fx-dislocation", aoCode: "AO 11C (Neer 4-part / Head-split)", treatmentCue: "CT 評估；高齡 >70y 首選 Reverse Shoulder Arthroplasty (RSA)" },
        ],
      },
    ],
  },

  "humeral-shaft": {
    guideTitle: "肱骨幹 AO 12：必查 Radial Nerve（伸腕／伸拇指）與保守容許度",
    ctOrXrayGuide: [
      "保守容許度（Klenerman）：前後成角 <20°、內外翻 <30°、縮短 <3 cm。",
      "Holstein-Lewis（遠端 1/3 螺旋）最易卡到 Radial nerve；低能量老人先排病理性骨折。",
    ],
    refGalleries: [
      { label: "AO 肱骨幹 12 分級圖譜", url: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/humeral-shaft" },
    ],
    step1Prompt: "1️⃣ 肱骨幹碎裂形態（AO 12）？",
    branches: [
      {
        id: "12_all",
        label: "AO 12A / 12B / 12C",
        desc: "多數閉鎖型可 Sarmiento functional brace 保守",
        step2Prompt: "2️⃣ 形態與是否併特殊指標？",
        subOptions: [
          { label: "12A Simple（可接受對位）", aoCode: "AO 12A (Simple)", treatmentCue: "先 Coaptation splint → 消腫改 Functional brace（超出容許度則 ORIF/IMN）" },
          { label: "12A1 Holstein-Lewis（遠端 1/3 螺旋）", aoCode: "AO 12A1 (Holstein-Lewis)", treatmentCue: "閉鎖初發 Radial palsy 先觀察；若復位後新發 palsy 或開放傷 → 探查＋ORIF" },
          { label: "12B / 12C Wedge / Multifragmentary / Floating elbow", aoCode: "AO 12B/C (Complex)", treatmentCue: "開放、血管傷、Floating elbow、多重外傷 → 手術 ORIF / IMN" },
        ],
      },
    ],
  },

  "distal-humerus": {
    guideTitle: "遠端肱骨 AO 13：關節內雙柱必做 CT 規劃（90-90 或 180° 雙板）",
    refGalleries: [
      { label: "AO 遠端肱骨 13 分級圖譜", url: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/distal-humerus" },
    ],
    step1Prompt: "1️⃣ 關節面受累程度（AO 13）？",
    branches: [
      {
        id: "13_all",
        label: "AO 13A / 13B / 13C",
        desc: "檢查 Ulnar nerve 與前臂腔室",
        step2Prompt: "2️⃣ 細項分型？",
        subOptions: [
          { label: "13A Extra-articular（髁上）", aoCode: "AO 13A", treatmentCue: "移位者雙柱鋼板 ORIF" },
          { label: "13B3 Capitellum（冠狀面小頭，Double-arc sign）", aoCode: "AO 13B3 (Capitellum)", treatmentCue: "必做 CT！Headless screws 埋頭固定" },
          { label: "13C1/C2 雙柱關節內（簡單）", aoCode: "AO 13C1/C2", treatmentCue: "Olecranon osteotomy + 雙柱鋼板解剖固定" },
          { label: "13C3 關節面高度粉碎（Bag of bones）", aoCode: "AO 13C3", treatmentCue: "CT 3D；高齡無法重建者可討論 Total Elbow Arthroplasty (TEA)" },
        ],
      },
    ],
  },

  "pediatric-supracondylar": {
    guideTitle: "小兒髁上骨折 Modified Gartland（AO Ped 13-M/3.1）：必查 AIN (OK sign) + 小兒 3A",
    ctOrXrayGuide: [
      "Lateral 看 Anterior humeral line（正常過 Capitellum 中 1/3）與 Posterior fat pad (Sail sign)。",
      "White pulseless hand ＝ 立刻急刀！Pink pulseless 復位後追蹤灌流。",
    ],
    refGalleries: [
      { label: "AO Pediatric Supracondylar 圖譜", url: "https://surgeryreference.aofoundation.org/orthopedic-trauma/pediatric-trauma/distal-humerus" },
    ],
    step1Prompt: "1️⃣ Modified Gartland 分型（伸直型 vs 屈曲型）？",
    branches: [
      {
        id: "gartland",
        label: "Modified Gartland Type I–IV / Flexion",
        desc: "依後方皮質完整度與旋轉移位分級",
        step2Prompt: "2️⃣ 具體級數？",
        subOptions: [
          { label: "Gartland I（無移位，僅 Fat pad）", aoCode: "Gartland I", treatmentCue: "長臂石膏 3 週保守" },
          { label: "Gartland IIA（移位無旋轉，後皮質連）", aoCode: "Gartland IIA", treatmentCue: "AHL 過 capitellum 可討論保守；過於背傾則 CRPP" },
          { label: "Gartland IIB（伴旋轉／內翻）", aoCode: "Gartland IIB", treatmentCue: "CRPP（2–3 支外側散開 K-wires）" },
          { label: "Gartland III / IV（完全移位／多向不穩）", aoCode: "Gartland III/IV", treatmentCue: "急診/優先 CRPP（查 AIN 與脈搏；勿屈肘 >90° 上副木！）" },
          { label: "Flexion type（屈曲型 — 高 Ulnar nerve 傷！）", aoCode: "Flexion-type Supracondylar", treatmentCue: "常需切開復位機率較高；必先測尺神經" },
        ],
      },
    ],
  },

  "radial-head-olecranon": {
    guideTitle: "橈骨頭 AO 2R1 (Mason) & 鷹嘴 AO 2U1 (Mayo)：必查卡鎖與腕 DRUJ (Essex-Lopresti)!",
    refGalleries: [
      { label: "AO Proximal Forearm 2R1/2U1 圖譜", url: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/proximal-forearm" },
    ],
    step1Prompt: "1️⃣ 橈骨頭（AO 2R1 / Mason）或鷹嘴（AO 2U1 / Mayo）？",
    branches: [
      {
        id: "mason",
        label: "Radial Head｜AO 2R1 / Mason I–IV",
        desc: "必測旋前/旋後機械卡鎖＋壓腕 DRUJ 排 Essex-Lopresti",
        step2Prompt: "2️⃣ Mason 級數？",
        subOptions: [
          { label: "Mason I（<2 mm 無卡鎖）", aoCode: "AO 2R1B (Mason I)", treatmentCue: "短期懸吊＋早期活動（防僵硬）" },
          { label: "Mason II（>2 mm 或機械卡鎖）", aoCode: "AO 2R1B (Mason II)", treatmentCue: "ORIF（微釘/鋼板，釘頭放 Safe zone）" },
          { label: "Mason III / IV（粉碎或併肘脫位）", aoCode: "AO 2R1C (Mason III/IV)", treatmentCue: "無法重建時採 Radial head arthroplasty（若有肘不穩/Essex-Lopresti 禁單純切除！）" },
        ],
      },
      {
        id: "mayo",
        label: "Olecranon｜AO 2U1 / Mayo I–III",
        desc: "查能否主動伸肘（抗重力）",
        step2Prompt: "2️⃣ Mayo 級數？",
        subOptions: [
          { label: "Mayo I（無移位，可伸肘）", aoCode: "AO 2U1B (Mayo I)", treatmentCue: "保護副木保守追蹤" },
          { label: "Mayo IIA（單純移位、肘穩）", aoCode: "AO 2U1B (Mayo IIA)", treatmentCue: "TBW 張力帶或 Olecranon plate" },
          { label: "Mayo IIB / III（粉碎或肘不穩）", aoCode: "AO 2U1C (Mayo IIB/III)", treatmentCue: "Olecranon locking plate（禁用 TBW！）" },
        ],
      },
    ],
  },

  "forearm-shaft": {
    guideTitle: "前臂骨幹 AO 2R2/2U2：必看肘 Radiocapitellar (Monteggia) 與腕 DRUJ (Galeazzi)!",
    refGalleries: [
      { label: "AO Forearm Shaft 2R2/2U2 圖譜", url: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/forearm-shaft" },
    ],
    step1Prompt: "1️⃣ 屬於雙骨幹、Monteggia、Galeazzi 或單純尺骨幹？",
    branches: [
      {
        id: "2r2u",
        label: "AO 2R2 / 2U2｜Fractures of Necessity",
        desc: "成人移位雙骨幹、Monteggia、Galeazzi 一律手術",
        step2Prompt: "2️⃣ 具體類型？",
        subOptions: [
          { label: "BBFA 成人雙骨幹（AO 2R2/2U2）", aoCode: "AO 2R2/2U2 (BBFA)", treatmentCue: "3.5 mm LCDCP 雙切口解剖 ORIF（恢復橈骨弓）" },
          { label: "Monteggia（尺骨斷＋橈骨頭脫位，Bado I–IV）", aoCode: "Monteggia (Bado I–IV)", treatmentCue: "解剖復位尺骨長度力線後橈骨頭多自動歸位（查 PIN！）" },
          { label: "Galeazzi（橈骨幹斷＋DRUJ 脫位）", aoCode: "Galeazzi", treatmentCue: "橈骨解剖 ORIF＋術中測 DRUJ 穩定度" },
          { label: "Isolated Ulna Nightstick（<50% 移位、<10°）", aoCode: "AO 2U2A (Nightstick)", treatmentCue: "無移位且肘腕正常 → 護具保守" },
        ],
      },
    ],
  },

  "distal-radius": {
    guideTitle: "遠端橈骨 AO 2R3：量 Radial inclination / Height / Volar tilt + 關節面 step >2mm",
    ctOrXrayGuide: [
      "切點：Dorsal tilt >10°、Radial shortening >3–5 mm、Intra-articular step-off >2 mm → 評估 ORIF。",
      "Barton (2R3B) 屬剪力不穩骨折，閉合復位極易再滑脫，多須 Volar locking plate！",
    ],
    lineChecks: [
      { id: "dr_dorsal", label: "Dorsal tilt > 10° / 喪失掌傾", detail: "正常 Volar tilt 11°–12°", abnormalLabel: "背傾不穩" },
      { id: "dr_step", label: "關節面 Step-off > 2 mm", detail: "延伸至 Radiocarpal / DRUJ", abnormalLabel: "關節面不平（CT/ORIF）" },
      { id: "dr_shorten", label: "Radial shortening > 3 mm", detail: "Ulnar variance 變正", abnormalLabel: "橈骨短縮" },
    ],
    refGalleries: [
      { label: "AO 遠端橈骨 2R3 分級圖譜", url: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/distal-forearm" },
    ],
    step1Prompt: "1️⃣ 關節面受累程度（AO 2R3）？",
    branches: [
      {
        id: "2R3A",
        label: "AO 2R3A｜Extra-articular（Colles / Smith）",
        desc: "未進關節面",
        step2Prompt: "2️⃣ 復位後穩定度？",
        subOptions: [
          { label: "2R3A2 Simple（復位後對位佳）", aoCode: "AO 2R3A2 (Extra-art stable)", treatmentCue: "急診牽引復位＋Sugar-tong splint；1 週內追片防再移位" },
          { label: "2R3A3 背側粉碎不穩（Lafontaine ≥3 因子）", aoCode: "AO 2R3A3 (Unstable)", treatmentCue: "Volar locking plate ORIF（高齡低需求可討論保守）" },
        ],
      },
      {
        id: "2R3BC",
        label: "AO 2R3B / 2R3C｜關節內（Barton / 粉碎關節）",
        desc: "剪力不穩或完全關節面粉碎",
        step2Prompt: "2️⃣ 部分或完全關節面？",
        subOptions: [
          { label: "2R3B3 Volar Barton / 2R3B2 Dorsal Barton", aoCode: "AO 2R3B (Barton shear)", treatmentCue: "不穩剪力骨折 → Volar/Dorsal buttress locking plate" },
          { label: "2R3C1–C3 Complete intra-articular（建議 CT）", aoCode: "AO 2R3C (Complete art)", treatmentCue: "CT 評估 Volar lunate facet 與壓縮塊 → ORIF" },
        ],
      },
    ],
  },

  "carpal-perilunate": {
    guideTitle: "腕骨 AO 72 (Scaphoid) & Perilunate (Mayfield)：必畫 Gilula 3 Arcs + Lat 看 Spilled Teacup!",
    refGalleries: [
      { label: "AO Carpal / Scaphoid 72 圖譜", url: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/carpal-bones" },
      { label: "Radiopaedia Gilula Arcs & Perilunate", url: "https://radiopaedia.org/articles/perilunate-dislocation" },
    ],
    step1Prompt: "1️⃣ 舟狀骨骨折（AO 72）或月骨周圍脫位（Mayfield）？",
    branches: [
      {
        id: "72_scaph",
        label: "AO 72｜Scaphoid（舟狀骨）",
        desc: "逆向血供，近極不癒合與 AVN 風險高",
        step2Prompt: "2️⃣ 部位與移位（>1 mm）？",
        subOptions: [
          { label: "72A / B1 結節或腰部無移位 (<1 mm)", aoCode: "AO 72B (Waist nondisplaced)", treatmentCue: "Thumb spica 保守或經皮 Headless screw 提早復原" },
          { label: "72B2 腰部移位 (>1 mm) / 72C 近極", aoCode: "AO 72B2/72C (Displaced / Prox pole)", treatmentCue: "CT 確認駝峰變形 → 手術 Headless compression screw" },
          { label: "Occult Scaphoid（初片正常但 Snuffbox 痛）", aoCode: "Suspected Occult Scaphoid", treatmentCue: "先 Thumb spica，2 週重照或 MRI 確認" },
        ],
      },
      {
        id: "mayfield",
        label: "Perilunate / Lunate Dislocation（Mayfield I–IV — 急症！）",
        desc: "Gilula 弧線斷裂、Spilled teacup、急性正中神經壓迫",
        step2Prompt: "2️⃣ 脫位階段？",
        subOptions: [
          { label: "Mayfield I–III Perilunate（頭狀骨脫向背側）", aoCode: "Perilunate Dislocation (Mayfield I–III)", treatmentCue: "急診鎮靜復位＋儘速 ORIF/韌帶修補（若有急性 CTS 立刻減壓！）" },
          { label: "Mayfield IV Lunate dislocation（Spilled teacup）", aoCode: "Lunate Dislocation (Mayfield IV)", treatmentCue: "高度急症！急診復位＋手術腕隧道減壓與韌帶/舟狀骨固定" },
        ],
      },
    ],
  },

  "hand-metacarpal-phalanx": {
    guideTitle: "掌骨 AO 77 / 指骨 AO 78：絕對手術看旋轉畸形 (Scissoring)、關節內移位、Fight bite！",
    refGalleries: [
      { label: "AO Hand 77/78 分級圖譜", url: "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/metacarpals" },
    ],
    step1Prompt: "1️⃣ 掌骨（AO 77）或指骨／關節（AO 78）？",
    branches: [
      {
        id: "77_mc",
        label: "AO 77｜掌骨（Boxer / Bennett / Rolando / 幹部）",
        desc: "握拳查有無 Scissoring 旋轉！",
        step2Prompt: "2️⃣ 具體類型？",
        subOptions: [
          { label: "77.5 Boxer fx（第 5 掌骨頸）", aoCode: "AO 77.5 (Boxer fx)", treatmentCue: "無旋轉、掌側成角 <40–50° → Ulnar gutter splint 保守" },
          { label: "77.1B Bennett / 77.1C Rolando（第 1 掌骨基底）", aoCode: "AO 77.1B/C (Bennett / Rolando)", treatmentCue: "APL 拉扯極不穩 → CRPP 或 ORIF" },
          { label: "77 掌骨幹部（多根／旋轉／縮短）", aoCode: "AO 77 (MC shaft)", treatmentCue: "任何旋轉畸形皆須手術（K-wire / Plate）" },
        ],
      },
      {
        id: "78_ph",
        label: "AO 78｜指骨・PIP 脫位・Mallet / Stener",
        desc: "PIP 掌側緣 >40% 不穩",
        step2Prompt: "2️⃣ 具體損傷？",
        subOptions: [
          { label: "78 P1/P2 指骨幹（查旋轉！）", aoCode: "AO 78 (Phalanx)", treatmentCue: "無移位 Buddy taping；有旋轉/關節內移位 → CRPP / ORIF" },
          { label: "PIP Fx-dislocation（掌側碎片 >40%）", aoCode: "PIP Fx-dislocation (>40%)", treatmentCue: "不穩 → Extension block pinning / Dynamic ex-fix / Volar plate" },
          { label: "Mallet / Jersey finger / Thumb UCL (Stener)", aoCode: "Mallet / Jersey / Stener", treatmentCue: "Bony mallet 無脫位可夾板；Jersey 與 Stener 須手術修補" },
        ],
      },
    ],
  },

  "cervical-spine-fx": {
    guideTitle: "頸椎 AO Spine（C1–C2 & Subaxial C3–C7）：不問關節面，改評中柱/椎管 CT ＋ DLC/脊髓 MRI！",
    ctOrXrayGuide: [
      "X-ray 必掃 4 條線＋ADI (<3mm)＋軟組織厚度 (C2 <7mm, C6 <22mm)；看不到 C7–T1 一律做 CT。",
      "Subaxial (C3–C7) 用下方 AO Spine A/B/C + SLIC 計分（≤3 保守、4 灰區、≥5 手術）。",
    ],
    refGalleries: [
      { label: "AO Spine Subaxial Cervical 圖譜", url: "https://surgeryreference.aofoundation.org/spine/trauma/subaxial-cervical" },
      { label: "AO Spine Upper Cervical (C1–C2)", url: "https://surgeryreference.aofoundation.org/spine/trauma/occipitocervical" },
    ],
    step1Prompt: "1️⃣ 上頸椎（C1–C2）或下頸椎（C3–C7 AO Spine）？",
    branches: [
      {
        id: "c12",
        label: "Upper C-Spine｜C1 Jefferson / C2 Odontoid / Hangman",
        desc: "關鍵看 TAL 橫韌帶與 Odontoid Type II",
        step2Prompt: "2️⃣ 具體類型？",
        subOptions: [
          { label: "C1 Jefferson（雙側外突總和 <6.9 mm，TAL 完整）", aoCode: "C1 Jefferson (TAL intact)", treatmentCue: "Hard C-collar 保守；TAL 斷裂 (>6.9mm / MRI) 考慮手術固定" },
          { label: "C2 Odontoid Type II（基部，高不癒合率）", aoCode: "C2 Odontoid Type II", treatmentCue: "移位 >5 mm / >50y / 後傾 → 前側齒狀突釘或後側 C1–C2 融合" },
          { label: "C2 Odontoid Type III / Hangman Type I–II", aoCode: "C2 Odontoid III / Hangman", treatmentCue: "多數 Hard collar / Halo；Hangman IIA/III 或脫位須手術" },
        ],
      },
      {
        id: "c37",
        label: "Subaxial C3–C7｜AO Spine A / B / C（配下方 SLIC 計分）",
        desc: "壓迫 A / 張力帶斷 B / 移位脫位 C",
        step2Prompt: "2️⃣ AO Spine 形態？",
        subOptions: [
          { label: "AO A0–A2（單純壓迫／裂開，DLC 完整）", aoCode: "AO Spine Cervical A0–A2", treatmentCue: "SLIC ≤3 多採 Hard C-collar 保守" },
          { label: "AO A3 / A4（爆裂骨折，看椎管壓迫）", aoCode: "AO Spine Cervical A3/A4", treatmentCue: "有神經缺損或 SLIC ≥5 → 前路減壓固定 (ACDF/Corpectomy)" },
          { label: "AO B / C / Facet dislocation（脫位／張力帶斷）", aoCode: "AO Spine Cervical B/C (Facet disloc)", treatmentCue: "高度不穩！MRI 排椎間盤突出＋復位與前後路融合固定" },
        ],
      },
    ],
  },

  "thoracolumbar-fx": {
    guideTitle: "胸腰椎 AO Spine (T1–L5) & TLICS：不問關節面，改評中柱 Retropulsion CT ＋ PLC MRI！",
    ctOrXrayGuide: [
      "AP 看 Interpedicular widening（椎弓根距變寬＝Burst A3/A4）與棘突間距拉寬（疑 PLC 斷裂 B2 → 排 MRI！）。",
      "配合下方 TLICS 計分（≤3 保守、4 灰區、≥5 手術）。",
    ],
    refGalleries: [
      { label: "AO Spine Thoracolumbar 圖譜", url: "https://surgeryreference.aofoundation.org/spine/trauma/thoracolumbar" },
      { label: "Radiopaedia AO Spine & TLICS", url: "https://radiopaedia.org/articles/ao-spine-thoracolumbar-spine-injury-classification-system" },
    ],
    step1Prompt: "1️⃣ 胸腰椎 AO Spine 形態大類？",
    branches: [
      {
        id: "tl_A",
        label: "AO Type A｜壓縮／爆裂（前中柱壓迫）",
        desc: "A1 楔形壓迫 / A3–A4 爆裂（看中柱 Retropulsion）",
        step2Prompt: "2️⃣ 細項分型？",
        subOptions: [
          { label: "AO A1 Wedge VCF（骨鬆壓迫，後壁完整）", aoCode: "AO A1 (Wedge VCF)", treatmentCue: "神經正常 TLICS=1 → 背架止痛（頑固痛評估骨水泥）" },
          { label: "AO A3 Incomplete burst（單終板＋後壁破）", aoCode: "AO A3 (Incomplete burst)", treatmentCue: "神經正常且 PLC 完整 (TLICS 2) 可背架；有神經壓迫或後凸 >25–30° 手術" },
          { label: "AO A4 Complete burst（雙終板＋後壁破）", aoCode: "AO A4 (Complete burst)", treatmentCue: "排 MRI 查 PLC；不穩或神經缺損 → 後路固定 ± 減壓" },
        ],
      },
      {
        id: "tl_BC",
        label: "AO Type B / C｜張力帶斷裂（Chance/PLC）或移位脫位",
        desc: "高度不穩，常伴馬尾或脊髓損傷",
        step2Prompt: "2️⃣ Type B 或 Type C？",
        subOptions: [
          { label: "AO B1 / B2（Chance 或 PLC 斷裂）", aoCode: "AO B1/B2 (Tension band / PLC)", treatmentCue: "B2 韌帶斷裂幾乎必手術後路固定（TLICS ≥5）" },
          { label: "AO B3（僵直性脊椎炎 DISH/AS 過伸骨折！）", aoCode: "AO B3 (AS/DISH Hyperextension)", treatmentCue: "極度不穩！勿強行壓平放枕頭 → 長節段後路固定" },
          { label: "AO Type C（移位／脫位）", aoCode: "AO Type C (Dislocation)", treatmentCue: "高度急症不穩！維持 MAP 80–90 → 手術復位減壓固定" },
        ],
      },
    ],
  },

  "hip-infection": {
    guideTitle: "髖關節感染分流：先分 Native vs 有 Implant (PJI)＋多久前／哪裡／誰開！",
    refGalleries: [
      { label: "Radiopaedia Septic Arthritis of Hip", url: "https://radiopaedia.org/articles/septic-arthritis" },
    ],
    step1Prompt: "1️⃣ 原生髖關節 (Native) 或人工髖關節 (THA/HA PJI)？",
    branches: [
      {
        id: "native_hip",
        label: "Native Septic Hip（無 Implant）",
        desc: "WBC >50,000 / PMN >75–90%",
        step2Prompt: "2️⃣ 成人或兒童（Kocher）？",
        subOptions: [
          { label: "Adult Native Septic Hip", aoCode: "Native Septic Hip", treatmentCue: "穩定先 US-guided aspiration 再給 Abx → 急診關節切開清創" },
          { label: "Pediatric Septic Hip (Kocher-Caird)", aoCode: "Pediatric Septic Hip", treatmentCue: "Kocher ≥3 項高度懷疑 → 超音波抽水＋急診清創" },
        ],
      },
      {
        id: "pji_hip",
        label: "Prosthetic Hip PJI（有 Implant — 必問多久前/哪裡/誰開！）",
        desc: "PJI 切點更低：Acute >10k/90%、Chronic >3k/80%",
        step2Prompt: "2️⃣ 症狀／術後時機（決定 DAIR vs Two-stage）？",
        subOptions: [
          { label: "Acute Post-op (<4w) / Acute Hematogenous (<3w)", aoCode: "Acute Hip PJI (DAIR candidate)", treatmentCue: "假體穩且無瘻管 → 儘速 DAIR（清創＋換襯墊＋IV Abx）" },
          { label: "Chronic PJI (>4w / 假體鬆 / Sinus tract)", aoCode: "Chronic Hip PJI", treatmentCue: "Two-stage revision（移除假體＋抗生素骨水泥 Spacer）" },
        ],
      },
    ],
  },

  "msk-infection": {
    guideTitle: "急診骨科感染分流：先確認有無 Implant＋區分 Non-inflammatory / Inflammatory / Septic / PJI",
    refGalleries: [
      { label: "Radiopaedia Septic Arthritis & Nec Fasc", url: "https://radiopaedia.org/articles/necrotising-fasciitis" },
    ],
    step1Prompt: "1️⃣ 屬於哪一類急診感染？",
    branches: [
      {
        id: "septic_knee",
        label: "膝關節紅腫（Native Septic vs TKA PJI vs Inflammatory/Gout）",
        desc: "優先問有無 Implant！再抽關節液看 WBC / PMN / Crystals",
        step2Prompt: "2️⃣ 依有無 Implant 與關節液判讀？",
        subOptions: [
          { label: "Native Septic Knee（WBC >50k, PMN >75–90%）", aoCode: "Native Septic Knee", treatmentCue: "穩定先抽水再給 Abx → 關節鏡或開放清創" },
          { label: "TKA PJI Acute (<4w) / Chronic (>4w)", aoCode: "TKA PJI (Acute / Chronic)", treatmentCue: "問多久前/哪裡/誰開；Acute >10k/90% 評 DAIR，Chronic >3k/80% 評 Two-stage" },
          { label: "Inflammatory / Crystal（WBC 2k–50k, Crystals +）", aoCode: "Inflammatory / Crystal Arthritis", treatmentCue: "確認 MSU (Gout) / CPPD；注意痛風可與 Septic 並存，待 Culture！" },
        ],
      },
      {
        id: "nec_hand_spine",
        label: "Necrotizing Fasciitis / Hand Kanavel / Spine / Nonunion FRI",
        desc: "LRINEC・皮下氣體・Kanavel 4 signs・CRP/ESR",
        step2Prompt: "2️⃣ 具體類型？",
        subOptions: [
          { label: "Necrotizing Fasciitis（休克／劇痛不成比例／氣體）", aoCode: "Necrotizing Fasciitis", treatmentCue: "救命急刀！立刻廣效 IV Abx + Clindamycin + 急診廣泛清創" },
          { label: "Hand Flexor Tenosynovitis (Kanavel) / Fight bite", aoCode: "Hand Infection / Fight bite", treatmentCue: "IV Augmentin/Unasyn + 急診切開灌洗清創" },
          { label: "Spine Infection / Epidural Abscess (SEA) / FRI Nonunion", aoCode: "Spine SEA / Infected Nonunion", treatmentCue: "必抽 CRP/ESR + Blood culture；有神經缺損急排 Contrast MRI 減壓" },
        ],
      },
    ],
  },

  "hip-dislocation": {
    guideTitle: "髖脫位：Native (Pipkin I–IV) vs THA（6 小時內復位降 AVN！）",
    refGalleries: [
      { label: "Radiopaedia Hip Dislocation & Pipkin", url: "https://radiopaedia.org/articles/pipkin-classification-of-femoral-head-fractures" },
    ],
    step1Prompt: "1️⃣ 原生髖 (Native) 或人工髖 (THA — 必問多久前/哪裡/誰開)？",
    branches: [
      {
        id: "hip_disl",
        label: "Native / Pipkin / THA Dislocation",
        desc: "復位前後皆必查 Sciatic nerve 與照 X-ray（Native 復位後必做 CT！）",
        step2Prompt: "2️⃣ 具體類型？",
        subOptions: [
          { label: "Native Simple Posterior / Anterior", aoCode: "Native Hip Dislocation", treatmentCue: "6 小時內鎮靜復位 → 必做 Post-reduction CT 排碎片/後壁骨折" },
          { label: "Pipkin I–II（併股骨頭骨折）", aoCode: "Pipkin I / II", treatmentCue: "復位後 CT；Type II 負重區移位須 ORIF" },
          { label: "Pipkin III–IV（併股骨頸或髖臼後壁）", aoCode: "Pipkin III / IV", treatmentCue: "Pipkin III 高 AVN，切忌暴力閉合復位！" },
          { label: "THA Prosthetic Dislocation", aoCode: "THA Dislocation", treatmentCue: "確認假體鬆動與無周圍骨折後鎮靜復位＋追原手術史" },
        ],
      },
    ],
  },

  "shoulder-dislocation": {
    guideTitle: "肩脫位：必照 Axillary / Scapular Y（防漏 Posterior dislocation Lightbulb sign!）",
    refGalleries: [
      { label: "Radiopaedia Shoulder Dislocation", url: "https://radiopaedia.org/articles/shoulder-dislocation" },
    ],
    step1Prompt: "1️⃣ 脫位方向與是否合併大結節骨折？",
    branches: [
      {
        id: "sh_disl",
        label: "Anterior / Posterior / Inferior / Fx-dislocation",
        desc: "復位前後必測 Axillary nerve（三角肌外側感覺）",
        step2Prompt: "2️⃣ 細項？",
        subOptions: [
          { label: "Anterior（初次 / 反覆）", aoCode: "Anterior Shoulder Dislocation", treatmentCue: "未 NPO 可用關節內 Lidocaine 復位 → 確認復位片" },
          { label: "Posterior（癲癇/電擊 — Lightbulb sign）", aoCode: "Posterior Shoulder Dislocation", treatmentCue: "溫和牽引外旋復位＋排 Reverse Hill-Sachs" },
          { label: "併大結節或外科頸骨折 (Fx-dislocation)", aoCode: "Shoulder Fx-dislocation", treatmentCue: "切忌暴力閉合拉扯（防醫源性斷裂）→ 視骨折型進刀房復位" },
        ],
      },
    ],
  },

  "elbow-dislocation": {
    guideTitle: "肘脫位：Simple vs Complex（Terrible Triad = 脫位 + 橈骨頭 + 冠突！）",
    refGalleries: [
      { label: "Radiopaedia Elbow Dislocation & Terrible Triad", url: "https://radiopaedia.org/articles/terrible-triad-injury-of-the-elbow" },
    ],
    step1Prompt: "1️⃣ 純韌帶 Simple 或合併骨折 Complex？",
    branches: [
      {
        id: "el_disl",
        label: "Simple vs Terrible Triad",
        desc: "復位後必測伸直穩定弧度（至 30° 內是否再脫位）",
        step2Prompt: "2️⃣ 具體分型？",
        subOptions: [
          { label: "Simple 復位後穩定", aoCode: "Simple Elbow Dislocation (Stable)", treatmentCue: "短期副木 5–7 天後早期活動防僵硬" },
          { label: "Simple 伸直 >30–45° 再脫位", aoCode: "Simple Elbow Dislocation (Unstable)", treatmentCue: "評估韌帶修補（LCL ± MCL）" },
          { label: "Terrible Triad（脫位＋橈骨頭＋冠突）", aoCode: "Terrible Triad Injury", treatmentCue: "必做 CT！幾乎一律手術（修冠突＋固定/置換橈骨頭＋修 LCL）" },
        ],
      },
    ],
  },

  "knee-dislocation": {
    guideTitle: "膝脫位 Schenck KD I–V：血管急症！復位後立刻測 ABI（<0.9 立即 CTA！）",
    refGalleries: [
      { label: "Radiopaedia Knee Dislocation & Schenck", url: "https://radiopaedia.org/articles/schenck-classification-of-knee-dislocations" },
    ],
    step1Prompt: "1️⃣ 脫位方向／Schenck 分級（注意可自行復位！）？",
    branches: [
      {
        id: "kd",
        label: "Schenck KD I–V / Spontaneously Reduced",
        desc: "高達 50% 到院前已自行復位；必追 24–48h Serial ABI",
        step2Prompt: "2️⃣ 分級？",
        subOptions: [
          { label: "KD I–II（單十字＋側副／雙十字）", aoCode: "Schenck KD I/II", treatmentCue: "立刻測 ABI；ABI ≥0.9 住院 Serial exam 24–48h＋擇期 MRI" },
          { label: "KD III (IIIM / IIIL) 或 KD IV（多韌帶全斷）", aoCode: "Schenck KD III/IV", treatmentCue: "高膕動脈＆腓神經傷！ABI <0.9 立即 CTA＋跨膝 Ex-fix" },
          { label: "KD V（合併關節周圍骨折）", aoCode: "Schenck KD V (Fx-disloc)", treatmentCue: "先跨膝 Ex-fix＋CTA 排除血管傷→ 分期重建" },
        ],
      },
    ],
  },

  "tendon-laceration": {
    guideTitle: "切割傷肌腱分區（Flexor Verdan Zone I–V / Extensor Zone I–VIII / 下肢肌腱）",
    ctOrXrayGuide: [
      "所有玻璃/刀鋸切割傷必照 X-ray（2 views）排除 Radio-opaque 異物與隱藏撕脫骨折",
      "關節背側傷口（尤其 Fight bite）疑 Open joint → 禁縫合，做 Saline Load Test 或排進 OR 清創！",
    ],
    refGalleries: [
      { label: "OrthoBullets Flexor Tendon Lacerations", url: "https://www.orthobullets.com/hand/6024/flexor-tendon-lacerations" },
      { label: "Radiopaedia FDP / Tendon Injury", url: "https://radiopaedia.org/articles/jersey-finger" },
    ],
    step1Prompt: "1️⃣ 受傷肌腱屬於哪一類？",
    branches: [
      {
        id: "flexor",
        label: "Flexor Tendon｜掌側屈肌腱 (Zone I–V)",
        desc: "FDP / FDS / FPL / 腕部 Spaghetti wrist",
        step2Prompt: "2️⃣ 屬於哪一區？",
        subOptions: [
          { label: "Zone I（遠端 DIP，僅 FDP）", aoCode: "Flexor Zone I (FDP)", treatmentCue: "進 OR 修補（注意避免縮進手掌）＋術後 Dorsal blocking splint" },
          { label: "Zone II（No Man's Land 腱鞘內 FDS+FDP）", aoCode: "Flexor Zone II (No Man's Land)", treatmentCue: "最易沾黏！嚴禁急診草率縫合 → 進 OR 4–6 strand core suture ＋ 保留 A2/A4 pulley" },
          { label: "Zone III–V / Spaghetti Wrist（手掌或腕掌側）", aoCode: "Flexor Zone IV/V (Spaghetti wrist)", treatmentCue: "高度併發 Median/Ulnar nerve 與橈/尺動脈斷裂 → 禁盲夾，進 OR 顯微逐條修補！" },
        ],
      },
      {
        id: "extensor_lower",
        label: "Extensor / Lower Limb｜伸肌腱或下肢肌腱",
        desc: "手背伸肌、Fight bite、Achilles、足背 TA/EHL",
        step2Prompt: "2️⃣ 具體位置？",
        subOptions: [
          { label: "手背 Extensor Zone V–VII / Fight bite", aoCode: "Extensor Tendon Laceration", treatmentCue: "MCP 背側咬傷視為 Open joint（禁縫合＋IV Unasyn＋OR 清創）；乾淨伸肌全斷 OR 修補＋伸直副木" },
          { label: "Achilles Tendon 切割傷 / 斷裂", aoCode: "Achilles Tendon Laceration", treatmentCue: "Thompson (+) → 進 OR 修補＋術後蹠屈保護副木" },
          { label: "足背 TA / EHL / EDL 切割傷", aoCode: "Foot Dorsum Tendon Laceration (TA/EHL)", treatmentCue: "併查 Deep peroneal N 與 DP 動脈 → 進 OR 修補＋踝 90° 副木" },
        ],
      },
    ],
  },
}

export function getAoWizardForPlaybook(playbookId: string): AoWizardSpec {
  return (
    AO_WIZARD_BY_PLAYBOOK[playbookId] || {
      guideTitle: "AO/OTA 2 步分級導引",
      refGalleries: [{ label: "AO Surgery Reference", url: DEFAULT_AO_URL }],
      step1Prompt: "1️⃣ 骨折位置／大類？",
      branches: [
        {
          id: "A",
          label: "Type A｜Simple / Extra-articular",
          desc: "簡單或關節外",
          step2Prompt: "2️⃣ 移位程度？",
          subOptions: [
            { label: "無移位", aoCode: "Type A (Nondisplaced)", treatmentCue: "視穩定度保守或固定" },
            { label: "移位", aoCode: "Type A (Displaced)", treatmentCue: "評估復位固定" },
          ],
        },
        {
          id: "BC",
          label: "Type B / C｜Wedge / Articular / Complex",
          desc: "關節內或粉碎",
          step2Prompt: "2️⃣ 碎裂度？",
          subOptions: [
            { label: "Partial articular / Wedge", aoCode: "Type B", treatmentCue: "建議 CT 規劃復位固定" },
            { label: "Complete articular / Complex", aoCode: "Type C", treatmentCue: "CT 3D 規劃解剖復位固定" },
          ],
        },
      ],
    }
  )
}
