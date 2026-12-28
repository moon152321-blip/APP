export interface ClassificationGroup {
  system: string
  grades: string[]
}

export interface ScoreCriterion {
  label: string
  options: { label: string; pts: number }[]
}

export interface ClassificationScoreSpec {
  name: string
  criteria: ScoreCriterion[]
  thresholds: string
}

export interface PlaybookClassificationUI {
  groups: ClassificationGroup[]
  scorer?: ClassificationScoreSpec
}

const SLIC_SCORER: ClassificationScoreSpec = {
  name: "SLIC (C3–C7)",
  criteria: [
    {
      label: "Morphology",
      options: [
        { label: "無異常 (0)", pts: 0 },
        { label: "Compression (1)", pts: 1 },
        { label: "Burst (2)", pts: 2 },
        { label: "Distraction (3)", pts: 3 },
        { label: "Rotation/Trans (4)", pts: 4 },
      ],
    },
    {
      label: "DLC 韌帶",
      options: [
        { label: "完整 (0)", pts: 0 },
        { label: "不確定 (1)", pts: 1 },
        { label: "斷裂 (2)", pts: 2 },
      ],
    },
    {
      label: "Neurology",
      options: [
        { label: "正常 (0)", pts: 0 },
        { label: "Root (1)", pts: 1 },
        { label: "Complete SCI (2)", pts: 2 },
        { label: "Incomplete SCI (3)", pts: 3 },
        { label: "持續壓迫 (+1)", pts: 4 },
      ],
    },
  ],
  thresholds: "≤3 保守｜4 灰區｜≥5 手術",
}

const TLICS_SCORER: ClassificationScoreSpec = {
  name: "TLICS (T1–L5)",
  criteria: [
    {
      label: "Morphology",
      options: [
        { label: "Compression (1)", pts: 1 },
        { label: "Burst (2)", pts: 2 },
        { label: "Trans/Rot (3)", pts: 3 },
        { label: "Distraction (4)", pts: 4 },
      ],
    },
    {
      label: "PLC 後韌帶",
      options: [
        { label: "完整 (0)", pts: 0 },
        { label: "不確定 (2)", pts: 2 },
        { label: "斷裂 (3)", pts: 3 },
      ],
    },
    {
      label: "Neurology",
      options: [
        { label: "正常 (0)", pts: 0 },
        { label: "Root (2)", pts: 2 },
        { label: "Complete SCI (2)", pts: 2 },
        { label: "Incomp/Cauda (3)", pts: 3 },
      ],
    },
  ],
  thresholds: "≤3 保守｜4 灰區｜≥5 手術",
}

