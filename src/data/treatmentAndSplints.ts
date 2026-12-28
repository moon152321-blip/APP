/**
 * 治療適應症（手術 vs 保守石膏/副木）與實戰 Cast / Splint 製作指南
 * 結合 Rockwood Children Ch.04、AO Surgery Reference 與 AAFP Casting & Splinting 實作標準。
 * 內含對應之真實臨床照片檔名（由模擬器打包時直接內嵌成 data URI，離線與行動版瀏覽器皆可直接看真實教學照！）
 * 以及已實測 HTTP 200 的實作教學影片。
 */

export interface SplintGuide {
  id: string
  nameZh: string
  nameEn: string
  position: string
  materials: string
  steps: string[]
  pitfalls: string[]
  /** 對應 ortho-notes-site/content/9.Rockwood Children/Ch.04 Cast and Splint Immobilization/attachments/ 之真實臨床教學照片 */
  localPhotoFile?: string
  photoCaption?: string
  /** 若無本地臨床照片時提供清晰姿勢角度示意 SVG */
  fallbackSvg?: string
  videoUrl: string
  videoTitle: string
  articleUrl?: string
}

export interface TreatmentIndication {
  nonOp: string[]
  op: string[]
  splintId: string
  immobilizationNote?: string
}

function splintSvg(title: string, body: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 130" width="320" height="130"><rect width="320" height="130" rx="10" fill="#0f172a"/><text x="14" y="20" font-family="system-ui,sans-serif" font-size="11" font-weight="800" fill="#fbbf24">${title}</text>${body}</svg>`
}

