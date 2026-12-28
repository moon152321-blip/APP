import fs from "fs"
import { Resvg } from "@resvg/resvg-js"
import { ConsultPlaybook, VisualDiagramSpec } from "../types.js"

const FONT_CANDIDATES = [
  "/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc",
  "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc",
  "/usr/share/fonts/truetype/noto/NotoSansCJK-Regular.ttc",
  "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
]

function availableFontFiles(): string[] {
  return FONT_CANDIDATES.filter((p) => fs.existsSync(p))
}

function escXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
}

function cleanPlain(text: string): string {
  return text
    .replace(/\*\*/g, "")
    .replace(/➔/g, "→")
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
}

function unitLength(str: string): number {
  let u = 0
  for (const ch of str) {
    u += /[\u2E80-\u9FFF\uFF00-\uFFEF]/.test(ch) ? 1.75 : 0.92
  }
  return u
}

function wrapText(text: string, maxUnits: number, maxLines = 3): string[] {
  const cleaned = cleanPlain(text)
  const tokens = cleaned.match(/[A-Za-z0-9._/%°≥≤+-]+|\s+|./gu) || []
  const lines: string[] = []
  let current = ""
  let units = 0

  for (const tok of tokens) {
    const w = unitLength(tok)
    if (units + w > maxUnits && current.trim().length > 0) {
      lines.push(current.trim())
      current = tok.trimStart()
      units = unitLength(current)
    } else {
      current += tok
      units += w
    }
  }
  if (current.trim().length > 0) lines.push(current.trim())

  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines)
    kept[maxLines - 1] = kept[maxLines - 1].slice(0, -1) + "…"
    return kept
  }
  return lines
}

function renderWrappedText(
  x: number,
  y: number,
  lines: string[],
  fontSize: number,
  lineHeight: number,
  fill: string,
  fontWeight = "600",
): string {
  return lines
    .map(
      (line, idx) =>
        `<text x="${x}" y="${y + idx * lineHeight}" font-size="${fontSize}" font-weight="${fontWeight}" fill="${fill}" font-family="'Noto Sans CJK TC', 'Noto Sans TC', sans-serif">${escXml(line)}</text>`,
    )
    .join("\n")
}

/**
 * 單一聚焦、全幅寬度（canvas 內視區 x: 40..920, y: 112..420）的 X-ray 特殊線條與角度示意圖。
 * 不與 AO 流程圖並排，確保每張圖卡一次只呈現一個主題、字體放大不擁擠。
 */
