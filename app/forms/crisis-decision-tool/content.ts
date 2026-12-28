// Crisis Prevention and Decision Tool: every word, number, time limit and path lives in this file.
// page.tsx only draws what is here. To change an instruction, change it here.
//
// RULES FOR EDITING
//  1. Every item carries `src`, the section it follows. No source, no instruction.
//  2. Where two sources differ, use the stricter one and raise it with the CQI Coordinator.
//  3. After a change, run:  npx tsx scripts/check-crisis-tool.ts
//     It walks every path for every package and rewrites PATHS.md.

export const FOLLOWS = {
  procedure: "FC-04.1 Crisis Management Procedure",
  effective: "5/22/2026",
  approved: "12/5/2026",
  revised: "December 2026",
}

// ---------------------------------------------------------------------------
// Service packages
// ---------------------------------------------------------------------------

export type PackageId = "basic" | "mbh" | "idd" | "su" | "stass" | "tffc"
export type PackageChoice = PackageId | "both" | "unsure"

export const PACKAGES: { id: PackageChoice; label: string; detail?: string; applies: PackageId[] }[] = [
  { id: "basic", label: "Basic Foster Family Home", applies: ["basic"] },
  { id: "mbh", label: "Mental & Behavioral Health", applies: ["mbh"] },
  { id: "idd", label: "IDD/Autism", applies: ["idd"] },
  { id: "both", label: "Both Mental Health & IDD/Autism", applies: ["mbh", "idd"] },
  { id: "su", label: "Substance Use", applies: ["su"] },
  { id: "stass", label: "Short-Term Assessment", detail: "STASS", applies: ["stass"] },
  { id: "tffc", label: "Treatment Foster Family Care", detail: "TFFC", applies: ["tffc"] },
  { id: "unsure", label: "Not sure", detail: "Continue without a package", applies: [] },
]

// ---------------------------------------------------------------------------
// Contacts
// ---------------------------------------------------------------------------

export type ContactId = "911" | "rh" | "starCrisis" | "starNurse" | "988" | "hotline"

// WHO TO CALL AT REFUGE HOUSE (current practice, 12/26/2026; holds nights and weekends too)
// Every first call starts with the Case Specialist, then falls back in this order.
// The exception is a true emergency: 911 first, then this list.
// This is the only place the order is set. Add display/tel to show a call button.
export const CALL_ORDER: { role: string; display?: string; tel?: string }[] = [
  { role: "The child's Case Specialist" },
  { role: "Treatment Manager" },
  { role: "Program Director" },
  { role: "Executive Director" },
]

export interface Contact {
  name: string
  /** null = no single number. */
  display: string | null
  tel: string | null
  sms?: string
  /** People to try, in order. */
  order?: typeof CALL_ORDER
  /** What to press once the line answers. */
  dial?: string
  note?: string
  src: string
}

export const CONTACTS: Record<ContactId, Contact> = {
  "911": { name: "Emergency services", display: "911", tel: "911", src: "FC-04.1 §3.3" },
  rh: {
    name: "Refuge House",
    display: null,
    tel: null,
    order: CALL_ORDER,
    note: "Use the numbers Refuge House gave you. If one does not answer, go straight to the next. Do not wait for a call back. If one of them is already on the phone with you, this step is done.",
    src: "Refuge House call order, 12/26/2026",
  },
  starCrisis: {
    name: "STAR Health Behavioral Health Crisis Line",
    display: "1-866-912-6283",
    dial: "When it answers, press * (star).",
    tel: "+18669126283",
    note: "A licensed mental health professional, 24 hours a day.",
    src: "Superior HealthPlan STAR Health crisis flyer, 10/2024",
  },
  starNurse: {
    name: "STAR Health Nurse Advice Line",
    display: "1-866-912-6283",
    tel: "+18669126283",
    note: "A nurse, 24 hours a day, for any child covered by STAR Health.",
    src: "Superior HealthPlan STAR Health crisis flyer, 10/2024; T3C Professional Staffing Plan, Part E",
  },
  "988": {
    name: "988 Suicide & Crisis Lifeline",
    display: "988",
    tel: "988",
    sms: "988",
    note: "Call or text, 24 hours a day. You or the child may use it.",
    src: "T3C Crisis Response Training Curriculum, Third-Party Resources",
  },
  hotline: {
    name: "Texas Abuse and Neglect Hotline",
    display: "1-800-252-5400",
    tel: "+18002525400",
    src: "FC-SIR-01.1, Mandatory Direct Reporting",
  },
}

// Shown on the start screen and every question screen, so a person is always one tap away.
// Nobody has to use the tool before calling. The tool never asks who is using it, so staff
// who go through it with a caregiver by phone reach the same steps.
export const TALK = {
  title: "Talk to a person at any time",
  short: "You do not have to use this tool first.",
  caregiver: "Call whenever you want to. The person who answers can go through these same questions with you.",
  staff: "Refuge House staff: if you are helping a caregiver by phone, read each question aloud and choose the caregiver's answer. The steps are the same no matter who is using the tool.",
  src: "Refuge House practice, 12/28/2026",
}

// ---------------------------------------------------------------------------
// Shapes
// ---------------------------------------------------------------------------

export interface Item {
  text: string
  src: string
  /** Shown only for these packages. Absent = every child. */
  only?: PackageId[]
}

export type Tone = "red" | "orange" | "yellow" | "green" | "plain"

export interface Option {
  label: string
  detail?: string
  to: string
  tone: Tone
}

export interface Question {
  kind: "question"
  title: string
  intro?: string
  signs?: { heading: string; items: Item[] }
  notes?: Item[]
  options: Option[]
}

export interface Outcome {
  kind: "outcome"
  title: string
  tone: Tone
  contacts: ContactId[]
  now: Item[]
  after: Item[]
  staff: Item[]
  /** Show the panel on physical holds. */
  holds?: boolean
  /** Show the list of TBRI strategies. */
  strategies?: boolean
  /** Nothing is wrong yet: show the steps before the call list. */
  stepsFirst?: boolean
  next?: Option[]
}

export type Step = Question | Outcome

// ---------------------------------------------------------------------------
// Items used on more than one path
// ---------------------------------------------------------------------------

const CALL_ONCALL_AFTER_911: Item = {
  text: "As soon as you have called 911, call the Case Specialist.",
  src: "FC-04.1 §4.2, §6.3",
}
const OTHERS_SAFE: Item = { text: "Move the other children to a safe place.", src: "FC-04.1 §3.2" }
const TELL_911_IDD: Item = {
  text: "Tell 911 how the child communicates, what sounds or touch upset them, and about any medical conditions. Send their communication device with them.",
  src: "FC-04.1 §2.2; Crisis Training Curriculum 2B-3",
  only: ["idd"],
}
const ASK_RN: Item = {
  text: "Ask Refuge House to bring in the Registered Nurse. A nurse is available 24 hours a day for this package.",
  src: "T3C Blueprint p.127; FC-IDD-01 §5.4; FC-04.1 §3.3",
  only: ["idd"],
}
const ASK_THERAPIST: Item = {
  text: "Ask Refuge House to bring in the On-Call Licensed Therapist. The therapist is contacted for every crisis in this package.",
  src: "T3C Blueprint p.140; FC-04.1 §6.2; FC-TFFC-01 §5.3",
  only: ["tffc"],
}
const ASK_LCDC: Item = {
  text: "Ask Refuge House to bring in the on-call chemical dependency counselor. This never delays a 911 call.",
  src: "T3C Blueprint p.62; FC-SU-01 §5.6, §6.4",
  only: ["su"],
}
const ASSESSMENT_CHILD: Item = {
  text: "Tell whoever answers that this is an assessment placement and much of the child's history may be unknown.",
  src: "FC-04.1 §5.5",
  only: ["stass"],
}
const WRITE_IT_UP: Item = {
  text: "Write down what happened, with times, while it is fresh. Refuge House needs your written account within 24 hours.",
  src: "FC-04.1 §7.1; FC-SIR-01.1",
}
const STASS_WRITE: Item = {
  text: "Write down what helped, what did not, and the child's own words about what helps. It informs the assessment and goes with the child to the next home.",
  src: "FC-04.1 §5.4; FC-STASS-01 §14.2",
  only: ["stass"],
}
const STAFF_SERIOUS_INCIDENT: Item = {
  text: "Report the serious incident: verbal report to the SSCC within 12 hours; written report through the Texas Provider Gateway within 24 hours.",
  src: "FC-04.1 §14; FC-SIR-01.1",
}
const STAFF_REVIEW: Item = {
  text: "Review the crisis and update the Personal Safety Plan within 3 business days.",
  src: "FC-04.1 §7.2",
}
const STAFF_TD_MBH_IDD: Item = {
  text: "Treatment Director gives clinical recommendations within 3 business days.",
  src: "FC-04.1 §7.2; FC-MH-01 §5.3",
  only: ["mbh", "idd"],
}
const STAFF_TFFC: Item = {
  text: "Tell the child's treating therapist within 24 hours. Treatment Director reviews within 3 business days. Include this crisis in the 60-day pattern review and step-down planning.",
  src: "FC-04.1 §6.4, §6.5, §6.6",
  only: ["tffc"],
}
const STAFF_STASS: Item = {
  text: "Case Specialist reviews within 24 hours for what it says about the package recommendation, and carries it into the Transition Summary.",
  src: "FC-04.1 §5.4, §5.5",
  only: ["stass"],
}
const STAFF_MBH_COORD: Item = {
  text: "Coordinate with emergency behavioral health services, and with the child's prescriber if medication may be involved.",
  src: "FC-04.1 §3.3; FC-MH-01 §5.3",
  only: ["mbh"],
}
const FOLLOW_UP_STAFF: Item[] = [STAFF_REVIEW, STAFF_TD_MBH_IDD, STAFF_TFFC, STAFF_STASS]