export const SPLINT_GUIDES: Record<string, SplintGuide> = {
  sugar_tong: {
    id: "sugar_tong",
    nameZh: "前臂／腕部 Sugar-Tong 夾板（U 型副木）",
    nameEn: "Sugar-Tong Forearm Splint",
    position: "肘屈 90°、前臂中立位 (Neutral)、腕中立或微伸 10–15°（依復位方向塑形），留空大拇指與 MCP 關節自由活動！",
    materials: "棉捲 (Webril) 3–4 層（骨突加墊）＋ 石膏 8–10 層（切忌 >10 層防燙傷）＋ 彈性繃帶",
    steps: [
      "1. 用健側量長度：由掌側遠端掌紋 (Volar MP flexion crease) 繞過手肘 (屈 90°) 到手背掌指關節 (Dorsal MC heads)。",
      "2. 在大拇指根部剪開 U 型缺口、手肘處剪小折角 (Tuck cut) 避免皺摺堆疊；石膏不超過 10 層且勿折邊過厚。",
      "3. 先上 3–4 層棉捲（尺骨莖突、鷹嘴加厚）→ 貼上微溫水浸濕之石膏板 → 用手掌寬面做三點塑形 (Terminal molding，禁用指尖壓凹！)。",
      "4. 彈性繃帶微緊固定至硬化後，改換較鬆的彈性繃帶（留腫脹空間）→ 必重測手指循環與照 Post-splint X-ray！",
    ],
    pitfalls: [
      "大拇指洞剪太小會致大拇指水腫缺血；遠端超過掌紋會害 MCP 僵硬。",
      "水溫 >50°C 或石膏放枕頭散熱不良易致熱燙傷；硬化中禁用指尖壓出壓瘡凹點。",
    ],
    localPhotoFile: "RWC-ch04-008.jpg",
    photoCaption: "Rockwood 臨床實拍：A/B 量取與肘部 Tuck 剪裁 → C 彈性繃帶寬面塑形 → D 換鬆彈性帶保護",
    videoUrl: "https://www.youtube.com/watch?v=TQgGxKBcuJw",
    videoTitle: "Sugar-Tong Splint 實作教學 (YouTube)",
    articleUrl: "https://www.aafp.org/pubs/afp/issues/2009/0901/p491.html",
  },
  short_arm_cast: {
    id: "short_arm_cast",
    nameZh: "短臂石膏／掌側副木（Short-Arm Cast / Volar Splint）",
    nameEn: "Short-Arm Cast / Volar Wrist Splint",
    position: "腕中立或微背屈 15–20°；遠端止於掌側遠端掌紋（讓 MCP 自由屈曲 90°）、近端止於肘下 2–3 cm。",
    materials: "棉捲 3–4 層 ＋ 石膏 8–10 層（或 Fiberglass 採 Stretch-relax 技術防過緊）",
    steps: [
      "1. 套上 Stockinette 並在拇指開洞；由遠而近纏繞 3–4 層棉捲（橈尺骨莖突與第一虎口加厚）。",
      "2. 掌側副木（急診急性期消腫安全）或環狀短臂石膏（每圈重疊 50%，Fiberglass 必先拉開再放鬆貼上）。",
      "3. 關鍵塑形：前臂截面壓成「橢圓形」（Cast index = 側位內徑 / 正位內徑 ≤ 0.7）＋三點塑形維持復位！",
      "4. 急性腫脹期採副木或 Univalve（切在初始移位方向之對側！），切開時連同底層棉捲一併鬆開。",
    ],
    pitfalls: [
      "環狀 Fiberglass 未用 Stretch-relax 比石膏緊 2 倍，急性期容易引發腔室症候群！",
      "壓迫過深於手腕背側會阻礙靜脈回流致手指劇腫。",
    ],
    localPhotoFile: "RWC-ch04-010.jpg",
    photoCaption: "Rockwood 臨床實拍：棉捲包覆、第一虎口剪裁、前臂骨間寬面塑形與 Univalve 減壓切口",
    videoUrl: "https://www.youtube.com/watch?v=T1e2FIAOJN0",
    videoTitle: "AO / Short-Arm & Sugar-Tong 實作 (YouTube)",
    articleUrl: "https://www.aafp.org/pubs/afp/issues/2009/0901/p491.html",
  },
  long_arm_posterior: {
    id: "long_arm_posterior",
    nameZh: "長臂後側副木／長臂石膏（Long-Arm Posterior Splint）",
    nameEn: "Long-Arm Posterior Splint / Cast",
    position: "一般肘/前臂骨折：肘屈 90°、前臂中立位。⚠️ 小兒肱骨髁上骨折 (Supracondylar) 急診限屈肘 30–45°（切忌 ≥90° 防壓迫肱動脈與腔室！）。",
    materials: "棉捲 3–5 層（後肘鷹嘴與內外上髁加墊；前肘窩勿堆疊過厚！）＋ 石膏 10 層",
    steps: [
      "1. 由上臂近端（三角肌下方）沿肱骨後方繞過鷹嘴，延伸至尺側遠端掌紋（留出手指與大拇指活動）。",
      "2. 前肘窩 (Antecubital fossa) 棉捲平順少皺摺；於肘彎處把石膏板兩側剪 V 型小缺口平貼摺疊。",
      "3. 可視不穩程度加側方 U 型條加強；手掌寬面撫平塑形（勿用指尖捏壓！）。",
      "4. 彈性繃帶由遠往近包紮（鬆緊以可伸入一指為準），吊掛三角巾並立刻重測 Radial pulse 與 AIN/Ulnar/Radial N！",
    ],
    pitfalls: [
      "小兒 Supracondylar 屈肘 >90° 會大幅推高前臂腔室壓並壓扁肱動脈！",
      "前肘窩棉捲或石膏折痕堆積＝皮膚壓瘡與神經壓迫最常見原因。",
    ],
    localPhotoFile: "RWC-ch04-010.jpg",
    photoCaption: "Rockwood 臨床實拍：長臂包覆、後肘條狀棉捲避開前肘堆積、肘上髁塑形與切開減壓",
    videoUrl: "https://www.youtube.com/watch?v=VTHVxqPF5AA",
    videoTitle: "Long-Arm Posterior Splint 實作 (YouTube)",
    articleUrl: "https://www.aafp.org/pubs/afp/issues/2009/0901/p491.html",
  },
  thumb_spica: {
    id: "thumb_spica",
    nameZh: "拇指人字固定副木（Thumb Spica Splint）",
    nameEn: "Thumb Spica Splint",
    position: "腕背屈 20°、大拇指呈「握易開罐 (Holding a soda can)」中立外展與對掌位（勿硬拉過伸！）；Scaphoid 通常包到 IP 關節（或近端指骨）。",
    materials: "棉捲 3–4 層（特別墊厚第一虎口與橈骨莖突）＋ 石膏 8–10 層（寬 3–4 吋）",
    steps: [
      "1. 量取長度：從大拇指指尖（或 IP 關節）沿橈側前臂延伸至前臂近端 1/3。",
      "2. 在大拇指與食指間剪出弧形順貼；先纏棉捲保護第一虎口與橈骨莖突 (Superficial radial nerve 處)。",
      "3. 濕石膏服貼包覆大拇指背橈掌側（半環狀），用手掌把大拇指塑形成握杯姿勢、手腕微背屈 20°。",
      "4. 確認食指至小指 MCP 可完全自由握拳；彈性繃帶固定並重測拇指末梢 CRT。",
    ],
    pitfalls: [
      "把拇指拉太直（過伸）或壓太扁會造成掌指關節攣縮與第一虎口壓瘡。",
      "橈骨莖突處沒加厚棉捲易壓傷 Superficial radial sensory nerve。",
    ],
    localPhotoFile: "RWC-ch04-011.jpg",
    photoCaption: "Rockwood 臨床實拍：A 拇指加墊 → B/C 塑形 → E 修剪掌側讓 2–5 指 MCP 完全自由屈曲",
    videoUrl: "https://www.youtube.com/watch?v=WLjvFS9ZRs4",
    videoTitle: "Thumb Spica Splint 實作教學 (YouTube)",
    articleUrl: "https://www.aafp.org/pubs/afp/issues/2009/0901/p491.html",
  },
  ulnar_gutter: {
    id: "ulnar_gutter",
    nameZh: "尺側／橈側溝槽副木（Ulnar / Radial Gutter — Intrinsic Plus 安全姿）",
    nameEn: "Ulnar / Radial Gutter Splint (Intrinsic Plus)",
    position: "🔥 必背手部安全姿勢 (Intrinsic Plus / Safe Position)：腕背屈 20–30°、MCP 屈曲 70–90°、PIP & DIP 完全伸直 0°（防側副韌帶與掌板攣縮！）。",
    materials: "棉捲 3 層 ＋ 「指縫間必夾棉片/紗布防皮膚浸潤爛掉！」＋ 石膏 8–10 層",
    steps: [
      "1. 先在 4–5 指間（Ulnar gutter）或 2–3 指間（Radial gutter）放一層乾棉片隔開皮膚防汗濕糜爛。",
      "2. 量取長度：由遠端指尖 (DIP 遠端) 沿尺側（或橈側）手掌延伸至前臂近端 1/3。",
      "3. 鋪棉捲與 8–10 層石膏成 U 型溝槽包住 4–5 指（第 1–3 指完全自由活動！）。",
      "4. 硬化前用手掌將手擺成標準 Intrinsic Plus（腕伸 20° / MCP 彎 70–90° / IP 伸直 0°）維持至定型！",
    ],
    pitfalls: [
      "沒夾指縫棉片 → 3 天皮膚即浸潤破皮感染！",
      "MCP 擺太直或 IP 擺太彎 → 數週後嚴重關節僵硬攣縮（不可逆！）。",
    ],
    fallbackSvg: splintSvg(
      "Intrinsic Plus 安全姿勢（Ulnar / Radial Gutter 黃金角度）",
      `<path d="M22 86 L130 86 L178 68 L228 96 L296 96" fill="none" stroke="#94a3b8" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
       <path d="M24 97 L134 97 L180 79 L226 108 L296 108" fill="none" stroke="#38bdf8" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
       <text x="112" y="56" font-family="system-ui,sans-serif" font-size="10.5" font-weight="800" fill="#34d399">Wrist 伸 20–30°</text>
       <text x="188" y="64" font-family="system-ui,sans-serif" font-size="10.5" font-weight="800" fill="#fbbf24">MCP 屈 70–90°</text>
       <text x="234" y="84" font-family="system-ui,sans-serif" font-size="10.5" font-weight="800" fill="#38bdf8">PIP/DIP 伸直 0°</text>
       <text x="14" y="122" font-family="system-ui,sans-serif" font-size="9.5" fill="#cbd5e1">藍線＝石膏溝槽位置｜務必在 4–5 指縫夾棉片防糜爛！</text>`,
    ),
    videoUrl: "https://www.youtube.com/watch?v=Cnxw5j6FdNc",
    videoTitle: "Ulnar Gutter Splint 實作教學 (YouTube)",
    articleUrl: "https://www.aafp.org/pubs/afp/issues/2009/0901/p491.html",
  },
  dorsal_blocking: {
    id: "dorsal_blocking",
    nameZh: "背側阻擋副木（Dorsal Blocking Splint — 屈肌腱保護專用）",
    nameEn: "Dorsal Blocking Splint (Flexor Tendon Protection)",
    position: "腕屈曲 20–30°、MCP 屈曲 60–70°、PIP/DIP 伸直 0°（石膏放手背，阻擋手指與手腕伸直拉斷屈肌腱修補線！）。",
    materials: "無菌敷料（勿環狀緊纏乾紗布！）＋ 棉捲 3 層 ＋ 背側石膏 8–10 層",
    steps: [
      "1. 傷口覆蓋非黏性無菌敷料，禁止於指根環狀緊繞紗布（乾血收縮如止血帶！）。",
      "2. 由前臂背側近端延伸過手腕與手背，一路超出指尖約 1 cm（形成背側「屋簷」擋住手指不能伸直）。",
      "3. 塑形角度：腕屈 20–30°、MCP 屈 60–70°、IP 自然伸直 0°（釋放屈肌腱張力並防 PIP 屈曲攣縮）。",
      "4. 若為伸肌腱斷裂（Extensor），改用「掌側」副木維持腕伸 30°＋MCP 伸直 0°（視 Zone 調整）。",
    ],
    pitfalls: [
      "屈肌腱斷裂／修補若做成掌側伸直副木，一伸手指立刻把縫合斷端拉爆！",
      "切忌於急診室盲夾出血點或直接把 Zone II 屈肌腱隨便縫一針放回家。",
    ],
    fallbackSvg: splintSvg(
      "Dorsal Blocking Splint（屈肌腱保護：石膏在背側！）",
      `<path d="M22 72 L135 72 L182 92 L236 106 L292 106" fill="none" stroke="#94a3b8" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
       <path d="M22 60 L140 60 L190 80 L242 94 L300 94" fill="none" stroke="#ef4444" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
       <text x="108" y="47" font-family="system-ui,sans-serif" font-size="10.5" font-weight="800" fill="#fbbf24">Wrist 屈 20–30°</text>
       <text x="195" y="69" font-family="system-ui,sans-serif" font-size="10.5" font-weight="800" fill="#34d399">MCP 屈 60–70°</text>
       <text x="242" y="86" font-family="system-ui,sans-serif" font-size="10.5" font-weight="800" fill="#38bdf8">IP 伸直 0°</text>
       <text x="14" y="123" font-family="system-ui,sans-serif" font-size="9.5" fill="#cbd5e1">紅線＝背側石膏板（超出指尖阻擋伸直，保護 FDP/FDS！）</text>`,
    ),
    videoUrl: "https://www.youtube.com/watch?v=1NHMZ1HIzs8",
    videoTitle: "Dorsal Blocking Splint 實作教學 (YouTube)",
    articleUrl: "https://www.aafp.org/pubs/afp/issues/2009/0901/p491.html",
  },
  coaptation: {
    id: "coaptation",
    nameZh: "肱骨 U 型夾板（Coaptation Splint + Collar-and-Cuff）",
    nameEn: "Coaptation Splint (Humeral Shaft)",
    position: "病人坐直讓重力自然垂拉對齊！手肘屈 90°；內側起自腋下（留空 2–3 cm 勿頂腋窩），繞過手肘沿外側一路包過肩峰 (Acromion)！",
    materials: "棉捲 4 層（腋窩與鷹嘴加厚）＋ 石膏 10–12 層（寬 4 吋）＋ 頸腕吊帶 (Collar-and-Cuff，勿托住手肘！)",
    steps: [
      "1. 上副木前必先記好 Radial nerve（伸腕伸指與虎口感覺）！讓病人坐直垂臂靠重力拉直。",
      "2. 內側腋窩多墊棉捲防皮膚潰瘍，石膏板由內側腋下 2–3 cm 往下繞過鷹嘴，沿上臂外側一路蓋過肩峰上方！",
      "3. 硬化中施加輕度「外翻塑形 (Valgus mold)」對抗胸大肌/三角肌拉扯成的內翻畸形。",
      "4. 掛上 Collar-and-Cuff（只吊手腕，讓手肘懸空靠重力持續牽引！），1–2 週消腫後門診轉 Sarmiento brace；完成後必重測 Radial nerve！",
    ],
    pitfalls: [
      "外側邊剪太短（止於骨折附近）不但沒固定，反而變成槓桿加重移位！",
      "內側頂入腋窩太高太硬會壓傷神經血管與腋下皮膚潰瘍。",
      "上完副木一定要重測 Radial nerve（防復位過程卡住神經！）。",
    ],
    localPhotoFile: "RWC-ch04-012.jpg",
    photoCaption: "Rockwood 臨床影像：上臂 U 型副木外側必須越過肩峰上方，不可止於骨折處！",
    videoUrl: "https://www.youtube.com/watch?v=0aATog9Yb6k",
    videoTitle: "Harborview Coaptation Splint 實作 (YouTube)",
    articleUrl: "https://www.aafp.org/pubs/afp/issues/2009/0901/p491.html",
  },
  short_leg_posterior: {
    id: "short_leg_posterior",
    nameZh: "短腿後側＋U 型副木／石膏（Short-Leg Posterior + Stirrup / AO Splint）",
    nameEn: "Short-Leg Posterior + U-Stirrup Splint",
    position: "🔥 踝關節絕對維持 90° 中立位（術者胸口頂住腳掌防掉成馬蹄足 Equinus！）；近端止於腓骨頭下方 2–3 cm（保護 Common Peroneal Nerve！）。",
    materials: "棉捲 4–6 層（足跟、內外踝、腓骨頭加厚！）＋ 後側石膏 12–15 層 ＋ U 型 Stirrup 5–8 層（比後側窄 1–2 吋，前側留空不環繞！）",
    steps: [
      "1. 讓病人俯臥屈膝 90°（或仰臥助手用胸口頂住腳底），全程死守踝關節 90° 中立（絕對不要上完石膏才硬掰回 90°，會在前踝擠出折痕壓瘡！）。",
      "2. 棉捲由足趾繞至腓骨頭下 2–3 cm，足跟與內外踝多繞 2 層保護。",
      "3. 後側 slab（12–15 層，由蹠骨頭/趾端到腓骨頭下 2–3 cm）＋ 側方 U-stirrup（5–8 層，沿內外踝繞過足底成馬鐙狀，防內外翻）。",
      "4. 彈性繃帶平順固定後，石膏冷卻硬化期務必「墊小腿讓足跟懸空（Float the heel）」，避免足跟壓瘡！必照 Post-splint X-ray！",
    ],
    pitfalls: [
      "踝關節固定在垂足 (Equinus)＝最常見低級失誤，極難復健且前踝易壓瘡！",
      "近端做太高壓在腓骨頭 (Fibular head) → 壓迫 Common peroneal nerve 造成醫源性垂足！",
      "硬化時把足跟直接壓在硬床/枕頭上 → Heel pressure sore（最常見石膏訴訟原因！）。",
    ],
    localPhotoFile: "RWC-ch04-003.jpg",
    photoCaption: "Rockwood 臨床實拍：A 以胸口頂足維持踝 90° → B 墊高小腿讓「足跟懸空」防足跟壓瘡",
    videoUrl: "https://www.youtube.com/watch?v=jE_1FR-0U2s",
    videoTitle: "Short-Leg Posterior + Stirrup 實作 (YouTube)",
    articleUrl: "https://www.aafp.org/pubs/afp/issues/2009/0901/p491.html",
  },
  bulky_jones: {
    id: "bulky_jones",
    nameZh: "厚棉加壓消腫副木（Bulky Jones + Posterior 90° Splint）",
    nameEn: "Bulky Jones Compressive Dressing + Posterior Splint",
    position: "踝 90° 中立位 ＋ 嚴格抬高高於心臟（Above heart）消腫，等皮膚出現 Wrinkle sign (+) 且水泡消退才進 OR 固定！",
    materials: "2–3 捲厚棉捲 (Webril / Cotton roll) 均勻加壓 ＋ 後側 90° 石膏 12–15 層 ± U-stirrup ＋ 彈性繃帶",
    steps: [
      "1. 先確認非 Tongue-type 後跟皮膚發白受壓（若發白＝立即復位減壓，不能等消腫！）。",
      "2. 厚層均勻纏繞棉捲（2–3 層厚棉形成軟性緩衝加壓），內外踝、足跟與腓骨頭再額外加厚。",
      "3. 加上後側 90° 石膏副木（± U-stirrup）與彈性繃帶溫和固定，維持足趾外露觀察顏色溫度。",
      "4. 抬高高於心臟＋足跟懸空＋冰敷，每日檢查水泡（血泡切勿刺破！）與 Wrinkle sign。",
    ],
    pitfalls: [
      "Pilon / Calcaneus 切忌上環狀石膏（極易劇腫致腔室症候群與皮膚壞死）！",
      "Calcaneus Tongue-type 若後跟皮膚發白有張力，絕對不能只包 Bulky Jones 放隔夜！",
    ],
    localPhotoFile: "RWC-ch04-003.jpg",
    photoCaption: "維持踝 90° 與「足跟懸空」，搭配厚棉捲加壓消腫保護軟組織",
    videoUrl: "https://www.youtube.com/watch?v=jE_1FR-0U2s",
    videoTitle: "Posterior Ankle/Foot Splint 實作 (YouTube)",
    articleUrl: "https://www.aafp.org/pubs/afp/issues/2009/0901/p491.html",
  },
  long_leg_posterior: {
    id: "long_leg_posterior",
    nameZh: "長腿後側副木／膝關節固定器（Long-Leg Posterior Splint / Knee Immobilizer）",
    nameEn: "Long-Leg Posterior Splint / Knee Immobilizer",
    position: "膝微屈 15–20°（Patella / Extensor 斷裂改完全伸直 0°！）＋ 若含足踝須維持踝 90° 中立。",
    materials: "棉捲 4–6 層（髕骨、膕窩、腓骨頭、內外踝、足跟加厚）＋ 石膏 12–15 層（寬 6 吋）",
    steps: [
      "1. 若僅單純髕骨／膝伸直機轉傷：用長膝固定器 (Knee immobilizer) 或 Cylinder splint 維持膝 0° 伸直即可（足踝留空）。",
      "2. 若跨膝＋小腿（遠端股骨/脛骨平台/脛骨幹）：由大腿近端（臀皺摺下）延伸至足趾，膝微屈 15–20°、踝 90°。",
      "3. 兩側可加 Medial/Lateral 條補強防折斷；膕窩與腓骨頭棉捲鋪平防神經壓迫。",
      "4. 固定後必重測 DP/PT 脈搏、足背感覺與 ABI（膝脫位/平台必追 24–48h Serial ABI！）。",
    ],
    pitfalls: [
      "長腿副木非常重，切勿讓石膏邊緣切進後大腿或腓骨頭。",
      "高能量脛骨平台／遠端股骨／脛骨幹上副木後仍須密集追蹤 6P（小兒 3A）防腔室！",
    ],
    videoUrl: "https://www.youtube.com/watch?v=xCnukjAtPVw",
    videoTitle: "Long-Leg Posterior Splint 實作 (YouTube)",
    articleUrl: "https://www.aafp.org/pubs/afp/issues/2009/0901/p491.html",
    fallbackSvg: splintSvg(
      "Long-Leg Posterior Splint（膝 15–20°／髕骨 0°・踝 90°）",
      `<path d="M26 62 L145 78 L258 78 L272 34" fill="none" stroke="#94a3b8" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
       <path d="M26 75 L145 91 L268 91 L284 36" fill="none" stroke="#38bdf8" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
       <text x="108" y="54" font-family="system-ui,sans-serif" font-size="10.5" font-weight="800" fill="#fbbf24">Knee 屈 15–20° (髕骨 0°)</text>
       <text x="208" y="109" font-family="system-ui,sans-serif" font-size="10.5" font-weight="800" fill="#34d399">Ankle 90° + 足跟懸空</text>
       <text x="14" y="122" font-family="system-ui,sans-serif" font-size="9.5" fill="#cbd5e1">藍線＝後側 12–15 層石膏板｜腓骨頭與足跟務必加厚棉捲！</text>`,
    ),
  },
  hip_spica: {
    id: "hip_spica",
    nameZh: "小兒髖人字石膏（Pediatric Hip Spica Cast — 6m–5y 股骨幹）",
    nameEn: "Pediatric Hip Spica Cast",
    position: "鎮靜於 Spica table，4–5 人團隊操作；髖屈約 45–60°、外展 30°（長度穩定股骨幹可用 Single-leg spica）。",
    materials: "防水內襯 (Gore-Tex) ＋ 腹部 2–4 吋毛巾墊（硬化後抽出留呼吸空間！）＋ 3–6 層棉捲 ＋ Fiberglass",
    steps: [
      "1. 腹部先放毛巾墊留出呼吸與進食空間（若術中 SpO2 掉，抽出腹墊常立刻改善）。",
      "2. 由近到遠包覆：先軀幹延伸到健側大腿（注意後方 Intern's triangle 加強）→ 再包患側大腿與小腿（切忌先打短腿石膏再拉牽引！）。",
      "3. 足部原則不包入（除非神經肌肉病患），避免踝背壓瘡；徹底修剪會陰部空間並加防水邊條 (Petaling)。",
      "4. 衛教雙層尿布法：內層小尿布塞進石膏邊緣吸水，外層再包大尿布（皮膚併發症高達 >25%，需密切照護！）。",
    ],
    pitfalls: [
      "先上短腿石膏再從小腿拉牽引＝惡名昭彰的膕窩壓瘡與小腿腔室症候群原因！",
      "Hip spica 皮膚併發症 >25%，潮濕尿液浸潤需立即衛教換內層吸收墊。",
    ],
    localPhotoFile: "RWC-ch04-013.jpg",
    photoCaption: "Rockwood 臨床實拍：5 歲股骨骨折 Spica 製作、抽腹墊、修剪會陰與內塞小尿布法",
    videoUrl: "https://www.youtube.com/watch?v=xCnukjAtPVw",
    videoTitle: "下肢石膏／副木實作參考 (YouTube)",
    articleUrl: "https://surgeryreference.aofoundation.org/orthopedic-trauma/pediatric-trauma/femoral-shaft",
  },
  sling_swathe: {
    id: "sling_swathe",
    nameZh: "肩肘吊帶／胸臂固定帶（Arm Sling / Swathe / Figure-of-8）",
    nameEn: "Arm Sling / Swathe Immobilization",
    position: "手肘屈 90°、前臂舒適貼靠胸前，手腕保持微高於手肘（防手掌下垂水腫），定時活動手腕與手指。",
    materials: "標準 Arm Sling（或 Shoulder immobilizer）＋ 腋下放乾棉墊防皮膚濕疹",
    steps: [
      "1. 調整吊帶長度使肘呈 90°、手掌完全支撐在布袋內（不可只吊手腕讓尺側切壓）。",
      "2. 鎖骨骨折：Arm sling 與 Figure-of-8 臨床結果相同，Arm sling 較舒適且少腋神經/靜脈壓迫。",
      "3. 近端肱骨／肩脫位復位後：Sling & swathe 固定 1–2 週後儘早開始鐘擺運動 (Pendulum exercise) 防五十肩。",
    ],
    pitfalls: [
      "鎖骨帳篷皮 (Skin tenting) 屬急診手術適應症，不可單靠吊帶放回家！",
      "腋下長期貼合易潮濕破皮，提醒病人墊乾紗布並維持手腕/手指主動伸屈。",
    ],
    fallbackSvg: splintSvg(
      "Arm Sling / Swathe（肘 90°・腕略高於肘・腋下墊乾布）",
      `<circle cx="105" cy="40" r="14" fill="#cbd5e1"/><path d="M84 58 L126 58 L132 108 L78 108 Z" fill="#475569"/>
       <path d="M84 62 L76 92 L134 84" fill="none" stroke="#cbd5e1" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
       <path d="M72 86 L138 78 L138 96 L72 100 Z" fill="#0ea5e9" fill-opacity="0.55" stroke="#38bdf8" stroke-width="1.5"/>
       <line x1="112" y1="54" x2="128" y2="80" stroke="#38bdf8" stroke-width="3"/>
       <text x="155" y="64" font-family="system-ui,sans-serif" font-size="10.5" font-weight="800" fill="#fbbf24">• 肘屈 90°、手掌完整入袋</text>
       <text x="155" y="82" font-family="system-ui,sans-serif" font-size="10.5" font-weight="800" fill="#34d399">• 手腕略高於手肘消腫</text>
       <text x="155" y="100" font-family="system-ui,sans-serif" font-size="10.5" font-weight="800" fill="#e2e8f0">• 每日主動動手指防僵硬</text>`,
    ),
    videoUrl: "https://www.youtube.com/watch?v=0aATog9Yb6k",
    videoTitle: "上臂固定實作參考 (YouTube)",
    articleUrl: "https://www.aafp.org/pubs/afp/issues/2009/0901/p491.html",
  },
}

