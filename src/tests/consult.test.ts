import test from "node:test"
import assert from "node:assert/strict"
import { ALL_PLAYBOOKS, getPlaybookById } from "../data/index.js"
import { handleUserText, handlePostback } from "../services/lineWebhook.js"
import {
  generateAlgorithmSvg,
  generateAlgorithmPng,
  generateXraySvg,
  generateXrayPng,
} from "../services/diagramGenerator.js"
import { clearSession } from "../services/sessionStore.js"

test("has all 35 full-body + tendon laceration playbooks covering all 5 required clinical domains", () => {
  assert.equal(ALL_PLAYBOOKS.length, 35)
  const domains = new Set(ALL_PLAYBOOKS.map((p) => p.domain))
  assert.deepEqual(domains, new Set(["lower_extremity", "upper_peds", "spine", "infection", "dislocation"]))
  assert.ok(getPlaybookById("acetabulum-fracture"))
  assert.ok(getPlaybookById("pelvic-ring"))
  assert.ok(getPlaybookById("femoral-neck"))
  assert.ok(getPlaybookById("clavicle-ac-joint"))
  assert.ok(getPlaybookById("carpal-perilunate"))
  assert.ok(getPlaybookById("hand-metacarpal-phalanx"))
  assert.ok(getPlaybookById("midfoot-forefoot"))
  assert.ok(getPlaybookById("tendon-laceration"))
})

test("Scenario 1: 79y left femur neck fx + right shoulder limited ROM + AS murmur triggers full clinical guidance and VS report", () => {
  const uid = "test-fnf"
  clearSession(uid)

  const step1 = handleUserText(
    uid,
    "79y F 跌倒 left femur neck fx，右肩撞到 limited ROM，有高血壓和 AS 心雜音",
  )
  assert.equal(step1.playbook?.id, "femoral-neck")
  assert.equal(step1.parsed?.age, 79)
  assert.equal(step1.parsed?.sex, "F")
  assert.equal(step1.parsed?.side, "Left")
  assert.ok(step1.parsed?.secondaryRegionIds.includes("shoulder"))
  assert.equal(step1.parsed?.echoEval.needsEchoAttention, true)

  const flexMsg = step1.lineMessages[0] as { type: string; contents: { contents: unknown[] } }
  assert.equal(flexMsg.type, "flex")
  assert.equal(flexMsg.contents.contents.length, 5)
  assert.match(JSON.stringify(flexMsg.contents.contents[0]), /STEP 1 \/ 5.*心超/)
  assert.match(JSON.stringify(flexMsg.contents.contents[1]), /STEP 2 \/ 5.*Log Roll Test.*怎麼測/)
  assert.match(JSON.stringify(flexMsg.contents.contents[2]), /STEP 3 \/ 5.*-xray\.png/)
  assert.match(JSON.stringify(flexMsg.contents.contents[3]), /STEP 4 \/ 5.*NPO/)
  assert.match(JSON.stringify(flexMsg.contents.contents[4]), /STEP 5 \/ 5.*-ao\.png/)

  const step2 = handleUserText(
    uid,
    "在家浴室滑倒，Garden II 但 CT 看 posterior tilt 25 度，非 basal neck，NV intact，右肩 X-ray 沒斷只是挫傷，平常自己走不用拐杖，沒吃抗凝血，NPO 從早上 8 點",
  )
  assert.ok(step2.report)
  const txt = step2.report!.vsReportText
  assert.doesNotMatch(txt, /\n/, "VS report must be a single compact paragraph")
  assert.match(txt, /^79y女性/)
  assert.match(txt, /Lt\.\s*femoral neck fracture/i)
  assert.match(txt, /Garden II/)
  assert.doesNotMatch(txt, /【異常優先】|\[性別待補\]/)
  assert.match(txt, /posterior tilt 約 25°/)
  assert.match(txt, /半年內/)
  assert.match(txt, /NPO 早上 8 點/)
})

test("Scenario 2: Hip infection disambiguates cleanly from femoral neck and covers Native vs PJI", () => {
  const uid = "test-hip-inf"
  clearSession(uid)
  const res = handleUserText(uid, "72y M THA hip infection 發燒右髖劇痛，DM 洗腎")
  assert.equal(res.playbook?.id, "hip-infection")
  assert.equal(res.parsed?.echoEval.needsEchoAttention, true)
  const serialized = JSON.stringify(res.lineMessages[0])
  assert.match(serialized, /DAIR/)
  assert.match(serialized, /US-guided/i)
})

