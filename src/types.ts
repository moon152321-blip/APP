export type ConsultDomain =
  | "lower_extremity"
  | "upper_peds"
  | "spine"
  | "infection"
  | "dislocation"

export interface YouTubeResource {
  title: string
  purpose: string
  url: string
}

export interface ClassificationItem {
  system: string
  summary: string
  decisionCutoff: string
}

export interface AlgorithmNode {
  id: string
  label: string
  sublabel?: string
  tone?: "primary" | "warn" | "danger" | "ok" | "neutral"
}

export interface AlgorithmBranch {
  condition: string
  action: string
  fixationOrPlan: string
  tone?: "primary" | "warn" | "danger" | "ok"
}

export interface VisualDiagramSpec {
  diagramKind:
    | "proximal_femur"
    | "intertrochanteric"
    | "subtrochanteric"
    | "femoral_shaft"
    | "periprosthetic"
    | "distal_femur"
    | "patella"
    | "tibial_plateau"
    | "tibia_shaft"
    | "ankle"
    | "pilon_calcaneus"
    | "talus"
    | "midfoot_forefoot"
    | "acetabulum"
    | "pelvic_ring"
    | "clavicle"
    | "scapula"
    | "distal_radius"
    | "proximal_humerus"
    | "humeral_shaft"
    | "distal_humerus"
    | "radial_head_olecranon"
    | "forearm_shaft"
    | "carpal_perilunate"
    | "hand_phalanx"
    | "pediatric_supracondylar"
    | "cervical_spine"
    | "thoracolumbar_spine"
    | "hip_infection"
    | "msk_infection"
    | "hip_dislocation"
    | "shoulder_dislocation"
    | "elbow_dislocation"
    | "knee_dislocation"
  headerTag: string
  aoCode: string
  anatomicalCallouts: string[]
  entryStep: string
  imagingCheck: string
  branches: AlgorithmBranch[]
  redFlagBanner: string
}

export interface ReferenceLinks {
  orthoNoteLabel: string
  orthoNoteSlug: string
  aoSurgeryRef: string
  orthobullets: string
  radiopaedia: string
}

export interface ConsultPlaybook {
  id: string
  domain: ConsultDomain
  domainLabel: string
  titleZh: string
  titleEn: string
  shortLabel: string
  aliases: string[]
  urgency: "emergent" | "urgent" | "standard"
  urgencyNote: string
  adjacentJoints: string[]
  mustNotMiss: string[]
  imaging: {
    standardViews: string[]
    specialViews: string[]
    keyFeatures: string[]
    ctOrMriCriteria: string[]
  }
  physicalExam: {
    inspectionAndDeformity: string[]
    neurovascular: string[]
    softTissueRedFlags: string[]
    specialTests: string[]
    youtubeLinks: YouTubeResource[]
  }
  classifications: ClassificationItem[]
  ageOrContextPearls: {
    elderly?: string
    youngOrHighEnergy?: string
    pediatric?: string
    general?: string
  }
  medicalAndEchoNote: string
  visualAlgorithm: VisualDiagramSpec
  references: ReferenceLinks
  reportTemplate: {
    defaultDxEn: string
    classificationOptions: string[]
    defaultPeLines: string[]
    extraPromptHints: string[]
  }
}

export interface SecondaryRegionGuide {
  id: string
  labelZh: string
  labelEn: string
  keywords: string[]
  commonMissedDx: string[]
  xrayViews: string[]
  keyPeAndNerve: string[]
  youtube: YouTubeResource
}

export interface EchoEvaluationResult {
  needsEchoAttention: boolean
  triggeredReasons: string[]
  medsFlagged: string[]
  guidelineAdvice: string[]
}

export interface ParsedConsultInput {
  rawText: string
  age?: number
  sex?: "M" | "F"
  side?: "Left" | "Right" | "Bilateral"
  isOpen?: boolean
  isPediatric?: boolean
  isLaceration?: boolean
  isTraumaTeam?: boolean
  hasImplantMention?: boolean
  primaryPlaybookId?: string
  matchedPlaybookIds: string[]
  playbookSides?: Record<string, "Left" | "Right" | "Bilateral">
  candidatePlaybookIds: string[]
  secondaryRegionIds: string[]
  mechanism?: string
  classificationMention?: string
  peNotes: string[]
  npoSince?: string
  chronicConditions: string[]
  anticoagulants: string[]
  preInjuryStatus?: string
  echoEval: EchoEvaluationResult
}

export interface ConsultSession {
  userId: string
  updatedAt: number
  playbookId: string
  isPediatric?: boolean
  isLaceration?: boolean
  isTraumaTeam?: boolean
  additionalPlaybookIds?: string[]
  playbookSides?: Record<string, "Left" | "Right" | "Bilateral">
  hasImplant?: boolean
  implantInfo?: string
  age?: number
  sex?: "M" | "F"
  side?: "Left" | "Right" | "Bilateral"
  isOpen?: boolean
  mechanism?: string
  classification?: string
  imagingSummary?: string
  peFindings: string[]
  secondaryRegionIds: string[]
  secondaryNotes: string[]
  chronicConditions: string[]
  anticoagulants: string[]
  echoStatus?: string
  preInjuryStatus?: string
  npoSince?: string
  erManagement?: string
  rawHistory: string[]
}

export interface GeneratedReport {
  vsReportText: string
  residentCoachingNotes: string[]
  missingFields: string[]
}
