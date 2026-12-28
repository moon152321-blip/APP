const USER_ID = "sim-user-" + Math.random().toString(36).slice(2, 8)
let allPlaybooks = []
let domainMeta = {}
let activePlaybookId = "femoral-neck"

const CHRONIC_PRESETS = [
  "HTN",
  "DM",
  "CAD/支架",
  "CHF 心衰",
  "AFib",
  "AS 心雜音(疑瓣膜病)",
  "跌倒起因 Syncope",
  "ESRD 洗腎",
  "肝硬化",
]
const selectedChronics = new Set()

const chatStream = document.getElementById("chatStream")
const chatInput = document.getElementById("chatInput")
const chatForm = document.getElementById("chatForm")
const playbookListEl = document.getElementById("playbookList")
const pbSearchEl = document.getElementById("pbSearch")
const fPlaybook = document.getElementById("fPlaybook")
const fClassSelect = document.getElementById("fClassSelect")
const reportPreview = document.getElementById("reportPreview")
const coachBox = document.getElementById("coachBox")

function esc(s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
}

async function copyText(txt, btnEl) {
  try {
    await navigator.clipboard.writeText(txt)
    if (btnEl) {
      const orig = btnEl.textContent
      btnEl.textContent = "✅ 已複製！可直接貼給主治醫師"
      setTimeout(() => (btnEl.textContent = orig), 1800)
    }
  } catch {
    alert("已選取文字，請手動複製。")
  }
}

function openDiagramModal(pbId, title) {
  const modal = document.getElementById("diagramModal")
  document.getElementById("modalTitle").textContent = `${title}｜AO 影像 → 治療決策圖`
  document.getElementById("modalImg").src = `/diagrams/${pbId}.svg`
  document.getElementById("modalCardLink").href = `/card/${pbId}`
  modal.classList.add("is-open")
}

function renderFlexNode(node) {
  if (!node) return ""
  if (node.type === "separator") {
    return `<hr style="border:0;border-top:1px solid #e2e8f0;margin:4px 0;" />`
  }
  if (node.type === "text") {
    const fw = node.weight === "bold" ? "700" : "400"
    const fs = node.size === "lg" ? "1rem" : node.size === "md" ? "0.9rem" : node.size === "sm" ? "0.82rem" : "0.76rem"
    const col = node.color || "#0f172a"
    const ta = node.align === "end" ? "right" : "left"
    return `<div style="font-weight:${fw};font-size:${fs};color:${col};text-align:${ta};white-space:pre-wrap;flex:${node.flex ?? "initial"};">${esc(node.text)}</div>`
  }
  if (node.type === "button") {
    const bg = node.style === "primary" ? node.color || "#0d9488" : "#f1f5f9"
    const col = node.style === "primary" ? "#ffffff" : "#0f172a"
    const act = node.action || {}
    if (act.type === "uri") {
      return `<a class="flex-btn" href="${esc(act.uri)}" target="_blank" rel="noopener" style="background:${bg};color:${col};">${esc(act.label)}</a>`
    }
    if (act.type === "postback") {
      return `<button type="button" class="flex-btn" data-postback="${esc(act.data)}" style="background:${bg};color:${col};">${esc(act.label)}</button>`
    }
  }
  if (node.type === "box") {
    const isRow = node.layout === "horizontal"
    const cls = isRow && (node.contents || []).every((c) => c.type === "button") ? "flex-btn-row" : ""
    const style = cls
      ? ""
      : `display:flex;flex-direction:${isRow ? "row" : "column"};gap:${isRow ? "6px" : "4px"};align-items:${isRow ? "flex-start" : "stretch"};`
    return `<div class="${cls}" style="${style}">${(node.contents || []).map(renderFlexNode).join("")}</div>`
  }
  return ""
}

