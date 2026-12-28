"use client"

import { useEffect, useRef, useState } from "react"
import { AlertTriangle, ArrowLeft, ChevronRight, ClipboardCopy, FileText, Link2, MessageSquare, Phone, Printer, RotateCcw, Shield } from "lucide-react"
import {
  BABY,
  CRISIS,
  MORE,
  PREVENT,
  PREVENT_OPTIONS,
  RESOURCES,
  CONTACTS,
  FOLLOWS,
  HOLDS,
  PACKAGES,
  SIGNS,
  START_OPTIONS,
  STEPS,
  STRATEGIES,
  STRATEGY_RESULTS,
  TALK,
  TIPS,
  TRIGGERS,
  type ContactId,
  type Item,
  type Option,
  type Outcome,
  type PackageChoice,
  type PackageId,
  type Question,
  type Tone,
} from "./content"
import { record } from "./events"

// Full class names, never built from strings: Tailwind drops classes it cannot see.
const TONES: Record<Tone, { option: string; panel: string; heading: string }> = {
  red: { option: "border-red-700 bg-red-50 hover:bg-red-100", panel: "border-red-700 bg-red-50", heading: "text-red-900" },
  orange: { option: "border-orange-600 bg-orange-50 hover:bg-orange-100", panel: "border-orange-600 bg-orange-50", heading: "text-orange-950" },
  yellow: { option: "border-yellow-600 bg-yellow-50 hover:bg-yellow-100", panel: "border-yellow-600 bg-yellow-50", heading: "text-yellow-950" },
  green: { option: "border-green-700 bg-green-50 hover:bg-green-100", panel: "border-green-700 bg-green-50", heading: "text-green-950" },
  plain: { option: "border-gray-300 bg-white hover:border-[#5E3989] hover:bg-purple-50", panel: "border-gray-300 bg-white", heading: "text-gray-900" },
}
const FOCUS = "focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#5E3989]"

interface Notes {
  triggers: string[]
  signs: string[]
  tried: Record<string, string>
  text: string
}
const EMPTY_NOTES: Notes = { triggers: [], signs: [], tried: {}, text: "" }

const clock = (d: Date) => d.toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" })