// Ways to calm, by package
const IDD_CALM: Item[] = [
  {
    text: "Cut noise, light and crowding first. This may be sensory overload, not refusal.",
    src: "FC-04.1 §2.3; FC-IDD-01 §5.5; Crisis Training Curriculum 2B-2",
    only: ["idd"],
  },
  {
    text: "Use one to three words at a time. Offer pictures or the child's communication device. Do not require speech or eye contact.",
    src: "Crisis Training Curriculum 2B-3",
    only: ["idd"],
  },
  {
    text: "Check for pain or illness: sudden start with no trigger, fever, vomiting, staring, a recent fall, or a medicine change in the last 72 hours. If you see any, go to the medical path.",
    src: "Crisis Training Curriculum 2B-5",
    only: ["idd"],
  },
]
const SU_CHECK: Item = {
  text: "Look for signs of alcohol or drug use or withdrawal: slurred speech, poor balance, shaking, confusion. If you see any, go to the alcohol and drug path.",
  src: "FC-04.1 §2.2, §4.1",
  only: ["su"],
}
const STASS_CALM: Item = {
  text: "Assume there is trauma you have not been told about. Try more than one approach and notice which one helps.",
  src: "FC-04.1 §5.1",
  only: ["stass"],
}
const USE_PLAN: Item = {
  text: "Use the child's Personal Safety Plan if there is one: known triggers, what helps, what to avoid.",
  src: "FC-04.1 §1.2, §5.1",
}

// ---------------------------------------------------------------------------
// The paths
// ---------------------------------------------------------------------------

export const START_OPTIONS: Option[] = [
  { label: "Nothing is wrong yet, but I see it building", detail: "Early signs, a known trigger, or a hard day ahead", to: "level12", tone: "green" },
  { label: "Medical", detail: "Injury, illness, seizure, medicine question", to: "medical", tone: "plain" },
  { label: "Behavior", detail: "Child is upset, escalating, or aggressive", to: "behavior", tone: "plain" },
  { label: "Suicide, self-harm or mental health", detail: "Wanting to die, self-harm, seeing or hearing things, panic", to: "mental", tone: "plain" },
  { label: "Alcohol or drugs", detail: "Overdose, withdrawal, intoxication, relapse", to: "substance", tone: "plain" },
  { label: "Missing or ran away", detail: "Child is not where they should be", to: "missing", tone: "plain" },
  { label: "Abuse, neglect or trafficking", detail: "Something you saw, heard, or were told", to: "harm", tone: "plain" },
  { label: "The home is not safe", detail: "Fire, flood, storm damage, other hazard", to: "home", tone: "plain" },
  { label: "Not sure what this is", detail: "Something is wrong and you cannot tell what", to: "unsure", tone: "plain" },
  { label: "A restraint was used", detail: "What must happen next", to: "restraint", tone: "plain" },
]