test("Scenario 3: Spine thoracolumbar burst fx + heel pain detects secondary ankle/foot & TLICS/PLC", () => {
  const uid = "test-spine"
  clearSession(uid)
  const res = handleUserText(uid, "65y M 高處墜落 L1 burst fracture 胸腰椎痛，右腳跟也痛")
  assert.equal(res.playbook?.id, "thoracolumbar-fx")
  assert.ok(res.parsed?.secondaryRegionIds.includes("ankle_foot"))
  const serialized = JSON.stringify(res.lineMessages[0])
  assert.match(serialized, /TLICS/)
  assert.match(serialized, /PVR|Rectal tone/i)
})

test("Scenario 4: Knee dislocation highlights vascular ABI < 0.9 emergency", () => {
  const uid = "test-knee-disl"
  clearSession(uid)
  const res = handleUserText(uid, "38y M 車禍 right knee dislocation")
  assert.equal(res.playbook?.id, "knee-dislocation")
  const serialized = JSON.stringify(res.lineMessages[0])
  assert.match(serialized, /ABI < 0\.9/)
  assert.match(serialized, /Popliteal/i)

  const rep = handlePostback(uid, "action=report&id=knee-dislocation")
  assert.ok(rep.report?.residentCoachingNotes.some((n) => /ABI/.test(n)))
})

test("Scenario 5: Septic knee and nonunion enforce CRP/ESR and joint aspiration PMN ratio", () => {
  const uid = "test-septic-knee"
  clearSession(uid)
  const step1 = handleUserText(uid, "62y M septic knee 右膝紅腫熱痛發燒，DM，還沒抽關節液")
  assert.equal(step1.playbook?.id, "msk-infection")
  const serialized = JSON.stringify(step1.lineMessages[0])
  assert.match(serialized, /CRP、ESR/)
  assert.match(serialized, /PMN ratio/)

  const rep = handlePostback(uid, "action=report&id=msk-infection")
  assert.ok(rep.report?.residentCoachingNotes.some((n) => /CRP/.test(n) && /ESR/.test(n)))
  assert.ok(rep.report?.residentCoachingNotes.some((n) => /PMN ratio/.test(n)))
})

test("Scenario 6: Full-body bone queries (Traditional, Simplified & English) resolve accurately with nerve tests", () => {
  const cases: Array<[string, string, "Right" | "Left" | undefined]> = [
    ["C3 fx", "cervical-spine-fx", undefined],
    ["Aectabulum", "acetabulum-fracture", undefined],
    ["Pubic", "pelvic-ring", undefined],
    ["Femur shaft", "femoral-shaft", undefined],
    ["T12 fx", "thoracolumbar-fx", undefined],
    ["右边髋部 acetabulum fracture", "acetabulum-fracture", "Right"],
    ["右邊髖臼骨折", "acetabulum-fracture", "Right"],
    ["pelvic ring fracture 骨盆骨折", "pelvic-ring", undefined],
    ["左鎖骨骨折 left clavicle fx", "clavicle-ac-joint", "Left"],
    ["right scapula fracture", "scapula-fracture", "Right"],
    ["left distal humerus fracture", "distal-humerus", "Left"],
    ["radial head fracture 橈骨頭", "radial-head-olecranon", undefined],
    ["Monteggia fracture 前臂", "forearm-shaft", undefined],
    ["scaphoid fracture 舟状骨", "carpal-perilunate", undefined],
    ["perilunate dislocation", "carpal-perilunate", undefined],
    ["right boxer fracture 掌骨", "hand-metacarpal-phalanx", "Right"],
    ["left patella fracture 髌骨", "patella-extensor", "Left"],
    ["distal femur Hoffa fracture", "distal-femur", undefined],
    ["subtrochanteric AFF fracture", "subtrochanteric-femur", undefined],
    ["THA periprosthetic Vancouver B2", "periprosthetic-fracture", undefined],
    ["right tibia shaft fracture 胫腓骨", "tibia-fibula-shaft", "Right"],
    ["talus neck fracture Hawkins", "talus-fracture", undefined],
    ["Lisfranc injury 第五跖骨 Jones", "midfoot-forefoot", undefined],
  ]

  for (const [idx, [query, expectedId, expectedSide]] of cases.entries()) {
    const uid = `test-body-${idx}`
    clearSession(uid)
    const res = handleUserText(uid, query)
    assert.equal(res.playbook?.id, expectedId, `Query "${query}" should match ${expectedId}`)
    if (expectedSide) assert.equal(res.parsed?.side, expectedSide, `Query "${query}" side should be ${expectedSide}`)
    const flexStr = JSON.stringify(res.lineMessages[0])
    assert.match(flexStr, /怎麼測：|動作：.*感覺：/, `Query "${query}" should include explicit bedside special test or targeted nerve exam`)
  }
})

