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
  effective: "12/31/2026",
  updated: "12/28/2026",
  revised: "December 2026",
}

// ---------------------------------------------------------------------------
// Service packages
// ---------------------------------------------------------------------------

export type PackageId = "basic" | "mbh" | "idd" | "su" | "stass" | "tffc" | "pp"

// Not a service package: an add-on the caregiver ticks on the first screen.
export const BABY = { id: "pp" as PackageId, label: "There is a baby in the home", help: "For a young parent in care. Adds steps for the baby.", tag: "Baby in the home" }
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

export type ContactId = "911" | "rh" | "starCrisis" | "starNurse" | "988" | "hotline" | "poison"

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
  poison: {
    name: "Poison Help",
    display: "1-800-222-1222",
    tel: "+18002221222",
    src: "National Capital Poison Center, Get Help for a Poisoning",
  },
}

// Shown on the start screen and every question screen, so a person is always one tap away.
// Nobody has to use the tool before calling. The tool never asks who is using it, so staff
// who go through it with a caregiver by phone reach the same steps.
// ---------------------------------------------------------------------------
// More information: outside pages behind the instructions. Shown closed, at
// the bottom of a screen, and always opened in a new window so the tool stays
// open. `match` is tested against each instruction's `src`. Only pages that
// were opened and read go here; `checked` is the date.
// ---------------------------------------------------------------------------

export const RESOURCES: { match: string; label: string; href: string; checked: string }[] = [
  { match: "CDC, First Aid for Seizures", label: "First aid for seizures (CDC)", href: "https://www.cdc.gov/epilepsy/first-aid-for-seizures/index.html", checked: "12/28/2026" },
  { match: "AAP, When to Call 911", label: "When to call 911 for your child (American Academy of Pediatrics)", href: "https://www.healthychildren.org/English/health-issues/injuries-emergencies/Pages/When-to-Call-Emergency-Medical-Services-EMS.aspx", checked: "12/28/2026" },
  { match: "AAP, Anaphylaxis", label: "Severe allergic reactions in children (American Academy of Pediatrics)", href: "https://www.healthychildren.org/English/health-issues/injuries-emergencies/Pages/Anaphylaxis.aspx", checked: "12/28/2026" },
  { match: "MedlinePlus", label: "Recognizing medical emergencies (MedlinePlus)", href: "https://medlineplus.gov/ency/article/001927.htm", checked: "12/28/2026" },
  { match: "CDC HEADS UP", label: "Concussion danger signs (CDC HEADS UP)", href: "https://www.cdc.gov/heads-up/signs-symptoms/", checked: "12/28/2026" },
  { match: "National Capital Poison Center", label: "Get help for a poisoning (National Capital Poison Center)", href: "https://poison.org/need-immediate-assistance", checked: "12/28/2026" },
  { match: "TAC §749", label: "State minimum standards for child-placing agencies (Texas HHSC)", href: "https://www.hhs.texas.gov/providers/child-care-regulation/minimum-standards", checked: "12/28/2026" },
  { match: "DFPS 24-Hour RCC Requirements", label: "DFPS 24-Hour Residential Child Care Requirements (PDF)", href: "https://www.dfps.texas.gov/Doing_Business/Purchased_Client_Services/Residential_Child_Care_Contracts/documents/24_Hour_RCC_Requirements.pdf", checked: "12/28/2026" },
  { match: "Texas Family Code §261.101", label: "Texas Family Code, Chapter 261: who must report abuse or neglect", href: "https://statutes.capitol.texas.gov/Docs/FA/htm/FA.261.htm#261.101", checked: "12/28/2026" },
]

export const MORE = {
  title: "More information",
  note: "Each link opens in a new window. This tool stays open.",
}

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
  /** Shown closed under the signs: the rest of the 911 list. */
  moreSigns?: { heading: string; items: Item[] }
  /** Shown closed: signs that need prompt care but not always an ambulance. */
  soonSigns?: { heading: string; items: Item[] }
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
  /** A strategies-and-reminders screen, not a crisis screen: calmer headings. */
  prevention?: boolean
  /** Show the TBRI strategies open, as part of the screen, not in a closed panel. */
  strategiesOpen?: boolean
  /** Show only these strategy groups (Connecting, Empowering, Correcting). Absent = all three. */
  strategyGroups?: string[]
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
// Jeannie, 12/28/2026: "Even foster parents have a right to protect themselves
// and others from physical harm. That seems self evident but it is not spoken of."
const PROTECT: Item = {
  text: "You may protect yourself and anyone else from being hurt. Step between, block a blow, or move the other person away. That is not a hold.",
  src: "FC-16.06, Protection of Self and Others",
}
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
  text: "Report the serious incident in writing through the Texas Provider Gateway within 24 hours, and tell the caseworker and chain of command. Check the SSCC's own rules in FC-SIR-01.1.",
  src: "DFPS 24-Hour RCC Requirements (FY26) §1411; FC-SIR-01.1, SSCC-Specific Notifications",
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
const HOTLINE_TOGETHER: Item = {
  text: "A serious incident is also reported to the Abuse Hotline. Refuge House makes that call with you on the line. If you cannot reach Refuge House, call 1-800-252-5400 yourself and write down the reference number.",
  src: "TAC §749.509(b); FC-SIR-01.1, Mandatory Direct Reporting; Refuge House practice, 12/28/2026",
}
const HOTLINE_MISSING: Item = {
  text: "Once police are called, the absence is reported to the Abuse Hotline. Refuge House makes that call with you on the line. If you cannot reach Refuge House, call 1-800-252-5400 yourself.",
  src: "TAC §749.503(a)(8)–(10), §749.509(b); Refuge House practice, 12/28/2026",
}
const NO_CONSENT_PSYCH: Item = {
  text: "You cannot consent to admitting the child to a psychiatric hospital. The caseworker must. Call the Case Specialist, who reaches the caseworker.",
  src: "DFPS 24-Hour RCC Requirements (FY26) §8230",
}
const AFTER_HOSPITAL: Item = {
  text: "After a hospital stay, keep harmful things locked away for at least 30 days. Refuge House tells you when that can change.",
  src: "TAC §749.137(f)(2)(C)",
}
const BABY_CARE: Item = {
  text: "Make sure another adult is caring for the baby while you help the young parent.",
  src: "Pregnant & Parenting Youth Add-On §8.3; FC-04.1 §3.2",
  only: ["pp"],
}
const BABY_CALL: Item = {
  text: "Tell the Case Specialist there is a baby in the home. Refuge House responds to a parenting crisis within 30 minutes.",
  src: "Pregnant & Parenting Youth Add-On §8.3 (Refuge House target)",
  only: ["pp"],
}
const STAFF_BABY: Item = {
  text: "Respond to the parenting crisis within 30 minutes. The Parenting Support Specialist follows up within 24 hours.",
  src: "Pregnant & Parenting Youth Add-On §8.3 (Refuge House target)",
  only: ["pp"],
}
const STAFF_DEATH: Item = {
  text: "If a child dies: law enforcement within 1 hour; Child Care Regulation and the parent within 2 hours.",
  src: "TAC §749.503(a)(1); FC-SIR-01.1",
}
const STAFF_PSYCH_ADMIT: Item = {
  text: "Psychiatric admission: tell the caseworker and the SSCC immediately. Email the SSCC within 12 hours of admission where it requires that (2INgage, EMPOWER, OCOK, Saint Francis). Written report within 24 hours.",
  src: "DFPS 24-Hour RCC Requirements (FY26) §8230; FC-SIR-01.1, SSCC-Specific Notifications",
}
const STAFF_AFTER_HOSPITAL: Item = {
  text: "After a hospital stay: weekly suicide risk screenings for at least 30 days, and harmful objects kept away for at least 30 days.",
  src: "TAC §749.137(f)(2)",
}
const STAFF_SFCS: Item = {
  text: "Saint Francis placements: send a safety plan to the Child Case Manager by noon the next business day.",
  src: "SFCS Placement Provider Manual (July 2020) §2.14",
}
const STAFF_RPP_COPY: Item = {
  text: "Send the Runaway Prevention Plan to the caseworker and supervisor within 24 hours of starting it.",
  src: "DFPS 24-Hour RCC Requirements (FY26) §4900",
}
const FOLLOW_UP_STAFF: Item[] = [STAFF_REVIEW, STAFF_SFCS, STAFF_TD_MBH_IDD, STAFF_TFFC, STAFF_STASS, STAFF_BABY]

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
// Talking a child down, and the pointer back to training. Written in Refuge
// House's own words (Jeannie, 12/28/2026): the logic of the training is used,
// the training material itself is not quoted, and the reader is sent back to
// what they practiced.
const TRAINING_REF: Item = {
  text: "Use what you practiced in your emergency behavior intervention training. This tool is a reminder. It does not replace your training.",
  src: "FC-16.06, Training; Refuge House practice, 12/28/2026",
}
// TBRI and the emergency behavior intervention training say the same things in
// different words. These lines put them together by level: connect and talk it
// through while the child can think, say less and give room as it climbs, and
// come back to connection and a plan afterward.
const REPAIR: Item[] = [
  { text: "Wait until you are both calm. Then talk it through in the child's words: what happened and what was hard. Listen without judging.", src: "FC-04.1 §7.1; Crisis Training Curriculum, Module 1" },
  { text: "Keep the child and the behavior apart: the behavior was not okay, and the child is still wanted here.", src: "Crisis Training Curriculum, Module 1; FC-16.06, Training" },
  { text: "Make a plan together: what the child wanted, what they tried, and what they will try next time. Practice it once, as a re-do.", src: "Crisis Training Curriculum, Module 1; FC-16.06, Training" },
  { text: "Go back to the normal routine with something you enjoy together.", src: "FC-04.1 §7.1; Crisis Training Curriculum, Module 1" },
]
const STEADY: Item = {
  text: "Steady yourself first: slow your breathing and lower your voice. A calm adult is what calms a child.",
  src: "Crisis Training Curriculum, Module 1; FC-04.1 §2.1",
}
const SEE_ASK: Item = {
  text: "Say what you see and ask what they are feeling: \"You got quiet. Are you worried?\" Ask what it is about, not why. Say it back to check you understood.",
  src: "Crisis Training Curriculum, Module 1; FC-16.06, Training",
}
const SERIOUS: Item = {
  text: "Take what the child says seriously, even when the reason looks small to you. Follow their lead before you try to lead.",
  src: "Crisis Training Curriculum, Module 1; FC-16.06, Training",
}