export const STEPS: Record<string, Step> = {
  // ---- Danger now -----------------------------------------------------------
  danger: {
    kind: "outcome",
    title: "Call 911 now",
    tone: "red",
    contacts: ["911", "rh"],
    now: [
      { text: "Call 911.", src: "FC-04.1 §3.3" },
      OTHERS_SAFE,
      { text: "Stay with the child if you can do so safely.", src: "FC-04.1 §6.3" },
      CALL_ONCALL_AFTER_911,
      TELL_911_IDD,
      ASK_RN,
      ASK_THERAPIST,
      ASK_LCDC,
      ASSESSMENT_CHILD,
    ],
    after: [WRITE_IT_UP, STASS_WRITE],
    staff: [STAFF_SERIOUS_INCIDENT, STAFF_MBH_COORD, ...FOLLOW_UP_STAFF],
    next: [
      { label: "The danger has passed", to: "afterDanger", tone: "green" },
    ],
  },

  // ---- Medical --------------------------------------------------------------
  medical: {
    kind: "question",
    title: "How serious is it?",
    signs: {
      heading: "Any one of these is a 911 call",
      items: [
        { text: "Trouble breathing, or blue lips or fingertips", src: "FC-04.1 §4.1; Crisis Training Curriculum 2B-5" },
        { text: "Unconscious, or cannot be woken", src: "FC-04.1 §4.1" },
        { text: "Bleeding that will not stop", src: "Crisis Training Curriculum 2B-5" },
        {
          text: "A seizure that lasts more than 5 minutes, is the child's first, happens in water, repeats, or leaves them hurt or hard to wake",
          src: "CDC, First Aid for Seizures",
        },
        { text: "Suspected overdose or poisoning", src: "FC-04.1 §4.1; Crisis Training Curriculum 2B-5" },
      ],
    },
    options: [
      { label: "Life-threatening, or I am not sure", detail: "Any sign above", to: "medical911", tone: "red" },
      { label: "Needs advice soon", detail: "Not life-threatening, but it cannot wait for office hours", to: "medicalSoon", tone: "orange" },
      { label: "Can wait for office hours", to: "medicalRoutine", tone: "green" },
    ],
  },
  medical911: {
    kind: "outcome",
    title: "Call 911 now",
    tone: "red",
    contacts: ["911", "rh"],
    now: [
      { text: "Call 911 and follow what they tell you.", src: "FC-04.1 §3.3, §4.2" },
      { text: "Stay with the child until help arrives.", src: "FC-04.1 §4.2" },
      CALL_ONCALL_AFTER_911,
      TELL_911_IDD,
      { text: "Follow the child's medical care protocol while you wait.", src: "FC-IDD-01 §5.4", only: ["idd"] },
      ASK_RN,
      ASK_THERAPIST,
      ASSESSMENT_CHILD,
    ],
    after: [WRITE_IT_UP],
    staff: [
      { text: "Tell the child's parent or managing conservator as soon as the child is safe.", src: "TAC §749.503(a)(2); FC-SIR-01.1" },
      { text: "Report a substantial injury or critical illness to Child Care Regulation within 24 hours.", src: "TAC §749.503(a)(2); FC-SIR-01.1" },
      STAFF_SERIOUS_INCIDENT,
      STAFF_REVIEW,
    ],
  },
  medicalSoon: {
    kind: "outcome",
    title: "Call the Case Specialist, then the nurse line",
    tone: "orange",
    contacts: ["rh", "starNurse"],
    now: [
      { text: "Call the Case Specialist first.", src: "Refuge House call order, 12/26/2026" },
      { text: "Then call the nurse line and follow the nurse's advice. If you cannot reach Refuge House quickly, call the nurse line while you keep trying.", src: "T3C Professional Staffing Plan, Part E; Superior STAR Health crisis flyer" },
      { text: "Call 911 if the child gets worse or shows any emergency sign.", src: "FC-04.1 §3.3" },
      { text: "If the child is hurt badly enough to need a doctor, say so when you call. It may be a reportable injury.", src: "FC-SIR-01.1; TAC §749.503(a)(2)" },
      ASK_RN,
      { text: "If a new or changed medicine may be the cause, tell the Case Specialist so the prescriber can be reached.", src: "FC-MH-01 §5.3", only: ["mbh"] },
      { text: "If this could be withdrawal, use the alcohol and drug path. Severe withdrawal is a 911 call.", src: "FC-04.1 §4.1", only: ["su"] },
      { text: "Tell the nurse the child's medical history may be incomplete.", src: "FC-04.1 §2.2", only: ["stass"] },
      ASK_THERAPIST,
    ],
    after: [
      { text: "Write down the symptoms, the times, and what the nurse said.", src: "FC-04.1 §7.1" },
      { text: "Tell the Case Specialist what the nurse advised.", src: "FC-04.1 §3.2" },
    ],
    staff: [
      { text: "Case Specialist decides with the caregiver whether this meets the serious incident standard.", src: "FC-SIR-01.1; TAC §749.503(b)" },
    ],
    next: [{ label: "It is getting worse", to: "medical911", tone: "red" }],
  },
  medicalRoutine: {
    kind: "outcome",
    title: "Call the Case Specialist, then the doctor's office",
    tone: "green",
    contacts: ["rh", "starNurse"],
    now: [
      { text: "Call the Case Specialist first.", src: "Refuge House call order, 12/26/2026" },
      { text: "Watch the child. If anything worsens, call the nurse line or 911.", src: "FC-04.1 §3.3; Superior STAR Health crisis flyer" },
      { text: "Make an appointment with the child's doctor.", src: "Superior STAR Health crisis flyer" },
    ],
    after: [
      { text: "Write down the symptoms and what the doctor says.", src: "FC-04.1 §7.1" },
    ],
    staff: [],
    next: [{ label: "It is getting worse", to: "medical", tone: "orange" }],
  },

  // ---- Behavior -------------------------------------------------------------
  behavior: {
    kind: "question",
    title: "Is anyone hurt, or about to be?",
    options: [
      { label: "Yes, or it could happen any moment", detail: "The child or someone else", to: "behavior911", tone: "red" },
      { label: "No, but the child is upset or escalating", to: "level", tone: "orange" },
      { label: "It has passed", to: "afterDanger", tone: "green" },
    ],
  },
  behavior911: {
    kind: "outcome",
    title: "Call 911 now",
    tone: "red",
    contacts: ["911", "rh"],
    holds: true,
    now: [
      { text: "Call 911 when you cannot keep everyone safe.", src: "FC-04.1 §3.3; FC-16.06, Authorized Use" },
      OTHERS_SAFE,
      { text: "Give the child space. Keep them in sight. Keep your voice low.", src: "FC-04.1 §2.1; Crisis Training Curriculum, Module 1" },
      CALL_ONCALL_AFTER_911,
      TELL_911_IDD,
      ASK_RN,
      ASK_THERAPIST,
      ASK_LCDC,
      ASSESSMENT_CHILD,
    ],
    after: [WRITE_IT_UP, STASS_WRITE],
    staff: [STAFF_SERIOUS_INCIDENT, STAFF_MBH_COORD, ...FOLLOW_UP_STAFF],
    next: [{ label: "The danger has passed", to: "afterDanger", tone: "green" }],
  },
  level: {
    kind: "question",
    title: "Where is the child right now?",
    intro: "These are the five levels on the Feelings Thermometer. If you are between two, pick the higher one.",
    options: [
      { label: "Level 5: Overwhelming", detail: "Out of control, in survival mode, cannot respond to you", to: "level5", tone: "red" },
      { label: "Level 4: Very Upset", detail: "Very tense, crying or yelling, cannot focus or reason", to: "level4", tone: "orange" },
      { label: "Level 3: Getting Big", detail: "Tense, thinking is scattered, can still use coping skills with help", to: "level3", tone: "yellow" },
      { label: "Level 1 or 2: Calm, or A Little Unsure", detail: "Thinking is clear or mostly clear", to: "level12", tone: "green" },
    ],
  },
  level12: {
    kind: "outcome",
    title: "Stay close and check in",
    tone: "green",
    stepsFirst: true,
    contacts: ["rh"],
    strategies: true,
    now: [
      { text: "Check in often, and name the feeling: \"That was hard.\"", src: "FC-04.1 §2.1" },
      { text: "Meet the need early: food, water, rest, movement, quiet.", src: "FC-04.1 §2.1; Crisis Training Curriculum, Module 1" },
      USE_PLAN,
      ...IDD_CALM,
      STASS_CALM,
    ],
    after: [{ text: "Tell the Case Specialist about any new trigger or warning sign.", src: "FC-04.1 §1.2" }, STASS_WRITE],
    staff: [],
    next: [{ label: "It is getting bigger", to: "level", tone: "orange" }],
  },
  level3: {
    kind: "outcome",
    title: "Slow things down",
    tone: "yellow",
    contacts: ["rh"],
    strategies: true,
    now: [
      { text: "Give space, and keep one calm person nearby.", src: "FC-04.1 §2.1" },
      { text: "Drop demands. Offer two simple choices.", src: "FC-04.1 §2.1, §3.2" },
      { text: "Offer sensory tools: something to hold, music, movement, a drink.", src: "FC-04.1 §2.1" },
      USE_PLAN,
      ...IDD_CALM,
      SU_CHECK,
      STASS_CALM,
      { text: "If it is not settling, call the Case Specialist. You do not have to wait for it to get worse.", src: "FC-04.1 §3.2" },
      ASK_THERAPIST,
    ],
    after: [{ text: "Tell the Case Specialist what set it off and what helped.", src: "FC-04.1 §7.1" }, STASS_WRITE],
    staff: [],
    next: [
      { label: "It is settling", to: "afterCrisis", tone: "green" },
      { label: "It is getting worse", to: "level4", tone: "orange" },
    ],
  },
  level4: {
    kind: "outcome",
    title: "Call the Case Specialist",
    tone: "orange",
    contacts: ["rh", "911"],
    strategies: true,
    now: [
      { text: "Call the Case Specialist now. They can coach you by phone.", src: "FC-04.1 §3.2, §3.3" },
      { text: "Move to a safe, quiet space, or move others away.", src: "FC-04.1 §2.1, §3.2" },
      { text: "Say very little. Stay calm and near.", src: "FC-04.1 §2.1" },
      { text: "Ask for nothing except safety.", src: "FC-04.1 §2.1" },
      ...IDD_CALM,
      ASK_RN,
      ASK_THERAPIST,
      SU_CHECK,
      STASS_CALM,
      ASSESSMENT_CHILD,
      { text: "Call 911 if anyone is hurt or about to be.", src: "FC-04.1 §3.3" },
    ],
    after: [WRITE_IT_UP, STASS_WRITE],
    staff: [
      { text: "Whoever takes the call answers within 15 minutes, coaches by phone, and goes to the home within 1 hour if a call is not enough.", src: "FC-04.1 §3.3" },
      STAFF_MBH_COORD,
      ...FOLLOW_UP_STAFF,
    ],
    next: [
      { label: "It is settling", to: "afterCrisis", tone: "green" },
      { label: "It is getting worse", to: "level5", tone: "red" },
    ],
  },
  level5: {
    kind: "outcome",
    title: "Call the Case Specialist now. Call 911 if anyone is in danger.",
    tone: "red",
    contacts: ["rh", "911"],
    holds: true,
    now: [
      { text: "Call the Case Specialist now.", src: "FC-04.1 §2.1, §3.2" },
      { text: "Call 911 if anyone is hurt or about to be.", src: "FC-04.1 §3.3" },
      OTHERS_SAFE,
      { text: "Do not reason, correct or lecture. The child cannot take it in yet.", src: "FC-04.1 §2.1" },
      { text: "Move away anything that could hurt someone.", src: "FC-04.1 §2.1; Crisis Training Curriculum 2B-4" },
      ...IDD_CALM,
      ASK_RN,
      ASK_THERAPIST,
      SU_CHECK,
      ASK_LCDC,
      ASSESSMENT_CHILD,
    ],
    after: [WRITE_IT_UP, STASS_WRITE],
    staff: [
      { text: "Whoever takes the call answers within 15 minutes and goes to the home within 1 hour if a call is not enough.", src: "FC-04.1 §3.3" },
      STAFF_MBH_COORD,
      ...FOLLOW_UP_STAFF,
    ],
    next: [
      { label: "Someone is in danger", to: "behavior911", tone: "red" },
      { label: "It is settling", to: "afterDanger", tone: "green" },
    ],
  },
  afterDanger: {
    kind: "question",
    title: "Was the child physically held at any point?",
    intro: "This includes a hold of less than a minute.",
    options: [
      { label: "Yes", to: "restraint", tone: "orange" },
      { label: "No", to: "afterCrisis", tone: "green" },
    ],
  },
  afterCrisis: {
    kind: "outcome",
    title: "After the crisis",
    tone: "green",
    contacts: ["rh"],
    now: [
      { text: "Make sure the child is safe and comfortable. Reconnect first: \"We're okay. I still care about you.\"", src: "FC-04.1 §7.1; Crisis Training Curriculum, Module 1" },
      { text: "Offer water and a snack.", src: "Crisis Training Curriculum, Module 1" },
      { text: "Check on the other children within 1 hour.", src: "FC-04.1 §7.1" },
      { text: "Tell Refuge House what happened if you have not already.", src: "FC-04.1 §3.2" },
      ASK_THERAPIST,
    ],
    after: [
      WRITE_IT_UP,
      { text: "When everyone is calm, talk it through with the child: what happened, what was hard, what to try next time.", src: "FC-04.1 §7.1; Crisis Training Curriculum, Module 1" },
      { text: "Ask for support for yourself. A Refuge House debrief with you is due within 24 hours.", src: "FC-04.1 §7.1" },
      { text: "If alcohol or drugs played a part, say so plainly and without blame.", src: "FC-04.1 §4.3", only: ["su"] },
      STASS_WRITE,
    ],
    staff: [
      { text: "Debrief with the child and with the foster parents within 24 hours.", src: "FC-04.1 §7.1" },
      ...FOLLOW_UP_STAFF,
      { text: "Arrange added supports within 1 week: therapy, medication review, respite, training.", src: "FC-04.1 §7.2" },
    ],
  },
  restraint: {
    kind: "outcome",
    title: "After a restraint",
    tone: "orange",
    contacts: ["rh", "911"],
    now: [
      { text: "Check breathing, color and alertness. If anything is wrong, call 911.", src: "FC-16.06.1, During a Personal Restraint; FC-04.1 §3.4" },
      { text: "Watch the child for at least 15 minutes after letting go.", src: "FC-16.06.1, Immediately After the Restraint" },
      { text: "Call the Case Specialist right away, and never later than 2 hours.", src: "FC-04.1 §3.4; FC-16.06.1, Documentation" },
      { text: "Say so if the hold ran long, if anyone was hurt, or if it was not a hold you were trained to use. Those must be reported within 24 hours.", src: "FC-16.06.1, Documentation; TAC §749.503(e)(9)" },
      { text: "Ask for the Registered Nurse if the child has a medical condition.", src: "Crisis Training Curriculum 2B-4; FC-IDD-01 §5.4", only: ["idd"] },
      ASK_THERAPIST,
    ],
    after: [
      { text: "Give the child a private chance to talk about it as soon as possible, and within 24 hours.", src: "FC-16.06.1, Immediately After the Restraint" },
      { text: "Talk with any child who saw it.", src: "FC-16.06.1; TAC §749.1621(a)(3)" },
      { text: "Help the child return to normal activities.", src: "TAC §749.1621(a)(2)" },
      { text: "Turn in the Personal Restraint Incident Report (FC 16-A) within 24 hours. A hold under one minute needs a form (FC 16-B) if someone was substantially injured.", src: "FC-16.06.1, Documentation" },
      { text: "Include what you tried first, start and end times, who was there, and any injury.", src: "FC-16.06.1; TAC §749.1623(a)" },
      STASS_WRITE,
    ],
    staff: [
      { text: "Check for injury and arrange medical care if needed.", src: "FC-16.06.1, Documentation" },
      STAFF_SERIOUS_INCIDENT,
      { text: "Talk with each caregiver who took part, and review the written record, within 72 hours.", src: "TAC §749.1621(b), §749.1623(b); FC-16.06.1" },
      { text: "Send written notice to the parent or managing conservator within 72 hours. This does not apply to a hold under one minute.", src: "TAC §749.1625; FC-16.06.1" },
      { text: "Check the count. Four restraints in 7 days, or 13 in 30 days, requires a service planning team review within 30 days.", src: "TAC §749.1631(a); FC-16.06.1, Triggered Review" },
      ...FOLLOW_UP_STAFF,
    ],
    next: [{ label: "Go to general follow-up", to: "afterCrisis", tone: "plain" }],
  },

  // ---- Suicide, self-harm, mental health -------------------------------------
  mental: {
    kind: "question",
    title: "What are you seeing?",
    intro: "Take every statement about suicide seriously. Stay with the child while you answer.",
    options: [
      { label: "A suicide attempt, or the child is in danger right now", to: "suicide911", tone: "red" },
      { label: "Talking about suicide, wanting to die, or self-harm", detail: "Said, written, drawn or done", to: "suicideHigh", tone: "red" },
      { label: "Seeing or hearing things, or out of touch with reality", to: "psychosis", tone: "orange" },
      { label: "Panic or severe anxiety", to: "panic", tone: "yellow" },
    ],
  },
  suicide911: {
    kind: "outcome",
    title: "Call 911 now",
    tone: "red",
    contacts: ["911", "rh", "988"],
    now: [
      { text: "Call 911.", src: "FC-04.1 §3.3, §6.3" },
      { text: "Do not leave the child alone.", src: "FC-04.1 §6.3, §11" },
      { text: "Move anything harmful out of reach if you can do it safely.", src: "FC-04.1 §6.3, §11" },
      CALL_ONCALL_AFTER_911,
      TELL_911_IDD,
      ASK_THERAPIST,
      ASSESSMENT_CHILD,
    ],
    after: [
      WRITE_IT_UP,
      { text: "Watch the other children closely. They may need support too.", src: "FC-04.1 §7.1, §11" },
    ],
    staff: [
      { text: "Report a suicide attempt to Child Care Regulation and the SSCC as soon as aware, and to the parent as soon as the child is safe.", src: "TAC §749.503(a)(12); FC-04.1 §14" },
      STAFF_SERIOUS_INCIDENT,
      { text: "Meet with the child in the home within 24 hours of any return from the hospital.", src: "TAC §749.137(f)(1); FC-04.1 §11" },
      { text: "Offer debriefing and referrals to the caregivers, children and staff affected.", src: "FC-04.1 §11" },
      STAFF_MBH_COORD,
      ...FOLLOW_UP_STAFF,
    ],
  },
  suicideHigh: {
    kind: "outcome",
    title: "Stay with the child and call now",
    tone: "red",
    contacts: ["rh", "starCrisis", "988", "911"],
    now: [
      { text: "Do not leave the child alone, not even briefly, until a mental health professional has assessed them.", src: "FC-04.1 §11; TAC §749.137(e)(1)(B)" },
      { text: "Say: \"I'm glad you told me. We'll keep you safe.\" Do not promise to keep it secret.", src: "Crisis Training Curriculum 2A-2" },
      { text: "Call the Case Specialist right away. Refuge House arranges the assessment.", src: "FC-04.1 §11; Refuge House call order, 12/26/2026" },
      { text: "Then call the crisis line, or call or text 988. If no one at Refuge House answers quickly, do this first and keep trying.", src: "Superior STAR Health crisis flyer; Crisis Training Curriculum" },
      { text: "Remove or lock up anything the child could use to hurt themselves.", src: "FC-04.1 §11; TAC §749.137(e)(1)(C)" },
      { text: "Listen. Do not ask about or discuss methods.", src: "FC-04.1 §11" },
      { text: "Tell every adult caring for the child.", src: "FC-04.1 §11; TAC §749.137(e)(1)(D)" },
      { text: "Call 911 if the child tries to hurt themselves or you cannot keep them safe.", src: "FC-04.1 §3.3, §6.3" },
      ASK_THERAPIST,
      ASK_RN,
      ASK_LCDC,
      ASSESSMENT_CHILD,
    ],
    after: [
      WRITE_IT_UP,
      { text: "Follow every recommendation from the mental health professional.", src: "FC-04.1 §11; TAC §749.137(e)(1)(E)" },
    ],
    staff: [
      { text: "Screen for suicide risk immediately, at any age.", src: "TAC §749.137(d)(4)(D)" },
      { text: "High risk: refer to a mental health professional immediately. Potential risk: refer within 24 hours.", src: "FC-04.1 §11; TAC §749.137(e)" },
      { text: "Update the Personal Safety Plan and tell every caregiver.", src: "FC-04.1 §11" },
      { text: "Decide with the caregiver whether this is a reportable incident. Suicidal thoughts and attempts both go through the Texas Provider Gateway within 24 hours.", src: "FC-16.06.1, Documentation; FC-SIR-01.1" },
      STAFF_MBH_COORD,
      STAFF_TD_MBH_IDD,
      STAFF_TFFC,
      STAFF_STASS,
    ],
    next: [{ label: "The child is in danger right now", to: "suicide911", tone: "red" }],
  },
  psychosis: {
    kind: "outcome",
    title: "Call 911 if anyone may be in danger, or if you are not sure",
    tone: "red",
    contacts: ["911", "rh", "starCrisis"],
    now: [
      { text: "Do not leave the child alone.", src: "FC-04.1 §6.3" },
      { text: "Call 911 if there is any danger. If there is none, call the Case Specialist, then the crisis line.", src: "FC-04.1 §6.3; Superior STAR Health crisis flyer" },
      { text: "Remove anything the child could use to hurt themselves or others.", src: "FC-04.1 §6.3" },
      { text: "Speak softly. Do not argue about what they see or hear.", src: "FC-04.1 §2.1 (minimal demands)" },
      TELL_911_IDD,
      { text: "Staring, repeated movements or sudden confusion can be a seizure. Treat it as medical and ask for the Registered Nurse.", src: "Crisis Training Curriculum 2B-5; FC-04.1 §2.2", only: ["idd"] },
      { text: "Hallucinations can be severe withdrawal. That is a 911 call.", src: "FC-04.1 §4.1", only: ["su"] },
      ASK_THERAPIST,
      ASSESSMENT_CHILD,
    ],
    after: [WRITE_IT_UP, STASS_WRITE],
    staff: [
      { text: "Consult on whether hospital care is needed, and support the family through it.", src: "FC-04.1 §3.3, §6.3" },
      { text: "Psychiatric admission: notify all parties immediately; written report within 24 hours. Some SSCCs also require notice within 12 hours of admission.", src: "FC-04.1 §14; FC-SIR-01.1, SSCC-Specific Notifications" },
      STAFF_MBH_COORD,
      ...FOLLOW_UP_STAFF,
    ],
  },
  panic: {
    kind: "outcome",
    title: "Help the child feel safe, and call for support",
    tone: "yellow",
    contacts: ["rh", "starCrisis"],
    strategies: true,
    now: [
      { text: "Stay with the child. Breathe slowly together.", src: "FC-04.1 §3.2 (relaxation techniques)" },
      { text: "Move somewhere quiet. Ask for nothing.", src: "FC-04.1 §2.1" },
      { text: "If it is not easing, call the Case Specialist, then the crisis line.", src: "Superior STAR Health crisis flyer" },
      { text: "Trouble breathing that does not ease, chest pain or fainting is medical. Call 911.", src: "FC-04.1 §3.3; Crisis Training Curriculum 2B-5" },
      { text: "If the child mentions suicide or self-harm, go back and choose that.", src: "FC-04.1 §11" },
      ...IDD_CALM,
      SU_CHECK,
      ASK_THERAPIST,
      STASS_CALM,
    ],
    after: [{ text: "Tell the Case Specialist what set it off and what helped.", src: "FC-04.1 §7.1" }, STASS_WRITE],
    staff: [...FOLLOW_UP_STAFF],
    next: [
      { label: "It is settling", to: "afterCrisis", tone: "green" },
      { label: "The child mentioned suicide or self-harm", to: "suicideHigh", tone: "red" },
    ],
  },

  // ---- Alcohol or drugs ------------------------------------------------------
  substance: {
    kind: "question",
    title: "What are you seeing?",
    intro: "Relapse is a clinical event, not misbehavior. The child's safety comes first.",
    options: [
      { label: "Possible overdose", detail: "Will not wake, slow or stopped breathing, blue lips or fingertips", to: "overdose", tone: "red" },
      { label: "Severe withdrawal", detail: "Seizure, severe shaking, seeing or hearing things, extreme agitation, vomiting", to: "withdrawalSevere", tone: "red" },
      { label: "High or drunk now", detail: "Slurred speech, poor balance, confused, erratic", to: "intoxicated", tone: "orange" },
      { label: "Milder withdrawal", detail: "Sweating, nausea, restless, cannot sleep", to: "withdrawalMild", tone: "orange" },
      { label: "Has used, but is medically okay", to: "relapse", tone: "yellow" },
      { label: "Strong cravings, or trying to get substances", to: "craving", tone: "yellow" },
    ],
  },
  overdose: {
    kind: "outcome",
    title: "Call 911 now",
    tone: "red",
    contacts: ["911", "rh"],
    now: [
      { text: "Call 911.", src: "FC-04.1 §4.2" },
      { text: "Give naloxone (Narcan) if you have it and are trained.", src: "FC-04.1 §4.2" },
      { text: "If the child is unconscious but breathing, roll them onto their side.", src: "FC-04.1 §4.2 (recovery position)" },
      { text: "Do not leave the child alone. Stay until help arrives.", src: "FC-04.1 §4.2" },
      CALL_ONCALL_AFTER_911,
      { text: "Tell responders what was taken, how much and when, if you know.", src: "FC-04.1 §4.2 (follow responder instructions)" },
      ASK_THERAPIST,
      ASK_LCDC,
    ],
    after: [WRITE_IT_UP, { text: "Stick to the facts, without blame.", src: "FC-04.1 §4.3" }],
    staff: [
      { text: "Refuge House goes to the home or hospital and tells the Treatment Director.", src: "FC-04.1 §4.2" },
      { text: "Treatment Director consults within 4 hours and coordinates with treatment providers.", src: "FC-04.1 §4.2" },
      STAFF_SERIOUS_INCIDENT,
      STAFF_REVIEW,
    ],
  },
  withdrawalSevere: {
    kind: "outcome",
    title: "Call 911 now",
    tone: "red",
    contacts: ["911", "rh"],
    now: [
      { text: "Call 911. Severe withdrawal is a medical emergency.", src: "FC-04.1 §4.1; FC-SU-01 §5.6, §15.3" },
      { text: "Stay with the child and watch for seizures.", src: "FC-SU-01 §15.3; FC-04.1 §4.2" },
      CALL_ONCALL_AFTER_911,
      { text: "Tell responders what was used and when it was last used, if you know.", src: "FC-04.1 §4.2 (follow responder instructions)" },
      ASK_THERAPIST,
      ASK_LCDC,
    ],
    after: [WRITE_IT_UP],
    staff: [
      { text: "Refuge House tells the Treatment Director and coordinates with medical providers.", src: "FC-04.1 §4.2" },
      STAFF_SERIOUS_INCIDENT,
      STAFF_REVIEW,
    ],
  },
  intoxicated: {
    kind: "outcome",
    title: "Get medical advice now, and stay with the child",
    tone: "orange",
    contacts: ["rh", "starNurse", "911"],
    now: [
      { text: "Call 911 if the child cannot be woken, has trouble breathing, or gets worse.", src: "FC-04.1 §4.1, §4.2" },
      { text: "Call the Case Specialist.", src: "FC-04.1 §4.3; Refuge House call order, 12/26/2026" },
      { text: "Then call the nurse line for a medical assessment. Do not wait for a call back.", src: "FC-04.1 §4.1; T3C Professional Staffing Plan, Part E" },
      { text: "Stay with the child and keep checking on them.", src: "FC-04.1 §4.1; FC-SU-01 §5.6" },
      { text: "Keep calm. No lecture, no punishment.", src: "FC-04.1 §4.3" },
      ASK_THERAPIST,
      ASK_LCDC,
    ],
    after: [WRITE_IT_UP],
    staff: [
      { text: "Assess whether medical evaluation is needed and contact the Treatment Director within 2 hours.", src: "FC-04.1 §4.3" },
      STAFF_REVIEW,
    ],
    next: [{ label: "It is getting worse", to: "overdose", tone: "red" }],
  },
  withdrawalMild: {
    kind: "outcome",
    title: "Call the Case Specialist and the nurse line, and watch closely",
    tone: "orange",
    contacts: ["rh", "starNurse", "911"],
    now: [
      { text: "Call the Case Specialist.", src: "FC-04.1 §4.3; Refuge House call order, 12/26/2026" },
      { text: "Then call the nurse line and follow the nurse's advice. Do not wait for a call back.", src: "FC-04.1 §4.3 (determine if medical evaluation is needed)" },
      { text: "Withdrawal can turn severe. Call 911 for a seizure, severe shaking, hallucinations, extreme agitation or vomiting.", src: "FC-04.1 §4.1" },
      { text: "Stay with the child.", src: "FC-04.1 §4.2" },
      ASK_THERAPIST,
      ASK_LCDC,
    ],
    after: [WRITE_IT_UP],
    staff: [
      { text: "Assess whether medical evaluation is needed and contact the Treatment Director within 2 hours.", src: "FC-04.1 §4.3" },
      STAFF_REVIEW,
    ],
    next: [{ label: "It is getting worse", to: "withdrawalSevere", tone: "red" }],
  },
  relapse: {
    kind: "outcome",
    title: "Call the Case Specialist",
    tone: "yellow",
    contacts: ["rh", "starNurse"],
    now: [
      { text: "Check again that this is not a medical emergency. If you are unsure, call 911.", src: "FC-04.1 §4.3" },
      { text: "Stay calm and kind. Do not lecture, punish or show disappointment.", src: "FC-04.1 §4.3" },
      { text: "Call the Case Specialist.", src: "FC-04.1 §4.3" },
      ASK_THERAPIST,
      ASK_LCDC,
    ],
    after: [
      { text: "Write down what you saw, without blame.", src: "FC-SU-01 §15.2" },
      { text: "Secure medicines and anything else that could be misused.", src: "FC-04.1 §4.4" },
    ],
    staff: [
      { text: "Assess, support the caregiver, and contact the Treatment Director and treatment provider within 2 hours.", src: "FC-04.1 §4.3" },
      { text: "Treatment Director reviews and adjusts treatment within 4 hours.", src: "FC-SU-01 §15.2" },
      { text: "Update the Service Plan within 3 business days.", src: "FC-04.1 §4.3" },
    ],
    next: [{ label: "The child is getting worse", to: "substance", tone: "red" }],
  },
  craving: {
    kind: "outcome",
    title: "Stay close, and call the Case Specialist",
    tone: "yellow",
    contacts: ["rh"],
    now: [
      { text: "Listen without judgment.", src: "FC-04.1 §4.3" },
      { text: "Supervise more closely for now.", src: "FC-04.1 §4.1" },
      { text: "Secure medicines and anything else that could be misused.", src: "FC-04.1 §4.4" },
      { text: "Call the Case Specialist. Do not wait for a relapse.", src: "FC-04.1 §4.1, §4.4" },
      ASK_THERAPIST,
      ASK_LCDC,
    ],
    after: [{ text: "Write down the trigger and what helped.", src: "FC-04.1 §4.4" }],
    staff: [
      { text: "Arrange clinical support and coordinate with the treatment provider.", src: "FC-04.1 §4.1, §4.4" },
      { text: "If the child may leave to use, complete a Runaway Prevention Plan within 48 hours.", src: "FC-04.1 §12A" },
    ],
    next: [{ label: "The child has left", to: "missing", tone: "red" }],
  },

  // ---- Missing ---------------------------------------------------------------
  missing: {
    kind: "question",
    title: "Which is true of the child?",
    intro: "The times on the next screen are the latest you may call. You never have to wait to call 911.",
    notes: [
      {
        text: "Go by the child's developmental age if it is younger than their real age. A teenager who functions like a child under 6 counts as under 6.",
        src: "TAC §749.503(a)(8), (9)",
      },
    ],
    options: [
      { label: "Any age: may have been taken, has a trafficking history, or does not mean to come back", to: "missingNow", tone: "red" },
      { label: "Under 6, by age or development", to: "missingNow", tone: "red" },
      { label: "6 to 12, by age or development", to: "missing612", tone: "orange" },
      { label: "13 or older", to: "missing13", tone: "yellow" },
    ],
  },
  missingNow: {
    kind: "outcome",
    title: "Call 911 now",
    tone: "red",
    contacts: ["911", "rh"],
    now: [
      { text: "Call 911 now. Do not finish searching first.", src: "FC-04.1 §12; TAC §749.503(a)(8), (10)" },
      { text: "Call the Case Specialist right after.", src: "FC-04.1 §12" },
      { text: "Keep searching while you wait, and keep your phone free.", src: "FC-SIR-01.1; TAC §749.513 (efforts to locate)" },
      { text: "Give police a photo, what the child was wearing, and any medical needs.", src: "FC-SIR-01.1; TAC §749.513 (efforts to locate)" },
      { text: "Tell police how the child communicates and what draws or frightens them.", src: "FC-04.1 §2.2; FC-IDD-01 §5.5", only: ["idd"] },
      ASK_THERAPIST,
      ASSESSMENT_CHILD,
    ],
    after: [
      { text: "Write down when you noticed, where you looked, who you called and at what time.", src: "FC-SIR-01.1; TAC §749.513" },
    ],
    staff: missingStaff(),
    next: [{ label: "The child is back", to: "returned", tone: "green" }],
  },
  missing612: {
    kind: "outcome",
    title: "Search now. Call 911 within 2 hours at the latest.",
    tone: "red",
    contacts: ["rh", "911"],
    now: [
      { text: "Search the home and nearby. Call friends and the places they go.", src: "FC-SIR-01.1; TAC §749.513 (efforts to locate)" },
      { text: "Call the Case Specialist now, while you search.", src: "FC-04.1 §12" },
      { text: "Call 911 as soon as you are worried, and no later than 2 hours after you found the child gone.", src: "FC-04.1 §12; TAC §749.503(a)(9)" },
      { text: "Call 911 now if the child cannot keep themselves safe outdoors or near water or traffic.", src: "FC-04.1 §3.3; FC-IDD-01 §5.5", only: ["idd"] },
      ASK_THERAPIST,
      ASSESSMENT_CHILD,
    ],
    after: [
      { text: "Write down when you noticed, where you looked, who you called and at what time.", src: "FC-SIR-01.1; TAC §749.513" },
    ],
    staff: missingStaff(),
    next: [
      { label: "The child is back", to: "returned", tone: "green" },
      { label: "Something has changed. I need to call now", to: "missingNow", tone: "red" },
    ],
  },
  missing13: {
    kind: "outcome",
    title: "Call the Case Specialist now. Call 911 within 6 hours at the latest.",
    tone: "orange",
    contacts: ["rh", "911"],
    now: [
      { text: "Call the Case Specialist now. They help you decide when to call police.", src: "FC-04.1 §12" },
      { text: "Try the child's phone, friends, and the places they go.", src: "FC-SIR-01.1; TAC §749.513 (efforts to locate)" },
      { text: "Call 911 as soon as you are worried, and no later than 6 hours after you found the child gone.", src: "FC-04.1 §12; TAC §749.503(a)(10)" },
      { text: "Call 911 now if you learn the child may have been taken, may be trafficked, or does not mean to come back.", src: "FC-04.1 §12; TAC §749.503(a)(10)" },
      { text: "Tell the Case Specialist if the child may have left to use substances.", src: "FC-04.1 §4.1", only: ["su"] },
      { text: "Call 911 now if the child cannot keep themselves safe outdoors or near water or traffic.", src: "FC-04.1 §3.3; FC-IDD-01 §5.5", only: ["idd"] },
      ASK_THERAPIST,
      ASSESSMENT_CHILD,
    ],
    after: [
      { text: "Write down when you noticed, where you looked, who you called and at what time.", src: "FC-SIR-01.1; TAC §749.513" },
    ],
    staff: missingStaff(),
    next: [
      { label: "The child is back", to: "returned", tone: "green" },
      { label: "Something has changed. I need to call now", to: "missingNow", tone: "red" },
    ],
  },
  returned: {
    kind: "outcome",
    title: "The child is back",
    tone: "green",
    contacts: ["rh", "911"],
    now: [
      { text: "Welcome the child. Offer food, water and rest. Leave the questions for later.", src: "FC-04.1 §7.1" },
      { text: "Check for injury or illness. Call 911 if it is an emergency.", src: "FC-04.1 §3.3, §7.1" },
      { text: "Tell the Case Specialist right away, and tell police if you called them.", src: "FC-04.1 §12; FC-SIR-01.1" },
      { text: "If the child says someone hurt or used them, listen. Then go to the abuse and trafficking path.", src: "FC-04.1 §12" },
      { text: "Check for signs of substance use.", src: "FC-04.1 §4.1", only: ["su"] },
      ASK_THERAPIST,
    ],
    after: [
      { text: "Write down when the child came back and what they told you, in their words.", src: "FC-SIR-01.1; TAC §749.513" },
    ],
    staff: [
      { text: "Talk with the child about why they left, and screen for trafficking and other crimes.", src: "FC-04.1 §12" },
      { text: "If trafficking or abuse is suspected, notify police and DFPS immediately, no later than 8 hours.", src: "FC-04.1 §12" },
      { text: "Update the Personal Safety Plan and the Runaway Prevention Plan. A new prevention plan is due within 48 hours.", src: "FC-04.1 §12, §12A" },
      { text: "If the child was gone more than 24 hours, add the return to the incident report. If the child came back before the reporting deadline, document it within 24 hours.", src: "FC-SIR-01.1; TAC §749.503(c), §749.513" },
      STAFF_TFFC,
      STAFF_STASS,
    ],
    next: [{ label: "The child told me about harm", to: "harm", tone: "red" }],
  },

  // ---- Abuse, neglect, trafficking --------------------------------------------
  harm: {
    kind: "question",
    title: "What do you suspect?",
    intro: "You do not need proof, and you do not need permission. You report it yourself.",
    options: [
      { label: "The child is in danger right now", to: "danger", tone: "red" },
      { label: "Abuse, neglect or exploitation", detail: "By anyone, including another child", to: "abuse", tone: "red" },
      { label: "Trafficking", detail: "Someone is using the child for sex, labor or money", to: "trafficking", tone: "red" },
    ],
  },
  abuse: {
    kind: "outcome",
    title: "Call the Abuse Hotline now",
    tone: "red",
    contacts: ["hotline", "rh", "911"],
    now: [
      { text: "Make sure the child is safe. Call 911 if there is danger now.", src: "FC-SIR-01.1, Workflow; FC-04.1 §3.3" },
      { text: "Call the hotline yourself, immediately. Telling Refuge House does not replace your report.", src: "FC-SIR-01.1, Mandatory Direct Reporting; FC-04.1 §14" },
      { text: "Write down the reference number, the name or ID of the person you spoke to, and the time.", src: "FC-SIR-01.1, Mandatory Direct Reporting" },
      { text: "Then call the Case Specialist.", src: "FC-SIR-01.1, Workflow" },
      ASK_THERAPIST,
    ],
    after: [
      { text: "Write down what you saw and heard, using the child's own words.", src: "FC-SIR-01.1, Required Written Report Content" },
    ],
    staff: [
      { text: "Report to Child Care Regulation as soon as aware, including whether the child will be moved. Tell the parent or managing conservator as soon as the child is safe.", src: "TAC §749.503(a)(3); FC-SIR-01.1" },
      STAFF_SERIOUS_INCIDENT,
      { text: "Tell the caseworker, supervisor and chain of command.", src: "FC-04.1 §14" },
    ],
  },
  trafficking: {
    kind: "outcome",
    title: "Call 911 and the Abuse Hotline now",
    tone: "red",
    contacts: ["911", "hotline", "rh"],
    now: [
      { text: "Call 911 to reach police.", src: "FC-04.1 §14" },
      { text: "Call the hotline yourself. Both reports are due immediately, and no later than 8 hours.", src: "FC-04.1 §12, §14" },
      { text: "Write down the reference number, the name or ID of the person you spoke to, and the time.", src: "FC-SIR-01.1, Mandatory Direct Reporting" },
      { text: "Call the Case Specialist.", src: "FC-SIR-01.1, Workflow; FC-OC-01.1 step 17" },
      { text: "Keep the child with you. Do not blame or question them.", src: "FC-04.1 §7.1" },
      ASK_THERAPIST,
    ],
    after: [
      { text: "Write down what you saw and heard, using the child's own words.", src: "FC-SIR-01.1, Required Written Report Content" },
    ],
    staff: [
      { text: "Notify NCMEC (1-800-843-5678) and DFPS Special Investigations immediately, no later than 8 hours.", src: "FC-OC-01.1 step 17" },
      STAFF_SERIOUS_INCIDENT,
      { text: "Complete a Runaway Prevention Plan within 48 hours.", src: "FC-04.1 §12A" },
    ],
  },

  // ---- Home not safe ----------------------------------------------------------
  home: {
    kind: "question",
    title: "Is anyone in danger?",
    options: [
      { label: "Yes, or it could happen any moment", to: "home911", tone: "red" },
      { label: "No, but the home has a problem", detail: "Damage, no power or water, a hazard, not enough supervision", to: "homeProblem", tone: "yellow" },
    ],
  },
  home911: {
    kind: "outcome",
    title: "Get everyone out or to safety, then call 911",
    tone: "red",
    contacts: ["911", "rh"],
    now: [
      { text: "Follow your home's emergency plan. Get everyone to safety and count the children.", src: "FC-04.1 §13 (home emergency plan)" },
      { text: "Call 911.", src: "FC-04.1 §3.3" },
      CALL_ONCALL_AFTER_911,
      { text: "Bring medicines, medical equipment and communication devices if you can do it safely.", src: "FC-04.1 §13 (medical and sensory needs)", only: ["idd"] },
    ],
    after: [WRITE_IT_UP],
    staff: [
      { text: "Report a home that is unsafe or must close to Child Care Regulation and parents within 24 hours, and to the SSCC and DFPS as soon as possible, no later than 24 hours.", src: "TAC §749.503(e)(1), (2); FC-04.1 §14" },
    ],
  },
  homeProblem: {
    kind: "outcome",
    title: "Call the Case Specialist",
    tone: "yellow",
    contacts: ["rh"],
    now: [
      { text: "Keep the children away from the hazard.", src: "FC-04.1 §3.2" },
      { text: "Call the Case Specialist and make a plan together.", src: "FC-OC-01.1 step 23" },
    ],
    after: [{ text: "Write down the problem and what was done.", src: "FC-SIR-01.1" }],
    staff: [
      { text: "Decide whether the home is unsafe or unsanitary. If it is, report it within 24 hours.", src: "TAC §749.503(e)(1); FC-SIR-01.1" },
    ],
    next: [{ label: "Someone is in danger", to: "home911", tone: "red" }],
  },

  // ---- Not sure -----------------------------------------------------------------
  unsure: {
    kind: "question",
    title: "Could it be medical?",
    intro: "Illness, pain and seizures can look like behavior.",
    signs: {
      heading: "Signs it may be medical",
      items: [
        { text: "Sudden start with no trigger", src: "Crisis Training Curriculum 2B-5" },
        { text: "Staring, repeated movements, or confusion", src: "Crisis Training Curriculum 2B-5" },
        { text: "Fever, vomiting, or pointing to a body part", src: "Crisis Training Curriculum 2B-5" },
        { text: "A recent fall or head injury", src: "Crisis Training Curriculum 2B-5" },
        { text: "A medicine change in the last 72 hours", src: "Crisis Training Curriculum 2B-5" },
      ],
    },
    options: [
      { label: "Yes, or maybe", to: "medical", tone: "red" },
      { label: "No, but something is wrong", to: "unsureCall", tone: "orange" },
      { label: "No, the child is upset or escalating", to: "behavior", tone: "yellow" },
    ],
  },
  unsureCall: {
    kind: "outcome",
    title: "Call the Case Specialist and talk it through",
    tone: "orange",
    contacts: ["rh", "starCrisis", "911"],
    strategies: true,
    now: [
      { text: "Call the Case Specialist and describe what you see. You do not need to know what it is.", src: "FC-04.1 §3.2, §3.3" },
      { text: "Stay close and watch the child.", src: "FC-04.1 §5.1, §5.2" },
      { text: "Call 911 if anyone is in danger or the child gets worse.", src: "FC-04.1 §3.3" },
      STASS_CALM,
      ASSESSMENT_CHILD,
      { text: "In the first 48 hours, supervise more closely and report what you see to the Case Specialist every day.", src: "FC-04.1 §5.2", only: ["stass"] },
      ...IDD_CALM,
      ASK_RN,
      SU_CHECK,
      ASK_THERAPIST,
    ],
    after: [
      { text: "Write down what you saw, when it started, and what helped.", src: "FC-04.1 §5.4, §7.1" },
    ],
    staff: [
      { text: "Complete the Personal Safety Plan within 72 hours of placement.", src: "FC-04.1 §5.3; FC-STASS-01 §14.1", only: ["stass"] },
      { text: "Coordinate quick medical or clinical assessment if a new condition is suspected.", src: "FC-04.1 §5.6", only: ["stass"] },
      ...FOLLOW_UP_STAFF,
    ],
    next: [
      { label: "It is settling", to: "afterCrisis", tone: "green" },
      { label: "It is getting worse", to: "danger", tone: "red" },
    ],
  },
}

