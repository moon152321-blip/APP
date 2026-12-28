# Ortho ER Consult 專案完整交接文件（Claude 轉移包）

> **用途**：直接貼給 Claude（或放入 Claude Project / Claude Code）即可零失真接手目前進度（截至 **v9.3**）。

---

## 1. 專案定位與使用者背景
- **使用者**：台灣骨科醫師／資深住院醫師。
- **目標對象**：骨科住院醫師／學弟妹。
- **核心使用場景**：
  1. 接到急診會診電話，走去急診路上 **30 秒快掃**（必補 X-ray、CT 門檻、重點 PE／神經、急診醫囑）。
  2. 看完病人後 **10 秒一鍵產出** 自然口吻文字傳給主治醫師（VS）。
- **目前交付形態**：
  - **主產物**：單一離線手機優先 HTML Web App / PWA（`ortho-er-app-v9.3.html`，約 3.7 MB，內嵌 64 張官方 AO/OTA 2018 & 演算法 WebP + 8 張 Rockwood 石膏實照，**NT\$0 免月費**，可加到手機主畫面）。
  - **後端共用**：TypeScript + Express LINE Bot Webhook 核心（已建好 LINE Official Account，之後可直接部署並串接同一套臨床資料與解析邏輯）。
- **語言**：繁體中文為主，骨折名稱、分級與醫學專有名詞用英文。

---

## 2. 所有參考資料與外部來源（完整清單）

### A. 使用者自有 GitHub Repositories
1. **主程式碼庫**：`https://github.com/moon152321-blip/APP`
   - 本地路徑：`/home/antigravity/moon152321-blip/APP`
   - **注意**：目前本地檔案尚未 `git commit && git push` 到 GitHub，轉移前建議先 push。
2. **個人骨科筆記網站（OrthoNote）**：`https://github.com/moon152321-blip/ortho-notes-site`
   - 線上網址：`https://ortho-notes.pages.dev`
   - 重要引用路徑：
     - `content/0.整合筆記/`（各骨折專題連結對應 `orthoNoteSlug`）
     - `content/9.Rockwood Children/Ch.04 Cast and Splint Immobilization/attachments/`（**8 張真實石膏／副木照片**，打包進 v9 HTML）
3. **Obsidian 收件匣**：`https://github.com/moon152321-blip/obsidian-inbox`

### B. 使用者提供的 Google Drive 檔案（已解析並內嵌）
1. **AO/OTA 2018 官方骨折分類手冊**：`AOOTA_Classification_2018_Compendium.pdf`
   - Drive 連結：`https://drive.google.com/file/d/1broVBrKbRyIsnvKJ9bn5mNDMIOL6nHKQ/view?usp=drivesdk`
   - 已由 `scripts/extract-aoota2018-plates.py` 擷取 **54 張官方分類圖譜 + 8 張小兒 PCCF 圖示** 存於 `assets/aoota2018/*.webp`，索引在 `assets/aoota2018/manifest.json`。
2. **個人住院醫師共筆**：`統整.pdf`
   - Drive 連結：`https://drive.google.com/file/d/1vmDhdzO6lCppUmtZ5sKQntC8M--nZtfN/view?usp=drivesdk`
   - 已整合進程式碼的關鍵臨床重點：
     - **Patella**：Bipartite patella（常在超外側）鑑別、8–10 歲兒童 Sleeve fracture。
     - **Scaphoid**：雙點觸診（掌側 FCR 肌腱處摸 distal pole ＋ 解剖鼻煙盒摸 proximal pole）、Herbert–Fisher 手術切點。
     - **Hand**：Boxer's fx 正常掌骨頭角基線約 15°、拇指 UCL **Stener lesion**（需手術）。
     - **Ankle**：Ottawa Ankle/Foot Rules、ATFL 20° Plantarflexion Anterior Drawer test、Syndesmosis X-ray 切點（Tibiofibular clear space / overlap、MCS）、Chaput / Wagstaffe / Volkmann 骨塊。
     - **Calcaneus**：Böhler's angle (20°–40°)、Gissane angle (120°–145°)、Sanders A/B/C 線、開刀時間窗（`<6h` 腫脹前或等 `7–14d` 出現 wrinkle sign）。
     - **Leg / Fibula**：Fibular head 骨折傷 Common peroneal nerve vs Tibia shaft 傷 Deep peroneal nerve。
     - **Distal humerus**：依內／外翻機轉決定前臂 Supination / Pronation 固定位置。
     - **Distal radius**：Volar plating 注意 FPL 肌腱磨損斷裂；Dorsal 風險注意 EPL 肌腱（Lister tubercle）。
     - **Open fx**：Gustilo III 自動升級條件（高能量、農田／污水、槍傷、分段骨折、血管傷、>10 cm 廣泛軟組織剝離）。