test("Scenario 7: >75y & chronic disease echo gate applies ONLY to spine, hip/pelvis, and long bones (excludes hand/foot/wrist)", () => {
  // Major surgery sites: MUST trigger >75y echo
  for (const [q, id] of [
    ["78y M L1 burst fracture", "thoracolumbar-fx"],
    ["78y F left femoral shaft fx", "femoral-shaft"],
    ["80y M right acetabulum fx", "acetabulum-fracture"],
  ]) {
    const uid = `test-major-${id}`
    clearSession(uid)
    const res = handleUserText(uid, q)
    assert.equal(res.playbook?.id, id)
    assert.equal(res.parsed?.echoEval.needsEchoAttention, true, `${id} >75y must require echo attention`)
  }

  // Minor/small bones: MUST NOT trigger >75y or chronic-disease echo spam
  for (const [q, id] of [
    ["82y F right boxer fracture HTN AS 心雜音", "hand-metacarpal-phalanx"],
    ["80y M left distal radius fx CHF", "distal-radius"],
    ["79y F right 5th metatarsal Jones fx", "midfoot-forefoot"],
  ]) {
    const uid = `test-minor-${id}`
    clearSession(uid)
    const res = handleUserText(uid, q)
    assert.equal(res.playbook?.id, id)
    assert.equal(res.parsed?.echoEval.needsEchoAttention, false, `${id} should NOT trigger routine >75y/chronic echo`)
    const rep = handlePostback(uid, `action=report&id=${id}`)
    assert.doesNotMatch(rep.report!.vsReportText, /術前心超 \(TTE\) 評估/)
  }

  // Spine Step 2 must include both Myotome and Dermatome
  const uidSp = "test-spine-neuro"
  clearSession(uidSp)
  const sp = handleUserText(uidSp, "55y M C5 fx")
  const spFlex = JSON.stringify(sp.lineMessages[0])
  assert.match(spFlex, /Myotome/)
  assert.match(spFlex, /Dermatome/)
})

test("Single-focus X-ray PNG and AO PNG generate cleanly for acetabulum & femoral-neck", () => {
  const ace = getPlaybookById("acetabulum-fracture")!
  const xraySvg = generateXraySvg(ace)
  const aoSvg = generateAlgorithmSvg(ace)
  assert.match(xraySvg, /Iliopectineal/)
  assert.match(xraySvg, /Ilioischial/)
  assert.match(aoSvg, /AO IMAGING/)

  const xrayPng = generateXrayPng(ace)
  const aoPng = generateAlgorithmPng(ace)
  assert.equal(xrayPng.subarray(0, 4).toString("hex"), "89504e47")
  assert.equal(aoPng.subarray(0, 4).toString("hex"), "89504e47")
  assert.ok(xrayPng.length > 15_000)
  assert.ok(aoPng.length > 15_000)
})

test("Scenario 8: Undifferentiated symptom complaints (e.g. Right foot pain) trigger differential triage instead of jumping to Lisfranc, and all 34 playbooks have clickable classification grades", async () => {
  const { ALL_PLAYBOOKS, CLASSIFICATION_GRADES_BY_PLAYBOOK, getClassificationUIForPlaybook } = await import("../data/index.js")

  // "Right foot pain" MUST NOT blindly jump to midfoot-forefoot (Lisfranc)
  for (const q of ["Right foot pain", "65y M 右腳痛", "Left knee pain", "Back pain"]) {
    const uid = `test-triage-${q}`
    clearSession(uid)
    const res = handleUserText(uid, q)
    assert.equal(res.playbook, undefined, `"${q}" must not blindly jump to one diagnosis`)
    assert.ok((res.parsed?.candidatePlaybookIds.length || 0) >= 3, `"${q}" must offer >= 3 differentials`)
  }

  // Foot pain differential must include Calcaneus, Talus, Midfoot/Lisfranc, Ankle, and Infection
  clearSession("test-foot-diff")
  const footRes = handleUserText("test-foot-diff", "Right foot pain")
  const footIds = footRes.parsed?.candidatePlaybookIds || []
  for (const expected of ["pilon-calcaneus", "talus-fracture", "midfoot-forefoot", "ankle-fracture", "msk-infection"]) {
    assert.ok(footIds.includes(expected), `Foot pain triage should include ${expected}`)
  }

  // All 34 playbooks have clickable grade groups + Spine has SLIC & TLICS scorers
  for (const pb of ALL_PLAYBOOKS) {
    assert.ok(CLASSIFICATION_GRADES_BY_PLAYBOOK[pb.id], `Missing classification grades for ${pb.id}`)
    const ui = getClassificationUIForPlaybook(pb.id)
    const totalGrades = ui.groups.reduce((sum, g) => sum + g.grades.length, 0)
    assert.ok(totalGrades >= 4, `${pb.id} should have >= 4 clickable grades`)
  }
  assert.equal(getClassificationUIForPlaybook("cervical-spine-fx").scorer?.name, "SLIC (C3–C7)")
  assert.equal(getClassificationUIForPlaybook("thoracolumbar-fx").scorer?.name, "TLICS (T1–L5)")
})

