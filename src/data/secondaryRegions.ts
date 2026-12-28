import { SecondaryRegionGuide } from "../types.js"

const yt = (q: string) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`

/**
 * 當學弟妹輸入主診斷以外的疼痛／limited ROM 部位時（例如：
 * 「79y left femur neck fx，右肩撞到 limited ROM」），
 * 系統自動掛載該部位的必檢清單與補照 X-ray 建議。
 */
export const SECONDARY_REGION_GUIDES: SecondaryRegionGuide[] = [
  {
    id: "shoulder",
    labelZh: "肩部",
    labelEn: "Shoulder",
    keywords: ["肩", "肩膀", "右肩", "左肩", "shoulder", "clavicle", "鎖骨", "上臂", "舉不起來"],
    commonMissedDx: [
      "Proximal humerus fx（老年跌倒極常與 hip fx 同時發生）",
      "Posterior shoulder dislocation（易在單純 AP 漏看 lightbulb sign）",
      "Clavicle / AC joint injury 或急性 rotator cuff tear",
    ],
    xrayViews: ["Shoulder True AP (Grashey)", "Scapular Y view", "Axillary view（或 Velpeau view）"],
    keyPeAndNerve: [
      "確認 Axillary nerve（deltoid 外側 badge area 感覺＋收縮）",
      "觸診 clavicle、AC joint、proximal humerus 壓痛及皮膚是否 tenting",
      "確認遠端 radial pulse 與手部 motor/sensation",
    ],
    youtube: {
      title: "Shoulder Trauma & Axillary Nerve Exam",
      purpose: "快速檢查肩部外傷與腋神經感覺/活動",
      url: yt("orthopedic shoulder trauma physical exam axillary nerve sensation"),
    },
  },
  {
    id: "elbow",
    labelZh: "肘部",
    labelEn: "Elbow",
    keywords: ["肘", "手肘", "elbow", "鷹嘴", "橈骨頭"],
    commonMissedDx: [
      "Occult radial head fx（看 anterior/posterior fat pad sign）",
      "Terrible triad / coronoid fx",
      "Monteggia fx-dislocation（務必對齊 radiocapitellar line）",
    ],
    xrayViews: ["Elbow AP + True Lateral（看 fat pad & radiocapitellar line）", "必要時加 Radial head-capitellum view"],
    keyPeAndNerve: [
      "檢查 AIN（OK sign）、PIN（thumb/wrist extension）、Ulnar nerve（小指感覺＋手指外展）",
      "檢查 forearm rotation（pronation/supination 是否卡住 mechanical block）",
      "觸診手腕 DRUJ 排除 Essex-Lopresti injury",
    ],
    youtube: {
      title: "Elbow Trauma Exam & AIN/PIN/Ulnar Check",
      purpose: "快速確認肘外傷神經血管與旋轉卡鎖",
      url: yt("elbow fracture physical exam AIN PIN ulnar nerve orthopedic"),
    },
  },
  {
    id: "wrist_hand",
    labelZh: "手腕與手部",
    labelEn: "Wrist / Hand",
    keywords: ["腕", "手腕", "手掌", "手指", "wrist", "hand", "scaphoid", "撐地", "FOOSH"],
    commonMissedDx: [
      "Distal radius fx（老人 FOOSH 常合併 hip fx）",
      "Scaphoid fx（初期 X-ray 可能陰性，必壓 anatomical snuffbox）",
      "Perilunate dislocation（看 Gilula's arcs 與 Lateral spilled teacup sign）",
    ],
    xrayViews: ["Wrist PA + True Lateral + Oblique", "若有 snuffbox 壓痛加照 Scaphoid view（ulnar deviation）"],
    keyPeAndNerve: [
      "觸診 anatomical snuffbox、scaphoid tubercle、DRUJ（piano key sign）",
      "檢查 Median nerve（拇指外展 + 食指感覺，急性 carpal tunnel syndrome）",
      "檢查手指伸屈肌腱連續性與有無 rotational malalignment（scissoring）",
    ],
    youtube: {
      title: "Wrist Trauma Exam (Snuffbox, DRUJ, Median N.)",
      purpose: "急診手腕外傷必做檢查與舟狀骨壓痛確認",
      url: yt("wrist trauma physical exam anatomical snuffbox DRUJ median nerve"),
    },
  },
  {
    id: "knee",
    labelZh: "膝關節",
    labelEn: "Knee",
    keywords: ["膝", "膝蓋", "knee", "髕骨", "patella"],
    commonMissedDx: [
      "Tibial plateau fx（看 lipohemarthrosis on cross-table lateral）",
      "Patella fx / Extensor mechanism rupture（必測 straight leg raise）",
      "Occult knee dislocation（高能量必測 ABI 排 popliteal artery injury）",
    ],
    xrayViews: ["Knee AP + Cross-table Lateral（看 fat-fluid level）", "懷疑髕骨加 Sunrise/Merchant view"],
    keyPeAndNerve: [
      "確認 Extensor mechanism：能否主動 Straight Leg Raise（SLR）",
      "檢查 Common peroneal nerve（ankle/great toe dorsiflexion + 第一趾縫感覺）",
      "檢查關節積液（effusion）、DP/PT pulse 與小腿 compartment 軟硬度",
    ],
    youtube: {
      title: "Acute Knee Trauma Exam (SLR, Ligament & NV)",
      purpose: "急診膝外傷伸肌機制、積液與神經血管檢查",
      url: yt("acute knee trauma physical exam straight leg raise peroneal nerve"),
    },
  },
  {
    id: "ankle_foot",
    labelZh: "足踝",
    labelEn: "Ankle / Foot",
    keywords: ["踝", "腳踝", "足", "腳掌", "腳跟", "ankle", "foot", "heel", "calcaneus", "lisfranc"],
    commonMissedDx: [
      "Maisonneuve fx（記得壓近端腓骨頭！）",
      "Lisfranc injury（足底瘀青 plantar ecchymosis + 1st–2nd TMT gap）",
      "Calcaneus / Talus fx（高處墜落必順便查腰椎 L1！）",
    ],
    xrayViews: ["Ankle AP + Mortise + Lateral", "足部加 Foot AP + Oblique + Lateral（懷疑 Lisfranc 補 weight-bearing 或 CT）"],
    keyPeAndNerve: [
      "觸診 Proximal fibula（排 Maisonneuve）、Base of 5th MT、Navicular、Midfoot",
      "檢查足底有無 plantar ecchymosis、跟腱有無斷裂（Thompson test）",
      "確認皮膚有無 tenting/blister、DP/PT pulse 與足底感覺（tibial n.）",
    ],
    youtube: {
      title: "Ankle & Midfoot Trauma Exam (Squeeze & Thompson)",
      purpose: "足踝外傷 squeeze test、近端腓骨與跟腱檢查",
      url: yt("ankle trauma physical exam squeeze test maisonneuve thompson"),
    },
  },
  {
    id: "hip_pelvis",
    labelZh: "髖部與骨盆",
    labelEn: "Hip / Pelvis",
    keywords: ["髖", "大腿根", "鼠蹊", "骨盆", "屁股", "hip", "pelvis", "groin", "無法負重"],
    commonMissedDx: [
      "Occult femoral neck / intertrochanteric fx",
      "Pubic rami / Sacral insufficiency fx",
      "Ipsilateral femoral neck fx（合併 femoral shaft fx 時漏診率 1–9%）",
    ],
    xrayViews: ["Pelvis AP（雙側對照 Shenton's line）", "患側 Hip AP + Cross-table Lateral"],
    keyPeAndNerve: [
      "做 Gentle log roll test（避免暴力活動）；觀察是否 shortening + external rotation",
      "檢查恥骨聯合、雙側 iliac crest、薦骨（sacrum）壓痛",
      "檢查 Sciatic / Femoral nerve 與遠端脈搏",
    ],
    youtube: {
      title: "Hip Fracture Bedside Exam & Log Roll Test",
      purpose: "急診髖部骨折床邊評估與 Log roll 檢查",
      url: yt("hip fracture physical exam log roll test orthopedic"),
    },
  },
  {
    id: "spine",
    labelZh: "頸椎／胸腰椎",
    labelEn: "Spine (Cervical / TL)",
    keywords: ["頸", "脖子", "背", "腰", "脊椎", "spine", "neck", "back", "下肢麻", "無力"],
    commonMissedDx: [
      "Osteoporotic VCF（老年跌倒常伴隨胸腰交界 T12–L2 壓迫性骨折）",
      "Ankylosing spondylitis / DISH 低能量不穩定脊椎骨折（易漏看，需 CT！）",
      "Skip lesion（一處脊椎斷裂有 10–15% 合併另一處非連續節段骨折）",
    ],
    xrayViews: ["建議優先 CT（低敏感度 X-ray 易漏看頸椎/僵直性脊椎骨折）", "有神經症狀或懷疑 PLC 損傷 → MRI"],
    keyPeAndNerve: [
      "Log-roll 觸診全脊椎棘突有無 midline tenderness / step-off",
      "四肢肌力與感覺（ASIA key muscles & sensory levels）",
      "若有神經症狀或馬尾疑慮：必查 **Rectal tone、Saddle sensation、Bulbocavernosus reflex (BCR)**",
    ],
    youtube: {
      title: "ASIA Spine Trauma & Neuro Exam",
      purpose: "脊椎外傷 ASIA 神經學檢查與 Log-roll 評估",
      url: yt("ASIA spinal cord injury neurological exam orthopedic"),
    },
  },
]