function renderFocusedXrayArtwork(kind: VisualDiagramSpec["diagramKind"]): string {
  const font = "font-family=\"'Noto Sans CJK TC', 'Noto Sans TC', sans-serif\""
  switch (kind) {
    case "acetabulum":
      return `
      <!-- Left: Pelvis AP 6 Lines -->
      <rect x="40" y="114" width="424" height="304" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
      <text x="58" y="142" font-size="16" font-weight="800" fill="#0F2942" ${font}>Pelvis AP：必看 6 條基準線</text>
      <!-- Hemipelvis outline -->
      <path d="M 105 162 C 155 152, 205 170, 215 210 L 210 265 C 185 268, 174 286, 180 310 L 222 365 L 178 386 L 138 340 L 96 310 Z" fill="#E2E8F0" stroke="#1E3A5F" stroke-width="3"/>
      <circle cx="152" cy="290" r="30" fill="#F1F5F9" stroke="#1E3A5F" stroke-width="2.5"/>
      <!-- 1. Iliopectineal line (Anterior column) -->
      <path d="M 212 182 Q 214 248 258 318" fill="none" stroke="#DC2626" stroke-width="4"/>
      <text x="266" y="198" font-size="14" font-weight="800" fill="#DC2626" ${font}>1. Iliopectineal line</text>
      <text x="266" y="218" font-size="13" fill="#991B1B" ${font}>(斷 = Anterior Column)</text>
      <!-- 2. Ilioischial line (Posterior column) -->
      <path d="M 190 198 Q 194 275 212 366" fill="none" stroke="#2563EB" stroke-width="4" stroke-dasharray="7 4"/>
      <text x="266" y="248" font-size="14" font-weight="800" fill="#1D4ED8" ${font}>2. Ilioischial line</text>
      <text x="266" y="268" font-size="13" fill="#1E40AF" ${font}>(斷 = Posterior Column)</text>
      <!-- 3. Teardrop & Roof -->
      <path d="M 188 292 C 182 314, 198 318, 196 292" fill="#FEF08A" stroke="#CA8A04" stroke-width="2.5"/>
      <path d="M 122 256 Q 154 244 186 258" fill="none" stroke="#0D9488" stroke-width="4.5"/>
      <text x="266" y="298" font-size="14" font-weight="800" fill="#0F766E" ${font}>3. Roof + Teardrop</text>
      <text x="266" y="318" font-size="13" fill="#115E59" ${font}>4. Anterior / Posterior Wall</text>
      <text x="58" y="402" font-size="13.5" font-weight="800" fill="#B91C1C" ${font}>CT 最上 10 mm 負重 Dome 位移 &gt; 2 mm → ORIF</text>

      <!-- Right: Judet 45 deg Views + Gull / Spur signs -->
      <rect x="480" y="114" width="440" height="304" rx="14" fill="#FFFBEB" stroke="#F59E0B" stroke-width="2"/>
      <text x="498" y="142" font-size="16" font-weight="800" fill="#92400E" ${font}>Judet 45° 斜位 + 兩大紅旗徵象</text>
      <rect x="498" y="160" width="404" height="68" rx="10" fill="#FFFFFF" stroke="#FCD34D" stroke-width="1.5"/>
      <text x="514" y="186" font-size="14.5" font-weight="800" fill="#0F2942" ${font}>Obturator Oblique → 看 Anterior Col + Posterior Wall</text>
      <text x="514" y="210" font-size="13.5" font-weight="700" fill="#DC2626" ${font}>見「Spur sign (馬刺徵)」＝ Both-column 確診!</text>

      <rect x="498" y="240" width="404" height="68" rx="10" fill="#FFFFFF" stroke="#FCD34D" stroke-width="1.5"/>
      <text x="514" y="266" font-size="14.5" font-weight="800" fill="#0F2942" ${font}>Iliac Oblique → 看 Posterior Col + Anterior Wall</text>
      <text x="514" y="290" font-size="13.5" font-weight="700" fill="#0F766E" ${font}>老人側跌見「Gull sign (海鷗徵)」＝ Dome 內上塌陷!</text>

      <rect x="498" y="322" width="404" height="80" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="2"/>
      <text x="514" y="348" font-size="14.5" font-weight="800" fill="#B91C1C" ${font}>必做 2D/3D CT 抓 2 大殺手：</text>
      <text x="514" y="372" font-size="13.5" font-weight="700" fill="#991B1B" ${font}>1. Marginal impaction（軟骨壓陷未頂起易快速 OA）</text>
      <text x="514" y="392" font-size="13.5" font-weight="700" fill="#991B1B" ${font}>2. 關節內游離骨片 / Posterior wall 合併脫位</text>
      `

    case "pelvic_ring":
      return `
      <!-- Left: Pelvic Ring AP + Binder Height -->
      <rect x="40" y="114" width="440" height="304" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
      <text x="58" y="142" font-size="16" font-weight="800" fill="#0F2942" ${font}>Pelvis AP：前後環不穩 + Binder 高度</text>
      <!-- Sacrum + Left/Right Innominate -->
      <polygon points="222,174 278,174 264,244 236,244" fill="#E2E8F0" stroke="#1E3A5F" stroke-width="3"/>
      <path d="M 220 176 C 165 156, 118 190, 126 264 C 132 308, 178 336, 232 332 L 232 304 C 194 306, 166 286, 164 252 C 162 216, 188 202, 220 218 Z" fill="#F1F5F9" stroke="#1E3A5F" stroke-width="3"/>
      <path d="M 280 176 C 335 156, 382 190, 374 264 C 368 308, 322 336, 268 332 L 268 304 C 306 306, 334 286, 336 252 C 338 216, 312 202, 280 218 Z" fill="#F1F5F9" stroke="#1E3A5F" stroke-width="3"/>
      <!-- Symphysis diastasis > 2.5 cm -->
      <rect x="234" y="302" width="32" height="32" fill="#FEE2E2" stroke="#DC2626" stroke-width="2.5"/>
      <text x="166" y="362" font-size="14" font-weight="800" fill="#DC2626" ${font}>Symphysis &gt; 2.5 cm = APC II+</text>
      <!-- SI Joint posterior ring -->
      <line x1="280" y1="172" x2="274" y2="238" stroke="#D97706" stroke-width="5"/>
      <text x="304" y="182" font-size="13.5" font-weight="800" fill="#B45309" ${font}>後環 SI / Sacrum</text>
      <text x="304" y="200" font-size="13" fill="#92400E" ${font}>佔 85% 穩定度!</text>
      <!-- Pelvic binder band at Greater Trochanter level -->
      <rect x="92" y="268" width="316" height="22" rx="6" fill="#0D9488" fill-opacity="0.22" stroke="#0D9488" stroke-width="2.5" stroke-dasharray="6 4"/>
      <text x="116" y="396" font-size="14" font-weight="800" fill="#0F766E" ${font}>Pelvic Binder 必綁在「大轉子」高度!</text>

      <!-- Right: Inlet / Outlet / CT Checklist -->
      <rect x="496" y="114" width="424" height="304" rx="14" fill="#FFFBEB" stroke="#F59E0B" stroke-width="2"/>
      <text x="514" y="142" font-size="16" font-weight="800" fill="#92400E" ${font}>影像切點 &amp; 隱匿殺手</text>
      <rect x="514" y="160" width="388" height="62" rx="10" fill="#FFFFFF" stroke="#FCD34D" stroke-width="1.5"/>
      <text x="528" y="184" font-size="14" font-weight="800" fill="#0F2942" ${font}>Inlet View：看前後移位＋內外旋 (APC / LC)</text>
      <text x="528" y="206" font-size="14" font-weight="800" fill="#0F2942" ${font}>Outlet View：看垂直移位 (VS)＋薦骨神經孔</text>

      <rect x="514" y="236" width="388" height="72" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
      <text x="528" y="262" font-size="14" font-weight="800" fill="#1D4ED8" ${font}>單純 Pubic rami 骨折 90% 藏有後環傷!</text>
      <text x="528" y="286" font-size="13.5" fill="#1E3A8A" ${font}>→ 全部加做 CT；雙側薦骨斷看 Sagittal 排 Spinopelvic</text>

      <rect x="514" y="322" width="388" height="78" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="2"/>
      <text x="528" y="348" font-size="14" font-weight="800" fill="#B91C1C" ${font}>Contrast CT 見動脈滲漏 → 60 分鐘內栓塞!</text>
      <text x="528" y="372" font-size="13.5" font-weight="700" fill="#991B1B" ${font}>必查：尿道口出血 (禁盲插 Foley)＋會陰開放傷</text>
      `

    case "proximal_femur":
      return `
      <!-- Left: AP Hip Lines -->
      <rect x="40" y="114" width="440" height="304" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
      <text x="58" y="142" font-size="16" font-weight="800" fill="#0F2942" ${font}>Pelvis AP：Shenton's Line &amp; 斷裂位置</text>
      <path d="M 102 182 C 125 156, 182 150, 212 186 C 224 202, 224 226, 204 242" fill="none" stroke="#94A3B8" stroke-width="6" stroke-linecap="round"/>
      <circle cx="168" cy="220" r="40" fill="#E2E8F0" stroke="#1E3A5F" stroke-width="3"/>
      <path d="M 196 196 L 266 236 L 284 214 C 300 212, 314 228, 310 252 L 302 396 L 246 396 L 248 286 L 190 252 Z" fill="#F1F5F9" stroke="#1E3A5F" stroke-width="3" stroke-linejoin="round"/>
      <!-- Shenton's line -->
      <path d="M 104 282 Q 178 256 248 312" fill="none" stroke="#0EA5E9" stroke-width="4.5" stroke-dasharray="8 5"/>
      <text x="64" y="314" font-size="14.5" font-weight="800" fill="#0369A1" ${font}>Shenton's line</text>
      <text x="64" y="334" font-size="13" fill="#0369A1" ${font}>中斷＝移位!</text>
      <!-- Subcapital vs Basal neck -->
      <line x1="194" y1="186" x2="210" y2="264" stroke="#DC2626" stroke-width="4" stroke-dasharray="6 3"/>
      <text x="206" y="176" font-size="14" font-weight="800" fill="#DC2626" ${font}>Subcapital (高 AVN)</text>
      <line x1="252" y1="220" x2="240" y2="294" stroke="#D97706" stroke-width="4" stroke-dasharray="6 3"/>
      <text x="318" y="246" font-size="14" font-weight="800" fill="#B45309" ${font}>Basal neck</text>
      <text x="318" y="266" font-size="13" fill="#92400E" ${font}>(不穩 → 選 DHS/CMN!)</text>

      <!-- Right: Cross-table Lat Posterior Tilt >= 20 deg -->
      <rect x="496" y="114" width="424" height="304" rx="14" fill="#FFFBEB" stroke="#F59E0B" stroke-width="2"/>
      <text x="514" y="142" font-size="16" font-weight="800" fill="#92400E" ${font}>Cross-table Lat：後倒角 Posterior Tilt</text>
      <line x1="650" y1="168" x2="650" y2="332" stroke="#94A3B8" stroke-width="2.5" stroke-dasharray="5 4"/>
      <line x1="650" y1="274" x2="704" y2="206" stroke="#DC2626" stroke-width="5"/>
      <circle cx="704" cy="206" r="24" fill="#FEE2E2" stroke="#DC2626" stroke-width="3"/>
      <path d="M 650 226 A 48 48 0 0 1 680 236" fill="none" stroke="#DC2626" stroke-width="3.5"/>
      <text x="742" y="206" font-size="16" font-weight="800" fill="#DC2626" ${font}>Posterior tilt</text>
      <text x="742" y="230" font-size="16" font-weight="900" fill="#B91C1C" ${font}>≥ 20° 固定高失敗!</text>
      <text x="742" y="254" font-size="13.5" fill="#92400E" ${font}>(FAITH trial: 轉置換 22.4%)</text>
      <rect x="514" y="340" width="388" height="62" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="2"/>
      <text x="530" y="366" font-size="14" font-weight="800" fill="#B91C1C" ${font}>看似 Nondisplaced (Garden I/II) 必補 Lat 或 CT!</text>
      <text x="530" y="388" font-size="13.5" fill="#991B1B" ${font}>後倒 ≥ 20° 高齡者改選 Cemented Hemiarthroplasty</text>
      `

    case "intertrochanteric":
      return `
      <rect x="40" y="114" width="460" height="304" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
      <text x="58" y="142" font-size="16" font-weight="800" fill="#0F2942" ${font}>Hip AP：Lateral Wall 厚度 &amp; A3 Reverse</text>
      <circle cx="152" cy="212" r="38" fill="#E2E8F0" stroke="#1E3A5F" stroke-width="3"/>
      <path d="M 180 192 L 254 228 L 274 204 C 292 204, 304 224, 302 250 L 294 396 L 236 396 L 238 282 L 176 246 Z" fill="#F1F5F9" stroke="#1E3A5F" stroke-width="3"/>
      <line x1="302" y1="234" x2="298" y2="322" stroke="#0D9488" stroke-width="8" stroke-linecap="round"/>
      <text x="318" y="258" font-size="15" font-weight="800" fill="#0F766E" ${font}>Lateral Wall</text>
      <text x="318" y="280" font-size="14" font-weight="700" fill="#0F766E" ${font}>&gt; 20.5 mm 才穩</text>
      <line x1="290" y1="220" x2="226" y2="312" stroke="#D97706" stroke-width="4.5" stroke-dasharray="7 4"/>
      <text x="64" y="324" font-size="14" font-weight="800" fill="#B45309" ${font}>A1/A2 轉子間線</text>
      <line x1="228" y1="268" x2="300" y2="344" stroke="#DC2626" stroke-width="4.5"/>
      <text x="318" y="340" font-size="15" font-weight="800" fill="#DC2626" ${font}>A3 Reverse</text>
      <text x="318" y="362" font-size="14" font-weight="700" fill="#B91C1C" ${font}>禁用 SHS → CMN!</text>

      <rect x="516" y="114" width="404" height="304" rx="14" fill="#FFFBEB" stroke="#F59E0B" stroke-width="2"/>
      <text x="534" y="142" font-size="16" font-weight="800" fill="#92400E" ${font}>固定成敗 3 大影像切點</text>
      <rect x="534" y="164" width="368" height="66" rx="10" fill="#FFFFFF" stroke="#FCD34D" stroke-width="1.5"/>
      <text x="550" y="190" font-size="15" font-weight="800" fill="#1D4ED8" ${font}>1. Tip-Apex Distance (TAD) ≤ 25 mm</text>
      <text x="550" y="214" font-size="13.5" fill="#1E3A8A" ${font}>AP + Lat 螺釘尖至股骨頭頂總和（防 Cut-out！）</text>
      <rect x="534" y="244" width="368" height="66" rx="10" fill="#FFFFFF" stroke="#FCD34D" stroke-width="1.5"/>
      <text x="550" y="270" font-size="15" font-weight="800" fill="#0F766E" ${font}>2. Lateral Wall ≤ 20.5 mm (AO A2.2–A3)</text>
      <text x="550" y="294" font-size="13.5" fill="#115E59" ${font}>外側壁薄弱或粉碎 → 首選 Cephalomedullary Nail</text>
      <rect x="534" y="324" width="368" height="72" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="2"/>
      <text x="550" y="352" font-size="15" font-weight="800" fill="#B91C1C" ${font}>3. 確認是否延伸至轉子下</text>
      <text x="550" y="376" font-size="13.5" fill="#991B1B" ${font}>若往股骨幹延伸或骨鬆嚴重 → 改用 Long CMN</text>
      `

    case "distal_radius":
      return `
      <!-- Left: PA View -->
      <rect x="40" y="114" width="430" height="304" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
      <text x="58" y="142" font-size="16" font-weight="800" fill="#0F2942" ${font}>Wrist PA View：Inclination &amp; Height</text>
      <path d="M 102 332 L 102 232 L 90 184 L 182 218 L 182 332 Z" fill="#E2E8F0" stroke="#1E3A5F" stroke-width="3"/>
      <path d="M 210 332 L 210 232 L 258 232 L 258 332 Z" fill="#F1F5F9" stroke="#475569" stroke-width="3"/>
      <line x1="90" y1="184" x2="192" y2="222" stroke="#DC2626" stroke-width="4"/>
      <line x1="90" y1="222" x2="198" y2="222" stroke="#2563EB" stroke-width="2.5" stroke-dasharray="5 4"/>
      <text x="278" y="198" font-size="15" font-weight="800" fill="#DC2626" ${font}>Inclination 22°–23°</text>
      <line x1="272" y1="184" x2="272" y2="232" stroke="#0D9488" stroke-width="4"/>
      <line x1="90" y1="184" x2="278" y2="184" stroke="#0D9488" stroke-width="1.5" stroke-dasharray="4 3"/>
      <line x1="210" y1="232" x2="278" y2="232" stroke="#0D9488" stroke-width="1.5" stroke-dasharray="4 3"/>
      <text x="284" y="232" font-size="15" font-weight="800" fill="#0F766E" ${font}>Height 11–12 mm</text>
      <text x="58" y="370" font-size="15" font-weight="800" fill="#DC2626" ${font}>手術切點：Radial shortening &gt; 3 mm 異常!</text>
      <text x="58" y="396" font-size="13.5" fill="#334155" ${font}>同時確認尺骨莖突與 DRUJ 間隙</text>

      <!-- Right: Lat View -->
      <rect x="490" y="114" width="430" height="304" rx="14" fill="#FFFBEB" stroke="#F59E0B" stroke-width="2"/>
      <text x="508" y="142" font-size="16" font-weight="800" fill="#92400E" ${font}>Wrist Lat View：Volar Tilt &amp; Step-off</text>
      <path d="M 584 316 L 584 206 L 664 232 L 658 316 Z" fill="#E2E8F0" stroke="#1E3A5F" stroke-width="3"/>
      <line x1="624" y1="172" x2="624" y2="322" stroke="#94A3B8" stroke-width="2" stroke-dasharray="5 4"/>
      <line x1="550" y1="218" x2="704" y2="218" stroke="#2563EB" stroke-width="2.5" stroke-dasharray="5 4"/>
      <line x1="564" y1="200" x2="690" y2="242" stroke="#0D9488" stroke-width="4.5"/>
      <text x="708" y="206" font-size="15.5" font-weight="800" fill="#0F766E" ${font}>正常 Volar tilt 11°</text>
      <text x="708" y="236" font-size="15" font-weight="800" fill="#DC2626" ${font}>背傾 &gt; 10° 異常!</text>
      <text x="708" y="266" font-size="15" font-weight="800" fill="#92400E" ${font}>Step-off &gt; 2 mm</text>
      <text x="708" y="288" font-size="14" font-weight="700" fill="#DC2626" ${font}>→ 需 CT / 手術</text>
      <rect x="508" y="340" width="394" height="60" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="2"/>
      <text x="524" y="366" font-size="14" font-weight="800" fill="#B91C1C" ${font}>Volar Barton / Lunate Facet 壓陷極不穩 → 必 ORIF!</text>
      <text x="524" y="388" font-size="13.5" fill="#991B1B" ${font}>鋼板勿越過 Watershed line（防 FPL 屈拇長肌腱斷裂）</text>
      `

    case "ankle":
      return `
      <rect x="40" y="114" width="500" height="304" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
      <text x="58" y="142" font-size="16" font-weight="800" fill="#0F2942" ${font}>Ankle Mortise View (內轉 15–20°) 關鍵間隙</text>
      <path d="M 118 164 L 266 164 L 266 254 L 146 254 L 138 318 L 110 318 L 114 244 Z" fill="#F1F5F9" stroke="#1E3A5F" stroke-width="3"/>
      <path d="M 288 164 L 322 164 L 328 336 L 296 336 L 292 254 Z" fill="#E2E8F0" stroke="#1E3A5F" stroke-width="3"/>
      <rect x="160" y="272" width="118" height="70" rx="12" fill="#E2E8F0" stroke="#1E3A5F" stroke-width="3"/>
      <rect x="140" y="274" width="18" height="40" fill="#FEE2E2" stroke="#DC2626" stroke-width="2.5"/>
      <text x="64" y="378" font-size="15" font-weight="800" fill="#DC2626" ${font}>MCS ≥ 4 mm = 不穩! (SER IV / Deltoid 斷)</text>
      <line x1="202" y1="254" x2="202" y2="272" stroke="#0D9488" stroke-width="5"/>
      <text x="188" y="244" font-size="14" font-weight="800" fill="#0F766E" ${font}>SCS</text>
      <rect x="268" y="206" width="22" height="26" fill="#DBEAFE" stroke="#2563EB" stroke-width="2.5"/>
      <text x="344" y="218" font-size="14.5" font-weight="800" fill="#1D4ED8" ${font}>TFCS &lt; 6 mm</text>
      <text x="344" y="242" font-size="14.5" font-weight="800" fill="#0F766E" ${font}>Overlap &gt; 1 mm</text>
      <line x1="290" y1="248" x2="324" y2="292" stroke="#D97706" stroke-width="4.5" stroke-dasharray="6 3"/>
      <text x="344" y="286" font-size="14.5" font-weight="800" fill="#B45309" ${font}>Weber A / B / C</text>
      <text x="344" y="308" font-size="13.5" fill="#92400E" ${font}>高斷必壓近端腓骨排 Maisonneuve</text>

      <rect x="556" y="114" width="364" height="304" rx="14" fill="#FFFBEB" stroke="#F59E0B" stroke-width="2"/>
      <text x="574" y="142" font-size="16" font-weight="800" fill="#92400E" ${font}>穩定度判斷 &amp; CT 時機</text>
      <rect x="574" y="164" width="328" height="72" rx="10" fill="#FFFFFF" stroke="#FCD34D" stroke-width="1.5"/>
      <text x="588" y="190" font-size="14.5" font-weight="800" fill="#DC2626" ${font}>1. 孤立外踝 (Weber B) 穩嗎?</text>
      <text x="588" y="214" font-size="13.5" fill="#334155" ${font}>看 Gravity Stress / 負重片：MCS ≥ 4 mm → 手術!</text>
      <rect x="574" y="248" width="328" height="72" rx="10" fill="#FFFFFF" stroke="#FCD34D" stroke-width="1.5"/>
      <text x="588" y="274" font-size="14.5" font-weight="800" fill="#1D4ED8" ${font}>2. 有後踝 (Posterior Malleolus)?</text>
      <text x="588" y="298" font-size="13.5" fill="#334155" ${font}>一律補 CT 看大小、嵌插與 Syndesmosis!</text>
      <rect x="574" y="332" width="328" height="68" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="2"/>
      <text x="588" y="358" font-size="14.5" font-weight="800" fill="#B91C1C" ${font}>3. 合併脫位 / 皮膚發白 Tenting</text>
      <text x="588" y="382" font-size="13.5" font-weight="700" fill="#991B1B" ${font}>急診先鎮靜復位上 U-splint → 重照 X-ray!</text>
      `

    case "pilon_calcaneus":
      return `
      <rect x="40" y="114" width="520" height="304" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
      <text x="58" y="142" font-size="16" font-weight="800" fill="#0F2942" ${font}>Calcaneus Lat：Böhler 角 &amp; Gissane 角</text>
      <path d="M 92 276 C 92 238, 126 230, 178 236 L 254 196 L 314 236 L 406 208 L 438 252 L 424 328 L 146 338 C 110 338, 92 312, 92 276 Z" fill="#F1F5F9" stroke="#1E3A5F" stroke-width="3.5" stroke-linejoin="round"/>
      <line x1="106" y1="234" x2="366" y2="170" stroke="#0EA5E9" stroke-width="4"/>
      <line x1="254" y1="196" x2="414" y2="208" stroke="#0EA5E9" stroke-width="4"/>
      <path d="M 320 182 A 50 50 0 0 1 328 202" fill="none" stroke="#0369A1" stroke-width="3.5"/>
      <text x="348" y="172" font-size="15.5" font-weight="800" fill="#0369A1" ${font}>Böhler 20°–40°</text>
      <text x="366" y="196" font-size="15" font-weight="900" fill="#DC2626" ${font}>&lt; 20° 塌陷!</text>
      <line x1="254" y1="196" x2="314" y2="236" stroke="#D97706" stroke-width="4.5"/>
      <line x1="314" y1="236" x2="406" y2="208" stroke="#D97706" stroke-width="4.5"/>
      <text x="234" y="274" font-size="15" font-weight="800" fill="#B45309" ${font}>Gissane 120°–145°</text>
      <line x1="100" y1="264" x2="262" y2="238" stroke="#DC2626" stroke-width="4.5" stroke-dasharray="8 4"/>
      <text x="96" y="382" font-size="14.5" font-weight="800" fill="#B91C1C" ${font}>紅虛線：Tongue-type 後方骨塊翹起頂皮 → 急刀!</text>

      <rect x="576" y="114" width="344" height="304" rx="14" fill="#FFFBEB" stroke="#F59E0B" stroke-width="2"/>
      <text x="594" y="142" font-size="16" font-weight="800" fill="#92400E" ${font}>必做影像 &amp; 軟組織鐵律</text>
      <rect x="594" y="164" width="308" height="70" rx="10" fill="#FFFFFF" stroke="#FCD34D" stroke-width="1.5"/>
      <text x="608" y="190" font-size="14.5" font-weight="800" fill="#0F2942" ${font}>1. 高處墜落必查兩處</text>
      <text x="608" y="214" font-size="13.5" fill="#334155" ${font}>胸腰椎 L1 壓迫/爆裂骨折 + 對側跟骨!</text>
      <rect x="594" y="246" width="308" height="70" rx="10" fill="#FFFFFF" stroke="#FCD34D" stroke-width="1.5"/>
      <text x="608" y="272" font-size="14.5" font-weight="800" fill="#1D4ED8" ${font}>2. 必做 CT 分 Sanders I–IV</text>
      <text x="608" y="296" font-size="13.5" fill="#334155" ${font}>冠狀面看 Posterior facet 骨折線數目</text>
      <rect x="594" y="328" width="308" height="72" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="2"/>
      <text x="608" y="356" font-size="14.5" font-weight="800" fill="#B91C1C" ${font}>3. Pilon / 跟骨腫脹水泡</text>
      <text x="608" y="380" font-size="13.5" font-weight="700" fill="#991B1B" ${font}>先跨踝 Ex-fix / 冰敷抬高待 Wrinkle sign (+)!</text>
      `

    case "tibial_plateau":
      return `
      <rect x="40" y="114" width="430" height="304" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
      <text x="58" y="142" font-size="16" font-weight="800" fill="#0F2942" ${font}>Knee AP：平台塌陷 &amp; 寬度</text>
      <path d="M 122 210 L 188 210 L 204 246 L 266 246 L 276 210 L 314 210 L 280 296 L 270 338 L 166 338 L 154 296 Z" fill="#E2E8F0" stroke="#1E3A5F" stroke-width="3"/>
      <line x1="106" y1="210" x2="330" y2="210" stroke="#0EA5E9" stroke-width="3" stroke-dasharray="6 4"/>
      <line x1="235" y1="210" x2="235" y2="246" stroke="#DC2626" stroke-width="5"/>
      <text x="128" y="190" font-size="15.5" font-weight="800" fill="#DC2626" ${font}>關節面塌陷 &gt; 2–3 mm → 手術</text>
      <text x="58" y="370" font-size="14.5" font-weight="800" fill="#1D4ED8" ${font}>平台變寬 &gt; 5 mm｜Schatzker I–VI</text>
      <text x="58" y="396" font-size="14.5" font-weight="800" fill="#B91C1C" ${font}>Schatzker IV (內側) ＝ 膝脫位等價傷 → 必測 ABI!</text>

      <rect x="490" y="114" width="430" height="304" rx="14" fill="#FFFBEB" stroke="#F59E0B" stroke-width="2"/>
      <text x="508" y="142" font-size="16" font-weight="800" fill="#92400E" ${font}>Cross-table Lat：脂血液面 (Lipohemarthrosis)</text>
      <rect x="574" y="176" width="260" height="58" rx="12" fill="#FEF08A" stroke="#CA8A04" stroke-width="2.5"/>
      <rect x="574" y="234" width="260" height="58" rx="12" fill="#FECACA" stroke="#DC2626" stroke-width="2.5"/>
      <line x1="552" y1="234" x2="856" y2="234" stroke="#0F2942" stroke-width="4.5"/>
      <text x="636" y="212" font-size="15.5" font-weight="800" fill="#854D0E" ${font}>上層：骨髓脂肪 Fat</text>
      <text x="636" y="270" font-size="15.5" font-weight="800" fill="#991B1B" ${font}>下層：血液 Blood</text>
      <rect x="508" y="318" width="394" height="82" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="2"/>
      <text x="524" y="346" font-size="14.5" font-weight="800" fill="#B91C1C" ${font}>見到 Lipohemarthrosis ＝ 高度提示關節內骨折!</text>
      <text x="524" y="370" font-size="13.5" fill="#991B1B" ${font}>→ 一律排 3D Knee CT（三柱理論抓後內側冠狀面骨塊）</text>
      <text x="524" y="390" font-size="13.5" fill="#991B1B" ${font}>→ 高能量腫脹水泡先 Span → Scan → Plan（等 Wrinkle+）</text>
      `

    case "carpal_perilunate":
      return `
      <!-- Left: PA Gilula 3 Arcs -->
      <rect x="40" y="114" width="430" height="304" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
      <text x="58" y="142" font-size="16" font-weight="800" fill="#0F2942" ${font}>Wrist PA：Gilula 3 條平滑弧線</text>
      <!-- Proximal & Distal Carpal rows stylized -->
      <path d="M 96 294 Q 230 242 364 294" fill="none" stroke="#0EA5E9" stroke-width="5"/>
      <path d="M 104 252 Q 230 202 356 252" fill="none" stroke="#2563EB" stroke-width="5"/>
      <path d="M 118 212 Q 230 168 342 212" fill="none" stroke="#0D9488" stroke-width="5"/>
      <!-- Lunate triangular sign callout -->
      <polygon points="230,224 256,268 204,268" fill="#FEE2E2" stroke="#DC2626" stroke-width="3"/>
      <text x="174" y="328" font-size="15" font-weight="800" fill="#DC2626" ${font}>月骨變「三角形 (Pie sign)」</text>
      <text x="58" y="366" font-size="14" font-weight="700" fill="#0F2942" ${font}>SL 間隙 &gt; 3 mm ＝ Terry Thomas sign</text>
      <text x="58" y="392" font-size="14" font-weight="800" fill="#1D4ED8" ${font}>任何一條 Gilula 弧線中斷 ＝ 高度懷疑腕骨脫位!</text>

      <!-- Right: Lateral Spilled Teapot -->
      <rect x="490" y="114" width="430" height="304" rx="14" fill="#FFFBEB" stroke="#F59E0B" stroke-width="2"/>
      <text x="508" y="142" font-size="16" font-weight="800" fill="#92400E" ${font}>Wrist Lat：Spilled Teapot Sign</text>
      <!-- Normal axis vs dislocated -->
      <line x1="590" y1="168" x2="590" y2="332" stroke="#0D9488" stroke-width="3" stroke-dasharray="6 4"/>
      <rect x="572" y="286" width="36" height="44" rx="6" fill="#E2E8F0" stroke="#1E3A5F" stroke-width="2.5"/>
      <path d="M 570 250 Q 590 270 610 250" fill="none" stroke="#0D9488" stroke-width="5"/>
      <circle cx="590" cy="222" r="18" fill="#DCFCE7" stroke="#059669" stroke-width="2.5"/>
      <text x="536" y="358" font-size="14" font-weight="800" fill="#059669" ${font}>正常：蘋果在杯裡</text>

      <!-- Spilled teapot (lunate tilted volarly) -->
      <rect x="752" y="286" width="36" height="44" rx="6" fill="#E2E8F0" stroke="#1E3A5F" stroke-width="2.5"/>
      <path d="M 730 248 Q 748 272 732 288" fill="none" stroke="#DC2626" stroke-width="5"/>
      <circle cx="778" cy="220" r="18" fill="#FEE2E2" stroke="#DC2626" stroke-width="2.5"/>
      <text x="706" y="358" font-size="14" font-weight="800" fill="#DC2626" ${font}>異常：Spilled Teapot!</text>
      <text x="508" y="394" font-size="14" font-weight="800" fill="#B91C1C" ${font}>月骨掌傾壓迫 Median n. → 急診立刻 Tavernier 復位!</text>
      `

    case "midfoot_forefoot":
      return `
      <!-- Left: Lisfranc Alignment -->
      <rect x="40" y="114" width="440" height="304" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
      <text x="58" y="142" font-size="16" font-weight="800" fill="#0F2942" ${font}>Foot AP / 30° Obl：Lisfranc 對位鐵律</text>
      <!-- Cuneiforms & Metatarsals -->
      <rect x="92" y="264" width="54" height="62" rx="6" fill="#E2E8F0" stroke="#1E3A5F" stroke-width="2.5"/>
      <rect x="156" y="274" width="46" height="52" rx="6" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.5"/>
      <rect x="94" y="168" width="46" height="86" rx="6" fill="#F1F5F9" stroke="#1E3A5F" stroke-width="2.5"/>
      <rect x="156" y="168" width="44" height="98" rx="6" fill="#E0F2FE" stroke="#1D4ED8" stroke-width="2.5"/>
      <!-- Alignment line M2 medial = C2 medial -->
      <line x1="156" y1="158" x2="156" y2="338" stroke="#0D9488" stroke-width="4" stroke-dasharray="6 3"/>
      <!-- Fleck sign between M1 and M2 -->
      <circle cx="148" cy="248" r="7" fill="#FEE2E2" stroke="#DC2626" stroke-width="2.5"/>
      <text x="220" y="194" font-size="14.5" font-weight="800" fill="#0F766E" ${font}>AP：M2 內緣 = C2 內緣</text>
      <text x="220" y="220" font-size="14.5" font-weight="800" fill="#1D4ED8" ${font}>Obl：M4 內緣 = Cuboid 內緣</text>
      <text x="220" y="252" font-size="14.5" font-weight="800" fill="#DC2626" ${font}>Fleck sign（撕脫小骨片）</text>
      <text x="220" y="276" font-size="14" font-weight="700" fill="#991B1B" ${font}>M1–M2 間距 &gt; 2 mm = 不穩!</text>
      <text x="58" y="388" font-size="14" font-weight="800" fill="#B91C1C" ${font}>足底瘀青 + 中足痛 → 必照雙側負重片 (WB) / CT!</text>

      <!-- Right: 5th Metatarsal Zones 1/2/3 -->
      <rect x="496" y="114" width="424" height="304" rx="14" fill="#FFFBEB" stroke="#F59E0B" stroke-width="2"/>
      <text x="514" y="142" font-size="16" font-weight="800" fill="#92400E" ${font}>第五蹠骨基部：Zone 1 / 2 (Jones) / 3</text>
      <path d="M 564 176 L 606 176 L 610 318 L 626 354 L 552 346 L 560 302 Z" fill="#E2E8F0" stroke="#1E3A5F" stroke-width="3"/>
      <line x1="548" y1="334" x2="626" y2="334" stroke="#059669" stroke-width="4"/>
      <line x1="554" y1="306" x2="618" y2="306" stroke="#DC2626" stroke-width="4.5"/>
      <line x1="558" y1="276" x2="614" y2="276" stroke="#D97706" stroke-width="4"/>
      <text x="646" y="340" font-size="14.5" font-weight="800" fill="#059669" ${font}>Zone 1：結節撕脫 → 保守硬底鞋</text>
      <text x="646" y="308" font-size="14.5" font-weight="800" fill="#DC2626" ${font}>Zone 2 (Jones)：血供差易不癒合!</text>
      <text x="646" y="274" font-size="14.5" font-weight="800" fill="#B45309" ${font}>Zone 3：幹部疲勞骨折 → 考量 IM 釘</text>
      <text x="514" y="394" font-size="13.5" font-weight="700" fill="#78350F" ${font}>Zone 2 運動員優先 IM Screw；保守須嚴格 NWB 6–8 週</text>
      `

    case "pediatric_supracondylar":
      return `
      <rect x="40" y="114" width="440" height="304" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
      <text x="58" y="142" font-size="16" font-weight="800" fill="#0F2942" ${font}>True Lat：Anterior Humeral Line &amp; Fat Pad</text>
      <path d="M 150 166 L 204 166 L 204 282 L 166 300 L 150 274 Z" fill="#E2E8F0" stroke="#1E3A5F" stroke-width="3"/>
      <circle cx="162" cy="322" r="28" fill="#DBEAFE" stroke="#1E3A5F" stroke-width="3"/>
      <line x1="150" y1="162" x2="150" y2="366" stroke="#0D9488" stroke-width="4.5"/>
      <path d="M 204 226 Q 252 246 210 286 Z" fill="#FEE2E2" stroke="#DC2626" stroke-width="3"/>
      <text x="256" y="256" font-size="15" font-weight="800" fill="#DC2626" ${font}>Posterior Fat Pad</text>
      <text x="256" y="278" font-size="13.5" fill="#991B1B" ${font}>(Sail sign＝關節積血)</text>
      <text x="58" y="396" font-size="14.5" font-weight="800" fill="#0F766E" ${font}>Anterior Humeral Line 正常應切過 Capitellum 中 1/3!</text>

      <rect x="496" y="114" width="424" height="304" rx="14" fill="#FFFBEB" stroke="#F59E0B" stroke-width="2"/>
      <text x="514" y="142" font-size="16" font-weight="800" fill="#92400E" ${font}>Elbow AP：Baumann Angle &amp; Gartland</text>
      <path d="M 600 172 L 650 172 L 664 284 L 584 302 Z" fill="#E2E8F0" stroke="#1E3A5F" stroke-width="3"/>
      <line x1="624" y1="168" x2="624" y2="334" stroke="#2563EB" stroke-width="3" stroke-dasharray="5 4"/>
      <line x1="560" y1="312" x2="674" y2="270" stroke="#DC2626" stroke-width="4"/>
      <text x="694" y="216" font-size="15.5" font-weight="800" fill="#B91C1C" ${font}>Baumann 角</text>
      <text x="694" y="242" font-size="15" font-weight="800" fill="#0F2942" ${font}>正常 64°–81°</text>
      <text x="694" y="268" font-size="14" fill="#92400E" ${font}>左右差 &gt; 5° 防內翻!</text>
      <rect x="514" y="340" width="388" height="60" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="2"/>
      <text x="528" y="366" font-size="14.5" font-weight="800" fill="#B91C1C" ${font}>兒童不需 CT！副木屈肘 30°–45°（禁用 &gt; 90°!）</text>
      <text x="528" y="388" font-size="13.5" fill="#991B1B" ${font}>手掌發白無脈 (White pulseless) → 立即進刀房!</text>
      `

    case "cervical_spine":
      return `
      <rect x="40" y="114" width="880" height="304" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
      <text x="60" y="144" font-size="16" font-weight="800" fill="#0F2942" ${font}>C-Spine Lateral：4 條平滑對位線 + ADI ≤ 3 mm</text>
      <rect x="116" y="168" width="32" height="30" rx="5" fill="#E2E8F0" stroke="#1E3A5F" stroke-width="2.5"/>
      <rect x="164" y="166" width="34" height="58" rx="6" fill="#FEE2E2" stroke="#DC2626" stroke-width="2.5"/>
      <rect x="142" y="234" width="78" height="44" rx="7" fill="#F1F5F9" stroke="#1E3A5F" stroke-width="2.5"/>
      <rect x="142" y="290" width="78" height="44" rx="7" fill="#F1F5F9" stroke="#1E3A5F" stroke-width="2.5"/>
      <rect x="142" y="346" width="78" height="44" rx="7" fill="#F1F5F9" stroke="#1E3A5F" stroke-width="2.5"/>
      <line x1="140" y1="162" x2="140" y2="400" stroke="#0EA5E9" stroke-width="4"/>
      <line x1="222" y1="162" x2="222" y2="400" stroke="#2563EB" stroke-width="4"/>
      <line x1="274" y1="162" x2="274" y2="400" stroke="#0D9488" stroke-width="4" stroke-dasharray="6 4"/>
      <line x1="332" y1="162" x2="332" y2="400" stroke="#D97706" stroke-width="4" stroke-dasharray="6 4"/>
      <rect x="148" y="170" width="16" height="26" fill="#FEF08A" stroke="#DC2626" stroke-width="2.5"/>
      <text x="374" y="190" font-size="16" font-weight="800" fill="#DC2626" ${font}>ADI（寰齒間距）：成人 ≤ 3 mm（&gt; 3 mm = TAL 斷裂!）</text>
      <text x="374" y="232" font-size="15" font-weight="800" fill="#0369A1" ${font}>1. 前縱線 (Anterior Vertebral Line)</text>
      <text x="374" y="262" font-size="15" font-weight="800" fill="#1D4ED8" ${font}>2. 後縱線 (Posterior Vertebral Line)</text>
      <text x="374" y="292" font-size="15" font-weight="800" fill="#0F766E" ${font}>3. 棘板線 (Spinolaminar Line)</text>
      <text x="374" y="322" font-size="15" font-weight="800" fill="#B45309" ${font}>4. 棘突線 (Posterior Spinous Line)</text>
      <rect x="374" y="344" width="520" height="58" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="2"/>
      <text x="392" y="370" font-size="14.5" font-weight="800" fill="#B91C1C" ${font}>急診首選直接 Thin-cut CT（X-ray 易漏 C7–T1 與 AS/DISH！）</text>
      <text x="392" y="392" font-size="13.5" fill="#991B1B" ${font}>橫突孔骨折/脫位 → CTA 排椎動脈傷｜神經缺損 → 急 MRI</text>
      `

    case "thoracolumbar_spine":
      return `
      <rect x="40" y="114" width="880" height="304" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
      <text x="60" y="144" font-size="16" font-weight="800" fill="#0F2942" ${font}>TL-Spine：三柱理論 + 中柱 Retropulsion + 後柱 PLC</text>
      <rect x="112" y="168" width="110" height="58" rx="8" fill="#F1F5F9" stroke="#1E3A5F" stroke-width="3"/>
      <path d="M 112 246 L 222 236 L 230 300 L 112 292 Z" fill="#FEE2E2" stroke="#DC2626" stroke-width="3.5"/>
      <polygon points="222,250 258,268 228,288" fill="#DC2626"/>
      <rect x="112" y="318" width="110" height="58" rx="8" fill="#F1F5F9" stroke="#1E3A5F" stroke-width="3"/>
      <rect x="242" y="164" width="38" height="218" rx="8" fill="#DBEAFE" stroke="#2563EB" stroke-width="2.5"/>
      <path d="M 288 192 L 358 214 M 288 264 L 358 294 M 288 342 L 358 364" stroke="#475569" stroke-width="9" stroke-linecap="round"/>
      <path d="M 342 222 L 356 242 L 338 262 L 354 282" fill="none" stroke="#DC2626" stroke-width="4.5"/>
      <text x="398" y="200" font-size="16" font-weight="800" fill="#DC2626" ${font}>1. Compression (前柱) vs Burst (中柱破＋Retropulsion)</text>
      <text x="398" y="236" font-size="16" font-weight="800" fill="#1D4ED8" ${font}>2. 棘突間距拉開 ＝ 後柱 PLC 斷裂（MRI STIR 確認！）</text>
      <text x="398" y="272" font-size="15.5" font-weight="800" fill="#0F766E" ${font}>3. TLICS：≤ 3 保守 (TLSO)｜4 灰色｜≥ 5 手術</text>
      <rect x="398" y="302" width="496" height="94" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="2"/>
      <text x="416" y="330" font-size="15" font-weight="800" fill="#B91C1C" ${font}>馬尾症候群 (Cauda Equina) 三大必查：</text>
      <text x="416" y="356" font-size="14" font-weight="700" fill="#991B1B" ${font}>Rectal tone + Saddle sensation + 膀胱餘尿 PVR!</text>
      <text x="416" y="382" font-size="13.5" fill="#7F1D1D" ${font}>高處墜落必查 10–15% Skip lesion + 雙側跟骨</text>
      `

    case "patella":
      return `
      <rect x="40" y="114" width="440" height="304" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
      <text x="58" y="142" font-size="16" font-weight="800" fill="#0F2942" ${font}>Knee True Lat：Insall-Salvati Ratio</text>
      <ellipse cx="164" cy="224" rx="22" ry="38" fill="#DBEAFE" stroke="#1E3A5F" stroke-width="3"/>
      <line x1="164" y1="186" x2="164" y2="262" stroke="#2563EB" stroke-width="4"/>
      <line x1="164" y1="262" x2="178" y2="344" stroke="#DC2626" stroke-width="5"/>
      <text x="210" y="216" font-size="15" font-weight="800" fill="#1D4ED8" ${font}>LP = 髕骨長度</text>
      <text x="210" y="246" font-size="15" font-weight="800" fill="#DC2626" ${font}>LT = 髕腱長度</text>
      <text x="210" y="284" font-size="15.5" font-weight="800" fill="#0F766E" ${font}>LT / LP 正常 0.8–1.2</text>
      <text x="210" y="314" font-size="14" font-weight="700" fill="#B91C1C" ${font}>&gt; 1.2 Alta = 髕腱斷裂!</text>
      <text x="210" y="338" font-size="14" font-weight="700" fill="#92400E" ${font}>&lt; 0.8 Baja = 股四頭肌腱斷!</text>
      <text x="58" y="396" font-size="14" font-weight="800" fill="#0F2942" ${font}>位移 ≥ 3 mm 或階差 ≥ 2 mm 或無法 SLR → 手術</text>

      <rect x="496" y="114" width="424" height="304" rx="14" fill="#FFFBEB" stroke="#F59E0B" stroke-width="2"/>
      <text x="514" y="142" font-size="16" font-weight="800" fill="#92400E" ${font}>急診陷阱：Bipartite Patella vs 真骨折</text>
      <circle cx="620" cy="242" r="46" fill="#E2E8F0" stroke="#1E3A5F" stroke-width="3"/>
      <path d="M 632 200 Q 644 224 662 232" fill="none" stroke="#059669" stroke-width="4" stroke-dasharray="5 3"/>
      <text x="688" y="224" font-size="15" font-weight="800" fill="#059669" ${font}>Superolateral (外上角)</text>
      <text x="688" y="248" font-size="14" fill="#065F46" ${font}>皮質圓滑、雙側常見</text>
      <text x="688" y="272" font-size="14" font-weight="800" fill="#059669" ${font}>＝ 先天 Bipartite (勿開刀!)</text>
      <rect x="514" y="328" width="388" height="72" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="2"/>
      <text x="530" y="356" font-size="14.5" font-weight="800" fill="#B91C1C" ${font}>床邊決策核心：必測「主動直抬腿 (Active SLR)」</text>
      <text x="530" y="382" font-size="13.5" fill="#991B1B" ${font}>血腫太痛可無菌抽吸＋打局麻後重測 SLR！</text>
      `

    case "periprosthetic":
      return `
      <rect x="40" y="114" width="880" height="304" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
      <text x="60" y="144" font-size="16" font-weight="800" fill="#0F2942" ${font}>Vancouver 分型：決定 ORIF (B1) 還是長柄翻修 (B2/B3)</text>
      <!-- Prosthesis stem -->
      <circle cx="152" cy="192" r="24" fill="#94A3B8" stroke="#1E293B" stroke-width="3"/>
      <path d="M 164 212 L 194 374 L 166 376 L 142 216 Z" fill="#64748B" stroke="#1E293B" stroke-width="2.5"/>
      <path d="M 118 228 L 138 398 M 208 220 L 216 398" stroke="#1E3A5F" stroke-width="4"/>
      <line x1="112" y1="242" x2="218" y2="242" stroke="#0EA5E9" stroke-width="3" stroke-dasharray="5 3"/>
      <line x1="116" y1="306" x2="220" y2="322" stroke="#DC2626" stroke-width="4.5"/>
      <line x1="124" y1="388" x2="224" y2="388" stroke="#059669" stroke-width="4" stroke-dasharray="5 3"/>
      <text x="242" y="246" font-size="15" font-weight="800" fill="#0369A1" ${font}>Type A：轉子區（AG / AL）</text>
      <text x="242" y="294" font-size="15.5" font-weight="800" fill="#0F766E" ${font}>Type B1：柄周圍＋「假體穩固」 → 保護整骨 ORIF（板+鋼纜）</text>
      <text x="242" y="324" font-size="15.5" font-weight="900" fill="#DC2626" ${font}>Type B2：柄周圍＋「假體鬆動」 → 跨骨折長柄 Revision THA!</text>
      <text x="242" y="354" font-size="15.5" font-weight="800" fill="#B45309" ${font}>Type B3：假體鬆動＋「骨量極差」 → 長柄+植骨 或 PFR 腫瘤置換</text>
      <text x="242" y="392" font-size="15" font-weight="800" fill="#059669" ${font}>Type C：柄尖遠端（不影響柄穩定）→ 保護整骨 ORIF</text>
      `

    case "elbow_dislocation":
    case "radial_head_olecranon":
    case "forearm_shaft":
      return `
      <rect x="40" y="114" width="880" height="304" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
      <text x="60" y="144" font-size="16" font-weight="800" fill="#0F2942" ${font}>Elbow True Lat：Radiocapitellar Line（必穿過 Capitellum 中心！）</text>
      <path d="M 156 168 L 210 168 L 210 264 L 164 274 Z" fill="#F1F5F9" stroke="#1E3A5F" stroke-width="3"/>
      <circle cx="182" cy="290" r="30" fill="#DBEAFE" stroke="#1E3A5F" stroke-width="3"/>
      <path d="M 234 270 L 456 270 L 456 310 L 234 310 Z" fill="#E2E8F0" stroke="#1E3A5F" stroke-width="3"/>
      <line x1="112" y1="290" x2="478" y2="290" stroke="#0D9488" stroke-width="4.5" stroke-dasharray="9 5"/>
      <path d="M 134 328 L 216 328 L 246 346 L 456 346 L 456 382 L 134 382 Z" fill="#F1F5F9" stroke="#1E3A5F" stroke-width="3"/>
      <circle cx="224" cy="332" r="13" fill="#FEE2E2" stroke="#DC2626" stroke-width="3"/>
      <circle cx="248" cy="290" r="13" fill="#FEF3C7" stroke="#D97706" stroke-width="3"/>

      <text x="506" y="204" font-size="15.5" font-weight="800" fill="#0F766E" ${font}>1. Radiocapitellar Line（所有角度必穿中點!）</text>
      <text x="506" y="230" font-size="14" fill="#115E59" ${font}>沒對準＝橈骨頭脫位 → 立即找尺骨骨折 (Monteggia)!</text>
      <text x="506" y="268" font-size="15.5" font-weight="800" fill="#DC2626" ${font}>2. Terrible Triad 必找兩塊小骨：</text>
      <text x="506" y="294" font-size="14" fill="#991B1B" ${font}>肘脫位 ＋ Radial head ＋ Coronoid → 補 CT 規劃手術</text>
      <text x="506" y="332" font-size="15.5" font-weight="800" fill="#1D4ED8" ${font}>3. 單一橈骨斷查腕 (Galeazzi) / 橈骨頭壓腕 (Essex-Lopresti)</text>
      <text x="506" y="362" font-size="14" font-weight="700" fill="#B45309" ${font}>復位前後必查 PIN (比讚) / Ulnar (張指) / Median (OK)!</text>
      `

    case "shoulder_dislocation":
    case "proximal_humerus":
    case "clavicle":
    case "scapula":
      return `
      <rect x="40" y="114" width="420" height="304" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
      <text x="58" y="142" font-size="16" font-weight="800" fill="#0F2942" ${font}>Scapular Y View：肱骨頭對正 Y 中心</text>
      <line x1="230" y1="256" x2="152" y2="188" stroke="#475569" stroke-width="8" stroke-linecap="round"/>
      <line x1="230" y1="256" x2="310" y2="192" stroke="#475569" stroke-width="8" stroke-linecap="round"/>
      <line x1="230" y1="256" x2="230" y2="366" stroke="#475569" stroke-width="8" stroke-linecap="round"/>
      <circle cx="230" cy="256" r="32" fill="#DBEAFE" stroke="#0D9488" stroke-width="4"/>
      <text x="80" y="182" font-size="14.5" font-weight="800" fill="#475569" ${font}>後 (Acromion)</text>
      <text x="292" y="182" font-size="14.5" font-weight="800" fill="#DC2626" ${font}>前 (Coracoid)</text>
      <text x="72" y="396" font-size="14.5" font-weight="800" fill="#0F766E" ${font}>前脫位頭掉向 Coracoid｜後脫位頭掉向 Acromion</text>

      <rect x="476" y="114" width="444" height="304" rx="14" fill="#FFFBEB" stroke="#F59E0B" stroke-width="2"/>
      <text x="494" y="142" font-size="16" font-weight="800" fill="#92400E" ${font}>肩與鎖骨必看 X-ray 切點</text>
      <rect x="494" y="162" width="408" height="62" rx="10" fill="#FFFFFF" stroke="#FCD34D" stroke-width="1.5"/>
      <text x="510" y="186" font-size="14.5" font-weight="800" fill="#DC2626" ${font}>1. 脫位復位前必排 Surgical neck 骨折!</text>
      <text x="510" y="208" font-size="13.5" fill="#991B1B" ${font}>後脫位 AP 見 Lightbulb sign（電燈泡徵）→ 拍 Axillary!</text>
      <rect x="494" y="236" width="408" height="62" rx="10" fill="#FFFFFF" stroke="#FCD34D" stroke-width="1.5"/>
      <text x="510" y="260" font-size="14.5" font-weight="800" fill="#0F2942" ${font}>2. 近端肱骨 Neer：移位 &gt; 1 cm 或 &gt; 45°（GT &gt; 5 mm）</text>
      <text x="510" y="282" font-size="13.5" fill="#334155" ${font}>鎖骨 20° Cephalic 縮短 &gt; 2 cm 或頂皮 / 肩胛 GPA &lt; 22°</text>
      <rect x="494" y="310" width="408" height="90" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="2"/>
      <text x="510" y="338" font-size="14.5" font-weight="800" fill="#B91C1C" ${font}>3. Posterior SC 脫位 / 鎖骨頂皮發白 / 氣血胸</text>
      <text x="510" y="362" font-size="13.5" fill="#991B1B" ${font}>Posterior SC 必做 Contrast Chest CT 防大血管氣管壓迫！</text>
      <text x="510" y="384" font-size="13.5" fill="#991B1B" ${font}>必記 Axillary nerve（三角肌外展＋肩外側 badge 區感覺）</text>
      `

    case "hip_infection":
      return `
      <rect x="40" y="114" width="430" height="304" rx="14" fill="#FFF7ED" stroke="#EA580C" stroke-width="2.5"/>
      <text x="60" y="144" font-size="17" font-weight="800" fill="#C2410C" ${font}>Native Septic Hip（原生關節）</text>
      <circle cx="150" cy="236" r="34" fill="#F1F5F9" stroke="#1E3A5F" stroke-width="3"/>
      <circle cx="150" cy="236" r="50" fill="none" stroke="#EA580C" stroke-width="5" stroke-dasharray="7 4"/>
      <line x1="76" y1="186" x2="122" y2="220" stroke="#0EA5E9" stroke-width="4.5"/>
      <text x="220" y="206" font-size="15.5" font-weight="800" fill="#9A3412" ${font}>1. Hip Ultrasound 積液</text>
      <text x="220" y="232" font-size="15" font-weight="800" fill="#0369A1" ${font}>2. US-guided 抽水（勿盲抽）</text>
      <text x="220" y="262" font-size="16" font-weight="900" fill="#DC2626" ${font}>WBC &gt; 50,000 / PMN &gt; 75%</text>
      <text x="220" y="288" font-size="14" fill="#7C2D12" ${font}>→ 抽完給 Abx＋急診 I&amp;D 清創!</text>
      <text x="60" y="392" font-size="14" font-weight="800" fill="#B91C1C" ${font}>穩定無休克者：抽關節液前先 Hold 抗生素！</text>

      <rect x="490" y="114" width="430" height="304" rx="14" fill="#FEF2F2" stroke="#DC2626" stroke-width="2.5"/>
      <text x="510" y="144" font-size="17" font-weight="800" fill="#B91C1C" ${font}>Prosthetic Hip PJI（人工關節）</text>
      <path d="M 564 198 A 34 34 0 0 1 624 216" fill="none" stroke="#475569" stroke-width="8"/>
      <circle cx="594" cy="218" r="20" fill="#94A3B8" stroke="#1E293B" stroke-width="2.5"/>
      <path d="M 602 238 L 620 330 L 598 332 L 584 240 Z" fill="#64748B" stroke="#1E293B" stroke-width="2.5"/>
      <path d="M 618 262 Q 656 256 680 238" fill="none" stroke="#DC2626" stroke-width="4" stroke-dasharray="5 3"/>
      <text x="668" y="206" font-size="15" font-weight="800" fill="#991B1B" ${font}>必抽 CRP / ESR + 調舊片</text>
      <text x="668" y="232" font-size="15" font-weight="800" fill="#DC2626" ${font}>急 &gt; 10k｜慢 &gt; 3k</text>
      <text x="668" y="264" font-size="14.5" font-weight="800" fill="#B45309" ${font}>&lt; 4w 穩固無竇道 → DAIR</text>
      <text x="668" y="290" font-size="14.5" font-weight="800" fill="#1D4ED8" ${font}>&gt; 4w / 鬆脫 / 竇道 → 2-stage</text>
      <text x="510" y="392" font-size="14" font-weight="800" fill="#7F1D1D" ${font}>務必追問：原假體廠牌、年份（換 Liner 用）！</text>
      `

    default:
      return `
      <rect x="40" y="114" width="880" height="304" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
      <text x="60" y="144" font-size="16" font-weight="800" fill="#0F2942" ${font}>X-ray 影像重點判讀 &amp; 關節面／CT 決策基準</text>
      <!-- Stylized bone joint congruity & soft tissue -->
      <path d="M 150 166 L 266 166 L 254 258 L 282 310 C 294 336, 276 370, 240 370 L 176 370 C 140 370, 124 336, 136 310 L 164 258 Z" fill="#F1F5F9" stroke="#1E3A5F" stroke-width="3"/>
      <path d="M 134 388 Q 208 404 284 388" fill="none" stroke="#0EA5E9" stroke-width="6" stroke-linecap="round"/>
      <path d="M 156 286 L 260 304 M 210 296 L 204 370" stroke="#DC2626" stroke-width="4.5"/>
      <circle cx="208" cy="296" r="8" fill="#DC2626"/>
      <rect x="336" y="170" width="554" height="66" rx="10" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2"/>
      <text x="354" y="198" font-size="15.5" font-weight="800" fill="#1D4ED8" ${font}>1. 是否牽涉關節面（Intra-articular Step-off &gt; 2 mm）？</text>
      <text x="354" y="222" font-size="14" fill="#1E3A8A" ${font}>只要涉及關節面、粉碎或疑冠狀面裂線（如 Hoffa / 後踝 / 髖臼）→ 安排 CT！</text>
      <rect x="336" y="250" width="554" height="66" rx="10" fill="#FFFBEB" stroke="#F59E0B" stroke-width="2"/>
      <text x="354" y="278" font-size="15.5" font-weight="800" fill="#92400E" ${font}>2. 評估軟組織腫脹、Wrinkle sign (+/-) 與皮膚發白 Tenting</text>
      <text x="354" y="302" font-size="14" fill="#78350F" ${font}>發白頂皮或脫位立刻復位；嚴重腫脹起水泡先上副木/外固定消腫再 ORIF</text>
      <rect x="336" y="330" width="554" height="66" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="2"/>
      <text x="354" y="358" font-size="15.5" font-weight="800" fill="#B91C1C" ${font}>3. 確認鄰近關節（Joint Above &amp; Below）與完整 NV 基線</text>
      <text x="354" y="382" font-size="14" fill="#991B1B" ${font}>必拍全骨含上下關節防漏雙層骨折／Monteggia／Galeazzi／Maisonneuve</text>
      `
  }
}