3. **骨盆與髖臼處置演算法 PDF**：
   - Drive 連結：`https://drive.google.com/file/d/11KSsCRCORJSZpexKUT1tGJyOWeQEOk9M/view?usp=drivesdk`
   - 已擷取 2 張官方流程圖並做成互動決策樹：
     - `assets/aoota2018/algo_pelvic_wses.webp`（**WSES Pelvic Trauma Algorithm**：WSES I–IV、Pelvic binder、MTP、PPP、REBOA、CT Blush → TAE、Laparotomy 條件）。
     - `assets/aoota2018/algo_acetabulum_letournel.webp`（**Ly & Stover Acetabulum Letournel 10-Type Decision Tree**：Iliopectineal line、Ilioischial line、Obturator ring、Obturator oblique posterior wall、Ilium fracture line、Spur sign、Gull sign、CT obturator foramen）。

### C. 外部臨床標準網站
- **AO Surgery Reference**：`https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/...`（**硬規定**：不可使用無效的 `/diagnosis` 結尾 URL，測試有防 404 檢查）
- **Orthobullets**：`https://www.orthobullets.com/...`
- **Radiopaedia**：`https://radiopaedia.org/...`
- **YouTube**：各高風險神經與特定理學檢查（Compartment、ABI、Lachman、Anterior drawer、Tendon exam 等）示範搜尋／教學連結。

---

## 3. 程式碼架構（`/home/antigravity/moon152321-blip/APP`）

```text
APP/
├── package.json                          # npm run build (tsc), npm test (16 支整合測試)
├── tsconfig.json
├── Dockerfile
├── assets/aoota2018/
│   ├── manifest.json                     # 30+ playbooks 對應 54 張 AO 圖譜 + 8 張 PCCF + 2 張骨盆演算法
│   └── *.webp                            # 共 64 張離線壓縮 WebP
├── scripts/
│   ├── build-mobile-app-v9.mjs           # ★ v9.3 極簡手機 Web App 打包器（主產物）
│   ├── build-standalone-simulator.mjs    # 舊版 LINE 聊天室模擬器打包器（v8.x）
│   └── extract-aoota2018-plates.py       # 從 Drive PDF 擷取 WebP 圖譜的 Python 腳本
└── src/
    ├── types.ts                          # 核心型別定義
    ├── server.ts                         # Express server + LINE Webhook
    ├── data/
    │   ├── index.ts                      # 35 流程註冊、BROAD_REGION_CHOICES、未指定節段長骨分流、比對演算法
    │   ├── playbooks/
    │   │   ├── lowerExtremity.ts         # Femoral neck, IT, Femoral shaft, Tibial plateau, Ankle, Pilon/Calcaneus
    │   │   ├── pelvisAndLowerExtra.ts    # Acetabulum, Pelvic ring, Subtroch, Periprosthetic, Distal femur, Patella, Tibia/Fibula shaft, Talus, Midfoot/Forefoot
    │   │   ├── upperAndPeds.ts           # Distal radius, Proximal humerus, Humeral shaft, Pediatric supracondylar
    │   │   ├── upperExtra.ts             # Clavicle/AC, Scapula, Distal humerus, Radial head/Olecranon, Forearm shaft, Carpal/Perilunate, Hand MC/Phalanx
    │   │   ├── spine.ts                  # Cervical spine fx, Thoracolumbar fx
    │   │   ├── dislocations.ts           # Hip, Shoulder, Elbow, Knee dislocation
    │   │   ├── infections.ts             # Hip infection (Native/PJI), MSK infection (Septic knee/NF/Nonunion)
    │   │   └── tendonLaceration.ts       # 切割傷肌腱流程 + Hand Verdan Flexor (6區) & Extensor (8區) 資料
    │   ├── aoWizard.ts                   # 互動式看圖選分級 + 骨盆 WSES / 髖臼 Letournel 線條推論樹
    │   ├── classificationGrades.ts       # 35 流程可點選分級
    │   ├── nerveExams.ts                 # 部位專屬高風險神經（含檢查法、臨床目的、YouTube）與特殊理學檢查
    │   ├── pediatricOverlay.ts           # ≤15 歲小兒自動覆蓋、Salter-Harris I–V、Rockwood 重塑標準、對側正常 X-ray 提醒
    │   ├── treatmentAndSplints.ts        # 35 流程保守/手術適應症 + 12 種石膏/副木教學（對應 8 張 Rockwood 實照）
    │   ├── medicalWorkup.ts              # >75y 半年內心超門檻（僅大手術部位）、慢性病、抗凝血
    │   └── secondaryRegions.ts           # 伴隨另痛部位自動加照指引（如 heel pain → spine, shoulder ROM → shoulder）
    ├── services/
    │   ├── consultParser.ts              # 年紀、性別、機轉、逐部位左右側、小兒、開放傷、切割傷、Trauma team 解析
    │   ├── lineWebhook.ts                # LINE Webhook 與統一事件路由（先走 getBroadRegionChoices 分流）
    │   ├── reportGenerator.ts            # 自然住院醫師口吻 VS 回報文字產生器
    │   ├── flexBuilder.ts                # LINE Flex Message 卡片建構器
    │   ├── aoThumbGenerator.ts           # AO 分支內嵌解剖小圖 SVG
    │   ├── diagramGenerator.ts           # X-ray 角度線條與演算法 SVG/PNG 產生器
    │   └── sessionStore.ts               # 對話狀態暫存
    └── tests/
        └── consult.test.ts               # 16 個完整臨床回歸測試（npm test）
```