function missingStaff(): Item[] {
  return [
    { text: "Make sure police are called on time: under 6, immediately; 6 to 12, within 2 hours; 13 and older, within 6 hours, or immediately for abduction, trafficking or no intent to return.", src: "FC-04.1 §12; TAC §749.503(a)(8)–(10)" },
    { text: "Call the National Center for Missing & Exploited Children, 1-800-843-5678 (1-800-THE-LOST), immediately, no later than 8 hours.", src: "FC-04.1 §12" },
    { text: "Within 8 hours, notify DFPS Special Investigations, the Regional Missing Children Coordinator, SSCC on-call, the CPS caseworker and the chain of command.", src: "FC-04.1 §12" },
    { text: "Notify Child Care Regulation and the parents on the timeline for the child's age.", src: "FC-04.1 §12; TAC §749.503(a)(8)–(10)" },
    { text: "Submit the written report within 24 hours.", src: "FC-04.1 §14; FC-SIR-01.1" },
  ]
}

// ---------------------------------------------------------------------------
// Physical holds (shown closed on the danger and Level 5 screens)
// ---------------------------------------------------------------------------

export const HOLDS: Item[] = [
  { text: "Safety comes first. If someone is in danger, call 911 now.", src: "FC-04.1 §3.3; FC-16.06, Authorized Use" },
  { text: "Use your TBRI skills before you think about a hold: a low, soft voice, space, food or water, two simple choices. The aim is never to need a hold.", src: "FC-16.06, Policy; FC-04.1 §3.2; TAC §749.1601(b)" },
  { text: "Call the Case Specialist early, while the child is still escalating, so help comes before a hold is needed.", src: "Refuge House practice; FC-04.1 §3.2" },
  { text: "A hold is the last resort. Use one only if someone is about to suffer real physical harm and help cannot get there in time. Never use one to punish or to get a child to comply.", src: "Refuge House practice; TAC §749.1601(b); FC-16.06, Authorized Use" },
  { text: "Think about the harm, not the behavior: how big and strong the child is, who could be hurt, and whether they can move away. If moving people apart will work, do that.", src: "Refuge House practice; TAC §749.1601(b)" },
  { text: "Keeping a child away from a hazard, like a street or a stove, is not a hold. Do it, and let go when the danger is over.", src: "Refuge House practice; TAC §749.955(b)(3)" },
  { text: "If a child's behavior is about to cause real physical harm, any caregiver may hold the child for up to 1 minute.", src: "TAC §749.1601(b), (f); §749.1605(c)" },
  { text: "Anything longer: only if you are trained in SAMA and current, and only the holds you were taught.", src: "TAC §749.1601(d); FC-16.06" },
  { text: "Watch the child's face and breathing the whole time. Tell them what they need to do for you to let go.", src: "TAC §749.1603(b)(3), §749.1605(a); FC-16.06.1" },
  { text: "Let go at once if the child has trouble breathing, changes color, vomits or seems confused. Call 911.", src: "FC-16.06.1, During a Personal Restraint" },
  { text: "Let go as soon as the danger ends. 30 minutes is the most allowed at any age, not a goal.", src: "FC-16.06, Maximum Length; TAC §749.1605(b)" },
  { text: "Never face-down or face-up. Never arms behind the back, pressure points, tying, locking a child in a room, or medicine to control behavior.", src: "FC-16.06, Prohibited Forms" },
  { text: "Touch can make overload worse. Clear the space around the child instead when you can, and call the Case Specialist sooner.", src: "Crisis Training Curriculum 2B-4", only: ["idd"] },
]

