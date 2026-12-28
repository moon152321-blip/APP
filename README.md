# 🦴 Ortho ER Consult LINE Bot

專門給骨科住院醫師／學弟妹接急診會診時查閱與彙整回報的 **LINE Bot＋AO 風格決策圖卡＋主治醫師（VS）回報文字生成器**。

## 核心功能

1. **情境化會診引導（像資深住院醫師帶看急診）**
   - 直接輸入 ER 電話資訊（例如：`79y F 跌倒 left femur neck fx，右肩撞到 limited ROM，有 AS 心雜音`）。
   - 自動辨識 **年紀、性別、側別、主傷灶、其他撞擊後 limited ROM 部位、慢性病與抗凝血藥**。
   - 主動提醒檢查 **鄰近關節（Joint above & below）** 與額外受限部位的補照 X-ray／神經檢查。
2. **AO Surgery Reference 風格「影像 ➔ 治療決策圖與 Algorithm」**
   - 每套 Playbook 自動產出高解析 **SVG / PNG 影像特徵＋治療決策流程圖**（LINE Flex Message `hero` 直接顯示，點擊放大看完整手機卡頁 `/card/:id`）。
   - 例如 Femoral Neck Fx 明確標示 **Shenton's line、Subcapital vs Basal neck、Nondisplaced 必看 Cross-table Lat / CT 查 Posterior tilt ≥ 20°**。
3. **涵蓋五大急診高頻會診領域（共 18 套核心 Playbook）**
   - **下肢與髖部骨折**：Femoral Neck、Intertrochanteric、Femoral Shaft、Tibial Plateau、Ankle、Tibial Pilon & Calcaneus
   - **上肢與小兒骨折**：Distal Radius、Proximal Humerus、Humeral Shaft、Pediatric Supracondylar Humerus
   - **Spine 脊椎外傷**：Cervical Spine (C0–C7, SLIC, Odontoid, AS/DISH)、Thoracolumbar (TLICS, Burst/VCF, Cauda Equina, SCI)
   - **骨科感染與 Hip Infection**：Hip Infection（Native Septic Hip vs Prosthetic Hip PJI / US-guided aspiration / Hold Abx / DAIR vs 2-stage）、MSK Infection（Septic Arthritis / Necrotizing Fasciitis / Hand Kanavel / Spine Infection）
   - **Joint Dislocation 關節脫位**：Hip（Native < 6h & THA）、Shoulder、Elbow & Terrible Triad、Knee Dislocation（血管急症 ABI < 0.9 ➔ CTA）
4. **理學檢查（PE）結合 YouTube 教學示範 + 四大權威連結**
   - 結合 **OrthoNote（`ortho-notes.pages.dev`）**、**AO Surgery Reference**、**OrthoBullets**、**Radiopaedia**。
5. **慢性病與術前心超（TTE）紅旗篩檢**
   - 主動提醒確認 AS 心雜音、CHF、Syncope 跌倒、EKG 異常、抗凝血／抗血小板藥與 GLP-1 RA，並提醒穩定無症狀高齡髖部骨折勿為常規心超延誤 48 小時開刀。
6. **一鍵產生「中文為主＋英文專有名詞」主治醫師回報純文字**
   - 彙整年紀、性別、機轉、診斷與分級、重要 PE findings、鄰近關節／伴隨部位、慢性病／心超評估、NPO 時間；另附只給學弟妹看的「報告前提醒」。
   - **去識別化設計**：不落地儲存任何病患資料，記憶體 Session 2 小時自動清除。

---

## 本機開發與測試

```bash
npm install
npm test
npm run build && npm start
```

啟動後可在瀏覽器開啟模擬器首頁（含 LINE 聊天室模擬器、18 套 Playbook 檢索、AO 決策圖預覽與 LIFF 表單）。

---

## 串接正式 LINE Official Account 步驟

1. 前往 [LINE Developers Console](https://developers.line.biz/console/) 建立一個 **Messaging API Channel**。
2. 取得並將以下環境變數填入部署平台（例如 Google Cloud Run）：
   - `LINE_CHANNEL_SECRET`
   - `LINE_CHANNEL_ACCESS_TOKEN`
   - `PUBLIC_BASE_URL`（部署後的 HTTPS 網址，例如 `https://ortho-consult-bot-xxxxx.a.run.app`，LINE Flex 卡片讀取 `/diagrams/:id.png` 必須為公開 HTTPS）
3. 在 LINE Developers Console 的 **Messaging API → Webhook URL** 填入：
   `https://<你的網域>/webhook`
   並開啟 **Use webhook**、關閉系統內建的 Auto-reply messages。
4. （選配）若要自訂每個骨折的特定 YouTube 教學影片，可直接修改 `src/data/playbooks/*.ts` 內的 `youtubeLinks`。