function renderFlexBubble(b, pbContext) {
  const hdrBg = b.header?.backgroundColor || "#0b2239"
  const hdrHtml = b.header
    ? `<div class="flex-hdr" style="background:${hdrBg};">${(b.header.contents || []).map(renderFlexNode).join("")}</div>`
    : ""
  const heroHtml = b.hero
    ? `<img class="flex-hero" src="${esc(b.hero.url.replace(/^https?:\/\/[^/]+/, "").replace(/\.png$/, ".svg"))}" alt="AO Algorithm" data-diagram-id="${esc(pbContext?.id || "")}" data-diagram-title="${esc(pbContext?.titleEn || "")}" />`
    : ""
  const bodyHtml = b.body
    ? `<div class="flex-body">${(b.body.contents || []).map(renderFlexNode).join("")}</div>`
    : ""
  const footerHtml = b.footer
    ? `<div class="flex-footer">${(b.footer.contents || []).map(renderFlexNode).join("")}</div>`
    : ""
  return `<div class="flex-bubble">${hdrHtml}${heroHtml}${bodyHtml}${footerHtml}</div>`
}

function appendUserBubble(text) {
  const row = document.createElement("div")
  row.className = "msg-row is-user"
  row.innerHTML = `<div class="bubble-text">${esc(text)}</div>`
  chatStream.appendChild(row)
  chatStream.scrollTop = chatStream.scrollHeight
}

function appendBotMessages(bundle) {
  const msgs = bundle.lineMessages || []
  for (const m of msgs) {
    const row = document.createElement("div")
    row.className = "msg-row is-bot"

    if (m.type === "text") {
      const isVsReport = String(m.text || "").startsWith("【急診會診回報】")
      row.innerHTML = `<div class="bubble-text">${esc(m.text)}</div>`
      if (isVsReport) {
        const copyBtn = document.createElement("button")
        copyBtn.type = "button"
        copyBtn.className = "copy-inline-btn"
        copyBtn.textContent = "📋 一鍵複製這段回報給 VS"
        copyBtn.addEventListener("click", () => copyText(m.text, copyBtn))
        row.appendChild(copyBtn)
      }
      if (m.quickReply?.items?.length) {
        const qr = document.createElement("div")
        qr.className = "quick-replies"
        for (const item of m.quickReply.items) {
          const act = item.action || {}
          const btn = document.createElement("button")
          btn.type = "button"
          btn.className = "qr-chip"
          btn.textContent = act.label
          btn.addEventListener("click", () => sendSimulate({ postback: act.data, displayText: act.displayText || act.label }))
          qr.appendChild(btn)
        }
        row.appendChild(qr)
      }
    } else if (m.type === "flex") {
      if (m.contents?.type === "carousel") {
        row.innerHTML = `<div class="flex-carousel">${m.contents.contents
          .map((b) => renderFlexBubble(b, bundle.playbook))
          .join("")}</div>`
      } else if (m.contents?.type === "bubble") {
        row.innerHTML = `<div class="flex-carousel">${renderFlexBubble(m.contents, bundle.playbook)}</div>`
      }
    }

    row.querySelectorAll("[data-postback]").forEach((btn) => {
      btn.addEventListener("click", () =>
        sendSimulate({ postback: btn.dataset.postback, displayText: btn.textContent }),
      )
    })
    row.querySelectorAll("[data-diagram-id]").forEach((img) => {
      if (img.dataset.diagramId) {
        img.addEventListener("click", () =>
          openDiagramModal(img.dataset.diagramId, img.dataset.diagramTitle || ""),
        )
      }
    })

    chatStream.appendChild(row)
  }
  chatStream.scrollTop = chatStream.scrollHeight
}