// ---------------------------------------------------------------------------
// TBRI strategies and the notes panel
// ---------------------------------------------------------------------------

export const STRATEGIES: { group: string; items: string[] }[] = [
  {
    group: "Connecting",
    items: ["Got on the child's eye level", "Used a warm, soft voice", "Named the feeling (\"You seem really frustrated\")", "Matched their energy, then brought it down", "Offered healthy touch, if welcome"],
  },
  {
    group: "Empowering",
    items: ["Offered food, water, rest or movement", "Offered a sensory tool", "Changed the space: light, noise, room", "Offered two choices"],
  },
  {
    group: "Correcting",
    items: ["Offered a compromise", "Offered a re-do", "Stayed with the child (time-in)"],
  },
]
export const STRATEGY_RESULTS = ["Helped", "No change", "Made it worse"] as const

export const TRIGGERS = ["Sensory overload", "Transition or change", "Hunger, tired, sick or in pain", "Fear", "Loss of control", "Trauma reminder or anniversary", "Conflict with another child", "Limit or correction", "Visit, court or phone call"]
export const SIGNS = ["Breathing changed", "Face changed", "Body tense", "Voice changed", "Pulled away", "More stimming", "Avoided eye contact"]

export const TIPS: { title: string; items: string[] }[] = [
  { title: "When the child is afraid", items: ["Make what happens next predictable", "Use a calm, reassuring voice", "Do not corner them"] },
  { title: "When the child needs control", items: ["Offer two choices you can live with", "Listen before you direct", "Look for a compromise"] },
  { title: "When it is too much", items: ["Lower the noise and light", "Offer something to hold or wear", "Say less"] },
]