test("Scenario 9: Spine non-articular STEP 3, AO/OTA grades, Trauma Team & multi-fracture, Septic Knee (no Median nerve, Implant 3Q, Inflammatory/Non-inflammatory), and 6P/3A", async () => {
  const { getClassificationUIForPlaybook } = await import("../data/index.js")

  // 1. Spine STEP 3 must NOT ask about 關節面
  clearSession("test-s9-spine")
  const sp = handleUserText("test-s9-spine", "55y M 高處墜落 L1 burst fx")
  const spBubbles = (sp.lineMessages[0] as { contents: { contents: unknown[] } }).contents.contents
  assert.doesNotMatch(JSON.stringify(spBubbles[2]), /關節面/, "Spine STEP 3 must not mention 關節面")
  assert.match(JSON.stringify(spBubbles[2]), /中柱|椎管/)

  // 2. AO/OTA systems present across major fracture playbooks
  for (const [id, code] of [
    ["acetabulum-fracture", "AO/OTA 62"],
    ["pelvic-ring", "AO/OTA 61"],
    ["femoral-neck", "AO/OTA 31B"],
    ["tibial-plateau", "AO/OTA 41"],
    ["ankle-fracture", "AO/OTA 44"],
    ["pilon-calcaneus", "AO/OTA 82"],
    ["talus-fracture", "AO/OTA 81"],
    ["clavicle-ac-joint", "AO/OTA 15"],
  ]) {
    const ui = getClassificationUIForPlaybook(id)
    assert.ok(ui.groups.some((g) => g.system.includes(code)), `${id} must expose ${code}`)
  }

  // 3. Trauma Team standalone returns ATLS & DCO checklist
  clearSession("test-s9-trauma")
  const tt = handleUserText("test-s9-trauma", "Trauma team 30y M 高速車禍")
  assert.equal(tt.parsed?.isTraumaTeam, true)
  assert.match(JSON.stringify(tt.lineMessages[0]), /Trauma Team.*ATLS.*DCO/)

  // 4. Multi-fracture detects ALL fractures and combines them into single-paragraph VS report
  clearSession("test-s9-poly")
  const poly = handleUserText("test-s9-poly", "Trauma team 32y M 車禍 pelvic fx + left femoral shaft fx + right distal radius fx")
  assert.ok(poly.parsed?.matchedPlaybookIds.includes("pelvic-ring"))
  assert.ok(poly.parsed?.matchedPlaybookIds.includes("femoral-shaft"))
  assert.ok(poly.parsed?.matchedPlaybookIds.includes("distal-radius"))
  const polyRep = handlePostback("test-s9-poly", "action=report&id=pelvic-ring")
  assert.match(polyRep.report!.vsReportText, /多重骨折/)
  assert.doesNotMatch(polyRep.report!.vsReportText, /\n/)

  // 5. Septic knee MUST NOT show Median nerve; MUST ask Implant (多久以前/哪裡/誰開) & Inflammatory vs Non-inflammatory
  clearSession("test-s9-sk")
  const sk = handleUserText("test-s9-sk", "68y F septic knee 右膝紅腫熱痛")
  const skJson = JSON.stringify(sk.lineMessages[0])
  assert.doesNotMatch(skJson, /Median nerve/i, "Septic knee must NOT show Median nerve")
  assert.match(skJson, /浮髕徵|關節微動劇痛|抽吸/)
  assert.match(skJson, /Implant.*多久以前.*哪.*醫師/)
  assert.match(skJson, /Non-inflammatory.*Inflammatory/)

  // 6. Adult 6P & Pediatric 3A compartment syndrome
  clearSession("test-s9-peds")
  const peds = handleUserText("test-s9-peds", "7y M 跌倒 left supracondylar fx")
  assert.match(JSON.stringify(peds.lineMessages[0]), /小兒 3A.*Anxiety.*Agitation.*Analgesic/)

  clearSession("test-s9-adult-6p")
  const adult = handleUserText("test-s9-adult-6p", "35y M 車禍 right tibia shaft fx")
  assert.match(JSON.stringify(adult.lineMessages[0]), /成人 6P.*Pain.*Paresthesia.*Pulselessness/)

  // 7. All 34 playbooks have 2-step AO/OTA interactive wizard + Acetabulum has Iliopectineal, Ilioischial & CT Obturator line checks
  const { ALL_PLAYBOOKS, AO_WIZARD_BY_PLAYBOOK, getAoWizardForPlaybook } = await import("../data/index.js")
  for (const pb of ALL_PLAYBOOKS) {
    assert.ok(AO_WIZARD_BY_PLAYBOOK[pb.id], `Missing AO wizard for ${pb.id}`)
    const wiz = getAoWizardForPlaybook(pb.id)
    assert.ok(wiz.branches.length >= 1 && wiz.branches[0].subOptions.length >= 2, `${pb.id} wizard needs 2-step options`)
    assert.ok(wiz.refGalleries.length >= 1, `${pb.id} wizard needs external reference gallery link`)
  }
  const aceWiz = getAoWizardForPlaybook("acetabulum-fracture")
  const aceLineIds = (aceWiz.lineChecks || []).map((x) => x.id)
  assert.ok(aceLineIds.includes("iliopectineal"))
  assert.ok(aceLineIds.includes("ilioischial"))
  assert.ok(aceLineIds.includes("ct_obturator"))
})

