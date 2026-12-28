// ---------------------------------------------------------------------------
// Usage events: the one place the tool reports what happened on screen.
//
// TODAY THIS DOES NOTHING. `record` stores nothing and sends nothing. It exists
// so that, when the tool is in production and Jeannie decides to count how it
// is used, the counting is switched on here and nowhere else.
// (Jeannie, 12/28/2026: a future to-do; only the supporting structure for now.)
//
// What an event may carry: which screen, which answer, which phone button,
// which outside link, the service package chosen, whether the baby box is
// ticked, and whether this visit is practice. All of these are choices from
// fixed lists.
//
// What an event must never carry: anything a person typed (the notes panel),
// a name, a phone number, an address, a location, or anything that identifies
// a caregiver, a child or a device. The tool holds no child information.
//
// Screen ids (the keys of STEPS in content.ts) are the vocabulary of these
// events. Renaming one breaks any count that spans the rename, so treat a
// screen id as permanent once the tool is in production: add new ones, retire
// old ones, do not reuse.
// ---------------------------------------------------------------------------

export type UsageEvent =
  | { type: "open" } // the tool was opened
  | { type: "answer"; from: string; to: string } // a choice on a question, start or result screen
  | { type: "back"; from: string }
  | { type: "startOver"; from: string; depth: number }
  | { type: "call"; screen: string; number: string } // a phone button was tapped; `number` is the published line, never a personal one
  | { type: "link"; screen: string; href: string } // an outside "More information" page was opened
  | { type: "panel"; screen: string; panel: string; open: boolean } // a closed panel was opened or closed (needs data-panel on the <details>)
  | { type: "package"; screen: string; pkg: string | null }
  | { type: "baby"; screen: string; on: boolean }

/** Where and how the tool is being used. Fixed values only. */
export interface UsageContext {
  /** "preview" on the preview site, "production" anywhere else. */
  site: "preview" | "production"
  /**
   * True when the address carries ?practice=1. A way for staff, trainers and
   * the curious to mark a visit as a try-out, so it can be set apart from real
   * use. Unmarked try-outs will still happen; counts are read with that in mind.
   */
  practice: boolean
  /** "phone" under 768 px wide, else "desktop". No device details. */
  layout: "phone" | "desktop"
}

export function usageContext(): UsageContext {
  if (typeof window === "undefined") return { site: "production", practice: false, layout: "desktop" }
  return {
    site: window.location.hostname.startsWith("preview") ? "preview" : "production",
    practice: new URLSearchParams(window.location.search).get("practice") === "1",
    layout: window.innerWidth < 768 ? "phone" : "desktop",
  }
}

/** Off until Jeannie turns it on. Nothing reads this elsewhere. */
export const USAGE_COUNTING_ON = false

/**
 * Report one thing that happened. A no-op today.
 * When counting is built, this is the only function that changes.
 */
export function record(event: UsageEvent): void {
  if (!USAGE_COUNTING_ON) return
  // Deliberately empty. See the note at the top of this file.
  void event
}