function syncFormFromPlaybook(pbId, session) {
  const pb = allPlaybooks.find((p) => p.id === pbId)
  if (!pb) return
  activePlaybookId = pbId
  fPlaybook.value = pbId

  // Populate classification select
  fClassSelect.innerHTML = `<option value="">-- 快速選擇分級 --</option>` +
    pb.reportTemplate.classificationOptions
      .map((opt) => `<option value="${esc(opt)}">${esc(opt)}</option>`)
      .join("")

  if (session) {
    if (session.age !== undefined) document.getElementById("fAge").value = session.age
    if (session.sex) document.getElementById("fSex").value = session.sex
    if (session.side) document.getElementById("fSide").value = session.side
    if (session.isOpen === true) document.getElementById("fOpen").value = "open"
    else if (session.isOpen === false) document.getElementById("fOpen").value = "closed"
    if (session.mechanism) document.getElementById("fMechanism").value = session.mechanism
    if (session.classification) document.getElementById("fClassCustom").value = session.classification
    if (session.peFindings?.length) {
      document.getElementById("fPe").value = session.peFindings.join("\n")
    } else {
      document.getElementById("fPe").value = pb.reportTemplate.defaultPeLines.join("\n")
    }
    if (session.npoSince) document.getElementById("fNpo").value = session.npoSince
    if (session.preInjuryStatus) document.getElementById("fPreInjury").value = session.preInjuryStatus
    if (session.anticoagulants?.length) {
      document.getElementById("fMeds").value = session.anticoagulants.join(", ")
    }
  } else {
    document.getElementById("fPe").value = pb.reportTemplate.defaultPeLines.join("\n")
  }

  highlightSidebarActive(pbId)
}

function highlightSidebarActive(pbId) {
  document.querySelectorAll(".pb-item").forEach((el) => {
    el.classList.toggle("is-active", el.dataset.id === pbId)
  })
}

async function sendSimulate({ text, postback, displayText }) {
  if (displayText || text) {
    appendUserBubble(displayText || text)
  }
  const res = await fetch("/api/simulate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId: USER_ID, text, postback }),
  })
  const bundle = await res.json()
  appendBotMessages(bundle)

  if (bundle.playbook) {
    syncFormFromPlaybook(bundle.playbook.id, bundle.session)
  }
  if (bundle.report) {
    renderReportOutput(bundle.report)
  } else if (bundle.playbook) {
    await buildReportFromForm()
  }
}

function renderReportOutput(report) {
  reportPreview.textContent = report.vsReportText
  if (report.residentCoachingNotes?.length) {
    coachBox.style.display = "block"
    coachBox.innerHTML =
      `<strong>💡 給學弟妹的報告前提醒（不會混進上方回報文）：</strong><br>` +
      report.residentCoachingNotes.map((n) => `• ${esc(n)}`).join("<br>")
  } else {
    coachBox.style.display = "none"
  }
}

async function buildReportFromForm() {
  const clsCustom = document.getElementById("fClassCustom").value.trim()
  const clsSel = fClassSelect.value
  const classification = clsCustom || clsSel
  const openVal = document.getElementById("fOpen").value
  const medsVal = document.getElementById("fMeds").value.trim()
  const secVal = document.getElementById("fSecondary").value.trim()

  const payload = {
    userId: USER_ID,
    playbookId: fPlaybook.value || activePlaybookId,
    age: document.getElementById("fAge").value,
    sex: document.getElementById("fSex").value,
    side: document.getElementById("fSide").value,
    isOpen: openVal === "open" ? true : openVal === "closed" ? false : undefined,
    classification,
    mechanism: document.getElementById("fMechanism").value.trim(),
    peFindings: document
      .getElementById("fPe")
      .value.split("\n")
      .map((s) => s.trim())
      .filter(Boolean),
    secondaryNotes: secVal ? [secVal] : [],
    chronicConditions: Array.from(selectedChronics),
    anticoagulants: medsVal ? [medsVal] : [],
    echoStatus: document.getElementById("fEcho").value.trim(),
    npoSince: document.getElementById("fNpo").value.trim(),
    preInjuryStatus: document.getElementById("fPreInjury").value.trim(),
  }

  const res = await fetch("/api/report", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })
  const data = await res.json()
  if (data.report) {
    renderReportOutput(data.report)
  }
}