test("Scenario 10: Per-injury Left/Right detection never swaps Right for Left in polytrauma and never assigns Left/Right to Spine", () => {
  // Exact user-reported case
  const uid1 = "test-s10-ace-l3-hum"
  clearSession(uid1)
  const res1 = handleUserText(
    uid1,
    "trauma team.30y 男性挖土機上跌落後 Right acetabulum fx with L3 compression fx and left humerus shaft fx.",
  )
  assert.equal(res1.parsed?.isTraumaTeam, true)
  assert.equal(res1.parsed?.primaryPlaybookId, "acetabulum-fracture")
  assert.ok(res1.parsed?.matchedPlaybookIds.includes("acetabulum-fracture"))
  assert.ok(res1.parsed?.matchedPlaybookIds.includes("thoracolumbar-fx"))
  assert.ok(res1.parsed?.matchedPlaybookIds.includes("humeral-shaft"))
  assert.equal(res1.parsed?.playbookSides?.["acetabulum-fracture"], "Right")
  assert.equal(res1.parsed?.playbookSides?.["thoracolumbar-fx"], undefined)
  assert.equal(res1.parsed?.playbookSides?.["humeral-shaft"], "Left")
  assert.equal(res1.parsed?.side, "Right")

  const rep1 = handlePostback(uid1, "action=report&id=acetabulum-fracture")
  const txt1 = rep1.report!.vsReportText
  assert.match(txt1, /Rt\.\s*acetabulum/i)
  assert.match(txt1, /Lt\.\s*humeral shaft/i)
  assert.doesNotMatch(txt1, /Lt\.[^+]*acetabulum/i)
  assert.doesNotMatch(txt1, /(?:Lt\.|Rt\.|Left|Right)\s+thoracolumbar/i)

  // Reverse order: Left first, Right second
  const uid2 = "test-s10-rev"
  clearSession(uid2)
  const res2 = handleUserText(uid2, "62y F 車禍 Left femur neck fx and right distal radius fx")
  assert.equal(res2.parsed?.playbookSides?.["femoral-neck"], "Left")
  assert.equal(res2.parsed?.playbookSides?.["distal-radius"], "Right")
  assert.equal(res2.parsed?.side, "Left")

  // Abbreviations Rt. / Lt. (with period!) + L1 burst
  const uid3 = "test-s10-abbr"
  clearSession(uid3)
  const res3 = handleUserText(uid3, "45y M 高處墜落 Rt. acetabulum fx + L1 burst fx + Lt. femoral shaft fx")
  assert.equal(res3.parsed?.playbookSides?.["acetabulum-fracture"], "Right")
  assert.equal(res3.parsed?.playbookSides?.["thoracolumbar-fx"], undefined)
  assert.equal(res3.parsed?.playbookSides?.["femoral-shaft"], "Left")
  assert.equal(res3.parsed?.side, "Right")

  // Mixed English + Chinese with secondary complaint
  const uid4 = "test-s10-zh"
  clearSession(uid4)
  const res4 = handleUserText(uid4, "35y M 車禍 Right tibia shaft fx，左腕也痛")
  assert.equal(res4.parsed?.primaryPlaybookId, "tibia-fibula-shaft")
  assert.equal(res4.parsed?.side, "Right")
})