const TONE_PALETTE = {
  ok: { bg: "#ECFDF5", border: "#10B981", badgeBg: "#059669", title: "#065F46", text: "#064E3B" },
  primary: { bg: "#EFF6FF", border: "#3B82F6", badgeBg: "#2563EB", title: "#1E40AF", text: "#1E3A8A" },
  warn: { bg: "#FFFBEB", border: "#F59E0B", badgeBg: "#D97706", title: "#92400E", text: "#78350F" },
  danger: { bg: "#FEF2F2", border: "#EF4444", badgeBg: "#DC2626", title: "#991B1B", text: "#7F1D1D" },
}

/**
 * 單一聚焦圖卡 A：X-ray 特殊線條與角度示意圖（960 × 640，獨立一張不與 AO 流程並排）
 */
export function generateXraySvg(playbook: ConsultPlaybook): string {
  const spec = playbook.visualAlgorithm
  const width = 960
  const height = 640
  const shortHeader = `${playbook.titleEn.replace(/\s*\(.*$/, "")}｜${playbook.titleZh.replace(/（.*$/, "")}`
  const headerFontSize = shortHeader.length > 32 ? 19 : 22

  // 4 callout badges in a clean 2x2 grid below the X-ray artwork (y: 436..556)
  const calloutCards = spec.anatomicalCallouts
    .slice(0, 4)
    .map((callout, idx) => {
      const col = idx % 2
      const row = Math.floor(idx / 2)
      const x = 40 + col * 448
      const y = 434 + row * 60
      const lines = wrapText(callout, 44, 2)
      return `
      <rect x="${x}" y="${y}" width="432" height="50" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
      <rect x="${x}" y="${y}" width="6" height="50" rx="3" fill="#0D9488"/>
      ${renderWrappedText(x + 18, y + (lines.length === 1 ? 30 : 21), lines, 14, 18, "#0F172A", "700")}
      `
    })
    .join("\n")

  const redLines = wrapText(`紅旗提醒：${spec.redFlagBanner}`, 92, 2)

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="${width}" height="${height}" fill="#F8FAFC"/>
  <rect x="0" y="0" width="${width}" height="86" fill="#0B2239"/>
  <rect x="0" y="82" width="${width}" height="4" fill="#0D9488"/>
  <text x="36" y="30" font-size="13" font-weight="700" fill="#5EEAD4" font-family="'Noto Sans CJK TC', sans-serif">${escXml(cleanPlain(spec.headerTag))}  •  X-RAY LINES &amp; ANGLES GUIDE</text>
  <text x="36" y="62" font-size="${headerFontSize}" font-weight="800" fill="#FFFFFF" font-family="'Noto Sans CJK TC', sans-serif">${escXml(shortHeader)}</text>
  <rect x="656" y="22" width="272" height="40" rx="20" fill="#1E4976" stroke="#38BDF8" stroke-width="1.5"/>
  <text x="792" y="47" text-anchor="middle" font-size="13" font-weight="700" fill="#E0F2FE" font-family="'Noto Sans CJK TC', sans-serif">${escXml(cleanPlain(spec.aoCode))}</text>

  ${renderFocusedXrayArtwork(spec.diagramKind)}
  ${calloutCards}

  <rect x="40" y="564" width="880" height="58" rx="12" fill="#FEF2F2" stroke="#DC2626" stroke-width="2"/>
  <rect x="56" y="581" width="24" height="24" rx="12" fill="#DC2626"/>
  <text x="68" y="598" text-anchor="middle" font-size="15" font-weight="900" fill="#FFFFFF" font-family="'Noto Sans CJK TC', sans-serif">!</text>
  ${renderWrappedText(92, redLines.length === 1 ? 598 : 588, redLines, 14, 19, "#991B1B", "800")}
</svg>`
}

/**
 * 單一聚焦圖卡 B：AO 影像 → 治療決策流程圖（960 × 640，獨立一張不與 X-ray 並排）
 */
export function generateAlgorithmSvg(playbook: ConsultPlaybook): string {
  const spec = playbook.visualAlgorithm
  const width = 960
  const height = 640
  const shortHeader = `${playbook.titleEn.replace(/\s*\(.*$/, "")}｜${playbook.titleZh.replace(/（.*$/, "")}`
  const headerFontSize = shortHeader.length > 32 ? 19 : 22

  const entryLines = wrapText(spec.entryStep, 86, 2)
  const checkLines = wrapText(spec.imagingCheck, 86, 2)

  const branches = spec.branches.slice(0, 3)
  const startY = 256
  const availH = 296
  const gap = 12
  const branchH = Math.floor((availH - gap * (branches.length - 1)) / branches.length)

  const branchCards = branches
    .map((br, idx) => {
      const y = startY + idx * (branchH + gap)
      const pal = TONE_PALETTE[br.tone || "primary"]
      const condLines = wrapText(br.condition, 84, 2)
      const planLines = wrapText(`${br.action} → ${br.fixationOrPlan}`, 86, 2)
      return `
      <rect x="40" y="${y}" width="880" height="${branchH}" rx="12" fill="${pal.bg}" stroke="${pal.border}" stroke-width="2"/>
      <rect x="40" y="${y}" width="8" height="${branchH}" rx="4" fill="${pal.badgeBg}"/>
      ${renderWrappedText(62, y + 26, condLines, 15.5, 20, pal.title, "800")}
      ${renderWrappedText(62, y + (condLines.length === 1 ? 52 : 68), planLines, 14.5, 20, pal.text, "600")}
      `
    })
    .join("\n")

  const redLines = wrapText(`紅旗提醒：${spec.redFlagBanner}`, 92, 2)

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="${width}" height="${height}" fill="#F8FAFC"/>
  <rect x="0" y="0" width="${width}" height="86" fill="#0B2239"/>
  <rect x="0" y="82" width="${width}" height="4" fill="#2563EB"/>
  <text x="36" y="30" font-size="13" font-weight="700" fill="#93C5FD" font-family="'Noto Sans CJK TC', sans-serif">${escXml(cleanPlain(spec.headerTag))}  •  AO IMAGING → TREATMENT ALGORITHM</text>
  <text x="36" y="62" font-size="${headerFontSize}" font-weight="800" fill="#FFFFFF" font-family="'Noto Sans CJK TC', sans-serif">${escXml(shortHeader)}</text>
  <rect x="656" y="22" width="272" height="40" rx="20" fill="#1E4976" stroke="#38BDF8" stroke-width="1.5"/>
  <text x="792" y="47" text-anchor="middle" font-size="13" font-weight="700" fill="#E0F2FE" font-family="'Noto Sans CJK TC', sans-serif">${escXml(cleanPlain(spec.aoCode))}</text>

  <!-- Step 1: Entry -->
  <rect x="40" y="106" width="880" height="54" rx="12" fill="#0F2942"/>
  ${renderWrappedText(60, entryLines.length === 1 ? 138 : 129, entryLines, 15, 20, "#FFFFFF", "700")}

  <line x1="480" y1="160" x2="480" y2="178" stroke="#0D9488" stroke-width="3.5"/>
  <polygon points="480,182 473,171 487,171" fill="#0D9488"/>

  <!-- Step 2: Key Imaging / Clinical Decision Node -->
  <rect x="40" y="182" width="880" height="52" rx="12" fill="#F0FDFA" stroke="#0D9488" stroke-width="2"/>
  ${renderWrappedText(60, checkLines.length === 1 ? 213 : 204, checkLines, 15, 20, "#115E59", "800")}

  <line x1="480" y1="234" x2="480" y2="252" stroke="#0D9488" stroke-width="3.5"/>
  <polygon points="480,256 473,245 487,245" fill="#0D9488"/>

  <!-- Step 3: Treatment Branches -->
  ${branchCards}

  <!-- Red Flag Footer -->
  <rect x="40" y="566" width="880" height="56" rx="12" fill="#FEF2F2" stroke="#DC2626" stroke-width="2"/>
  <rect x="56" y="582" width="24" height="24" rx="12" fill="#DC2626"/>
  <text x="68" y="599" text-anchor="middle" font-size="15" font-weight="900" fill="#FFFFFF" font-family="'Noto Sans CJK TC', sans-serif">!</text>
  ${renderWrappedText(92, redLines.length === 1 ? 599 : 589, redLines, 14, 19, "#991B1B", "800")}
</svg>`
}

const pngCache = new Map<string, Buffer>()

function renderSvgToPng(cacheKey: string, svg: string): Buffer {
  const cached = pngCache.get(cacheKey)
  if (cached) return cached

  const resvg = new Resvg(svg, {
    background: "#F8FAFC",
    font: {
      fontFiles: availableFontFiles(),
      loadSystemFonts: true,
      defaultFontFamily: "Noto Sans CJK TC",
    },
    fitTo: {
      mode: "width",
      value: 1080,
    },
  })
  const pngData = resvg.render()
  const buf = Buffer.from(pngData.asPng())
  pngCache.set(cacheKey, buf)
  return buf
}

export function generateXrayPng(playbook: ConsultPlaybook): Buffer {
  return renderSvgToPng(`xray:${playbook.id}`, generateXraySvg(playbook))
}

export function generateAlgorithmPng(playbook: ConsultPlaybook): Buffer {
  return renderSvgToPng(`ao:${playbook.id}`, generateAlgorithmSvg(playbook))
}