function renderSidebarList(filterText = "") {
  const q = filterText.trim().toLowerCase()
  const domainsOrder = ["lower_extremity", "upper_peds", "spine", "infection", "dislocation"]
  let html = ""

  for (const d of domainsOrder) {
    const items = allPlaybooks.filter((pb) => {
      if (pb.domain !== d) return false
      if (!q) return true
      return (
        pb.titleZh.toLowerCase().includes(q) ||
        pb.titleEn.toLowerCase().includes(q) ||
        pb.aliases.some((a) => a.toLowerCase().includes(q))
      )
    })
    if (items.length === 0) continue
    const meta = domainMeta[d]
    html += `<div class="domain-group"><div class="domain-hdr">${meta.emoji} ${esc(meta.label)}</div>`
    for (const pb of items) {
      html += `<button type="button" class="pb-item${pb.id === activePlaybookId ? " is-active" : ""}" data-id="${esc(pb.id)}">
        <span>${esc(pb.shortLabel)} · ${esc(pb.titleZh.replace(/（.*$/, ""))}</span>
        <span class="urg-dot urg-${pb.urgency}" title="${pb.urgency}"></span>
      </button>`
    }
    html += `</div>`
  }

  playbookListEl.innerHTML = html || `<div style="font-size:0.8rem;color:#64748b;">找不到符合的主題</div>`
  playbookListEl.querySelectorAll(".pb-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      sendSimulate({ postback: `action=select&id=${btn.dataset.id}`, displayText: btn.textContent.trim() })
    })
  })
}

async function init() {
  const res = await fetch("/api/playbooks")
  const data = await res.json()
  allPlaybooks = data.playbooks || []
  domainMeta = data.domains || {}

  fPlaybook.innerHTML = allPlaybooks
    .map((pb) => `<option value="${esc(pb.id)}">${esc(pb.titleEn)}（${esc(pb.titleZh)}）</option>`)
    .join("")

  // Render chronic disease / echo quick chips
  const chipsWrap = document.getElementById("chronicChips")
  chipsWrap.innerHTML = CHRONIC_PRESETS.map(
    (c) => `<button type="button" class="chip-toggle" data-chronic="${esc(c)}">${esc(c)}</button>`,
  ).join("")
  chipsWrap.querySelectorAll(".chip-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.dataset.chronic
      if (selectedChronics.has(val)) {
        selectedChronics.delete(val)
        btn.classList.remove("is-on")
      } else {
        selectedChronics.add(val)
        btn.classList.add("is-on")
      }
      buildReportFromForm()
    })
  })

  renderSidebarList()
  syncFormFromPlaybook("femoral-neck")

  // Event listeners
  pbSearchEl.addEventListener("input", () => renderSidebarList(pbSearchEl.value))
  fPlaybook.addEventListener("change", () => {
    syncFormFromPlaybook(fPlaybook.value)
    buildReportFromForm()
  })
  fClassSelect.addEventListener("change", () => {
    if (fClassSelect.value) document.getElementById("fClassCustom").value = fClassSelect.value
    buildReportFromForm()
  })
  document.getElementById("btnBuildReport").addEventListener("click", buildReportFromForm)
  document.getElementById("btnCopyReport").addEventListener("click", (e) => {
    copyText(reportPreview.textContent, e.currentTarget)
  })

  chatForm.addEventListener("submit", (e) => {
    e.preventDefault()
    const val = chatInput.value.trim()
    if (!val) return
    chatInput.value = ""
    sendSimulate({ text: val })
  })

  document.getElementById("btnHomeMenu").addEventListener("click", () => sendSimulate({ text: "選單" }))
  document.getElementById("btnReset").addEventListener("click", () => {
    chatStream.innerHTML = ""
    sendSimulate({ text: "reset" })
  })

  document.querySelectorAll(".scenario-btn").forEach((btn) => {
    btn.addEventListener("click", () => sendSimulate({ text: btn.dataset.sim }))
  })

  const modal = document.getElementById("diagramModal")
  document.getElementById("modalClose").addEventListener("click", () => modal.classList.remove("is-open"))
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("is-open")
  })

  // Boot with welcome menu
  await sendSimulate({ text: "選單" })
}

init()
