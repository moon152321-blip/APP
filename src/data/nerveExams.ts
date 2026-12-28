export interface NerveExamItem {
  nerve: string
  why: string
  motor: string
  sensory: string
  clinicalCue: string
}

export interface BedsideSpecialTest {
  name: string
  howTo: string
  positiveMeaning: string
}

export interface BedsidePeProfile {
  /** 該部位真正高風險、必查的特定神經（若該部位少傷特定神經則為空陣列，不硬塞！） */
  highRiskNerves: NerveExamItem[]
  /** 無特定高風險神經時，顯示簡短 1 行基線 NV 提醒 */
  baselineNvNote?: string
  /** 該部位真正該做的床邊理學檢查（不必點開 YouTube 就知道要測什麼、怎麼測） */
  specialTests: BedsideSpecialTest[]
  /** 只有遠端／皮下軟組織腫脹會決定分期手術的部位才顯示 Wrinkle sign */
  showWrinkleSign: boolean
}

/**
 * 急診床邊「高風險特定神經檢查法」字典：
 * 每條神經都必須交代「為何必測 (why)」「怎麼測動作 (motor)」「怎麼測感覺 (sensory)」。
 */
export const NERVE_EXAM_LIBRARY: Record<string, NerveExamItem> = {
  axillary: {
    nerve: "Axillary nerve",
    why: "緊貼肱骨外科頸繞行，肩脫位與近端肱骨骨折最易拉傷（復位前後必記！）",
    motor: "三角肌外展（痛時改輕觸三角肌收縮感受張力）",
    sensory: "肩外側 Regimental badge 區感覺",
    clinicalCue: "肩脫位、近端肱骨、肩胛骨折必查",
  },
  radial: {
    nerve: "Radial nerve",
    why: "緊貼肱骨中遠段 Spiral groove，骨折片（尤其 Holstein-Lewis）或上副木時最易卡壓致垂腕",
    motor: "手腕背屈（ECRL/B）＋拇指比讚（EPL）＋手指 MCP 伸直",
    sensory: "手背第一虎口（1st dorsal web space）感覺",
    clinicalCue: "肱骨幹骨折上副木前後必查",
  },
  pin: {
    nerve: "PIN（後骨間神經）",
    why: "穿過 Supinator 緊鄰橈骨頭／頸，Monteggia 脫位或橈骨頭骨折易壓迫",
    motor: "拇指比讚（EPL）＋四指 MCP 伸直（EDC，注意手腕仍可稍微背屈！）",
    sensory: "純運動神經（無感覺區）",
    clinicalCue: "Monteggia、橈骨頭/頸骨折必查",
  },
  ain: {
    nerve: "AIN（前骨間神經）",
    why: "兒童 Extension-type 肱骨髁上骨折最常受傷的神經，只看手指活動易漏診",
    motor: "比「OK 手勢」（拇指 IP 屈曲 FPL + 食指 DIP 屈曲 FDP，不可變平捏！）",
    sensory: "純運動神經（無感覺區）",
    clinicalCue: "兒童肱骨髁上與前臂骨折必查",
  },
  median: {
    nerve: "Median nerve（急性腕隧道壓迫）",
    why: "遠端橈骨移位或月骨掌側脫位直接擠壓腕隧道，進行性麻痛＝須急診復位／減壓",
    motor: "大拇指掌側外展對掌（APB，摸大魚際肌收縮）＋ OK 手勢",
    sensory: "大拇指、食指、中指掌側指腹感覺",
    clinicalCue: "遠端橈骨（復位前後）、Perilunate 脫位、肘脫位必查",
  },
  ulnar: {
    nerve: "Ulnar nerve",
    why: "走內上髁後方肘隧道，遠端肱骨／肘脫位極易遭骨片或血腫壓迫",
    motor: "五指用力張開對抗阻力（FDI / Interossei）或夾紙（Froment sign）",
    sensory: "小指尺側指腹感覺",
    clinicalCue: "遠端肱骨、鷹嘴、肘脫位、兒童髁上必查",
  },
  digital: {
    nerve: "Digital nerves（指神經）",
    why: "指骨／掌骨開放傷或脫位常伴指神經斷裂，須術前紀錄兩側感覺",
    motor: "另測屈肌（FDS 固定他指彎 PIP；FDP 彎 DIP）與伸肌伸直",
    sensory: "患指橈側與尺側指腹 2-point discrimination（< 6 mm）＋指尖 CRT < 2s",
    clinicalCue: "掌骨、指骨骨折與手指脫位必查",
  },
  sciatic_peroneal: {
    nerve: "Sciatic / Common Peroneal nerve",
    why: "坐骨神經緊貼髖臼後壁、腓總神經繞行腓骨頸，後脫位／髖臼／膝脫位／脛骨平台最易拉傷致垂足",
    motor: "大腳趾背屈（EHL, L5）＋腳踝背屈（TA, L4）＋外翻（Peroneals）",
    sensory: "足背第一趾縫（Deep peroneal）＋足背外側（Superficial peroneal）",
    clinicalCue: "髖臼、髖後脫位、膝脫位、脛骨平台/腓骨頭必查（復位前後必記）",
  },
  deep_peroneal: {
    nerve: "Deep Peroneal nerve（前腔室哨兵神經）",
    why: "穿行小腿前腔室，足背第一趾縫麻木是急性前腔室症候群的早期神經紅旗！",
    motor: "大腳趾背屈（EHL）＋腳踝背屈（TA）",
    sensory: "足背第一、二趾縫（1st web space）感覺",
    clinicalCue: "脛骨幹骨折與疑小腿腔室症候群必查",
  },
  tibial: {
    nerve: "Tibial nerve",
    why: "經內踝後方 Tarsal tunnel 入足底，跟骨／距骨／踝脫位或深後腔室高壓易壓迫",
    motor: "腳踝往下踩（Gastroc-Soleus, S1）＋大腳趾往下彎（FHL）",
    sensory: "足底感覺（Plantar sensation）",
    clinicalCue: "膝脫位、跟骨/距骨/Pilon、深後腔室必查",
  },
  femoral: {
    nerve: "Femoral nerve",
    why: "走股三角前方，前髖脫位或骨盆前柱嚴重移位時易受拉扯",
    motor: "股四頭肌收縮／伸直膝蓋（痛時觸診股四頭肌等長收縮）",
    sensory: "大腿前側＋小腿內側（Saphenous）感覺",
    clinicalCue: "前髖脫位、骨盆前柱必查",
  },
  l5_s1_cauda: {
    nerve: "胸腰椎 Myotome & Dermatome（L2–S1）＋ 馬尾",
    why: "爆裂骨折骨片後突或薦骨 Denis Zone II/III 骨折直接壓迫神經根／馬尾，決定是否急診減壓",
    motor: "Myotome：L2 屈髖｜L3 伸膝｜L4 踝背屈 (TA)｜L5 大趾背屈 (EHL)｜S1 踝蹠屈（0–5 分）",
    sensory: "Dermatome：L2 大腿前｜L3 膝內｜L4 小腿內｜L5 足背｜S1 足底外側｜S4–5 鞍部 ＋ Rectal tone ＋ PVR ＋ BCR",
    clinicalCue: "胸腰椎骨折、骨盆後環／薦骨骨折必記完整平面",
  },
  c_spine_asia: {
    nerve: "頸椎 Myotome & Dermatome（C5–T1）＋ 馬尾",
    why: "定出 ASIA 神經平面並判斷是否處於 Spinal shock，直接決定急診減壓與固定策略",
    motor: "Myotome：C5 屈肘｜C6 腕背屈｜C7 伸肘｜C8 屈指｜T1 張指（0–5 分）",
    sensory: "Dermatome：C5 肩外側｜C6 拇指｜C7 中指｜C8 小指｜T1 前臂內側 ＋ 下肢肌力 ＋ Rectal/Saddle/BCR",
    clinicalCue: "所有頸椎外傷必記完整平面",
  },
}