/** 35 個 Playbook 精準治療適應症（保守/石膏 vs 手術）與對應急診副木 ID */
export const TREATMENT_INDICATIONS_BY_PLAYBOOK: Record<string, TreatmentIndication> = {
  "distal-radius": {
    nonOp: [
      "無移位或復位後達標（背傾 <10°、橈骨短縮 <3 mm、關節面階梯 <2 mm、橈傾 ≥15°）→ Sugar-tong splint（消腫後轉 Short-arm cast 6 週）",
      "高齡低功能需求者（>65–70y）對輕度背傾容忍度高，可優先討論保守固定",
    ],
    op: [
      "復位後仍背傾 >10°、短縮 >3 mm、關節面階梯 >2 mm 或 Volar Barton / Shear 不穩定型 → Volar locking plate (ORIF；術後留意 FPL 磨損斷裂，Dorsal plate 留意 EPL／伸肌腱斷裂；合併 DRUJ 傷必查 Ulnar N)",
      "急性腕隧道壓迫 (Acute CTS)、Open fx、同側前臂/肘骨折 (Floating elbow) → 急診減壓固定",
    ],
    splintId: "sugar_tong",
    immobilizationNote: "急診復位後先上 Sugar-tong splint（前臂中立、腕微伸、留出 MCP 與拇指活動），1 週門診追蹤防再移位。",
  },
  "forearm-shaft": {
    nonOp: [
      "僅限單純無移位尺骨幹 Nightstick fx（移位 <50%、成角 <10°）→ Sugar-tong / Functional brace",
      "成人 Both-bone 骨折幾乎不採保守（視同關節處理！）",
    ],
    op: [
      "成人所有 Both-bone、移位 Radius/Ulna shaft、Monteggia、Galeazzi → 一律 3.5 mm LCDCP ORIF（恢復橈骨弓與 DRUJ/PRUJ）",
    ],
    splintId: "sugar_tong",
    immobilizationNote: "術前急診以 Sugar-tong 或 Long-arm posterior splint 暫時固定並監測腔室 6P。",
  },
  "pediatric-supracondylar": {
    nonOp: [
      "Gartland Type I（無移位或僅 Posterior fat pad sign）：急診 30–45° 長臂後副木，消腫後轉長臂石膏 3 週",
      "Lateral condyle 移位 <2 mm（含 Internal Oblique 確認）：長臂石膏每週密集追 X 光",
    ],
    op: [
      "Gartland Type II（AHL 未過 Capitellum / 內翻塌陷）、Type III、Type IV → CRPP（2–3 支外側分散光滑 K-wire）",
      "White pulseless hand / 開放性骨折 / Floating elbow → 緊急手術！",
    ],
    splintId: "long_arm_posterior",
    immobilizationNote: "急診副木切忌屈肘 >45°！嚴防前臂腔室症候群（小兒看 3A）與肱動脈壓迫。",
  },
  "distal-humerus": {
    nonOp: [
      "僅極高齡極低需求或無法麻醉之無移位骨折（Bag of bones 觀念），多數採手術",
      "單髁骨折保守固定方向（共筆）：Lateral condyle 固定於前臂 Supination、Medial condyle 固定於 Pronation",
    ],
    op: ["幾乎所有移位成人遠端肱骨 / Capitellum 骨折 → 雙鋼板正交或平行固定 (ORIF)；高齡極粉碎不可重建評估 TEA"],
    splintId: "long_arm_posterior",
    immobilizationNote: "術前 Long-arm posterior splint（肘 90°）保護，必記術前 Ulnar nerve 功能。",
  },
  "radial-head-olecranon": {
    nonOp: [
      "Radial head Mason I（無移位 <2 mm 且前臂旋轉無機械卡鎖）→ Sling 3–5 天即早開始活動！",
      "Olecranon Mayo IA（無移位、伸肘機轉完整）→ Long-arm splint 屈肘 45–90° 追蹤",
    ],
    op: [
      "Radial head Mason II（>2 mm 或旋轉卡鎖）→ ORIF；Mason III 粉碎（>3 塊）→ Radial head arthroplasty（合併肘不穩禁單純切除！）",
      "Olecranon 移位 >2 mm 或伸肘喪失 → 張力帶鋼絲 (TBW) 或解剖鋼板 (Plate)",
    ],
    splintId: "long_arm_posterior",
  },
  "carpal-perilunate": {
    nonOp: [
      "無移位穩定型 Scaphoid waist / distal pole（Herbert-Fisher：Gap ≤1 mm、Lunate-capitate <15°、Scapholunate <45°）→ Thumb spica splint/cast 6–12 週",
    ],
    op: [
      "Scaphoid Proximal pole（AVN 高風險）、移位 >1 mm、駝背變形 (Humpback) → Headless compression screw",
      "Perilunate / Lunate dislocation → 急診鎮靜復位＋ORIF 韌帶修補（合併 Acute CTS 立即開腕隧道減壓！）",
    ],
    splintId: "thumb_spica",
    immobilizationNote: "Snuffbox 或掌側 FCR 旁舟骨結節壓痛但初片正常者一律先上 Thumb spica 固定，10–14 天重照或 MRI！",
  },
  "hand-metacarpal-phalanx": {
    nonOp: [
      "無旋轉畸形 (No scissoring)、角度可接受（5th MC 原本即有 15° 頸角，Boxer's 扣掉 15° 後 <40°、4th <30°、2nd/3rd <10–15°）→ Ulnar/Radial gutter splint（Intrinsic Plus）或 Buddy taping",
    ],
    op: [
      "任何旋轉畸形 (Scissoring)、關節面不穩/階梯 >1–2 mm、Bennett / Rolando 基底骨折、Skier's thumb 併 Stener lesion、開放傷/Fight bite、肌腱斷裂 → CRPP / ORIF",
    ],
    splintId: "ulnar_gutter",
    immobilizationNote: "手部固定鐵律：Intrinsic Plus（腕伸 20° / MCP 屈 70–90° / IP 伸直 0°）＋ 指縫必夾棉片！",
  },
  "tendon-laceration": {
    nonOp: [
      "經抗阻力完整測試確認肌腱無斷裂（無痛全力量）、NV 正常、非關節穿通且非咬傷 → 大量沖洗＋縫合＋Tetanus",
      "單純閉鎖 Mallet finger（無關節半脫位）→ DIP 伸直副木連續戴 6–8 週（不可彎下一次！）",
    ],
    op: [
      "任何屈肌腱全斷 (Zone I–V) 或 >50% 部分斷裂、Spaghetti wrist、伸肌腱全斷、Achilles/TA/EHL 斷裂、Open joint (Fight bite) → 進 OR 無菌修補！",
    ],
    splintId: "dorsal_blocking",
    immobilizationNote: "屈肌腱疑斷裂術前／術後上 Dorsal Blocking Splint（腕屈 20–30° / MCP 屈 60–70° / IP 伸 0°），嚴防拉斷斷端！",
  },
  "humeral-shaft": {
    nonOp: [
      "絕大多數閉鎖孤立肱骨幹（可接受前後彎 <20°、內外翻 <30°、短縮 <3 cm）→ 急診 Coaptation splint 1–2 週，消腫轉 Sarmiento functional brace（癒合率 >90%！）",
      "即使合併閉鎖 Radial nerve palsy，80–90% 為 Neurapraxia 可先觀察（除非復位後新發！）",
    ],
    op: [
      "Open fx、血管損傷、Floating elbow、雙側肱骨幹、Polytrauma、病理性骨折、復位後新發 Radial nerve palsy 或無法維持對位 → ORIF / IMN",
    ],
    splintId: "coaptation",
    immobilizationNote: "Coaptation splint 外側必蓋過肩峰＋只吊手腕 (Collar-and-cuff)，上完必重測 Radial nerve！",
  },
  "proximal-humerus": {
    nonOp: [
      "Neer 1-part（無移位／輕微移位 <1 cm、成角 <45°）與多數高齡低需求 2-part → Sling & swathe 1–2 週後開始鐘擺復健（佔所有病例 ~80%！）",
    ],
    op: [
      "年輕／高需求移位 2/3/4-part、Greater tuberosity 移位 >5 mm（壓迫肩峰下夾擠）、Fracture-dislocation、Head-split → PHILOS locking plate / IMN；高齡粉碎 3/4-part 評估 Reverse TSA (rTSA)",
    ],
    splintId: "sling_swathe",
  },
  "clavicle-ac-joint": {
    nonOp: [
      "無移位或輕微移位中段鎖骨（短縮 <2 cm、無皮膚頂出）、AC joint Rockwood Type I & II（多數 Type III 亦可先試保守）→ Arm sling 2–4 週",
    ],
    op: [
      "絕對適應症：Open fx、皮膚頂出變白 (Skin tenting)、神經血管傷、Floating shoulder！",
      "相對適應症：完全移位短縮 >2 cm（年輕活動族）、遠端鎖骨 Neer Type II 不穩、AC joint Rockwood IV / V / VI → ORIF / Hook plate / Endobutton",
    ],
    splintId: "sling_swathe",
  },
  "scapula-fracture": {
    nonOp: ["絕大多數 Scapula body 骨折（軟組織包覆厚，癒合快）→ Arm sling 2 週後漸進活動"],
    op: ["Glenoid 關節面階梯 >4–5 mm 或不穩、Glenopolar angle <22°、Medialization >20 mm、Floating shoulder (SSSC 雙處斷裂) → ORIF"],
    splintId: "sling_swathe",
  },
  "shoulder-dislocation": {
    nonOp: ["單純初次肩脫位：急診鎮靜（或關節內 Lidocaine 注射）復位 → 重照 X-ray 確認同心＋重測 Axillary N → Sling 固定 1–3 週"],
    op: ["不可閉鎖復位（肌腱/骨塊卡入）、大塊 Bony Bankart (>20–25% glenoid loss)、移位 Greater tuberosity (>5 mm)、復發性不穩"],
    splintId: "sling_swathe",
  },
  "elbow-dislocation": {
    nonOp: ["單純肘脫位（無骨折）：急診鎮靜復位後測試伸直最後 30° 穩定度 → 穩定者 Long-arm posterior splint 屈肘 90° 僅 5–7 天即早活動防僵硬！"],
    op: ["Terrible Triad（肘脫位＋橈骨頭＋冠狀突骨折）或復位後無法維持同心（屈肘 >30–45° 即再脫）→ ORIF + LUCL 修補 ± 鉸鏈外固定"],
    splintId: "long_arm_posterior",
  },
  "ankle-fracture": {
    nonOp: [
      "穩定型孤立外踝骨折（Isolated Weber A，或 Weber B 且 Gravity stress view 確認 MCS <4 mm、無內側壓痛瘀血）→ Short-leg splint/cast（踝 90°！）或 Walking boot 6 週",
    ],
    op: [
      "不穩定型（MCS ≥4 mm / Deltoid 斷裂）、雙踝／三踝骨折、Syndesmosis 不穩（Weber C / Maisonneuve）、後踝 >20–25% 或伴距骨半脫位、Open fx → ORIF（嚴重腫脹先上 90° 副木抬高消腫或 Ex-fix）",
    ],
    splintId: "short_leg_posterior",
    immobilizationNote: "急診必上 Short-leg posterior + U-stirrup splint，死守踝 90° 中立（禁垂足！）並讓足跟懸空！",
  },
  "pilon-calcaneus": {
    nonOp: [
      "無移位 Calcaneus（Essex-Lopresti/Sanders I）或重度吸菸/控制差 DM/周邊血管病患 → Bulky Jones + Posterior 90° splint 抬高消腫＋非負重 8–12 週",
    ],
    op: [
      "Calcaneus Tongue-type 後跟皮膚發白受壓 → 急診立即復位固定減壓！",
      "移位關節內 Pilon (43B/C) 或 Calcaneus (Sanders II–IV, Böhler 變平) → 黃金手術窗為傷後 <6 小時（未腫前）或 Bulky Jones / Spanning Ex-fix 等 7–14 天 Wrinkle sign (+) 後再分期 ORIF！",
    ],
    splintId: "bulky_jones",
    immobilizationNote: "軟組織為王！嚴禁直接環狀石膏；一律 Bulky Jones + Posterior 90° 副木嚴格抬高高於心臟，等 Wrinkle sign (+)。",
  },
  "talus-fracture": {
    nonOp: ["Hawkins I（真正無移位距骨頸，CT 確認無細微移位）→ Short-leg cast 非負重 8–12 週"],
    op: ["Hawkins II/III/IV（任何移位或合併脫位）→ 急診復位脫位解除皮膚壓迫＋雙切口解剖復位內固定（降 AVN 風險）"],
    splintId: "bulky_jones",
  },
  "midfoot-forefoot": {
    nonOp: [
      "純穩定蹠骨幹（<10° 矢狀成角、無縮短）、5th MT Zone 1 撕脫骨折 (Pseudo-Jones)、無移位趾骨 → 硬底鞋 / Walking boot / Short-leg splint",
    ],
    op: [
      "Lisfranc 不穩（1st–2nd MT 間距 >2 mm / Fleck sign）→ ORIF / 原始融合（急診先 Bulky Jones 消腫防足腔室！）",
      "5th MT Zone 2 (Jones fx，運動員或移位) → 髓內空心釘（高不癒合率）",
    ],
    splintId: "short_leg_posterior",
  },
  "tibia-fibula-shaft": {
    nonOp: [
      "低能量閉鎖移位輕微（內外翻 <5°、前後 <10°、短縮 <1 cm、旋轉 <5°）→ Long-leg cast 轉 PTB brace（多數成人仍偏好 IMN 早負重）",
    ],
    op: [
      "大多數成人移位脛骨幹 → IMN（開放傷 Gustilo IIIB/C 或極度污染先外固定 Ex-fix；共筆提醒：槍傷、泥土或高污染傷口一律歸 Gustilo III！隨時警惕前腔室 6P！）",
    ],
    splintId: "long_leg_posterior",
    immobilizationNote: "術前上 Long-leg posterior splint（膝 15° / 踝 90°），切忌包太緊並密集追前腔室 6P 與足背第一趾縫感覺！",
  },
  "tibial-plateau": {
    nonOp: ["真正無移位低能量 Schatzker I（關節面塌陷 <2 mm、無內外翻不穩）→ 鉸鏈護膝 (Hinged knee brace) 非負重 6–8 週"],
    op: ["關節面塌陷/劈裂 >2–3 mm、機械軸線不穩、雙髁 Schatzker V/VI → 腫脹嚴重/水泡先 Spanning Ex-fix 分期，消腫待 Wrinkle sign (+) 後 ORIF（必測 ABI！）"],
    splintId: "long_leg_posterior",
  },
  "patella-extensor": {
    nonOp: ["無移位（斷距 <2–3 mm、關節面階梯 <2 mm）且「可主動直抬腿 (Active SLR 完整)」→ Knee immobilizer（膝 0° 伸直）可負重 4–6 週"],
    op: ["無法直抬腿 (Extensor mechanism 斷裂)、移位 >3 mm、關節面階梯 >2 mm、開放性骨折 → 張力帶 (TBW) / 空心釘 / 鋼板；Quad/Patellar tendon 斷裂 → 早期縫合修補"],
    splintId: "long_leg_posterior",
    immobilizationNote: "固定位置必須是「膝關節完全伸直 0°」（Knee immobilizer 或伸直後副木），避免屈膝拉開骨折斷端！",
  },
  "distal-femur": {
    nonOp: ["僅限完全無移位且臥床無法手術之極高風險病患 → Long-leg hinged brace"],
    op: ["幾乎所有移位成人遠端股骨（含冠狀面 Hoffa）→ 遠端股骨解剖鎖定鋼板 (LISS) 或逆行 IMN（多重外傷/休克先 Spanning Ex-fix DCO）"],
    splintId: "long_leg_posterior",
  },
  "knee-dislocation": {
    nonOp: ["急診立即復位＋Long-leg posterior splint（膝 20°）＋ 24–48h 連續 ABI（<0.9 立刻 CTA！）"],
    op: ["ABI <0.9 血管損傷＝最優先緊急血管修補＋Spanning Ex-fix；復位後不穩或開放傷先 Ex-fix，消腫後分期多條韌帶重建"],
    splintId: "long_leg_posterior",
  },
  "femoral-neck": {
    nonOp: ["僅限生命末期／完全無法承受麻醉之臥床病患（需充分討論止痛與臥床併發症）"],
    op: [
      "Nondisplaced (Garden I/II, Posterior tilt <20°)：空心釘 (CRIF) 或 SHS（若高齡且 Posterior tilt ≥20° 改 Cemented Hemiarthroplasty！）",
      "Basicervical (31B3)：禁單打平行釘 → SHS+抗旋釘或 CMN",
      "Displaced (Garden III/IV)：<60–65y 急診解剖復位內固定；高齡 Cemented Hemi（活動佳者 THA），目標 <48h 手術",
    ],
    splintId: "long_leg_posterior",
    immobilizationNote: "急診給予止痛（可評估 Fascia iliaca block）、補液、枕頭墊托舒適位，目標 48 小時內手術。",
  },
  intertrochanteric: {
    nonOp: ["僅限無法手術之末期臥床病患"],
    op: ["31A1 穩定 (外側壁 >20.5mm)：DHS 或 Short CMN｜31A2 不穩 (外側壁 ≤20.5mm)：CMN｜31A3 反斜型：禁用 DHS，一律 Long CMN！"],
    splintId: "long_leg_posterior",
  },
  "subtrochanteric-femur": {
    nonOp: ["幾乎不採保守（肌肉強力拉扯成屈曲外展外旋變形）"],
    op: ["一律 Long CMN（常需小傷口輔助夾復位防內翻；若為雙磷酸鹽 AFF 必照對側股骨全片並停用雙磷酸鹽！）"],
    splintId: "long_leg_posterior",
  },
  "femoral-shaft": {
    nonOp: ["成人極少保守；小兒 <6m 用 Pavlik、6m–5y 用 Hip spica cast"],
    op: ["成人首選順行/逆行 IMN（休克/酸中毒/Polytrauma 先 Ex-fix DCO）；務必先排同側股骨頸骨折！"],
    splintId: "long_leg_posterior",
  },
  "periprosthetic-fracture": {
    nonOp: ["Vancouver A（無移位大/小轉子撕脫）可保護負重保守"],
    op: ["Vancouver B1（柄穩）：ORIF 鋼板＋鋼纜｜B2（柄鬆）：翻修長柄 (Revision stem)｜B3（柄鬆＋骨質差）：腫瘤/翻修假體｜C（柄遠端）：ORIF 鎖定鋼板"],
    splintId: "long_leg_posterior",
  },
  "acetabulum-fracture": {
    nonOp: ["無移位（<2 mm）、同心復位且負重穹頂完整 (Roof arc >45°)、低需求高齡無脫位風險"],
    op: ["關節面移位 >2 mm、髖關節不穩/後壁缺損 >20–40%、關節內游離碎片、雙柱分離 → CT 3D 規劃 ORIF（高齡 Gull sign 評估 Fix & Replace Acute THA）"],
    splintId: "long_leg_posterior",
  },
  "pelvic-ring": {
    nonOp: [
      "WSES I（血流動力學穩定＋機械穩定 61A / APC I / 穩定 LC I，CT 確認無後環不穩與 Blush）→ NOM 非手術止痛早下床",
    ],
    op: [
      "WSES II–III（血流動力學穩定＋機械不穩 61B/61C）→ 先做 CT ＋ 暫時機械固定 (Binder/Ex-fix)；若 CT Positive Blush → Angioembolization (TAE) → 追蹤後 Definitive ORIF / SI screw",
      "WSES IV（血流動力學不穩，不論機械型態）→ 立即啟動 MTP ＋ Preperitoneal Pelvic Packing (PPP) ± 暫時機械固定 ± REBOA ± TAE → 穩定後補 CT 與確定性固定",
      "任何分支見 FAST-E (+) / 腹膜炎 / 會陰破損 / Evisceration / Free air → 緊急 Laparotomy (± TAE)！",
    ],
    splintId: "long_leg_posterior",
    immobilizationNote: "疑機械不穩即於大轉子平面上 Pelvic Binder ＋ FAST-E ＋ CXR/Pelvis AP（嚴禁反覆搖晃骨盆！）。",
  },
  "hip-dislocation": {
    nonOp: ["Native / THA 髖脫位：急診 6 小時內鎮靜復位 → 照 Pelvis AP＋薄切 CT 確認同心與有無後壁/股骨頭 Pipkin 骨折"],
    op: ["無法閉鎖復位、關節內骨片卡入致非同心復位、不穩定後壁骨折 (>20–40%) 或移位 Pipkin 骨折 → 急診手術"],
    splintId: "long_leg_posterior",
  },
  "cervical-spine-fx": {
    nonOp: ["SLIC ≤3（如穩定無移位 C1 Jefferson、穩定 Odontoid Type I/III、單純輕微壓迫無 PLC 傷）→ Hard C-collar（如 Miami J / Aspen）6–12 週"],
    op: ["SLIC ≥5、雙側 Facet 脫位、進行性神經缺損、不穩 Odontoid Type II → 牽引復位/急診減壓＋前後路融合固定"],
    splintId: "sling_swathe",
    immobilizationNote: "影像與臨床未完全清除前全程配戴 Hard C-collar（頸圈）＋ 維持 MAP 80–90 mmHg（若合併 SCI）。",
  },
  "thoracolumbar-fx": {
    nonOp: ["TLICS ≤3（如單純骨鬆壓迫性骨折 VCF / 穩定 AO A1–A3 且神經正常、PLC 完整）→ TLSO / Jewett 背架保護＋止痛早活動"],
    op: ["TLICS ≥5、進行性神經缺損／馬尾症候群 (Cauda equina)、AO Type B/C 韌帶或脫位不穩 → 急診減壓＋後路釘棒固定"],
    splintId: "sling_swathe",
    immobilizationNote: "急診維持 Log-roll 翻身保護＋評估是否配穿 TLSO 背架。",
  },
  "hip-infection": {
    nonOp: ["無單純保守！未休克者先在超音波導引抽吸關節液送檢，再給經驗性 IV 抗生素"],
    op: ["Native Septic Hip → 急診關節切開／關節鏡清創沖洗＋IV Abx｜Hip PJI → 依急慢性採 DAIR 或兩階段翻修 (Two-stage revision)"],
    splintId: "long_leg_posterior",
  },
  "msk-infection": {
    nonOp: ["僅限單純淺層蜂窩性組織炎（排除膿瘍、Septic joint、Necrotizing fasciitis 與骨髓炎）→ 抗生素＋抬高標記紅腫邊界追蹤"],
    op: ["Septic Knee (WBC >50k / PMN >85%)、PJI (Acute >10k / Chronic >3k)、Kanavel (+) 化膿性屈肌腱鞘炎、Necrotizing Fasciitis → 急診手術清創！"],
    splintId: "bulky_jones",
  },
}
