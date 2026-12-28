import { ConsultSession, ParsedConsultInput } from "../types.js"

const SESSION_TTL_MS = 2 * 60 * 60 * 1000 // 2 hours auto-expiry; never persisted to disk (zero PHI retention)
const sessions = new Map<string, ConsultSession>()

function purgeExpired() {
  const now = Date.now()
  for (const [k, s] of sessions.entries()) {
    if (now - s.updatedAt > SESSION_TTL_MS) {
      sessions.delete(k)
    }
  }
}

export function getSession(userId: string): ConsultSession | undefined {
  purgeExpired()
  const s = sessions.get(userId)
  if (!s) return undefined
  if (Date.now() - s.updatedAt > SESSION_TTL_MS) {
    sessions.delete(userId)
    return undefined
  }
  return s
}

export function clearSession(userId: string): void {
  sessions.delete(userId)
}

export function upsertSessionFromParsed(
  userId: string,
  parsed: ParsedConsultInput,
  forceNew = false,
): ConsultSession | undefined {
  purgeExpired()
  const existing = forceNew ? undefined : sessions.get(userId)
  const playbookId = parsed.primaryPlaybookId || existing?.playbookId
  if (!playbookId) return undefined

  const switchingPlaybook = existing && parsed.primaryPlaybookId && existing.playbookId !== parsed.primaryPlaybookId

  const base: ConsultSession =
    !existing || switchingPlaybook
      ? {
          userId,
          updatedAt: Date.now(),
          playbookId,
          peFindings: [],
          secondaryRegionIds: [],
          secondaryNotes: [],
          chronicConditions: [],
          anticoagulants: [],
          rawHistory: [],
        }
      : { ...existing, updatedAt: Date.now() }

  if (parsed.age !== undefined) base.age = parsed.age
  if (parsed.sex) base.sex = parsed.sex
  if (parsed.side) base.side = parsed.side
  if (parsed.isOpen !== undefined) base.isOpen = parsed.isOpen
  if (parsed.isPediatric) base.isPediatric = true
  if (parsed.isLaceration) base.isLaceration = true
  if (parsed.isTraumaTeam) base.isTraumaTeam = true
  if (parsed.hasImplantMention) base.hasImplant = true
  if (parsed.matchedPlaybookIds.length > 1) {
    base.additionalPlaybookIds = parsed.matchedPlaybookIds.slice(1)
  }
  if (parsed.playbookSides) {
    base.playbookSides = { ...(base.playbookSides || {}), ...parsed.playbookSides }
  }
  if (parsed.mechanism) base.mechanism = parsed.mechanism
  if (parsed.classificationMention) base.classification = parsed.classificationMention
  if (parsed.npoSince) base.npoSince = parsed.npoSince
  if (parsed.preInjuryStatus) base.preInjuryStatus = parsed.preInjuryStatus

  base.peFindings = Array.from(new Set([...base.peFindings, ...parsed.peNotes]))
  base.secondaryRegionIds = Array.from(
    new Set([...base.secondaryRegionIds, ...parsed.secondaryRegionIds]),
  )
  base.chronicConditions = Array.from(
    new Set([...base.chronicConditions, ...parsed.chronicConditions]),
  )
  base.anticoagulants = Array.from(
    new Set([...base.anticoagulants, ...parsed.anticoagulants]),
  )
  if (/沒吃抗凝血|無抗凝血|no\s*anticoag/i.test(parsed.rawText)) {
    base.anticoagulants = ["無服用抗凝血／抗血小板藥物"]
  }
  base.rawHistory = [...base.rawHistory.slice(-5), parsed.rawText]

  sessions.set(userId, base)
  return base
}

export function updateSessionManual(
  userId: string,
  patch: Partial<ConsultSession> & { playbookId: string },
): ConsultSession {
  purgeExpired()
  const existing = sessions.get(userId)
  const merged: ConsultSession = {
    userId,
    updatedAt: Date.now(),
    playbookId: patch.playbookId,
    age: patch.age ?? existing?.age,
    sex: patch.sex ?? existing?.sex,
    side: patch.side ?? existing?.side,
    isOpen: patch.isOpen ?? existing?.isOpen,
    mechanism: patch.mechanism ?? existing?.mechanism,
    classification: patch.classification ?? existing?.classification,
    imagingSummary: patch.imagingSummary ?? existing?.imagingSummary,
    peFindings: patch.peFindings ?? existing?.peFindings ?? [],
    secondaryRegionIds: patch.secondaryRegionIds ?? existing?.secondaryRegionIds ?? [],
    secondaryNotes: patch.secondaryNotes ?? existing?.secondaryNotes ?? [],
    chronicConditions: patch.chronicConditions ?? existing?.chronicConditions ?? [],
    anticoagulants: patch.anticoagulants ?? existing?.anticoagulants ?? [],
    echoStatus: patch.echoStatus ?? existing?.echoStatus,
    preInjuryStatus: patch.preInjuryStatus ?? existing?.preInjuryStatus,
    npoSince: patch.npoSince ?? existing?.npoSince,
    erManagement: patch.erManagement ?? existing?.erManagement,
    rawHistory: existing?.rawHistory ?? [],
  }
  sessions.set(userId, merged)
  return merged
}