const WRINKLE_SIGN_IDS = new Set([
  "distal-femur",
  "tibial-plateau",
  "tibia-fibula-shaft",
  "ankle-fracture",
  "pilon-calcaneus",
  "talus-fracture",
  "midfoot-forefoot",
  "distal-humerus",
  "radial-head-olecranon",
  "forearm-shaft",
  "distal-radius",
])

/**
 * 每個部位專屬的「床邊實際要測什麼」＋「真正高風險才測的特定神經」
 */
const BEDSIDE_PE_MAP: Record<string, Omit<BedsidePeProfile, "showWrinkleSign">> = {
  "femoral-neck": {
    highRiskNerves: [],
    baselineNvNote: "單純股骨頸骨折極少傷坐骨神經：確認足背動脈 (DP/PT) 與足趾活動正常即可。",
    specialTests: [
      {
        name: "外觀檢查（Shortened & Externally Rotated）",
        howTo: "平躺對比雙腳長度與足部外轉角度",
        positiveMeaning: "患肢短縮＋外轉＝移位型股骨頸骨折（Nondisplaced/Impacted 可能外觀正常！）",
      },
      {
        name: "Log Roll Test（抓隱匿／無移位骨折）",
        howTo: "雙手輕輕在床面內外滾動大腿，勿強迫病人抬腿以免原本無移位骨折移位！",
        positiveMeaning: "誘發鼠蹊部深層痛＝高度懷疑股骨頸／髖關節內病灶",
      },
    ],
  },
  intertrochanteric: {
    highRiskNerves: [],
    baselineNvNote: "單純轉子間骨折少傷周邊神經：確認足背動脈 (DP/PT)、足趾活動與出血休克徵象即可。",
    specialTests: [
      {
        name: "外觀短縮外轉＋大轉子瘀青壓痛",
        howTo: "觀察是否明顯外轉短縮、觸診大轉子外側壓痛與大腿腫脹程度",
        positiveMeaning: "轉子間屬囊外松質骨，隱匿失血量常 >500–1000 mL，留意血壓與 Hb",
      },
    ],
  },
  "subtrochanteric-femur": {
    highRiskNerves: [],
    baselineNvNote: "確認遠端 DP/PT 脈搏與足趾活動基線；重點查大腿腔室與對側股骨。",
    specialTests: [
      {
        name: "對側大腿前痛問診（抓雙側 AFF！）",
        howTo: "詢問是否長期吃骨鬆藥（Bisphosphonate / Denosumab）及對側大腿有無隱痛",
        positiveMeaning: "高達 25–40% Atypical Femoral Fracture 為雙側，對側必補照股骨全長！",
      },
    ],
  },
  "periprosthetic-fracture": {
    highRiskNerves: [],
    baselineNvNote: "確認遠端 DP/PT 脈搏與足趾活動；有原手術疤痕必問原手術史（多久前／哪裡／誰開）。",
    specialTests: [
      {
        name: "原本負重痛病史（判 Vancouver B1 vs B2）",
        howTo: "問跌倒「之前」是否就已經鼠蹊／大腿痛（Start-up pain）",
        positiveMeaning: "傷前已痛＝高度懷疑假體原本就鬆動 (B2/B3)，須翻修長柄而非單純鋼板！",
      },
    ],
  },
  "femoral-shaft": {
    highRiskNerves: [],
    baselineNvNote: "確認遠端 DP/PT 脈搏與足趾活動（高能量疑血管傷量 ABI），不必花時間全套神經測試。",
    specialTests: [
      {
        name: "大腿腫脹／休克評估＋同側髖膝檢查",
        howTo: "量血壓心跳、摸大腿緊繃度，並檢查同側髖（排除 2–9% 併發股骨頸骨折）與膝韌帶",
        positiveMeaning: "股骨幹單側可隱匿失血 1–1.5 L，且必補照同側 Hip AP/Lat",
      },
    ],
  },
  "acetabulum-fracture": {
    highRiskNerves: [NERVE_EXAM_LIBRARY.sciatic_peroneal],
    specialTests: [
      {
        name: "Morel-Lavallée 皮膚剝離血腫檢查",
        howTo: "觸診大轉子外側皮膚有無波動感 (fluctuance) 或皮膚發暗麻木",
        positiveMeaning: "陽性＝皮下封閉性撕脫傷，直接切開感染率極高，術前必告知 VS",
      },
    ],
  },
  "pelvic-ring": {
    highRiskNerves: [NERVE_EXAM_LIBRARY.l5_s1_cauda],
    specialTests: [
      {
        name: "會陰／尿道血／直腸指診（嚴禁重複搖晃擠壓骨盆！）",
        howTo: "檢查尿道口有無血跡、陰囊/會陰血腫，做肛診確認直腸黏膜完整無骨片穿刺",
        positiveMeaning: "尿道血＝禁插 Foley（先 RUG）；直腸/陰道有血＝開放性骨盆（高死亡率！）",
      },
    ],
  },
  "distal-femur": {
    highRiskNerves: [NERVE_EXAM_LIBRARY.sciatic_peroneal],
    specialTests: [
      {
        name: "膕動脈血管檢查＋ABI 量測",
        howTo: "移位遠端骨片易往後頂膕動脈：觸診 DP/PT 脈搏並測 ABI",
        positiveMeaning: "ABI < 0.9 或脈搏不對稱＝立即排 CTA 排除動脈內膜撕裂！",
      },
    ],
  },
  "patella-extensor": {
    highRiskNerves: [],
    baselineNvNote: "單純髕骨／伸肌斷裂少傷神經：確認遠端循環即可，核心在下面直腿抬高測驗！",
    specialTests: [
      {
        name: "主動直腿抬高（Active Straight Leg Raise, SLR）",
        howTo: "請病人膝蓋打直、主動把整隻腳抬離床面（太痛時可抽關節血腫並打局部麻醉後再測）",
        positiveMeaning: "無法主動伸直抬起＝伸肌機構 (Extensor retinaculum) 斷裂 → 手術適應症！",
      },
      {
        name: "雙側對照排 Bipartite Patella ＋ 8–10y Sleeve Fx（共筆重點）",
        howTo: "若骨片位於「外上角 (Superolateral)」且邊緣平滑圓鈍，可加照對側膝比較；8–10 歲兒童看有無 Patella alta（高位髕骨）",
        positiveMeaning: "Bipartite patella 為正常變異免開刀！兒童 Patella sleeve fx 軟骨大片撕脫常被低估，須手術修補！",
      },
    ],
  },
  "tibial-plateau": {
    highRiskNerves: [NERVE_EXAM_LIBRARY.sciatic_peroneal],
    specialTests: [
      {
        name: "小腿腔室被動伸展痛＋ABI（尤其內側平台 Schatzker IV！）",
        howTo: "被動將大腳趾／腳踝往背屈拉，觀察是否誘發小腿不成比例劇痛；測雙側 ABI（注意：腓骨頭傷易傷 Common Peroneal N，脛骨幹易傷 Deep Peroneal N）",
        positiveMeaning: "被動伸展劇痛＝急性腔室紅旗；內側平台承重 60%（X 光呈凹面），Schatzker IV 屬膝脫位等價傷，ABI <0.9 立即 CTA",
      },
    ],
  },
  "tibia-fibula-shaft": {
    highRiskNerves: [NERVE_EXAM_LIBRARY.deep_peroneal],
    specialTests: [
      {
        name: "急性腔室症候群測試（被動伸展痛最早出現！）",
        howTo: "被動背屈／蹠屈腳趾與腳踝，觸診小腿前、外、深後腔室軟硬度（脛骨幹最常壓迫 Deep Peroneal N → 足背第一趾縫麻）",
        positiveMeaning: "止痛藥壓不住的劇痛＋被動伸展劇痛＝立即通報 VS（不要等無脈搏！）；槍傷／泥土或高污染開放傷一律歸 Gustilo III！",
      },
    ],
  },
  "ankle-fracture": {
    highRiskNerves: [],
    baselineNvNote: "確認 DP/PT 脈搏、足背與足底感覺；扭傷依 Ottawa Ankle Rules 決定 X-ray，ATFL 於 20° 蹠屈測前抽屜 (>8 mm 異常)。",
    specialTests: [
      {
        name: "近端腓骨頭壓痛＋Squeeze Test（抓 Maisonneuve！）",
        howTo: "沿整支腓骨往上摸到膝外側腓骨頭有無壓痛；輕壓小腿中段脛腓骨看踝前方是否痛",
        positiveMeaning: "近端腓骨壓痛＝高位腓骨＋下脛腓韌帶全斷 (Maisonneuve)，必補照整支小腿 X-ray！",
      },
      {
        name: "內側三角韌帶壓痛＋Syndesmosis 關鍵數字（共筆重點）",
        howTo: "查內踝下壓痛瘀青與皮膚發白；X-ray 量 Tibiofibular overlap（AP >6 mm / Mortise >1 mm）、Clear space <6 mm、MCS <4 mm（外旋應力 >5 mm＝Deltoid 斷）",
        positiveMeaning: "脫位皮膚發白＝急診立刻復位！並留意 Chaput（前外脛骨）、Wagstaffe（前腓骨）、Volkmann（後踝 Double contour）撕脫骨片",
      },
    ],
  },
  "pilon-calcaneus": {
    highRiskNerves: [NERVE_EXAM_LIBRARY.tibial],
    specialTests: [
      {
        name: "足跟後側皮膚發白張力（Tongue-type 緊急紅旗！）",
        howTo: "翻看後足跟阿基里斯腱附著處皮膚是否被骨片頂起發白或起水泡；X-ray 查 Böhler 角下降（後關節面塌陷）與 Gissane 角上升",
        positiveMeaning: "皮膚發白 (Blanching)＝幾小時內全層壞死，須緊急復位！CT 看 Sanders A(外)/B(中)/C(內)，非急症開刀黃金窗為 <6h 或消腫後 7–14 天",
      },
      {
        name: "足底腔室緊繃＋Wrinkle Sign",
        howTo: "觸診足底內側足弓是否堅硬緊繃、被動伸展腳趾是否劇痛；捏踝周皮膚看有無皺紋",
        positiveMeaning: "Wrinkle sign (-)＝腫脹過甚，Pilon/Calcaneus 採先固定消腫分期手術",
      },
    ],
  },
  "talus-fracture": {
    highRiskNerves: [NERVE_EXAM_LIBRARY.tibial],
    specialTests: [
      {
        name: "內踝／足背皮膚張力與遠端循環",
        howTo: "看距骨體是否後內側脫位頂起皮膚發白，並確認 DP/PT 脈搏",
        positiveMeaning: "脫位併皮膚張力＝急診立刻復位，否則皮膚壞死＋距骨 AVN 暴增",
      },
    ],
  },
  "midfoot-forefoot": {
    highRiskNerves: [],
    baselineNvNote: "確認足背動脈 DP 與腳趾循環 (CRT <2s)；重點看足底瘀青與腔室！",
    specialTests: [
      {
        name: "足底瘀青 (Plantar Ecchymosis)＋Midfoot 壓痛",
        howTo: "把腳底翻過來看中足足底有無瘀青，輕壓第 1–2 蹠骨基底（Piano key 穩定度）",
        positiveMeaning: "足底瘀青＝Lisfranc 韌帶撕裂高度特異性徵象（即使 X-ray 看似正常也要排 CT／負重片！）",
      },
    ],
  },
  "clavicle-ac-joint": {
    highRiskNerves: [],
    baselineNvNote: "確認遠端橈動脈 (Radial pulse) 與手指活動感覺即可（排除鎖骨下血管／臂叢受壓）。",
    specialTests: [
      {
        name: "鎖骨皮膚帳篷頂起（Skin Tenting）",
        howTo: "直視骨折上方皮膚是否被銳利骨片頂起、變薄或發白",
        positiveMeaning: "Skin tenting／發白＝迫近穿皮開放骨折，屬於急診手術適應症！",
      },
    ],
  },
  "scapula-fracture": {
    highRiskNerves: [NERVE_EXAM_LIBRARY.axillary],
    specialTests: [
      {
        name: "胸廓呼吸音＋雙側橈動脈比較",
        howTo: "肩胛骨屬超高能量外傷：聽雙側呼吸音（排氣血胸）、比較雙手血壓與橈動脈",
        positiveMeaning: "無脈搏＋臂叢全癱＝警惕致命 Scapulothoracic dissociation！",
      },
    ],
  },
  "proximal-humerus": {
    highRiskNerves: [NERVE_EXAM_LIBRARY.axillary],
    specialTests: [
      {
        name: "肩外觀方肩／脫位感＋橈動脈",
        howTo: "觸診肩峰下是否空虛（合併脫位），摸橈動脈確認無腋動脈損傷",
        positiveMeaning: "合併脫位（Fracture-dislocation）不可在急診暴力硬拉，須先看 CT 與 VS 討論！",
      },
    ],
  },
  "humeral-shaft": {
    highRiskNerves: [NERVE_EXAM_LIBRARY.radial],
    specialTests: [
      {
        name: "上副木前後 Radial nerve 紀錄",
        howTo: "上 Coaptation splint 前後「各測一次」手腕背屈、拇指比讚與第一虎口感覺",
        positiveMeaning: "上副木前正常、上完才垂腕（醫源性卡壓）＝立刻拆副木通知 VS！",
      },
    ],
  },
  "distal-humerus": {
    highRiskNerves: [NERVE_EXAM_LIBRARY.ulnar, NERVE_EXAM_LIBRARY.radial],
    specialTests: [
      {
        name: "肘部腫脹水泡＋橈動脈",
        howTo: "檢視肘後方有無開放傷口／張力水泡，摸橈動脈與指尖微血管回填",
        positiveMeaning: "嚴重腫脹或開放傷先上長臂副木固定、抗生素並排 CT 規劃雙板",
      },
    ],
  },
  "pediatric-supracondylar": {
    highRiskNerves: [NERVE_EXAM_LIBRARY.ain, NERVE_EXAM_LIBRARY.radial, NERVE_EXAM_LIBRARY.ulnar],
    specialTests: [
      {
        name: "兒童「剪刀石頭布＋OK」神經快篩＋手部灌流（Pink vs White）",
        howTo: "請小朋友比 OK (AIN)、比讚 (Radial/PIN)、五指張開 (Ulnar)；摸橈動脈並看手指是否紅潤溫熱",
        positiveMeaning: "手蒼白冰冷無脈搏 (White pulseless)＝最緊急血管危急，立即進開刀房！",
      },
    ],
  },
  "radial-head-olecranon": {
    highRiskNerves: [NERVE_EXAM_LIBRARY.pin, NERVE_EXAM_LIBRARY.ulnar],
    specialTests: [
      {
        name: "前臂旋前／旋後卡鎖（Mechanical Block）＋腕部 DRUJ 壓痛",
        howTo: "抽關節血腫打麻藥後測試旋前／旋後有無硬性卡住；務必捏一下「手腕尺側 DRUJ」有無壓痛",
        positiveMeaning: "有硬性卡鎖＝須手術；手腕 DRUJ 也痛＝Essex-Lopresti（骨間膜全斷，禁用單純切除橈骨頭！）",
      },
    ],
  },
  "forearm-shaft": {
    highRiskNerves: [NERVE_EXAM_LIBRARY.pin, NERVE_EXAM_LIBRARY.ain],
    specialTests: [
      {
        name: "前臂屈側腔室被動伸指＋上下鄰近關節檢查",
        howTo: "被動伸直手指看前臂腹側是否劇痛；尺骨斷摸肘橈骨頭 (Monteggia)，橈骨斷摸腕 DRUJ (Galeazzi)",
        positiveMeaning: "前臂腔室緊繃＋被動伸指劇痛＝急診筋膜切開紅旗",
      },
    ],
  },
  "distal-radius": {
    highRiskNerves: [NERVE_EXAM_LIBRARY.median],
    specialTests: [
      {
        name: "復位前後 Median nerve（Acute CTS）＋拇指伸直 (EPL)",
        howTo: "問拇食中指指腹有無進行性麻木刺痛；請病人手掌平放桌面將大拇指往上翹起 (EPL)",
        positiveMeaning: "進行性 Median 麻痛＝須急診復位，復位後仍不改善須開刀腕隧道減壓！",
      },
    ],
  },
  "carpal-perilunate": {
    highRiskNerves: [NERVE_EXAM_LIBRARY.median],
    specialTests: [
      {
        name: "舟骨雙點壓痛（掌側 FCR 旁 Distal pole ＋ 鼻煙壺 Proximal pole）",
        howTo: "按壓解剖鼻煙壺（摸 Proximal pole）、掌側 FCR 橈側舟骨結節（摸 Distal pole），再沿第一掌骨軸向輕推",
        positiveMeaning: "任一陽性＝即使初片 X-ray 陰性仍高度懷疑 Scaphoid 隱匿骨折，先上 Thumb spica！穩定門檻：Gap ≤1 mm、Lunate-capitate <15°、SL <45°",
      },
    ],
  },
  "hand-metacarpal-phalanx": {
    highRiskNerves: [NERVE_EXAM_LIBRARY.digital],
    specialTests: [
      {
        name: "握拳手指序列旋轉畸形（Scissoring）＋ Boxer's 15° 基準",
        howTo: "請病人半握拳看四指是否交叉重疊；注意正常 5th MC 頸部原即有 15° 掌傾，量 Boxer's 須扣掉 15°",
        positiveMeaning: "手指交叉重疊 (Scissoring)＝絕對手術適應症（任何旋轉畸形都不能接受！）",
      },
      {
        name: "Skier's Thumb (Stener Lesion) ＋ Mallet / Boutonnière ＋ Fight Bite",
        howTo: "拇指 MCP 尺側壓痛／外翻鬆動查 UCL（Stener lesion＝UCL 卡在內收肌腱膜淺層）；PIP 伸直不能查 Central slip (Boutonnière)；DIP 垂指查 Mallet；背側小傷口查 Fight bite",
        positiveMeaning: "Stener lesion 無法自行癒合必開刀；Fight bite 視為開放性關節炎須清創＋涵蓋 Eikenella 抗生素！",
      },
    ],
  },
  "cervical-spine-fx": {
    highRiskNerves: [NERVE_EXAM_LIBRARY.c_spine_asia],
    specialTests: [],
  },
  "thoracolumbar-fx": {
    highRiskNerves: [NERVE_EXAM_LIBRARY.l5_s1_cauda],
    specialTests: [],
  },
  "hip-infection": {
    highRiskNerves: [],
    baselineNvNote: "感染評估以關節微動劇痛、發燒、發炎指數 (CRP/ESR) 與原 THA 病史為主，確認遠端循環即可。",
    specialTests: [
      {
        name: "Log Roll 微動劇痛＋Kocher 4 項評估",
        howTo: "輕輕微轉大腿即誘發劇痛拒絕活動；核對發燒 >38.5°C、無法負重、ESR >40、WBC >12,000",
        positiveMeaning: "高度懷疑 Septic hip / PJI → 安排超音波導引關節抽吸 (US-guided aspiration) 前先 Hold Abx（若穩定）",
      },
    ],
  },
  "msk-infection": {
    highRiskNerves: [],
    baselineNvNote: "確認遠端循環與活動基線；重點在關節抽吸 (WBC/PMN/Crystals) 與原 Implant 病史。",
    specialTests: [
      {
        name: "關節微動劇痛＋浮髕徵 (Effusion)＋原手術疤痕",
        howTo: "輕壓髕骨看有無明顯積液波動，微彎膝蓋 10° 即劇痛；務必看有無舊 TKA 疤痕！",
        positiveMeaning: "積液＋微動劇痛＝儘速無菌關節抽吸驗 WBC / PMN% / Crystals / Culture（穩定者抽完再給 Abx）",
      },
      {
        name: "壞死性筋膜炎紅旗（Pain out of proportion）",
        howTo: "用筆畫出紅腫邊界記時間，觸診有無皮下氣腫捻髮音 (Crepitus) 或出血性水泡",
        positiveMeaning: "痛感遠超外觀＋邊界快速擴散＋休克＝不排 MRI，立即急診手術清創！",
      },
    ],
  },
  "hip-dislocation": {
    highRiskNerves: [NERVE_EXAM_LIBRARY.sciatic_peroneal, NERVE_EXAM_LIBRARY.femoral],
    specialTests: [
      {
        name: "典型姿態（後脫位內收內轉 vs 前脫位外展外轉）",
        howTo: "觀察患肢姿態，在復位前後「各測一次」大腳趾背屈 (Peroneal) 與足背動脈",
        positiveMeaning: "髖脫位須在 6 小時內復位降低股骨頭 AVN 風險；復位後必做薄切 CT 查關節內游離骨片！",
      },
    ],
  },
  "shoulder-dislocation": {
    highRiskNerves: [NERVE_EXAM_LIBRARY.axillary],
    specialTests: [
      {
        name: "方肩畸形＋復位前後 Axillary nerve 紀錄",
        howTo: "摸肩峰下空虛感；復位前後都測肩外側 Regimental badge 感覺與三角肌收縮",
        positiveMeaning: "若合併「手臂卡在內轉完全無法外轉」＝警惕漏診的後脫位 (Posterior dislocation)！",
      },
    ],
  },
  "elbow-dislocation": {
    highRiskNerves: [NERVE_EXAM_LIBRARY.ulnar, NERVE_EXAM_LIBRARY.median, NERVE_EXAM_LIBRARY.pin],
    specialTests: [
      {
        name: "復位前後神經血管＋穩定度（伸直 30° 是否再脫位）",
        howTo: "復位前後紀錄橈動脈與三條神經；復位後輕測屈伸穩定度與內外側副韌帶",
        positiveMeaning: "復位後若伸直仍半脫位＝高度懷疑 Terrible Triad（橈骨頭＋冠狀突骨折），必排 CT！",
      },
    ],
  },
  "knee-dislocation": {
    highRiskNerves: [NERVE_EXAM_LIBRARY.sciatic_peroneal, NERVE_EXAM_LIBRARY.tibial],
    specialTests: [
      {
        name: "雙側 ABI 血管量測（最高優先！）",
        howTo: "用都卜勒量患側踝部收縮壓 ÷ 健側上臂收縮壓（就算摸得到脈搏也要量！）",
        positiveMeaning: "ABI < 0.9＝立即安排 CTA 排除膕動脈內膜撕裂（30–40% 膝脫位合併血管傷，延誤 >8h 截肢率高！）",
      },
    ],
  },
}