test("Scenario 11: Natural resident-to-VS report for Rt. calcaneus open fx (跳樓, NPO 1200) and zero /diagnosis AO 404 URLs", async () => {
  const uid = "test-s11-calc"
  clearSession(uid)
  const res = handleUserText(uid, "25y男性無慢性病，跳樓 Rt. calcaneus open fx，NV intact，NPO 1200")
  assert.equal(res.playbook?.id, "pilon-calcaneus")
  assert.equal(res.parsed?.age, 25)
  assert.equal(res.parsed?.sex, "M")
  assert.equal(res.parsed?.side, "Right")
  assert.equal(res.parsed?.isOpen, true)
  assert.equal(res.parsed?.mechanism, "跳樓")

  const rep = handlePostback(uid, "action=report&id=pilon-calcaneus")
  const txt = rep.report!.vsReportText
  assert.match(txt, /^25y男性，無慢性病或用藥史，因跳樓造成 Rt\. calcaneus open fx/)
  assert.doesNotMatch(txt, /tibial pilon/i, "Calcaneus query should print calcaneus, not pilon")
  assert.doesNotMatch(txt, /【異常優先】|\[性別待補\]|1h 內 IV Abx/)
  assert.match(txt, /NPO 12:00/)
  assert.ok(rep.report!.residentCoachingNotes.some((n) => /IV Abx/.test(n)), "Abx reminder stays in resident coaching notes")

  // Zero /diagnosis or broken calcaneus/clavicle/hand-metacarpals AO URLs
  const { AO_WIZARD_BY_PLAYBOOK } = await import("../data/index.js")
  for (const pb of ALL_PLAYBOOKS) {
    assert.doesNotMatch(pb.references.aoSurgeryRef, /\/diagnosis$|\/calcaneus$|\/clavicle$|\/hand-metacarpals$|basic-technique\/infection/)
    const wiz = AO_WIZARD_BY_PLAYBOOK[pb.id]
    for (const g of wiz?.refGalleries || []) {
      assert.doesNotMatch(g.url, /\/diagnosis$|\/calcaneus$|\/clavicle$|\/hand$|upper-cervical/)
    }
  }
})

test("Scenario 12: Every AO wizard branch has inline anatomical SVG thumbnail, and bedside PE is site-specific with clinical rationale", async () => {
  const { AO_WIZARD_BY_PLAYBOOK } = await import("../data/index.js")
  const { getAoBranchThumbSvg } = await import("../services/aoThumbGenerator.js")
  const { getBedsidePeForPlaybook } = await import("../data/nerveExams.js")

  // Every AO wizard branch across all 34 playbooks has a crisp inline SVG thumbnail
  for (const pb of ALL_PLAYBOOKS) {
    const wiz = AO_WIZARD_BY_PLAYBOOK[pb.id]
    for (const br of wiz?.branches || []) {
      const svg = getAoBranchThumbSvg(pb.id, br.id)
      assert.match(svg, /^<svg[^>]*viewBox="0 0 68 68"/, `Missing SVG thumb for ${pb.id}:${br.id}`)
    }
  }

  // Femoral neck should NOT force Sciatic/Tibial survey or Wrinkle sign; should show Log Roll Test
  const fnfPe = getBedsidePeForPlaybook("femoral-neck")
  assert.equal(fnfPe.highRiskNerves.length, 0)
  assert.equal(fnfPe.showWrinkleSign, false)
  assert.ok(fnfPe.specialTests.some((t) => /Log Roll/i.test(t.name)))

  // Humeral shaft MUST explain WHY Radial nerve is tested (Spiral groove / wrist drop)
  const humPe = getBedsidePeForPlaybook("humeral-shaft")
  assert.ok(humPe.highRiskNerves.some((n) => /Radial nerve/i.test(n.nerve) && /Spiral groove/i.test(n.why)))

  // Pilon/Calcaneus MUST show Wrinkle sign & Tongue-type skin blanching test
  const calcPe = getBedsidePeForPlaybook("pilon-calcaneus")
  assert.equal(calcPe.showWrinkleSign, true)
  assert.ok(calcPe.specialTests.some((t) => /Tongue-type/i.test(t.name)))
})