export default function CrisisDecisionTool() {
  const [pkg, setPkg] = useState<PackageChoice | null>(null)
  const [baby, setBaby] = useState(false)
  const [trail, setTrail] = useState<{ step: string; label: string; at: string }[]>([])
  const [notes, setNotes] = useState<Notes>(EMPTY_NOTES)
  const [showSources, setShowSources] = useState(false)
  const [status, setStatus] = useState("")
  const heading = useRef<HTMLHeadingElement>(null)

  const stepId = trail.length ? trail[trail.length - 1].step : null
  const step = stepId ? STEPS[stepId] : null
  const applies: PackageId[] = [...(PACKAGES.find((p) => p.id === pkg)?.applies ?? []), ...(baby ? [BABY.id] : [])]
  const forChild = (items: Item[]) => items.filter((i) => !i.only || i.only.some((p) => applies.includes(p)))
  const hasNotes = Boolean(notes.text || notes.triggers.length || notes.signs.length || Object.keys(notes.tried).length)

  // Move to the new screen's heading so keyboard and screen-reader users land on it.
  const depth = trail.length
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    heading.current?.focus({ preventScroll: true })
    window.scrollTo({ top: 0 })
  }, [depth, stepId])

  // Notes are never stored, so warn before a reload or a closed tab loses them.
  useEffect(() => {
    if (!hasNotes) return
    const warn = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener("beforeunload", warn)
    return () => window.removeEventListener("beforeunload", warn)
  }, [hasNotes])

  // The browser's own Back button (or a swipe back) goes one screen back and never leaves the tool mid-path.
  // Each screen is one history entry; `n` is how deep it is.
  useEffect(() => {
    window.history.replaceState({ ...(window.history.state ?? {}), n: 0 }, "")
    const onPop = (e: PopStateEvent) => {
      const n = typeof e.state?.n === "number" ? e.state.n : 0
      setStatus("")
      setTrail((t) => t.slice(0, n))
    }
    window.addEventListener("popstate", onPop)
    return () => window.removeEventListener("popstate", onPop)
  }, [])

  // Usage events (events.ts). `record` does nothing today.
  const here = () => trail[trail.length - 1]?.step ?? "start"
  const hereRef = useRef("start")
  hereRef.current = here()
  useEffect(() => {
    const want = new URLSearchParams(window.location.search).get("go")
    if (want && STEPS[want]) setTrail([{ step: want, label: "Opened from a link", at: clock(new Date()) }])
  }, [])
  useEffect(() => {
    record({ type: "open" })
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a")
      if (!a) return
      const href = a.getAttribute("href") ?? ""
      if (href.startsWith("tel:")) record({ type: "call", screen: hereRef.current, number: href.slice(4) })
      else if (a.getAttribute("target") === "_blank") record({ type: "link", screen: hereRef.current, href })
    }
    const onToggle = (e: Event) => {
      const d = e.target as HTMLDetailsElement | null
      const panel = d?.dataset?.panel
      if (panel) record({ type: "panel", screen: hereRef.current, panel, open: d.open })
    }
    document.addEventListener("click", onClick, true)
    document.addEventListener("toggle", onToggle, true)
    return () => {
      document.removeEventListener("click", onClick, true)
      document.removeEventListener("toggle", onToggle, true)
    }
  }, [])

  const go = (o: Option) => {
    record({ type: "answer", from: here(), to: o.to })
    setStatus("")
    const next = [...trail, { step: o.to, label: o.label, at: clock(new Date()) }]
    window.history.pushState({ n: next.length }, "")
    setTrail(next)
  }
  const back = () => {
    record({ type: "back", from: here() })
    setStatus("")
    if (window.history.state?.n === trail.length && trail.length > 0) window.history.back()
    else setTrail(trail.slice(0, -1))
  }
  const startOver = () => {
    if (hasNotes && !window.confirm("Start over? Your notes will be erased.")) return
    record({ type: "startOver", from: here(), depth: trail.length })
    setPkg(null)
    setBaby(false)
    if (window.history.state?.n === trail.length && trail.length > 0) window.history.go(-trail.length)
    setTrail([])
    setNotes(EMPTY_NOTES)
    setStatus("")
  }

  const summary = () => {
    const lines = ["SUMMARY (preview tool, not a filed report)", `Prepared: ${clock(new Date())}`]
    if (pkg) lines.push(`Service package: ${PACKAGES.find((p) => p.id === pkg)?.label}`)
    if (baby) lines.push(BABY.label)
    if (trail.length) lines.push("", "What was selected:", ...trail.map((t) => `- ${t.at}: ${t.label}`))
    if (step?.kind === "outcome") lines.push("", `Last screen: ${step.title}`)
    if (notes.triggers.length) lines.push("", `Possible triggers: ${notes.triggers.join(", ")}`)
    if (notes.signs.length) lines.push(`Early signs: ${notes.signs.join(", ")}`)
    const tried = Object.entries(notes.tried)
    if (tried.length) lines.push("", "What was tried:", ...tried.map(([k, v]) => `- ${k}: ${v}`))
    if (notes.text) lines.push("", "Notes:", notes.text)
    return lines.join("\n")
  }
  // A link to this screen. It names the screen and nothing else: no notes, no choices, no child.
  const copyLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}?go=${stepId}`
    try {
      await navigator.clipboard.writeText(url)
      setStatus("Link copied. It opens this screen. It does not carry your notes.")
    } catch {
      setStatus(`Your browser blocked copying. The link is ${url}`)
    }
  }
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary())
      setStatus("Summary copied. Paste it into a message or document.")
    } catch {
      setStatus("Your browser blocked copying. Use Print instead.")
    }
  }

  const source = (src: string) =>
    showSources ? <span className="mt-0.5 block text-xs text-gray-600">Source: {src}</span> : null

  const optionButton = (o: Option) => (
    <button
      key={o.label}
      type="button"
      onClick={() => go(o)}
      className={`flex w-full items-center justify-between gap-3 rounded-lg border-2 p-4 text-left text-gray-900 transition-colors ${TONES[o.tone].option} ${FOCUS}`}
    >
      <span>
        <span className="block text-lg font-semibold">{o.label}</span>
        {o.detail && <span className="mt-0.5 block text-base text-gray-700">{o.detail}</span>}
      </span>
      <ChevronRight className="shrink-0" aria-hidden="true" />
    </button>
  )

  // In a sign list, the words before the first colon are set bold so the list can be scanned.
  const withLead = (text: string) => {
    const i = text.indexOf(": ")
    if (i < 0 || i > 40) return text
    return (
      <>
        <strong>{text.slice(0, i + 1)}</strong>
        {text.slice(i + 1)}
      </>
    )
  }

  const list = (items: Item[], numbered = false, lead = false) => {
    const Tag = numbered ? "ol" : "ul"
    return (
      <Tag className={`ml-6 space-y-2 text-base text-gray-900 ${numbered ? "list-decimal" : "list-disc"}`}>
        {forChild(items).map((i) => (
          <li key={i.text}>
            {lead ? withLead(i.text) : i.text}
            {source(i.src)}
          </li>
        ))}
      </Tag>
    )
  }

  const contactCard = (id: ContactId, primary: boolean) => {
    const c = CONTACTS[id]
    const callClass = primary
      ? "bg-red-700 text-white hover:bg-red-800"
      : "border-2 border-[#5E3989] bg-white text-[#5E3989] hover:bg-purple-50"
    return (
      <li key={id} className="rounded-lg border border-gray-300 bg-white p-4">
        <p className="font-semibold text-gray-900">{c.order ? `${c.name}: call in this order` : c.name}</p>
        {c.tel ? (
          <div className="mt-2 flex flex-wrap gap-2">
            <a href={`tel:${c.tel}`} className={`inline-flex min-h-12 items-center gap-2 rounded-lg px-4 py-3 text-lg font-bold ${callClass} ${FOCUS}`}>
              <Phone size={20} className="shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">Call {c.display}</span>
            </a>
            {c.sms && (
              <a href={`sms:${c.sms}`} className={`inline-flex min-h-12 items-center gap-2 rounded-lg border-2 border-[#5E3989] bg-white px-5 py-3 text-lg font-bold text-[#5E3989] hover:bg-purple-50 ${FOCUS}`}>
                <MessageSquare size={20} aria-hidden="true" />
                Text {c.sms}
              </a>
            )}
          </div>
        ) : (
          <ol className="mt-2 space-y-0.5 sm:space-y-2">
            {c.order?.map((p, i) => (
              <li key={p.role} className="flex flex-wrap items-center justify-between gap-2 py-0.5 text-lg font-semibold text-gray-900 sm:py-1">
                <span className="flex items-center gap-3">
                  <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#5E3989] text-base text-white sm:h-8 sm:w-8">
                    {i + 1}
                  </span>
                  {p.role}
                </span>
                {p.tel && (
                  <a href={`tel:${p.tel}`} className={`inline-flex min-h-11 items-center gap-2 rounded-lg px-4 py-2 font-bold ${callClass} ${FOCUS}`}>
                    <Phone size={18} className="shrink-0" aria-hidden="true" /> Call {p.display}
                  </a>
                )}
              </li>
            ))}
          </ol>
        )}
        {c.tel && c.display && (
          <p className="mt-2 hidden text-sm text-gray-700 md:block print:hidden">On a computer? Dial {c.display} from your phone.</p>
        )}
        {c.dial && <p className="mt-2 text-base font-semibold text-gray-900">{c.dial}</p>}
        {c.note && <p className="mt-2 text-sm text-gray-700">{c.note}</p>}
        {source(c.src)}
      </li>
    )
  }

  const toggle = (key: "triggers" | "signs", value: string) =>
    setNotes((n) => ({ ...n, [key]: n[key].includes(value) ? n[key].filter((v) => v !== value) : [...n[key], value] }))

  const checks = (key: "triggers" | "signs", legend: string, values: string[]) => (
    <fieldset>
      <legend className="mb-2 font-semibold text-gray-900">{legend}</legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {values.map((v) => (
          <label key={v} className="flex min-h-11 cursor-pointer items-center gap-3 rounded border border-gray-300 bg-white px-3 py-2 text-base text-gray-900">
            <input type="checkbox" className={`h-5 w-5 accent-[#5E3989] ${FOCUS}`} checked={notes[key].includes(v)} onChange={() => toggle(key, v)} />
            {v}
          </label>
        ))}
      </div>
    </fieldset>
  )

  const strategyPicker = (groups?: string[]) => (
    <div className="space-y-4">
      {STRATEGIES.filter((g) => !groups || groups.includes(g.group)).map((g) => (
        <div key={g.group}>
          <h4 className="mb-2 font-semibold text-gray-900">{g.group}</h4>
          <ul className="space-y-2">
            {g.items.map((s) => (
              <li key={s} className="flex flex-wrap items-center justify-between gap-2 rounded border border-gray-300 bg-white px-3 py-2">
                <span className="text-base text-gray-900">{s}</span>
                <select
                  aria-label={`Result: ${s}`}
                  className={`min-h-11 rounded border border-gray-500 bg-white px-2 text-base text-gray-900 ${FOCUS}`}
                  value={notes.tried[s] ?? ""}
                  onChange={(e) =>
                    setNotes((n) => {
                      const tried = { ...n.tried }
                      if (e.target.value) tried[s] = e.target.value
                      else delete tried[s]
                      return { ...n, tried }
                    })
                  }
                >
                  <option value="">Not tried</option>
                  {STRATEGY_RESULTS.map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )

  // The summary fills its whole box, so the box is the tap target (at least 44 px), not just the line of words.
  const summaryBox = "-m-4 min-h-11 cursor-pointer rounded-lg p-4 group-open:mb-0"
  const summaryClass = `${summaryBox} text-lg font-semibold text-[#5E3989] ${FOCUS}`
  const smallButton = `inline-flex min-h-11 items-center gap-2 rounded-lg border-2 border-gray-400 bg-white px-4 py-2 font-semibold text-gray-900 hover:bg-gray-100 ${FOCUS}`

  // Keyed by screen so it starts closed on each one.
  const talkPanel = () => (
    <details key={`talk-${depth}`} className="group rounded-lg border-2 border-[#5E3989] bg-purple-50 p-4 print:hidden">
      <summary className={summaryClass}>
        {TALK.title}
        <span className="mt-0.5 block text-base font-normal text-gray-900">{TALK.short}</span>
      </summary>
      <div className="mt-3 space-y-3 text-base text-gray-900">
        <p>{TALK.caregiver}</p>
        <ul>{contactCard("rh", false)}</ul>
        <p>{TALK.staff}</p>
        {source(TALK.src)}
      </div>
    </details>
  )

  // Outside pages cited by anything on this screen. Closed by default; every link opens a new window.
  const resourceLinks = (items: Item[]) => {
    const found = RESOURCES.filter((r) => items.some((i) => i.src.includes(r.match)))
    if (!found.length) return null
    return (
      <>
        <p className="mt-3 text-base text-gray-700">{MORE.note}</p>
        <ul className="mt-2 space-y-1 text-base">
          {found.map((r) => (
            <li key={r.href}>
              <a href={r.href} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-11 items-center font-semibold text-[#5E3989] underline ${FOCUS}`}>
                {r.label}
                <span className="sr-only"> (opens in a new window)</span>
              </a>
            </li>
          ))}
        </ul>
      </>
    )
  }
  const morePanel = (items: Item[]) => {
    const links = resourceLinks(items)
    if (!links) return null
    return (
      <details className="group rounded-lg border border-gray-300 p-4 print:hidden">
        <summary className={summaryClass}>{MORE.title}</summary>
        {links}
      </details>
    )
  }

  // The service package and the baby question, in one closed panel. On the start screen it sits under the
  // choices; on a result screen it sits under the steps, so it can be set at any point without starting over.
  const childPanel = () => (
    <details className="group rounded-lg border border-gray-300 p-4 print:hidden">
      <summary className={summaryClass}>
        About this child (optional)
        <span className="mt-0.5 block text-base font-normal text-gray-900">
          {pkg ? PACKAGES.find((p) => p.id === pkg)?.label : "No service package chosen"}
          {baby ? `. ${BABY.tag}` : ""}
        </span>
      </summary>
      <div className="mt-3">
                <label htmlFor="package" className="block text-lg font-semibold text-gray-900">
                  Service package
                </label>
                <p id="package-help" className="mb-2 text-base text-gray-700">
                  Adds the steps for that package. You can set this at any time.
                </p>
                <select
                  id="package"
                  aria-describedby="package-help"
                  className={`min-h-12 w-full rounded-lg border-2 border-gray-500 bg-white px-3 text-lg text-gray-900 ${FOCUS}`}
                  value={pkg ?? ""}
                  onChange={(e) => {
                    record({ type: "package", screen: here(), pkg: e.target.value || null })
                    setPkg((e.target.value || null) as PackageChoice | null)
                  }}
                >
                  <option value="">Choose a package</option>
                  {PACKAGES.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label}
                      {p.detail ? ` (${p.detail})` : ""}
                    </option>
                  ))}
                </select>
                <label className="mt-3 flex min-h-12 items-start gap-3 text-lg text-gray-900">
                  <input
                    type="checkbox"
                    className={`mt-1 h-6 w-6 shrink-0 ${FOCUS}`}
                    checked={baby}
                    onChange={(e) => {
                      record({ type: "baby", screen: here(), on: e.target.checked })
                      setBaby(e.target.checked)
                    }}
                  />
                  <span>
                    {BABY.label}
                    <span className="block text-base text-gray-700">{BABY.help}</span>
                  </span>
                </label>
              </div>
    </details>
  )

  const renderQuestion = (q: Question) => (
    <>
      <h2 ref={heading} tabIndex={-1} className="text-2xl font-bold text-gray-900 outline-none">
        {q.title}
      </h2>
      {q.intro && <p className="text-base text-gray-800">{q.intro}</p>}
      <div className="space-y-3">{q.options.map(optionButton)}</div>
      {q.notes && <div className="rounded-lg border-l-4 border-[#5E3989] bg-purple-50 p-4">{list(q.notes)}</div>}
      {q.signs && (
        <div className="rounded-lg border-l-4 border-red-700 bg-red-50 p-4">
          <h3 className="mb-2 font-semibold text-red-900">{q.signs.heading}</h3>
          {list(q.signs.items, false, true)}
        </div>
      )}
      {q.moreSigns && (
        <details className="group rounded-lg border-l-4 border-red-700 bg-red-50 p-4">
          <summary className={`${summaryBox} text-lg font-semibold text-red-900 ${FOCUS}`}>{q.moreSigns.heading}</summary>
          <div className="mt-3">{list(q.moreSigns.items)}</div>
        </details>
      )}
      {q.soonSigns && (
        <details className="group rounded-lg border border-gray-300 p-4">
          <summary className={summaryClass}>{q.soonSigns.heading}</summary>
          <div className="mt-3">{list(q.soonSigns.items)}</div>
        </details>
      )}
      {talkPanel()}
      {morePanel([...(q.signs?.items ?? []), ...(q.moreSigns?.items ?? []), ...(q.soonSigns?.items ?? []), ...(q.notes ?? [])])}
    </>
  )

  const renderOutcome = (o: Outcome) => {
    const staff = forChild(o.staff)
    const contacts = <ul className="mt-4 space-y-3">{o.contacts.map((c, i) => contactCard(c, i === 0))}</ul>
    return (
      <div className="space-y-6 lg:grid lg:grid-cols-[22rem_minmax(0,1fr)] lg:items-start lg:gap-6 lg:space-y-0">
        <div className={`rounded-lg border-2 p-4 lg:sticky lg:top-20 ${TONES[o.tone].panel}`}>
          <h2 ref={heading} tabIndex={-1} className={`text-2xl font-bold outline-none ${TONES[o.tone].heading}`}>
            {o.title}
          </h2>
          {!o.stepsFirst && contacts}
        </div>

        <div className="space-y-6">
        <section>
          <h3 className="mb-3 text-xl font-semibold text-gray-900">{o.prevention ? "Reminders" : "Do this now"}</h3>
          {list(o.now, true)}
        </section>

        {o.strategies && o.strategiesOpen && (
          <section className="rounded-lg border-2 border-green-700 bg-green-50 p-4">
            <h3 className="text-xl font-semibold text-gray-900">TBRI® strategies to try</h3>
            <p className="mb-3 mt-1 text-base text-gray-800">Mark what you tried and whether it helped. It goes into your summary.</p>
            {strategyPicker(o.strategyGroups)}
          </section>
        )}

        {o.next && (
          <section className="space-y-3 print:hidden">
            <h3 className="text-xl font-semibold text-gray-900">{o.prevention ? "What next?" : "What is happening now?"}</h3>
            {o.next.map(optionButton)}
          </section>
        )}

        {o.stepsFirst && (
          <section>
            <h3 className="text-xl font-semibold text-gray-900">{TALK.title}</h3>
            {contacts}
          </section>
        )}

        {o.holds && (
          <details className="group rounded-lg border border-gray-300 p-4">
            <summary className={summaryClass}>Rules for a physical hold</summary>
            <div className="mt-3">{list(HOLDS)}</div>
          </details>
        )}
        {o.strategies && !o.strategiesOpen && (
          <details className="group rounded-lg border border-gray-300 p-4">
            <summary className={summaryClass}>TBRI® strategies to try, and what helped</summary>
            <div className="mt-3">{strategyPicker()}</div>
          </details>
        )}

        {o.after.length > 0 && (
          <section>
            <h3 className="mb-3 text-xl font-semibold text-gray-900">{o.prevention ? "Afterward" : "When everyone is safe"}</h3>
            {list(o.after)}
          </section>
        )}

        {staff.length > 0 && (
          <details className="group rounded-lg border border-gray-300 p-4">
            <summary className={summaryClass}>What Refuge House staff do next</summary>
            <div className="mt-3">{list(staff)}</div>
            <div className="print:hidden">{resourceLinks(staff)}</div>
          </details>
        )}
        {morePanel([...forChild(o.now), ...forChild(o.after), ...(o.holds ? HOLDS : [])])}
        {childPanel()}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-10 text-gray-900">
      <div role="note" className="bg-gray-900 px-4 py-3 text-center text-sm text-white">
        <strong>Preview.</strong> This tool is in testing and is not yet in use. Do not enter a child&apos;s name or other identifying details.
      </div>

      <header className={`bg-gradient-to-br from-[#5E3989] to-[#A90533] px-4 text-white ${trail.length ? "py-2 sm:py-5" : "py-5"}`}>
        <div className="mx-auto flex max-w-3xl lg:max-w-5xl flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className={`flex items-center gap-2 font-bold ${trail.length ? "text-lg sm:text-2xl" : "text-2xl"}`}>
              <Shield aria-hidden="true" /> Crisis Prevention and Decision Tool
            </h1>
            <p className={`mt-1 text-base ${trail.length ? "hidden sm:block" : ""}`}>Crisis prevention and decision support for Refuge House foster parents and staff</p>
          </div>
          {trail.length > 0 && (
            <div className="flex gap-2 print:hidden">
              <button type="button" onClick={back} className="inline-flex min-h-11 items-center gap-2 rounded-lg border-2 border-white px-4 py-2 font-semibold hover:bg-white/10 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-white print:hidden">
                <ArrowLeft size={18} aria-hidden="true" /> Back
              </button>
              <button type="button" onClick={startOver} className="inline-flex min-h-11 items-center gap-2 rounded-lg border-2 border-white px-4 py-2 font-semibold hover:bg-white/10 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-white print:hidden">
                <RotateCcw size={18} aria-hidden="true" /> Start over
              </button>
            </div>
          )}
        </div>
      </header>

      <div className="sticky top-0 z-10 border-b-2 border-red-800 bg-red-700 px-4 py-2 text-white print:hidden">
        <div className="mx-auto flex max-w-3xl lg:max-w-5xl items-center justify-between gap-3">
          <p className="flex items-center gap-2 font-semibold">
            <AlertTriangle size={20} aria-hidden="true" /> Life in danger? Call first.
          </p>
          <a href="tel:911" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-white px-4 py-2 text-lg font-bold text-red-800 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-white">
            <Phone size={18} aria-hidden="true" /> Call 911
          </a>
        </div>
      </div>

      <main className="mx-auto max-w-3xl lg:max-w-5xl px-4 pt-6">
        <div className="space-y-6 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          {!step && (
            <>
              <button type="button" onClick={() => go({ label: "Someone is in danger right now", to: "danger", tone: "red" })} className={`flex w-full items-center justify-between rounded-lg bg-red-700 p-4 text-left text-xl font-bold text-white hover:bg-red-800 ${FOCUS}`}>
                Someone is in danger right now
                <ChevronRight aria-hidden="true" />
              </button>

              {talkPanel()}

              <section className="rounded-lg border-2 border-green-700 bg-white p-4">
                <h2 ref={heading} tabIndex={-1} className="text-xl font-semibold text-gray-900 outline-none">
                  {PREVENT.title}
                </h2>
                <p className="mb-3 mt-1 text-base text-gray-800">{PREVENT.intro}</p>
                <div className="grid gap-3 md:grid-cols-2">{PREVENT_OPTIONS.map(optionButton)}</div>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-semibold text-gray-900">{CRISIS.title}</h2>
                <div className="grid gap-3 md:grid-cols-2">{START_OPTIONS.map(optionButton)}</div>
              </section>

              {childPanel()}

              <details className="group rounded-lg border border-gray-300 p-4">
                <summary className={summaryClass}>TBRI® quick reference</summary>
                <div className="mt-3 grid gap-4 sm:grid-cols-3">
                  {TIPS.map((t) => (
                    <div key={t.title}>
                      <h3 className="font-semibold">{t.title}</h3>
                      <ul className="ml-5 list-disc text-base">
                        {t.items.map((i) => (
                          <li key={i}>{i}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </details>
            </>
          )}

          {step && pkg && pkg !== "unsure" && (
            <p className="text-sm font-semibold text-[#5E3989]">Package: {PACKAGES.find((p) => p.id === pkg)?.label}</p>
          )}
          {step && baby && <p className="text-sm font-semibold text-[#5E3989]">{BABY.tag}</p>}
          {step?.kind === "question" && renderQuestion(step)}
          {step?.kind === "outcome" && renderOutcome(step)}

          {step?.kind === "outcome" && (
            <details className="group rounded-lg border border-gray-300 p-4 print:hidden">
              <summary className={summaryClass}>{step.prevention ? "Keep your own notes" : "Keep notes for your report"}</summary>
              <div className="mt-3 space-y-5">
                <p className="rounded bg-purple-50 p-3 text-base">
                  Nothing you enter is saved or sent. Copy or print it before you close this page. Leave out names.
                </p>
                {checks("triggers", "What may have set it off?", TRIGGERS)}
                {checks("signs", "Early signs you noticed", SIGNS)}
                {!step.strategies && (
                  <div>
                    <h3 className="mb-2 font-semibold">What did you try?</h3>
                    {strategyPicker()}
                  </div>
                )}
                <div>
                  <label htmlFor="notes" className="mb-2 block font-semibold">
                    What happened, in order, with times
                  </label>
                  <textarea id="notes" rows={5} className={`w-full rounded border border-gray-500 p-3 text-base ${FOCUS}`} value={notes.text} onChange={(e) => setNotes((n) => ({ ...n, text: e.target.value }))} />
                  <p className="mt-1 text-sm text-gray-700">Describe what you saw. &quot;Struggling to calm down&quot; says more than &quot;defiant.&quot;</p>
                </div>
              </div>
            </details>
          )}

          {step && (
            <div className="space-y-3 border-t border-gray-200 pt-4 print:hidden">
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={back} className={smallButton}>
                  <ArrowLeft size={18} aria-hidden="true" /> Back
                </button>
                {step.kind === "outcome" && (
                  <>
                    <button type="button" onClick={copy} className={smallButton}>
                      <ClipboardCopy size={18} aria-hidden="true" /> Copy summary
                    </button>
                    <button type="button" onClick={() => window.print()} className={smallButton}>
                      <Printer size={18} aria-hidden="true" /> Print this page
                    </button>
                    <button type="button" onClick={copyLink} className={smallButton}>
                      <Link2 size={18} aria-hidden="true" /> Copy a link to this screen
                    </button>
                    <a href="/forms/crisis-decision-tool/sheet" target="_blank" rel="noopener noreferrer" className={smallButton}>
                      <FileText size={18} aria-hidden="true" /> Blank tracking sheet
                    </a>
                  </>
                )}
              </div>
              <p role="status" className="text-base font-semibold text-green-800">
                {status}
              </p>
            </div>
          )}

          {step?.kind === "outcome" && (
            <section className="hidden print:block">
              <h3 className="text-lg font-semibold">Notes</h3>
              <pre className="whitespace-pre-wrap font-sans text-sm">{summary()}</pre>
            </section>
          )}
        </div>
      </main>

      <footer className="mx-auto mt-6 max-w-3xl lg:max-w-5xl space-y-2 px-4 text-center text-sm text-gray-700">
        <p>
          Follows {FOLLOWS.procedure}, last updated {FOLLOWS.updated}, effective {FOLLOWS.effective}.
        </p>
        <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 print:hidden">
          <input type="checkbox" className={`h-5 w-5 accent-[#5E3989] ${FOCUS}`} checked={showSources} onChange={(e) => setShowSources(e.target.checked)} />
          Show the source of each instruction
        </label>
        <p>Every step is fixed in advance. No AI makes decisions in this tool.</p>
        <p>TBRI® is a registered trademark of the Karyn Purvis Institute of Child Development at Texas Christian University.</p>
        <p className="italic">&quot;A home is in the heart of every child.&quot;</p>
        <p>
          <strong>Last Revised:</strong> {FOLLOWS.revised}
        </p>
      </footer>
    </div>
  )
}