const USE_PLAN: Item = {
  text: "Use the child's Personal Safety Plan if there is one: known triggers, what helps, what to avoid.",
  src: "FC-04.1 §1.2, §5.1",
}

// ---------------------------------------------------------------------------
// The paths
// ---------------------------------------------------------------------------

// Strategies and reminders: the prevention half of the tool, shown first.
// Jeannie, 12/28/2026: "I want this to be a resource where we are able to direct
// caregivers early on for strategy and reminders."
export const PREVENT = {
  title: "Strategies and reminders",
  intro: "For any day. You do not need a crisis to use this.",
}
export const PREVENT_OPTIONS: Option[] = [
  { label: "Build connection every day", detail: "Small things that make hard moments rarer", to: "tbriConnect", tone: "green" },
  { label: "A hard moment is coming", detail: "A visit, court, an appointment, a change, bedtime, a known trigger", to: "tbriPrepare", tone: "green" },
  { label: "I see it building", detail: "Early signs. Nothing is wrong yet", to: "level12", tone: "green" },
  { label: "The child will not do what I ask", detail: "Refusing, arguing or pushing limits. No one is in danger", to: "tbriCorrect", tone: "green" },
  { label: "After a hard moment", detail: "Repairing, and planning for next time", to: "tbriRepair", tone: "green" },
  { label: "I am worn down myself", detail: "Reminders for the caregiver", to: "tbriCaregiver", tone: "green" },
]
export const CRISIS = { title: "Something is happening now" }