export const CLASSIFICATION_GRADES_BY_PLAYBOOK: Record<string, PlaybookClassificationUI> = {
  "acetabulum-fracture": {
    groups: [
      {
        system: "AO/OTA 62",
        grades: [
          "AO 62A1 (Post wall)",
          "AO 62A2 (Post col)",
          "AO 62A3 (Ant wall/col)",
          "AO 62B1 (Transverse ± PW)",
          "AO 62B2 (T-type)",
          "AO 62B3 (Ant col–Post hemi / Gull)",
          "AO 62C (Both-column / Spur)",
        ],
      },
      {
        system: "Letournel 細項",
        grades: ["Posterior wall", "Post col + Post wall", "Transverse + Post wall", "Both-column"],
      },
    ],
  },
  "pelvic-ring": {
    groups: [
      {
        system: "AO/OTA 61",
        grades: [
          "AO 61A (後環完整/穩)",
          "AO 61B1 (Open-book / APC2)",
          "AO 61B2 (Lat comp / LC1-2)",
          "AO 61B3 (雙側部分不穩)",
          "AO 61C1 (單側垂直不穩)",
          "AO 61C2/C3 (雙側完全不穩)",
        ],
      },
      {
        system: "Young-Burgess / FFP",
        grades: ["LC1", "LC2", "LC3", "APC1", "APC2 (>2.5cm)", "APC3", "VS", "FFP I–II", "FFP III–IV"],
      },
    ],
  },
  "femoral-neck": {
    groups: [
      {
        system: "AO/OTA 31B",
        grades: [
          "AO 31B1 (Subcapital)",
          "AO 31B2 (Transcervical)",
          "AO 31B3 (Basicervical)",
        ],
      },
      {
        system: "Garden / Pauwels",
        grades: [
          "Garden I (valgus)",
          "Garden II (tilt <20°)",
          "Garden II (post tilt ≥20°)",
          "Garden III",
          "Garden IV",
          "Pauwels III (>50°)",
        ],
      },
    ],
  },
  intertrochanteric: {
    groups: [
      {
        system: "AO/OTA 31A",
        grades: [
          "AO 31A1 (Stable, LW >20.5mm)",
          "AO 31A2 (Unstable, LW ≤20.5mm)",
          "AO 31A3 (Reverse obliquity)",
          "+ Subtroch extension",
        ],
      },
    ],
  },
  "subtrochanteric-femur": {
    groups: [
      {
        system: "AO/OTA 32(subtroch) & AFF",
        grades: [
          "AO 32A (Simple)",
          "AO 32B (Wedge)",
          "AO 32C (Multifragmentary)",
          "Complete AFF",
          "Incomplete AFF (Black line)",
          "Pathologic",
        ],
      },
    ],
  },
  "femoral-shaft": {
    groups: [
      {
        system: "AO/OTA 32",
        grades: ["AO 32A (Simple)", "AO 32B (Wedge)", "AO 32C (Multifragmentary)", "Atypical (AFF)"],
      },
      {
        system: "Winquist-Hansen",
        grades: ["Winquist I", "Winquist II", "Winquist III", "Winquist IV"],
      },
    ],
  },
  "periprosthetic-fracture": {
    groups: [
      {
        system: "AO/OTA UCS (Unified)",
        grades: [
          "UCS A (Apophyseal)",
          "UCS B1 (假體穩)",
          "UCS B2 (假體鬆/骨量足)",
          "UCS B3 (假體鬆/骨量差)",
          "UCS C (遠離假體)",
          "UCS D (Interprosthetic)",
        ],
      },
      {
        system: "Vancouver / Rorabeck",
        grades: ["Vancouver B1", "Vancouver B2", "Vancouver B3", "Vancouver C", "Rorabeck I", "Rorabeck II", "Rorabeck III"],
      },
    ],
  },
  "distal-femur": {
    groups: [
      {
        system: "AO/OTA 33",
        grades: [
          "AO 33A1/A2 (Extra-art simple)",
          "AO 33A3 (Extra-art comminuted)",
          "AO 33B1/B2 (Partial art)",
          "AO 33B3 (Hoffa coronal)",
          "AO 33C1/C2 (Complete art)",
          "AO 33C3 (Comminuted art)",
        ],
      },
    ],
  },
  "patella-extensor": {
    groups: [
      {
        system: "AO/OTA 34 & Extensor",
        grades: [
          "AO 34A (Extra-art avulsion)",
          "AO 34B (Partial art / Vertical)",
          "AO 34C1 (Transverse)",
          "AO 34C2/C3 (Comminuted / Stellate)",
          "Nondisplaced (<2mm)",
          "Quad tendon rupture",
          "Patellar tendon rupture",
        ],
      },
    ],
  },
  "tibial-plateau": {
    groups: [
      {
        system: "AO/OTA 41",
        grades: [
          "AO 41B1 (Pure split)",
          "AO 41B2 (Pure depression)",
          "AO 41B3 (Split-depression)",
          "AO 41C1/C2 (Bicondylar simple)",
          "AO 41C3 (Bicondylar comminuted)",
        ],
      },
      {
        system: "Schatzker / Luo 3-Col",
        grades: ["Schatzker I", "Schatzker II", "Schatzker III", "Schatzker IV (高危)", "Schatzker V", "Schatzker VI", "+ Posterior col"],
      },
    ],
  },
  "tibia-fibula-shaft": {
    groups: [
      {
        system: "AO/OTA 42",
        grades: ["AO 42A (Simple)", "AO 42B (Wedge)", "AO 42C (Multifragmentary)", "Distal 1/3 + Post mall", "AO 4F2 (Isolated fibula)"],
      },
      {
        system: "Gustilo Open",
        grades: ["Closed", "Gustilo I", "Gustilo II", "Gustilo IIIA", "Gustilo IIIB", "Gustilo IIIC"],
      },
    ],
  },
  "ankle-fracture": {
    groups: [
      {
        system: "AO/OTA 44 (Danis-Weber)",
        grades: [
          "AO 44A (Infrasyndesmotic / Weber A)",
          "AO 44B1 (Transsyndesmotic 穩)",
          "AO 44B2/B3 (Transsyndesmotic 不穩)",
          "AO 44C1/C2 (Suprasyndesmotic)",
          "AO 44C3 (Maisonneuve)",
        ],
      },
      {
        system: "Lauge-Hansen / Pattern",
        grades: ["SER II", "SER IV", "PER", "SAD", "PAB", "Bimalleolar", "Trimalleolar", "Fx-dislocation"],
      },
    ],
  },
  "pilon-calcaneus": {
    groups: [
      {
        system: "Pilon AO/OTA 43",
        grades: ["AO 43A (Extra-art)", "AO 43B (Partial art)", "AO 43C1/C2 (Complete art)", "AO 43C3 (Comminuted)"],
      },
      {
        system: "Calcaneus AO/OTA 82 & Sanders",
        grades: ["AO 82A (Extra-art)", "AO 82B (Tongue-type 皮膚危!)", "AO 82C (Intra-art)", "Sanders I", "Sanders II", "Sanders III", "Sanders IV"],
      },
    ],
  },
  "talus-fracture": {
    groups: [
      {
        system: "AO/OTA 81",
        grades: ["AO 81A (Process/Avulsion)", "AO 81B (Talar neck)", "AO 81C (Talar body)"],
      },
      {
        system: "Hawkins (Talar Neck)",
        grades: ["Hawkins I", "Hawkins II", "Hawkins III", "Hawkins IV", "Subtalar disloc"],
      },
    ],
  },
  "midfoot-forefoot": {
    groups: [
      {
        system: "AO/OTA 87 / 88 & Lisfranc",
        grades: [
          "Lisfranc Stable",
          "Lisfranc Unstable (>2mm)",
          "AO 87.5 Zone 1 (Avulsion)",
          "AO 87.5 Zone 2 (Jones)",
          "AO 87.5 Zone 3 (Stress)",
          "AO 87 (Central MT)",
          "AO 83/84 (Navicular/Cuboid)",
          "AO 88 (Toe phalanx)",
        ],
      },
    ],
  },
  "clavicle-ac-joint": {
    groups: [
      {
        system: "AO/OTA 15 (Clavicle)",
        grades: ["AO 15.1 (Medial)", "AO 15.2A (Midshaft simple)", "AO 15.2B (Midshaft wedge)", "AO 15.2C (Midshaft complex)", "AO 15.3 (Distal / Neer II)"],
      },
      {
        system: "AC Rockwood / SC",
        grades: ["Rockwood I–II", "Rockwood III", "Rockwood IV–VI", "SC Anterior", "SC Posterior"],
      },
    ],
  },
  "scapula-fracture": {
    groups: [
      {
        system: "AO/OTA 14 (Scapula)",
        grades: [
          "AO 14A (Acromion/Coracoid)",
          "AO 14B (Scapular body)",
          "AO 14F0 (Extra-art neck, GPA <22°)",
          "AO 14F1 (Glenoid rim / Ideberg Ia)",
          "AO 14F2 (Glenoid fossa / Ideberg II–VI)",
          "Floating shoulder",
        ],
      },
    ],
  },
  "proximal-humerus": {
    groups: [
      {
        system: "AO/OTA 11",
        grades: [
          "AO 11A1 (Tuberosity)",
          "AO 11A2/A3 (Surgical neck)",
          "AO 11B (Bifocal extra-art)",
          "AO 11C (Anatomic neck / Head-split)",
        ],
      },
      {
        system: "Neer Classification",
        grades: ["Neer 1-part", "Neer 2-part", "Neer 3-part", "Neer 4-part", "Fx-dislocation"],
      },
    ],
  },
  "humeral-shaft": {
    groups: [
      {
        system: "AO/OTA 12",
        grades: ["AO 12A (Simple)", "AO 12B (Wedge)", "AO 12C (Multifragmentary)", "Holstein-Lewis", "Pathologic"],
      },
    ],
  },
  "distal-humerus": {
    groups: [
      {
        system: "AO/OTA 13",
        grades: ["AO 13A (Extra-art)", "AO 13B1/B2 (Unicondylar)", "AO 13B3 (Capitellum)", "AO 13C1/C2 (Bicolumn)", "AO 13C3 (Comminuted)"],
      },
    ],
  },
  "pediatric-supracondylar": {
    groups: [
      {
        system: "Modified Gartland (AO Ped 13-M/3.1)",
        grades: [
          "Gartland I",
          "Gartland IIA",
          "Gartland IIB",
          "Gartland III (PM)",
          "Gartland III (PL)",
          "Gartland IV",
          "Flexion type",
        ],
      },
    ],
  },
  "radial-head-olecranon": {
    groups: [
      {
        system: "Radial Head AO 2R1 / Mason",
        grades: ["AO 2R1A (Neck)", "AO 2R1B / Mason I", "AO 2R1B / Mason II", "AO 2R1C / Mason III", "Mason IV (w/ disloc)", "Essex-Lopresti"],
      },
      {
        system: "Olecranon AO 2U1 / Mayo",
        grades: ["AO 2U1B / Mayo IA–IB", "AO 2U1B / Mayo IIA", "AO 2U1C / Mayo IIB", "Mayo III (Unstable)"],
      },
    ],
  },
  "forearm-shaft": {
    groups: [
      {
        system: "AO/OTA 2R2 / 2U2 & Disloc",
        grades: [
          "AO 2R2/2U2 A (Simple BBFA)",
          "AO 2R2/2U2 B/C (Complex BBFA)",
          "Monteggia Bado I",
          "Monteggia Bado II",
          "Monteggia Bado III/IV",
          "Galeazzi",
          "AO 2U2A (Nightstick)",
        ],
      },
    ],
  },
  "distal-radius": {
    groups: [
      {
        system: "AO/OTA 2R3",
        grades: [
          "AO 2R3A (Extra-art / Colles)",
          "AO 2R3B3 (Volar Barton)",
          "AO 2R3B1/B2 (Chauffeur / Dorsal Barton)",
          "AO 2R3C1/C2 (Complete art)",
          "AO 2R3C3 (Comminuted art)",
          "+ Ulnar styloid (2U3)",
        ],
      },
    ],
  },
  "carpal-perilunate": {
    groups: [
      {
        system: "Scaphoid AO/OTA 72",
        grades: ["AO 72A (Tubercle)", "AO 72B (Waist Nondisp)", "AO 72B (Waist Disp)", "AO 72C (Prox pole)", "Occult scaphoid"],
      },
      {
        system: "Perilunate (Mayfield)",
        grades: ["Mayfield I", "Mayfield II", "Mayfield III", "Mayfield IV (Lunate disloc)"],
      },
    ],
  },
  "hand-metacarpal-phalanx": {
    groups: [
      {
        system: "AO/OTA 77 (MC) / 78 (Phalanx)",
        grades: [
          "AO 77.5 (Boxer 5th MC neck)",
          "AO 77.1B (Bennett)",
          "AO 77.1C (Rolando)",
          "AO 77 (MC shaft)",
          "AO 78 (P1/P2 shaft)",
          "PIP Fx-disloc (<40%)",
          "PIP Fx-disloc (>40%)",
          "Mallet / Jersey",
          "Thumb UCL (Stener)",
        ],
      },
    ],
  },
  "cervical-spine-fx": {
    groups: [
      {
        system: "AO Spine Subaxial (C3–C7)",
        grades: ["AO A0–A2", "AO A3 (Incomp burst)", "AO A4 (Comp burst)", "AO B1/B2 (Post TB)", "AO B3 (Hyperext)", "AO C (Disloc)", "F1–F4 (Facet)"],
      },
      {
        system: "Upper C-Spine (C1–C2)",
        grades: ["C1 Jefferson (TAL intact)", "C1 Jefferson (TAL torn)", "C2 Odontoid I", "C2 Odontoid II", "C2 Odontoid III", "C2 Hangman", "Central cord"],
      },
    ],
    scorer: SLIC_SCORER,
  },
  "thoracolumbar-fx": {
    groups: [
      {
        system: "AO Spine Thoracolumbar",
        grades: [
          "AO A1 (Wedge VCF)",
          "AO A2 (Split)",
          "AO A3 (Incomp burst)",
          "AO A4 (Comp burst)",
          "AO B1 (Osseous Chance)",
          "AO B2 (PLC disruption)",
          "AO B3 (Hyperext)",
          "AO C (Translation/Disloc)",
        ],
      },
    ],
    scorer: TLICS_SCORER,
  },
  "hip-infection": {
    groups: [
      {
        system: "Native vs PJI (Implant)",
        grades: [
          "Native Septic Hip",
          "Pediatric (Kocher)",
          "Acute Post-op PJI (<4w)",
          "Acute Hematogenous PJI",
          "Chronic PJI (>4w)",
        ],
      },
    ],
  },
  "msk-infection": {
    groups: [
      {
        system: "感染分流（Native vs PJI）",
        grades: [
          "Native Septic Knee",
          "TKA PJI (Acute <4w)",
          "TKA PJI (Chronic >4w)",
          "Inflammatory / Crystal (Gout/CPPD)",
          "Necrotizing Fasciitis",
          "Hand Kanavel / Fight bite",
          "Spine Infection / SEA",
          "Infected Nonunion / FRI",
        ],
      },
    ],
  },
  "hip-dislocation": {
    groups: [
      {
        system: "Native / Pipkin / THA",
        grades: [
          "Posterior (Simple)",
          "Anterior",
          "Pipkin I",
          "Pipkin II",
          "Pipkin III",
          "Pipkin IV",
          "THA Dislocation",
        ],
      },
    ],
  },
  "shoulder-dislocation": {
    groups: [
      {
        system: "Direction / Associated",
        grades: [
          "Anterior (First-time)",
          "Anterior (Recurrent)",
          "Posterior",
          "Inferior (Luxatio erecta)",
          "+ Greater tuberosity fx",
          "Fx-dislocation",
        ],
      },
    ],
  },
  "elbow-dislocation": {
    groups: [
      {
        system: "Simple / Complex",
        grades: [
          "Simple (Stable)",
          "Simple (Unstable >30°)",
          "Terrible Triad",
          "PM Varus Rotatory",
          "Trans-olecranon / Monteggia",
        ],
      },
    ],
  },
  "knee-dislocation": {
    groups: [
      {
        system: "Schenck KD",
        grades: ["KD I", "KD II", "KD IIIM", "KD IIIL", "KD IV", "KD V (Fx-disloc)", "Spontaneously reduced"],
      },
    ],
  },
  "tendon-laceration": {
    groups: [
      {
        system: "Flexor / Extensor Zones",
        grades: [
          "Flexor Zone I (FDP)",
          "Flexor Zone II (No Man's Land)",
          "Flexor Zone IV/V (Spaghetti wrist)",
          "Extensor Zone V (Fight bite / Open joint)",
          "Achilles / Foot dorsum tendon",
        ],
      },
    ],
  },
}

export function getClassificationUIForPlaybook(playbookId: string): PlaybookClassificationUI {
  return (
    CLASSIFICATION_GRADES_BY_PLAYBOOK[playbookId] || {
      groups: [{ system: "AO/OTA", grades: ["Type A", "Type B", "Type C"] }],
    }
  )
}