test("Scenario 13: Pediatric auto-detection (5y distal radius never shows Adult), Salter-Harris SVGs, Treatment/Splint guides, and Laceration Tendon check", async () => {
  const { SALTER_HARRIS_CARDS, getPediatricOverlay } = await import("../data/pediatricOverlay.js")
  const { SPLINT_GUIDES, TREATMENT_INDICATIONS_BY_PLAYBOOK } = await import("../data/treatmentAndSplints.js")

  // 1. "5y distal radius fx" MUST switch to Pediatric mode (never Adult Distal Radius)
  clearSession("test-peds-dr")
  const pedsRes = handleUserText("test-peds-dr", "5y distal radius fx")
  assert.equal(pedsRes.playbook?.id, "distal-radius")
  assert.equal(pedsRes.parsed?.isPediatric, true)
  const pedsFlexStr = JSON.stringify(pedsRes.lineMessages[0])
  assert.match(pedsFlexStr, /Pediatric Distal Radius/i)
  assert.doesNotMatch(pedsFlexStr, /Adult Distal Radius/i)
  assert.match(pedsFlexStr, /Salter-Harris|Torus/)

  // 2. Special pediatric fractures route cleanly
  for (const [q, expectedId] of [
    ["6y M lateral condyle fx", "pediatric-supracondylar"],
    ["13y M Tillaux fx", "ankle-fracture"],
    ["8y buckle fx wrist", "distal-radius"],
    ["2y Toddler's fx", "tibia-fibula-shaft"],
    ["7y Seymour fx", "hand-metacarpal-phalanx"],
  ]) {
    clearSession(`test-peds-${q}`)
    const r = handleUserText(`test-peds-${q}`, q)
    assert.equal(r.playbook?.id, expectedId, `${q} should route to ${expectedId}`)
    assert.equal(r.parsed?.isPediatric, true, `${q} must set isPediatric`)
  }

  // 3. Salter-Harris I-V all have inline SVGs & every playbook has treatment indications + valid splint guide
  assert.equal(SALTER_HARRIS_CARDS.length, 5)
  for (const c of SALTER_HARRIS_CARDS) {
    assert.match(c.thumbSvg, /^<svg[^>]*viewBox="0 0 68 68"/)
  }
  for (const pb of ALL_PLAYBOOKS) {
    const tx = TREATMENT_INDICATIONS_BY_PLAYBOOK[pb.id]
    assert.ok(tx, `Missing treatment indications for ${pb.id}`)
    assert.ok(SPLINT_GUIDES[tx.splintId], `Invalid splintId ${tx.splintId} for ${pb.id}`)
    const ov = getPediatricOverlay(pb.id, pb.titleEn, pb.titleZh, pb.reportTemplate.defaultDxEn)
    assert.ok(ov.titleEn.startsWith("Pediatric"))
  }

  // 4. Laceration queries route to tendon-laceration & flag isLaceration
  clearSession("test-lac-1")
  const lac = handleUserText("test-lac-1", "30y M 玻璃割傷右手指")
  assert.equal(lac.playbook?.id, "tendon-laceration")
  assert.equal(lac.parsed?.isLaceration, true)
  const lacRep = handlePostback("test-lac-1", "action=report&id=tendon-laceration")
  assert.ok(lacRep.report!.residentCoachingNotes.some((n) => /FDP\/FDS/i.test(n)))
})