export const START_OPTIONS: Option[] = [
  { label: "Medical", detail: "Injury, illness, seizure, medicine question", to: "medical", tone: "plain" },
  { label: "Behavior", detail: "Child is upset, escalating, or aggressive", to: "behavior", tone: "plain" },
  { label: "Suicide, self-harm or mental health", detail: "Wanting to die, self-harm, seeing or hearing things, panic", to: "mental", tone: "plain" },
  { label: "Alcohol or drugs", detail: "Overdose, withdrawal, intoxication, relapse", to: "substance", tone: "plain" },
  { label: "The child is leaving, or says they will run", detail: "Heading for the door, packing, or threatening to go", to: "leaving", tone: "plain" },
  { label: "Missing or ran away", detail: "Child is not where they should be", to: "missing", tone: "plain" },
  { label: "Abuse, neglect or trafficking", detail: "Something you saw, heard, or were told", to: "harm", tone: "plain" },
  { label: "Police, an arrest or a ticket", detail: "Police came to the home, or a child was arrested, charged or ticketed", to: "police", tone: "plain" },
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
      PROTECT,
      { text: "Stay with the child if you can do so safely.", src: "FC-04.1 §6.3" },
      BABY_CARE,
      BABY_CALL,
      CALL_ONCALL_AFTER_911,
      HOTLINE_TOGETHER,
      TELL_911_IDD,
      ASK_RN,
      ASK_THERAPIST,
      ASK_LCDC,
      ASSESSMENT_CHILD,
    ],
    after: [WRITE_IT_UP, STASS_WRITE],
    staff: [STAFF_SERIOUS_INCIDENT, STAFF_DEATH, STAFF_MBH_COORD, ...FOLLOW_UP_STAFF],
    next: [
      { label: "The danger has passed", to: "afterDanger", tone: "green" },
    ],
  },

  // ---- Medical --------------------------------------------------------------
  medical: {
    kind: "question",
    title: "How serious is it?",
    notes: [
      { text: "When you are not sure, step up. Calling 911 is never the wrong choice.", src: "Refuge House decision, 12/28/2026" },
      { text: "Severe pain, signs of dehydration, or a heat or cold injury: if a doctor has already seen the child for it, follow the doctor's guidance. If it is new, how bad it is decides the next step: the nurse line, urgent care, an emergency room, or 911.", src: "Refuge House decision, 12/28/2026; AAP, When to Call 911" },
    ],
    signs: {
      heading: "Any one of these is a 911 call",
      items: [
        { text: "Not breathing, trouble breathing or speaking, or blue, gray or purple lips or skin", src: "AAP, When to Call 911; MedlinePlus, Recognizing medical emergencies" },
        { text: "Choking", src: "MedlinePlus, Recognizing medical emergencies" },
        { text: "Unconscious, cannot be woken, or far less alert or responsive than usual", src: "AAP, When to Call 911; MedlinePlus, Recognizing medical emergencies" },
        { text: "A seizure in a child with no known seizure disorder", src: "CDC, First Aid for Seizures; Refuge House decision, 12/28/2026" },
        {
          text: "For a child with a known seizure disorder, follow the seizure plan. Call 911 if the seizure lasts more than 5 minutes, repeats, happens in water, or leaves the child hurt, struggling to breathe or hard to wake",
          src: "CDC, First Aid for Seizures; Refuge House decision, 12/28/2026",
        },
        { text: "Any seizure in a child who has diabetes and passes out, or who is pregnant", src: "CDC, First Aid for Seizures" },
        { text: "Bleeding that will not stop, or a deep or large cut", src: "AAP, When to Call 911" },
        {
          text: "A severe allergic reaction: swelling of the lips, tongue or face, a tight throat, trouble breathing or swallowing, or hives with vomiting, dizziness or fainting. If the child has prescribed epinephrine, give it first, then call 911",
          src: "AAP, Anaphylaxis in Infants & Children; MedlinePlus, Recognizing medical emergencies",
        },
        {
          text: "After a blow to the head: passing out, growing drowsiness, repeated vomiting, confusion, a headache that keeps getting worse, a seizure, slurred speech, weakness, or one pupil larger than the other. For a baby or toddler, also crying that cannot be soothed or refusing to eat",
          src: "CDC HEADS UP, Signs and Symptoms of Concussion; AAP, When to Call 911",
        },
        { text: "Suspected overdose", src: "FC-04.1 §4.2" },
        { text: "Suspected poisoning, or a medicine mistake, when the child has any symptoms", src: "Refuge House decision, 12/28/2026; National Capital Poison Center, Get Help for a Poisoning" },
      ],
    },
    moreSigns: {
      heading: "More 911 signs",
      items: [
        { text: "A deep or large burn, or breathing in smoke", src: "AAP, When to Call 911; MedlinePlus, Recognizing medical emergencies" },
        { text: "A serious injury from a car crash or a fall, a head or spine injury, or nearly drowning", src: "MedlinePlus, Recognizing medical emergencies" },
        { text: "Vomiting blood or coughing up blood", src: "AAP, When to Call 911; MedlinePlus, Recognizing medical emergencies" },
        { text: "Fever with a stiff neck, confusion or unusual sleepiness, or with trouble breathing or poor color", src: "AAP, When to Call 911; MedlinePlus, Recognizing medical emergencies" },
        { text: "A purple or red rash that appears fast or spreads quickly", src: "AAP, When to Call 911" },
      ],
    },
    soonSigns: {
      heading: "Signs that need the nurse line or the doctor now",
      items: [
        { text: "Fever in a child who looks more than mildly ill", src: "AAP, When to Call 911" },
        { text: "Fever of 100.5°F or higher in a baby under 2 months old", src: "AAP, When to Call 911" },
        { text: "A child of any age who seems very ill", src: "AAP, When to Call 911" },
        { text: "Severe vomiting or diarrhea", src: "AAP, When to Call 911" },
        { text: "A cut that probably needs stitches", src: "AAP, When to Call 911" },
        { text: "An animal bite that breaks the skin", src: "AAP, When to Call 911" },
        { text: "A bite or sting with spreading redness and swelling, or signs of illness", src: "AAP, When to Call 911" },
        { text: "A condition named in the child's care plan as needing a call", src: "AAP, When to Call 911" },
        { text: "A blow to the head with none of the 911 signs. Signs can appear hours or days later, so keep watching", src: "CDC HEADS UP, Signs and Symptoms of Concussion" },
      ],
    },
    options: [
      { label: "Life-threatening, or I am not sure", detail: "Any 911 sign", to: "medical911", tone: "red" },
      { label: "Swallowed something harmful, or a medicine mistake", detail: "The wrong medicine, too much medicine, or a product. No symptoms", to: "poisonHelp", tone: "orange" },
      { label: "Needs advice soon", detail: "Not life-threatening, but it cannot wait for office hours", to: "medicalSoon", tone: "orange" },
      { label: "Can wait for office hours", to: "medicalRoutine", tone: "green" },
    ],
  },
  poisonHelp: {
    kind: "outcome",
    title: "Call Poison Help now",
    tone: "orange",
    contacts: ["poison", "911", "rh"],
    now: [
      { text: "If the child has any symptoms, call 911 now.", src: "Refuge House decision, 12/28/2026; National Capital Poison Center, Get Help for a Poisoning" },
      { text: "With no symptoms, call Poison Help right away. Do not wait for symptoms to start.", src: "National Capital Poison Center, Get Help for a Poisoning" },
      { text: "Then call the Case Specialist.", src: "Refuge House call order, 12/26/2026" },
      ASK_THERAPIST,
    ],
    after: [
      { text: "Write down what the child took, how much, when, and what Poison Help told you.", src: "FC-04.1 §7.1" },
    ],
    staff: [
      { text: "Case Specialist decides with the caregiver whether this meets the serious incident standard.", src: "FC-SIR-01.1; TAC §749.503(b)" },
    ],
    next: [{ label: "The child has symptoms", to: "medical911", tone: "red" }],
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
      HOTLINE_TOGETHER,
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
      { text: "Tell the caseworker, supervisor and regional placement unit within 24 hours when a child is hospitalized.", src: "DFPS 24-Hour RCC Requirements (FY26) §1410" },
      STAFF_DEATH,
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
    title: "Tell the Case Specialist, then call the doctor's office",
    tone: "green",
    contacts: ["rh", "starNurse"],
    now: [
      { text: "Tell the Case Specialist when the office opens.", src: "Refuge House call order, 12/26/2026" },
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
    title: "Is anyone at risk of real physical harm?",
    intro: "Think about how big and strong the child is, who could be hurt, and whether they can move away.",
    options: [
      { label: "Yes, and I cannot stop it by moving people apart", detail: "The child or someone else", to: "behavior911", tone: "red" },
      { label: "There is some risk, but I can keep everyone safe for now", to: "level5", tone: "orange" },
      { label: "No, but the child is upset or escalating", to: "level", tone: "yellow" },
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
      PROTECT,
      { text: "Give the child space. Keep them in sight. Keep your voice low.", src: "FC-04.1 §2.1; Crisis Training Curriculum, Module 1" },
      CALL_ONCALL_AFTER_911,
      HOTLINE_TOGETHER,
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
  tbriConnect: {
    kind: "outcome",
    title: "Build connection every day",
    tone: "green",
    stepsFirst: true,
    prevention: true,
    contacts: ["rh"],
    strategies: true,
    strategiesOpen: true,
    strategyGroups: ["Connecting"],
    now: [
      { text: "Connect before you ask for anything: a greeting, eye level, a warm voice.", src: "TBRI Training Curriculum, Connecting Principles; Crisis Training Curriculum, Module 1" },
      { text: "Check in through the day, not only when something is wrong.", src: "Crisis Training Curriculum, Module 1" },
      { text: "Spend a few minutes on something the child chooses. Play counts.", src: "TBRI Training Curriculum, Connecting Principles" },
      { text: "Read the child's mood before you give a direction.", src: "Crisis Training Curriculum, Module 1" },
      { text: "Notice your own mood first. A calm adult is what calms a child.", src: "TBRI Training Curriculum, Connecting Principles; Crisis Training Curriculum, Module 1" },
      USE_PLAN,
    ],
    after: [],
    staff: [],
    next: [
      { label: "A hard moment is coming", to: "tbriPrepare", tone: "green" },
      { label: "I see it building", to: "level12", tone: "yellow" },
    ],
  },
  tbriPrepare: {
    kind: "outcome",
    title: "Get ahead of a hard moment",
    tone: "green",
    stepsFirst: true,
    prevention: true,
    contacts: ["rh"],
    strategies: true,
    strategiesOpen: true,
    strategyGroups: ["Empowering"],
    now: [
      { text: "Food, water and rest first. Offer a snack and a drink before the hard part.", src: "TBRI Training Curriculum, Empowering Principles" },
      { text: "Say what is coming, and when: \"In ten minutes we leave for the visit.\" Then give a second warning.", src: "TBRI Training Curriculum, Empowering Principles; Crisis Training Curriculum, Module 1" },
      { text: "Keep the routine. If today is different, say how.", src: "TBRI Training Curriculum, Empowering Principles" },
      { text: "Offer two choices you can live with, so the child has a say.", src: "TBRI Training Curriculum, Correcting Principles; Crisis Training Curriculum, Module 1" },
      { text: "Have something ready that helps this child settle: something to hold, music, movement, a quiet spot.", src: "TBRI Training Curriculum, Empowering Principles" },
      { text: "Practice the calming skill now, while things are calm. It is not learned in the middle of a hard moment.", src: "TBRI Training Curriculum, Empowering Principles; Crisis Training Curriculum, Module 1" },
      { text: "If a known trigger is coming, such as a visit, court or an anniversary, tell the Case Specialist ahead of time.", src: "FC-04.1 §1.2" },
      USE_PLAN,
      ...IDD_CALM,
    ],
    after: [],
    staff: [],
    next: [
      { label: "I see it building", to: "level12", tone: "yellow" },
      { label: "It is getting bigger", to: "level", tone: "orange" },
    ],
  },
  tbriCorrect: {
    kind: "outcome",
    title: "Correct without losing the connection",
    tone: "green",
    stepsFirst: true,
    prevention: true,
    contacts: ["rh"],
    strategies: true,
    strategiesOpen: true,
    strategyGroups: ["Connecting", "Correcting"],
    now: [
      { text: "Check the need first: hungry, tired, scared, overwhelmed? Behavior is often a need the child cannot say.", src: "TBRI Training Curriculum, Empowering Principles; Crisis Training Curriculum, Module 1" },
      { text: "Get close and calm. Use few words and a warm, firm voice.", src: "TBRI Training Curriculum, Correcting Principles" },
      { text: "Share power: offer two choices, or ask for a compromise.", src: "TBRI Training Curriculum, Correcting Principles" },
      { text: "Offer a re-do: \"Try that again with respect.\" Practice the right way once, then let it go.", src: "TBRI Training Curriculum, Correcting Principles" },
      { text: "Start with the lightest response that works. Playful first. Add structure only if you need it.", src: "TBRI Training Curriculum, Correcting Principles" },
      { text: "Correct the behavior, not the child. Keep it short, and about what to do next.", src: "TBRI Training Curriculum, Correcting Principles" },
      { text: "When it is done, it is done. Come back to connection.", src: "TBRI Training Curriculum, Correcting Principles" },
      SERIOUS,
      USE_PLAN,
      ...IDD_CALM,
    ],
    after: [],
    staff: [],
    next: [
      { label: "I see it building", to: "level12", tone: "yellow" },
      { label: "It is getting bigger", to: "level", tone: "orange" },
    ],
  },
  tbriRepair: {
    kind: "outcome",
    title: "Repair, and plan for next time",
    tone: "green",
    stepsFirst: true,
    prevention: true,
    contacts: ["rh"],
    now: [
      { text: "Reconnect first: \"We're okay. I still care about you.\" Offer water and a snack.", src: "FC-04.1 §7.1; Crisis Training Curriculum, Module 1" },
      ...REPAIR,
      { text: "Tell the Case Specialist what set it off and what helped, so it goes into the child's plan.", src: "FC-04.1 §7.1, §1.2" },
    ],
    after: [],
    staff: [],
    next: [
      { label: "It was a crisis. Show me the follow-up steps", to: "afterCrisis", tone: "plain" },
      { label: "A restraint was used", to: "restraint", tone: "plain" },
    ],
  },
  tbriCaregiver: {
    kind: "outcome",
    title: "Take care of yourself too",
    tone: "green",
    stepsFirst: true,
    prevention: true,
    contacts: ["rh"],
    now: [
      { text: "Notice your own signs: a short temper, dread, trouble sleeping. They are common in this work, and they are a signal, not a failing.", src: "TBRI Training Curriculum, Caring for the caregiver" },
      { text: "Step away for a few minutes when another adult can cover.", src: "TBRI Training Curriculum, Caring for the caregiver" },
      { text: "Keep one or two daily practices that work for you: a walk, quiet time, a call to a friend, sleep.", src: "TBRI Training Curriculum, Caring for the caregiver" },
      { text: "Ask for support early. You do not need a crisis to call the Case Specialist.", src: "FC-04.1 §7.1; Refuge House practice, 12/28/2026" },
    ],
    after: [],
    staff: [],
    next: [{ label: "I need to talk it through with someone now", to: "unsureCall", tone: "plain" }],
  },
  level12: {
    kind: "outcome",
    title: "Stay close and check in",
    tone: "green",
    stepsFirst: true,
    prevention: true,
    contacts: ["rh"],
    strategies: true,
    strategiesOpen: true,
    now: [
      { text: "Check in often. Connect before you ask for anything.", src: "FC-04.1 §2.1; Crisis Training Curriculum, Module 1" },
      { text: "Meet the need early: food, water, rest, movement, quiet.", src: "FC-04.1 §2.1; Crisis Training Curriculum, Module 1" },
      SEE_ASK,
      SERIOUS,
      { text: "If something needs to change, work it out together: two choices, a compromise or a re-do. Ask what they want, what they have tried, and what they are willing to try.", src: "Crisis Training Curriculum, Module 1; FC-16.06, Training" },
      TRAINING_REF,
      USE_PLAN,
      ...IDD_CALM,
      STASS_CALM,
    ],
    after: [
      { text: "Tell the Case Specialist about any new trigger or warning sign.", src: "FC-04.1 §1.2" },
      { text: "If the early sign is talk of dying, running away or using, go back and choose that path.", src: "FC-04.1 §4.4, §11, §12A" },
      { text: "You can ask Refuge House for a suicide risk screening at any time.", src: "TAC §749.137(d)(4)(D)" },
      STASS_WRITE,
    ],
    staff: [
      { text: "Belong placements: tell the Case Care Specialist early when behavior is building.", src: "Belong Stage I & II Provider Manual (Aug 2025) p.29" },
    ],
    next: [{ label: "It is getting bigger", to: "level", tone: "orange" }],
  },
  level3: {
    kind: "outcome",
    title: "Slow things down",
    tone: "yellow",
    contacts: ["rh"],
    strategies: true,
    strategiesOpen: true,
    now: [
      STEADY,
      { text: "Give space, and keep one calm person nearby.", src: "FC-04.1 §2.1" },
      { text: "Drop demands. Offer two simple choices.", src: "FC-04.1 §2.1, §3.2" },
      { text: "Offer sensory tools: something to hold, music, movement, a drink.", src: "FC-04.1 §2.1" },
      SEE_ASK,
      SERIOUS,
      { text: "Go one step at a time. Ask what they want right now, and find one small next step you can both live with.", src: "Crisis Training Curriculum, Module 1; FC-16.06, Training" },
      TRAINING_REF,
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
      STEADY,
      { text: "Say very little. Stay near but out of reach, and give more room if the child wants it.", src: "FC-04.1 §2.1; Crisis Training Curriculum, Module 1" },
      { text: "You can name the feeling once: \"You are really upset. I am here.\" Do not ask questions or explain.", src: "Crisis Training Curriculum, Module 1; FC-16.06, Training" },
      { text: "Ask for nothing except safety.", src: "FC-04.1 §2.1" },
      TRAINING_REF,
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
      PROTECT,
      STEADY,
      { text: "Stay out of reach and keep the child in sight.", src: "Crisis Training Curriculum, Module 1; FC-16.06, Training" },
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
    title: "Was the child physically held because of their behavior?",
    intro: "This includes a hold of less than a minute. Keeping a child away from a hazard, or the everyday help a child needs, is not a hold.",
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
      ...REPAIR,
      { text: "Ask for support for yourself. A Refuge House debrief with you is due within 24 hours.", src: "FC-04.1 §7.1" },
      { text: "If alcohol or drugs played a part, say so plainly and without blame.", src: "FC-04.1 §4.3", only: ["su"] },
      STASS_WRITE,
    ],
    staff: [
      { text: "Debrief with the child and with the foster parents within 24 hours.", src: "FC-04.1 §7.1" },
      ...FOLLOW_UP_STAFF,
      { text: "Check the SSCC's own list of incidents to report. OCOK wants a report for every behavioral incident.", src: "OCOK Operations Manual (Rev. 7-1-2025) §4.10; FC-SIR-01.1" },
      { text: "Arrange added supports within 1 week: therapy, medication review, respite, training.", src: "FC-04.1 §7.2" },
    ],
    next: [
      { label: "Someone is in danger", to: "danger", tone: "red" },
      { label: "It is starting again", to: "level", tone: "orange" },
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
      { text: "Give the child a private chance to talk about it as soon as possible, and within 24 hours: what led to it, what you tried first, and what would help next time.", src: "FC-16.06.1, Immediately After the Restraint; TAC §749.1621(a)(1)" },
      { text: "Talk with any child who saw it.", src: "FC-16.06.1; TAC §749.1621(a)(3)" },
      { text: "Help the child return to normal activities.", src: "TAC §749.1621(a)(2)" },
      { text: "Turn in a restraint report within 24 hours for every hold used because of behavior, even one under a minute (FC 16-A, or FC 16-B for a hold under one minute).", src: "Refuge House decision, 12/28/2026; FC-16.06.1, Documentation; OCOK Operations Manual §4.10" },
      { text: "Include what you tried first, start and end times, who was there and who saw it, what you told the child they needed to do to be let go, how the child reacted, and any injury.", src: "TAC §749.1623(a)" },
      STASS_WRITE,
    ],
    staff: [
      { text: "Check for injury and arrange medical care if needed.", src: "FC-16.06.1, Documentation" },
      STAFF_SERIOUS_INCIDENT,
      { text: "Talk with each caregiver who took part, and review the written record, within 72 hours.", src: "TAC §749.1621(b), §749.1623(b); FC-16.06.1" },
      { text: "Send written notice to the parent or managing conservator within 72 hours, for every hold.", src: "TAC §749.1625; Refuge House decision, 12/28/2026, for a hold under one minute" },
      { text: "Send the restraint record to the caseworker and contract manager within 48 hours.", src: "DFPS 24-Hour RCC Requirements (FY26) §4721" },
      { text: "Check the count. Four restraints in 7 days, or 13 in 30 days, requires a service planning team review within 30 days. Four such reviews in 90 days requires an exam by a mental health professional.", src: "TAC §749.1631(a), (c); FC-16.06.1, Triggered Review" },
      { text: "If the caregiver is unsure whether it was a restraint, treat it as one. Only the Program Director may decide otherwise, in writing.", src: "Refuge House decision, 12/28/2026" },
      ...FOLLOW_UP_STAFF,
    ],
    next: [
      { label: "The child is hurt or not breathing right", to: "medical911", tone: "red" },
      { label: "Go to general follow-up", to: "afterCrisis", tone: "plain" },
    ],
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
      { text: "Give first aid if you know how, until help arrives.", src: "TAC §749.137(g)(2)(A)" },
      { text: "Do not leave the child alone.", src: "FC-04.1 §6.3, §11" },
      { text: "Move the other children out of the area.", src: "TAC §749.137(g)(2)(C)" },
      { text: "Move anything harmful out of reach if you can do it safely.", src: "FC-04.1 §6.3, §11" },
      NO_CONSENT_PSYCH,
      BABY_CARE,
      CALL_ONCALL_AFTER_911,
      HOTLINE_TOGETHER,
      TELL_911_IDD,
      ASK_THERAPIST,
      ASSESSMENT_CHILD,
    ],
    after: [
      WRITE_IT_UP,
      { text: "Watch the other children closely. They may need support too.", src: "FC-04.1 §7.1, §11" },
      AFTER_HOSPITAL,
    ],
    staff: [
      { text: "Report a suicide attempt to Child Care Regulation and the SSCC as soon as aware, and to the parent as soon as the child is safe.", src: "TAC §749.503(a)(12); FC-04.1 §14" },
      STAFF_SERIOUS_INCIDENT,
      STAFF_PSYCH_ADMIT,
      { text: "Meet with the child in the home within 24 hours of any return from the hospital.", src: "TAC §749.137(f)(1); FC-04.1 §11" },
      STAFF_AFTER_HOSPITAL,
      STAFF_DEATH,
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
      NO_CONSENT_PSYCH,
      BABY_CARE,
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
      AFTER_HOSPITAL,
    ],
    staff: [
      { text: "Screen for suicide risk immediately, at any age.", src: "TAC §749.137(d)(4)(D)" },
      { text: "High risk: refer to a mental health professional immediately. Potential risk: refer within 24 hours.", src: "FC-04.1 §11; TAC §749.137(e)" },
      { text: "Update the Personal Safety Plan and tell every caregiver.", src: "FC-04.1 §11" },
      STAFF_PSYCH_ADMIT,
      STAFF_AFTER_HOSPITAL,
      STAFF_SFCS,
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
      NO_CONSENT_PSYCH,
      TELL_911_IDD,
      { text: "Staring, repeated movements or sudden confusion can be a seizure. Treat it as medical and ask for the Registered Nurse.", src: "Crisis Training Curriculum 2B-5; FC-04.1 §2.2", only: ["idd"] },
      { text: "Hallucinations can be severe withdrawal. That is a 911 call.", src: "FC-04.1 §4.1", only: ["su"] },
      ASK_THERAPIST,
      ASSESSMENT_CHILD,
    ],
    after: [WRITE_IT_UP, STASS_WRITE],
    staff: [
      { text: "Consult on whether hospital care is needed, and support the family through it.", src: "FC-04.1 §3.3, §6.3" },
      STAFF_PSYCH_ADMIT,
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
      HOTLINE_TOGETHER,
      { text: "Tell responders what was taken, how much and when, if you know.", src: "FC-04.1 §4.2 (follow responder instructions)" },
      ASK_THERAPIST,
      ASK_LCDC,
    ],
    after: [WRITE_IT_UP, { text: "Stick to the facts, without blame.", src: "FC-04.1 §4.3" }],
    staff: [
      { text: "Refuge House goes to the home or hospital and tells the Treatment Director.", src: "FC-04.1 §4.2" },
      STAFF_DEATH,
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
      HOTLINE_TOGETHER,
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
      STAFF_RPP_COPY,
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
      HOTLINE_MISSING,
      { text: "Keep searching while you wait, and keep your phone free.", src: "FC-SIR-01.1; TAC §749.513 (efforts to locate)" },
      { text: "Give police a photo, what the child was wearing, and any medical needs.", src: "FC-SIR-01.1; TAC §749.513 (efforts to locate)" },
      { text: "Tell police how the child communicates and what draws or frightens them.", src: "FC-04.1 §2.2; FC-IDD-01 §5.5", only: ["idd"] },
      ASK_THERAPIST,
      ASSESSMENT_CHILD,
    ],
    after: [
      { text: "Write down when you noticed, where you looked, who you called and at what time, the police report number and the hotline reference number.", src: "FC-SIR-01.1; TAC §749.513, §749.591(a)" },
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
      HOTLINE_MISSING,
      { text: "Call 911 now if the child cannot keep themselves safe outdoors or near water or traffic.", src: "FC-04.1 §3.3; FC-IDD-01 §5.5", only: ["idd"] },
      ASK_THERAPIST,
      ASSESSMENT_CHILD,
    ],
    after: [
      { text: "Write down when you noticed, where you looked, who you called and at what time, the police report number and the hotline reference number.", src: "FC-SIR-01.1; TAC §749.513, §749.591(a)" },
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
      HOTLINE_MISSING,
      { text: "If a young parent left without the baby, care for the baby and say so when you call.", src: "Pregnant & Parenting Youth Add-On §8.3", only: ["pp"] },
      { text: "Call 911 now if you learn the child may have been taken, may be trafficked, or does not mean to come back.", src: "FC-04.1 §12; TAC §749.503(a)(10)" },
      { text: "Tell the Case Specialist if the child may have left to use substances.", src: "FC-04.1 §4.1", only: ["su"] },
      { text: "Call 911 now if the child cannot keep themselves safe outdoors or near water or traffic.", src: "FC-04.1 §3.3; FC-IDD-01 §5.5", only: ["idd"] },
      ASK_THERAPIST,
      ASSESSMENT_CHILD,
    ],
    after: [
      { text: "Write down when you noticed, where you looked, who you called and at what time, the police report number and the hotline reference number.", src: "FC-SIR-01.1; TAC §749.513, §749.591(a)" },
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
      { text: "If the child says someone hurt or used them, listen and do not ask more about it. Then go to the abuse and trafficking path.", src: "FC-04.1 §12; TAC §749.592, technical assistance" },
      { text: "Check for signs of substance use.", src: "FC-04.1 §4.1", only: ["su"] },
      ASK_THERAPIST,
    ],
    after: [
      { text: "Within 24 hours, talk with the child: what led to leaving, where they went and who they were with, how they are, and what would help next time. The child may say no, or ask for someone else.", src: "TAC §749.592(a) and technical assistance" },
      { text: "Let the child go back to normal activities, unless something that happened makes one unsafe.", src: "TAC §749.592(b)" },
      { text: "Write down when the child came back and what they told you, in their words.", src: "FC-SIR-01.1; TAC §749.513, §749.592(c)" },
    ],
    staff: [
      { text: "Talk with the child about why they left, and screen for trafficking and other crimes.", src: "FC-04.1 §12" },
      { text: "If trafficking or abuse is suspected, notify police and DFPS immediately, no later than 8 hours.", src: "FC-04.1 §12" },
      { text: "Make sure the child is debriefed within 24 hours of return, and that it is documented.", src: "TAC §749.590, §749.592" },
      { text: "Update the Personal Safety Plan and the Runaway Prevention Plan. A new prevention plan is due within 48 hours.", src: "FC-04.1 §12, §12A" },
      STAFF_RPP_COPY,
      STAFF_SFCS,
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
    intro: "You do not need proof, and you do not need permission. You may always call the Abuse Hotline yourself: 1-800-252-5400.",
    options: [
      { label: "The child is in danger right now", to: "danger", tone: "red" },
      { label: "Someone in the home or at Refuge House may have hurt the child", detail: "Another caregiver, another child in the home, or staff", to: "abuseOurs", tone: "red" },
      { label: "Sexual behavior between children", detail: "Even if both seem willing", to: "abuseOurs", tone: "red" },
      { label: "The child told me about something from before they came to us", detail: "A birth, kinship or earlier foster home", to: "outcryPrior", tone: "orange" },
      { label: "Someone outside may have hurt the child", detail: "At a visit, at school, or anywhere else", to: "abuse", tone: "red" },
      { label: "Trafficking", detail: "Someone is using the child for sex, labor or money", to: "trafficking", tone: "red" },
    ],
  },
  abuseOurs: {
    kind: "outcome",
    title: "Call the Case Specialist now. You report it together.",
    tone: "red",
    contacts: ["rh", "hotline", "911"],
    now: [
      { text: "Make sure the child is safe. Call 911 if there is danger now.", src: "FC-SIR-01.1, Workflow; FC-04.1 §3.3" },
      { text: "Keep the children involved apart and in sight.", src: "FC-04.1 §3.2; TAC §749.955(b)(2)" },
      { text: "Call the Case Specialist now. Refuge House calls the Abuse Hotline with you on the line, so everything is reported accurately.", src: "Refuge House practice, 12/28/2026; TAC §749.509(b)" },
      { text: "If you cannot reach Refuge House right away, call the hotline yourself. Do not wait.", src: "Refuge House practice, 12/28/2026; Texas Family Code §261.101" },
      { text: "Sexual behavior between children is reported even if both seem willing, when one is more than two years older or much less mature.", src: "TAC §749.503(a)(5)" },
      { text: "Listen. Do not question the child or anyone else about what happened.", src: "FC-SIR-01.1, Workflow" },
      ASK_THERAPIST,
    ],
    after: [
      { text: "Write down what you saw and heard, using the child's own words.", src: "FC-SIR-01.1, Required Written Report Content" },
      { text: "Write down the hotline reference number, the name or ID of the person on the call, and the time.", src: "FC-SIR-01.1, Mandatory Direct Reporting" },
    ],
    staff: [
      { text: "Call the hotline with the foster parent on the line. The incident report names everyone who was on the call.", src: "Refuge House practice, 12/28/2026; TAC §749.509" },
      { text: "Report to Child Care Regulation as soon as aware, including whether the child will be moved. Tell the parent or managing conservator as soon as the child is safe.", src: "TAC §749.503(a)(3)–(5); FC-SIR-01.1" },
      { text: "Tell the SSCC immediately.", src: "OCOK Operations Manual §4.10; Belong Provider Manual p.49" },
      { text: "For abuse between children, record the difference in size, age and development.", src: "OCOK Operations Manual §4.10, p.87" },
      STAFF_SERIOUS_INCIDENT,
    ],
  },
  outcryPrior: {
    kind: "outcome",
    title: "Call the Case Specialist now. Refuge House checks whether it is new.",
    tone: "orange",
    contacts: ["rh", "hotline", "911"],
    now: [
      { text: "Listen and stay calm. Say: \"I'm glad you told me.\" Do not ask for details.", src: "Crisis Training Curriculum 2A-2; FC-SIR-01.1, Workflow" },
      { text: "Call the Case Specialist now. Refuge House asks the caseworker whether this is new.", src: "Refuge House practice, 12/28/2026" },
      { text: "If it is new, call the Abuse Hotline yourself, then give Refuge House the reference number.", src: "Refuge House practice, 12/28/2026; Texas Family Code §261.101" },
      { text: "If you have no answer by the end of the day, call the hotline yourself.", src: "Refuge House practice, 12/28/2026; Texas Family Code §261.101" },
      { text: "If the child is in danger now, or the person can still reach the child, call 911 or the hotline now.", src: "FC-04.1 §3.3; Texas Family Code §261.101" },
      ASK_THERAPIST,
    ],
    after: [
      { text: "Write down what the child said, in the child's own words, and when.", src: "FC-SIR-01.1, Required Written Report Content" },
    ],
    staff: [
      { text: "Ask the caseworker the same day whether the outcry is new. Record who answered, and when.", src: "Refuge House practice, 12/28/2026" },
      { text: "New, or no answer by the end of the day: the report is made. Write the incident report with the hotline information and send it to the caseworker.", src: "Refuge House practice, 12/28/2026; Texas Family Code §261.101" },
      { text: "Not new: record the caseworker's confirmation. Tell the child's therapist.", src: "Refuge House practice, 12/28/2026; DFPS 24-Hour RCC Requirements (FY26) §1410" },
    ],
    next: [
      { label: "The child is in danger now", to: "danger", tone: "red" },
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
      { text: "Tell the SSCC immediately.", src: "OCOK Operations Manual §4.10; Belong Provider Manual p.49" },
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
      { text: "Tell the SSCC at once.", src: "OCOK Operations Manual §4.10; Belong Provider Manual p.49" },
      STAFF_SERIOUS_INCIDENT,
      { text: "Complete a Runaway Prevention Plan within 48 hours.", src: "FC-04.1 §12A" },
    ],
  },


  // ---- The child is leaving ----------------------------------------------------
  leaving: {
    kind: "outcome",
    title: "Stay calm, stay near, and call the Case Specialist",
    tone: "orange",
    contacts: ["rh", "911"],
    holds: true,
    now: [
      { text: "Do not block the door or hold the child, unless someone is about to suffer real physical harm.", src: "Refuge House practice, 12/28/2026; TAC §749.1601(b), §749.43(69)" },
      { text: "Go with the child, or keep them in sight, if you safely can.", src: "TAC §749.955(b)(2)" },
      { text: "Listen. Ask what they need right now. Offer a break, a walk together, or a call to someone they trust.", src: "DFPS 24-Hour RCC Requirements (FY26) §4900" },
      { text: "Call the Case Specialist now.", src: "FC-04.1 §3.2, §12A" },
      { text: "A child who does not understand danger, or is under 6 by age or development, must be kept safe. Keeping that child from a street or other hazard is not a hold.", src: "Refuge House practice, 12/28/2026; TAC §749.955(b)(3), (4)" },
      { text: "Call 911 if the child is in danger, or leaves and cannot keep themselves safe.", src: "FC-04.1 §3.3, §12" },
      BABY_CARE,
      ASK_THERAPIST,
      ASSESSMENT_CHILD,
    ],
    after: [
      { text: "Write down what the child said about leaving and what helped.", src: "DFPS 24-Hour RCC Requirements (FY26) §4900" },
      STASS_WRITE,
    ],
    staff: [
      { text: "Complete a Runaway Prevention Plan within 48 hours, with the child's input.", src: "DFPS 24-Hour RCC Requirements (FY26) §4900; FC-04.1 §12A" },
      STAFF_RPP_COPY,
      STAFF_SFCS,
    ],
    next: [
      { label: "The child has left", to: "missing", tone: "red" },
      { label: "It is settling", to: "afterCrisis", tone: "green" },
    ],
  },

  // ---- Police, an arrest or a ticket -------------------------------------------
  police: {
    kind: "outcome",
    title: "Call the Case Specialist now",
    tone: "orange",
    contacts: ["rh", "hotline"],
    now: [
      { text: "Call the Case Specialist as soon as police come to the home, a child is arrested or charged, or a child gets a ticket at school.", src: "TAC §749.503(a)(6), (7); FC-SIR-01.1" },
      { text: "Tell Refuge House too if an adult in the home is arrested, or police serve a search warrant.", src: "TAC §749.503(e)(7), (8)" },
      HOTLINE_TOGETHER,
      ASK_THERAPIST,
    ],
    after: [
      WRITE_IT_UP,
      { text: "Write down the officers' names, their agency and any report number.", src: "TAC §749.511(4), (8)" },
    ],
    staff: [
      { text: "Child arrested or charged, or police responded: report to Child Care Regulation within 24 hours, and tell the parent as soon as aware.", src: "TAC §749.503(a)(6)" },
      { text: "Child detained: within 24 hours, tell the caseworker and supervisor in writing where the child is and whether the child may come back.", src: "DFPS 24-Hour RCC Requirements (FY26) §8231" },
      { text: "Ticket at school with no detention: tell the parent within 24 hours.", src: "TAC §749.503(a)(7)" },
      { text: "Adult arrested, or a search warrant: report to Child Care Regulation as soon as aware.", src: "TAC §749.503(e)(7), (8)" },
      STAFF_SERIOUS_INCIDENT,
      STAFF_SFCS,
    ],
    next: [
      { label: "Someone is in danger", to: "danger", tone: "red" },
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
      HOTLINE_TOGETHER,
      { text: "Bring medicines, medical equipment and communication devices if you can do it safely.", src: "FC-04.1 §13 (medical and sensory needs)", only: ["idd"] },
      { text: "When you get where you are going, tell Refuge House where everyone is and how each child is.", src: "DFPS 24-Hour RCC Requirements (FY26) §1640; TAC §749.503(e)(3)" },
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
    { text: "Tell the caseworker and supervisor in writing whether the child may come back.", src: "DFPS 24-Hour RCC Requirements (FY26) §8232" },
    STAFF_SFCS,
  ]
}

// ---------------------------------------------------------------------------
// Physical holds (shown closed on the danger and Level 5 screens)
// ---------------------------------------------------------------------------

export const HOLDS: Item[] = [
  { text: "Safety comes first. If someone is in danger, call 911 now.", src: "FC-04.1 §3.3; FC-16.06, Authorized Use" },
  { text: "A hold here means holding a child because of their behavior or aggression. Keeping a child safe from a hazard, and the help a child needs in daily life, are not holds.", src: "FC-16.06, Refuge House Practice; FC-16.06, What Counts as a Restraint" },
  { text: "Use your TBRI skills before you think about a hold: a low, soft voice, space, food or water, two simple choices. The aim is never to need a hold.", src: "FC-16.06, Policy; FC-04.1 §3.2; TAC §749.1601(b)" },
  { text: "Call the Case Specialist early, while the child is still escalating, so help comes before a hold is needed.", src: "Refuge House practice; FC-04.1 §3.2" },
  { text: "If the child hits, kicks, grabs, bites or pulls hair, get out of reach first. Step back, get free the way your training taught you, and move to a safe distance. Getting away comes before any hold.", src: "FC-16.06, Training; Refuge House practice, 12/28/2026" },
  { text: "You may protect yourself and anyone else from being hurt. Step between, block a blow, move the other person away, or free someone who is grabbed the way your training taught you. An action that only breaks contact and lets the child go is not a hold.", src: "FC-16.06, Protection of Self and Others" },
  { text: "Use the least force that stops the harm, only while the danger lasts. Never hit, kick or use force meant to cause pain.", src: "FC-16.06, Protection of Self and Others" },
  { text: "A hold is the last resort. Use one only if someone is about to suffer real physical harm and help cannot get there in time. Never use one to punish or to get a child to comply.", src: "Refuge House practice; TAC §749.1601(b); FC-16.06, Authorized Use" },
  { text: "Think about the harm, not the behavior: how big and strong the child is, who could be hurt, and whether they can move away. If moving people apart will work, do that.", src: "Refuge House practice; TAC §749.1601(b)" },
  { text: "Keeping a child away from a hazard, like a street or a stove, is not a hold. Do it, and let go when the danger is over.", src: "Refuge House practice; TAC §749.955(b)(3)" },
  { text: "If a child's behavior is about to cause real physical harm, any caregiver may hold the child for up to 1 minute.", src: "TAC §749.1601(b), (f); §749.1605(c)" },
  { text: "Never hold longer than 1 minute. Refuge House training teaches you to protect yourself and others, not to restrain a child. Call for help.", src: "FC-16.06, Refuge House Practice; FC-16.06.1, Physical Techniques; TAC §749.1601(d), (f)" },
  { text: "If someone's life is in danger and nothing less will stop it, call 911 and do what is needed to stop the harm. Use the least force that will, and stop when the danger ends. Then tell the Case Specialist everything you did.", src: "FC-16.06, Protection of Self and Others" },
  TRAINING_REF,
  { text: "Use the least force that works.", src: "TAC §749.1603(b)(1)" },
  { text: "Watch the child's face and breathing the whole time. Tell them what they need to do for you to let go.", src: "TAC §749.1603(b)(3), §749.1605(a); FC-16.06.1" },
  { text: "Let go at once if the child has trouble breathing, changes color, vomits or seems confused. Call 911.", src: "FC-16.06.1, During a Personal Restraint" },
  { text: "Let go as soon as the danger ends, and always within 1 minute.", src: "FC-16.06, Refuge House Practice; TAC §749.1601(f)" },
  { text: "Never face-down or face-up. Never take a child to the ground. Never twist a limb or put arms behind the back. Never pressure points, tying, locking a child in a room, or medicine to control behavior.", src: "FC-16.06, Prohibited Forms; TAC §749.1605(a)(2); Refuge House decision, 12/28/2026 (ground holds)" },
  { text: "Never hold a young adult, 18 or older.", src: "Refuge House decision, 12/28/2026; FC-16.06 revision pending" },
  { text: "Touch can make overload worse. Clear the space around the child instead when you can, and call the Case Specialist sooner.", src: "Crisis Training Curriculum 2B-4", only: ["idd"] },
]

// ---------------------------------------------------------------------------
// TBRI strategies and the notes panel
// ---------------------------------------------------------------------------

export const STRATEGIES: { group: string; items: string[] }[] = [
  {
    group: "Connecting",
    items: ["Got on the child's eye level", "Used a warm, soft voice", "Said what I saw and asked about the feeling", "Listened and said it back", "Matched their energy, then brought it down", "Offered healthy touch, if welcome"],
  },
  {
    group: "Empowering",
    items: ["Offered food, water, rest or movement", "Offered a sensory tool", "Changed the space: light, noise, room", "Offered two choices"],
  },
  {
    group: "Correcting",
    items: ["Offered a compromise", "Offered a re-do", "Stayed with the child (time-in)", "Made a plan together for next time"],
  },
]
export const STRATEGY_RESULTS = ["Helped", "No change", "Made it worse"] as const

export const TRIGGERS = ["Sensory overload", "Transition or change", "Hunger, tired, sick or in pain", "Fear", "Loss of control", "Trauma reminder or anniversary", "Conflict with another child", "Limit or correction", "Visit, court or phone call"]
export const SIGNS = ["Breathing changed", "Face changed", "Body tense", "Voice changed", "Pulled away", "More stimming", "Avoided eye contact"]

export const TIPS: { title: string; items: string[] }[] = [
  { title: "When the child is angry", items: ["Look for the fear or the loss of control underneath", "Take it seriously. Do not argue the facts", "Follow their lead before you try to lead"] },
  { title: "When the child is afraid", items: ["Make what happens next predictable", "Use a calm, reassuring voice", "Do not corner them"] },
  { title: "When the child needs control", items: ["Offer two choices you can live with", "Listen before you direct", "Look for a compromise"] },
  { title: "When it is too much", items: ["Lower the noise and light", "Offer something to hold or wear", "Say less"] },
]