// Keep backward-compatible PLAYBOOK_NERVES export
export const PLAYBOOK_NERVES: Record<string, string[]> = Object.fromEntries(
  Object.entries(BEDSIDE_PE_MAP).map(([id, prof]) => [
    id,
    prof.highRiskNerves.map((n) =>
      Object.entries(NERVE_EXAM_LIBRARY).find(([, v]) => v === n)?.[0] || "sciatic_peroneal",
    ),
  ]),
)

export function getBedsidePeForPlaybook(playbookId: string, contextText = ""): BedsidePeProfile {
  if (playbookId === "msk-infection") {
    const q = contextText.toLowerCase()
    if (/hand|finger|wrist|kanavel|fight\s*bite|felon|手|指|腕|上肢|前臂/i.test(q) && !/knee|膝|tka|foot|ankle|leg|腳|足|踝|小腿/i.test(q)) {
      return {
        highRiskNerves: [NERVE_EXAM_LIBRARY.digital, NERVE_EXAM_LIBRARY.median],
        specialTests: [
          {
            name: "Kanavel's 4 Signs（化膿性屈肌腱鞘炎）",
            howTo: "1. 整根手指梭狀腫脹 2. 手指微彎保護姿 3. 沿屈肌腱鞘壓痛 4. 被動伸直手指劇痛",
            positiveMeaning: "符合 Kanavel 徵象＝急診腱鞘沖洗清創適應症！",
          },
        ],
        showWrinkleSign: false,
      }
    }
    if (/spine|back|epidural|spondylodiscitis|脊椎|背|腰|硬膜外/i.test(q) && !/knee|膝|tka/i.test(q)) {
      return {
        highRiskNerves: [NERVE_EXAM_LIBRARY.l5_s1_cauda],
        specialTests: [
          {
            name: "發燒＋背痛＋進行性下肢無力／馬尾徵象",
            howTo: "評估發燒、叩診脊突壓痛、下肢 Myotome 與 Rectal tone / PVR",
            positiveMeaning: "有神經缺損＝立即安排顯影劑 Spine MRI 排除硬膜外膿瘍 (SEA)！",
          },
        ],
        showWrinkleSign: false,
      }
    }
  }
  if (playbookId === "tendon-laceration") {
    const q = contextText.toLowerCase()
    const isLower = /foot|ankle|achilles|knee|leg|toe|腳|足|踝|跟腱|阿基里斯|膝|小腿/i.test(q) && !/hand|finger|wrist|arm|手|指|腕/i.test(q)
    if (isLower) {
      return {
        highRiskNerves: [NERVE_EXAM_LIBRARY.deep_peroneal, NERVE_EXAM_LIBRARY.tibial],
        specialTests: [
          {
            name: "下肢切割傷肌腱查法（Thompson / Active SLR / EHL & TA）",
            howTo: "小腿後側捏肚看足蹠屈 (Thompson)；膝前方做直抬腿 (SLR)；足背/前踝抗阻測踝背屈 (TA) 與大趾背屈 (EHL)",
            positiveMeaning: "任一無力、動作喪失或抗阻劇痛＝高度懷疑完全或部分肌腱斷裂，安排進 OR 清創修補！",
          },
        ],
        showWrinkleSign: false,
      }
    }
    return {
      highRiskNerves: [NERVE_EXAM_LIBRARY.digital, NERVE_EXAM_LIBRARY.median, NERVE_EXAM_LIBRARY.ulnar],
      specialTests: [
        {
          name: "手/腕切割傷逐條查肌腱（Resting Cascade・FDP・FDS・FPL・EPL）",
          howTo: "先看自然手指弧度；FDP 固定 PIP 彎 DIP；FDS 壓平其餘指彎單指 PIP；FPL 固定 MCP 彎 IP；EPL 手貼桌抬拇指",
          positiveMeaning: "無法彎伸或抗阻力劇痛＝懷疑肌腱全斷或 >50% 部分斷裂；麻醉前先測 2-PD 神經感覺，禁盲夾止血！",
        },
      ],
      showWrinkleSign: false,
    }
  }
  const base = BEDSIDE_PE_MAP[playbookId] || {
    highRiskNerves: [],
    baselineNvNote: "確認遠端脈搏 (DP/PT 或 Radial pulse) 與遠端感覺運動正常。",
    specialTests: [],
  }
  return {
    ...base,
    showWrinkleSign: WRINKLE_SIGN_IDS.has(playbookId),
  }
}

export function getNerveExamsForPlaybook(playbookId: string, contextText = ""): NerveExamItem[] {
  return getBedsidePeForPlaybook(playbookId, contextText).highRiskNerves
}