test("Scenario 14: v8.0 Pediatric contralateral X-ray, AO/OTA 2018 plates, Pelvic WSES & Acetabulum Ly/Stover algorithms, Hand Verdan Zones, and 統整.pdf pearls", async () => {
  const fs = await import("fs")
  const path = await import("path")
  const { getPediatricOverlay } = await import("../data/pediatricOverlay.js")
  const { HAND_FLEXOR_ZONES, HAND_EXTENSOR_ZONES } = await import("../data/playbooks/tendonLaceration.js")
  const { AO_WIZARD_BY_PLAYBOOK } = await import("../data/index.js")
  const { getBedsidePeForPlaybook } = await import("../data/nerveExams.js")

  // 1. Pediatric contralateral normal X-ray comparison reminder
  for (const pb of ALL_PLAYBOOKS) {
    const ov = getPediatricOverlay(pb.id, pb.titleEn, pb.titleZh, pb.reportTemplate.defaultDxEn)
    assert.ok(ov.keyImagingTips.some((t) => /對側|健側/.test(t)), `Missing contralateral X-ray tip for ${pb.id}`)
  }
  clearSession("test-v8-peds")
  const pedsRes = handleUserText("test-v8-peds", "6y M distal radius fx")
  assert.match(JSON.stringify(pedsRes.lineMessages[0]), /對側正常 X-ray/)
  const pedsRep = handlePostback("test-v8-peds", "action=report&id=distal-radius")
  assert.ok(pedsRep.report!.residentCoachingNotes.some((n) => /對側正常 X-ray/.test(n)))

  // 2. Official AO/OTA 2018 manifest & WebP assets + Pelvic/Acetabulum algorithm images exist
  const dir = path.resolve(process.cwd(), "assets/aoota2018")
  const manifest = JSON.parse(fs.readFileSync(path.join(dir, "manifest.json"), "utf-8"))
  assert.ok(Object.keys(manifest.playbooks).length >= 30)
  assert.equal(Object.keys(manifest.pccfIcons).length, 8)
  for (const arr of Object.values(manifest.playbooks) as Array<Array<{ file: string }>>) {
    for (const item of arr) assert.ok(fs.existsSync(path.join(dir, item.file)), `Missing plate ${item.file}`)
  }
  assert.equal(manifest.playbooks["acetabulum-fracture"][0].file, "algo_acetabulum_letournel.webp")
  assert.equal(manifest.playbooks["pelvic-ring"][0].file, "algo_pelvic_wses.webp")

  // 3. Ly/Stover Acetabulum & WSES Pelvic line checks
  const aceIds = (AO_WIZARD_BY_PLAYBOOK["acetabulum-fracture"].lineChecks || []).map((c) => c.id)
  assert.ok(aceIds.includes("ilium") && aceIds.includes("spur") && aceIds.includes("ct_obturator"))
  const pelIds = (AO_WIZARD_BY_PLAYBOOK["pelvic-ring"].lineChecks || []).map((c) => c.id)
  assert.ok(pelIds.includes("hemo_unstable") && pelIds.includes("laparotomy_flag") && pelIds.includes("ct_blush"))

  // 4. Hand Verdan Flexor Zones (I-V + Thumb) & Extensor Zones (I-VIII)
  assert.equal(HAND_FLEXOR_ZONES.length, 6)
  assert.equal(HAND_EXTENSOR_ZONES.length, 8)
  assert.ok(HAND_FLEXOR_ZONES.some((z) => /Zone II/.test(z.zone) && /FDS.*FDP/.test(z.tendons)))
  assert.ok(HAND_EXTENSOR_ZONES.some((z) => /Zone III/.test(z.zone) && /Central slip/.test(z.tendons)))

  // 5. 統整.pdf pearls integrated
  assert.ok(getBedsidePeForPlaybook("patella-extensor").specialTests.some((t) => /Bipartite/i.test(t.name)))
  assert.ok(getBedsidePeForPlaybook("ankle-fracture").specialTests.some((t) => /Syndesmosis/i.test(t.name)))
  assert.ok(getBedsidePeForPlaybook("carpal-perilunate").specialTests.some((t) => /FCR/.test(t.name)))
  assert.ok(getBedsidePeForPlaybook("hand-metacarpal-phalanx").specialTests.some((t) => /Stener/i.test(t.name)))

  // 6. Broad symptom & unspecified long-bone segment queries trigger triage (never blindly jump to shaft)
  for (const q of ["25y Female 車禍後 右手腫痛", "25y Female 車禍 右手痛", "70y Male 跌倒後 左髖腫痛", "39y Male 打球扭到 left knee tibia fx", "40y M 自摔 left femur fx"]) {
    clearSession(`test-broad-${q}`)
    const r = handleUserText(`test-broad-${q}`, q)
    assert.equal(r.playbook, undefined, `${q} should not jump to single playbook`)
    assert.match(JSON.stringify(r.lineMessages), /鑑別|節段|近端/, `${q} should ask segment/differential`)
  }
})