---

## 4. 已定案的臨床邏輯與防呆規則（不可回歸）

### 1. 輸入解析與防誤判
- **預設輸入**：`年紀 性別 受傷機轉 懷疑診斷`（支援繁／簡／英文、常見拼錯如 `Aectabulum`、`calcaneous`、`Male/Female/boy/girl`、`車禍後`、`跌倒後`）。
- **逐部位左右側**：多重骨折時左右不可互換（例如右鎖骨 + 左股骨）；**脊椎一律不加左右側**。
- **廣義主訴先鑑別分流**：如 `Right foot pain`、`25y Female 車禍後 右手腫痛`、`70y Male 跌倒後 左髖腫痛`，禁止直接跳單一診斷（例如不可直接跳 Lisfranc），必須先給鑑別思考提示與可點選清單。
- **長骨未指定遠近端先節段分流**：輸入 `tibia` / `femur` / `humerus` / `radius` 但未指定近端／骨幹／遠端（如 `39y Male 打球扭到 left knee tibia fx`、`40y M 自摔 left femur fx`），**禁止直接跳 Shaft**；必跳「近端／骨幹／遠端」點選卡，且提到 `knee` 時 `Tibial Plateau` 排第一。
- **禁止亂猜／寫死受傷機轉**：
  - `pilon-calcaneus`、`femoral-shaft`、`scapula-fracture` 等不可假設所有病人都是高處墜落或高能量。
  - 當輸入明確為低能量機轉（`滑倒`、`浴室滑倒`、`扭傷`、`跌倒`、`無外傷`、`FOOSH`）時，`pilon-calcaneus` **不可顯示「高處墜落」或要求補照胸腰椎**，改提醒 Tongue-type 皮膚壓迫與低能量 Anterior process／撕脫骨折；僅在高能量（如 `跳樓`、`高處墜落`）或未註明時提示胸腰椎。

### 2. 臨床專科規則
- **>75 歲 & 慢性病心超（半年內 TTE）**：**僅適用**脊椎、髖／骨盆、長骨（`MAJOR_SURGERY_ECHO_PLAYBOOK_IDS`）；**排除**單純手／足／腕骨折與小兒。
- **感染與 Nonunion**：
  - 一律抽 **CRP / ESR**。
  - **Septic knee / joint**：必問有無抽關節液（WBC & **PMN ratio**）、Inflammatory vs Non-inflammatory 鑑別、**絕不可出現無關神經（如 Median nerve）**。
- **Implant（人工關節／鋼板）**：任何會診只要有 implant，必問 3 題：**多久前開、在哪裡開、給誰開**。
- **開放性骨折 & 腔室症候群**：
  - 開放傷：Gustilo I–IIIC 選擇 + 1h 內具體 IV 抗生素劑量（I/II `Cefazolin 1–2g IV q8h`；III 加 `Gentamicin 3–5mg/kg IV`；泥土污染加 `Penicillin G / Metronidazole` + `Tetanus 0.5mL IM`）。
  - 腔室症候群：成人評 **6P**（強調 Pain out of proportion & 被動伸展痛，勿等沒脈搏），小兒評 **3A**（Anxiety, Agitation, Analgesic requirement）。
  - 軟組織：必含腫脹與 **Wrinkle sign**。
  - 膝脫位：必強調 **ABI < 0.9**（Popliteal artery 救肢急症）。
- **脊椎與薦骨（`cervical-spine-fx`、`thoracolumbar-fx`、`pelvic-ring`）**：
  - 不問牽涉關節面；改問中柱／椎管 CT 與 PLC／脊髓 MRI。
  - 神經學檢查固定順序：**`1. Reflex (DTR 2+ / 0–1+ LMN / 3–4+ UMN + Hoffmann/Babinski/Clonus) → 2. Dermatome → 3. Myotome → 4. 馬尾 (Rectal tone / Saddle / BCR / PVR)`**，並自動提示 **Myelopathy (UMN) vs Radiculopathy (LMN) vs Myopathy** 鑑別。
- **小兒自動覆蓋（≤15 歲或 `Salter` / `Tillaux` / `buckle` / `Toddler` / `Seymour` 等關鍵字）**：
  - 標題強制切換 `Pediatric ...`（不可出現 `Adult`）。
  - 顯示官方 PCCF Salter-Harris I–V 圖示 + Rockwood 重塑切點 + 體重 kg + 小兒 NPO（清液 2h / 母乳 4h / 固體 6h）+ 3A 腔室。
  - **必提醒「加照對側正常 X-ray 比較」**（含勾選按鈕並帶入提醒）。
- **手部切割傷（`tendon-laceration` / 開啟 Open wound）**：
  - 互動式手部 **Verdan Zone SVG**（切換 **Flexor Zone I–V + Thumb T1–T5** 與 **Extensor Zone I–VIII**，點選顯示對應肌腱與處置）。
  - **7 個 CSS 動態肌腱檢查圖解 SVG**（Resting cascade、FDP、FDS、FPL、EPL Retropulsion、Spaghetti Wrist Zone V、Saline Load / Open Joint）。

### 3. VS 一鍵回報文字規範
- **自然住院醫師口吻**串成單一段落，異常優先寫出，**禁止出現「【異常優先】」「其餘：」等機器標籤**。
- 標竿範例：
  `25y男性無慢性病或用藥史，因為跳樓所以出現Rt. calcaneus open fx。PE看起來有疑似compartment syndrome，沒有神經血管檢查異常，CT有排了有____ findings。NPO 12:00`

---

## 5. UI / UX 設計定案（v9.3 極簡版）
- **使用者已明確拍板喜歡 v9.1–v9.3 的極簡排版，切勿退回冗長單頁或高飽和色塊**：
  - 色票：淺灰白底 `#f5f6f8`（支援暗色模式）、深石板藍主色 `#243b53`、極細邊框、低飽和紅／米／綠狀態框。
  - 結構：頂部搜尋列 → 病例標題條 → **4 分頁標籤**（`1. 補片/CT`｜`2. PE/神經`｜`3. 底子/醫囑`｜`4. 治療/石膏`）→ 單一張 `.card`（附上一頁／下一頁）→ 大圖與細節收於 `<details>` 抽屜（AO/OTA 2018 圖譜、動態肌腱檢查、石膏步驟與實照）。
  - 底部常駐 VS 回報列（2 行即時預覽 + 快速 NPO 輸入 + `複製給 VS` + `細修` 彈窗）。

---

## 6. 開發指令與防踩坑清單

### 常用指令（在 `/home/antigravity/moon152321-blip/APP` 執行）
```bash
# 1. 編譯 TypeScript 並跑 16 支臨床單元測試
npm test

# 2. 打包離線單檔手機 Web App（會讀取 dist/ + assets/aoota2018/ + Rockwood 實照）
node scripts/build-mobile-app-v9.mjs ./ortho-er-app-v9.3.html

# 3. 啟動 LINE Webhook / Express 伺服器（預設 port 8080）
npm run dev
```

### 過去踩過的坑（交給 Claude 務必遵守）
1. **每次改完 `scripts/build-mobile-app-v9.mjs` 必跑 Node `vm` 煙霧測試**：遍歷全部 35 流程 × 成人(45y)／小兒(6y) × 4 分頁（共 280 次渲染），防止類似 `isPeds === false` 時誤讀 `peds.alertBanner` 導致點擊無反應。
2. **不要破壞既有 16 支測試**：任何修改後先跑 `npm test` 確認 16/16 全過，再打包 HTML。
3. **LINE Official Account 串接**：免費方案每月 200 則免費推播（Reply API 回覆免費）；若後續要上雲端（Cloud Run / Render / Fly.io），只需設定環境變數 `LINE_CHANNEL_SECRET`、`LINE_CHANNEL_ACCESS_TOKEN`、`PUBLIC_BASE_URL` 指向 `POST /webhook`。
