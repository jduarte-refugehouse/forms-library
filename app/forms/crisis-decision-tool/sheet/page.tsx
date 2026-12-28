"use client"

// A blank sheet a caregiver can print and fill in by hand. Nothing typed here
// is saved or sent; the lines are for a pen.

const COLUMNS = ["Date and time", "What I noticed", "What may have set it off", "What I tried", "What helped", "Who I told"]
const ROWS = 7

export default function TrackingSheet() {
  return (
    <div className="mx-auto max-w-5xl bg-white p-6 text-gray-900 print:p-0">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <p className="text-base">Print this sheet and keep it where you can reach it. This tool stays open in its own window.</p>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex min-h-11 items-center rounded-lg bg-[#5E3989] px-4 py-2 font-semibold text-white focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#5E3989]"
        >
          Print
        </button>
      </div>

      <h1 className="text-2xl font-bold">What I noticed and what helped</h1>
      <p className="mt-1 text-base">
        A sheet for your own notes. Early signs and what settles a child are worth writing down on good days too. Bring it when you talk with your Case
        Specialist.
      </p>

      <div className="mt-4 flex flex-wrap gap-x-10 gap-y-3 text-base">
        <p>Child (first name or initials): ______________________</p>
        <p>Week of: ______________________</p>
      </div>

      <table className="mt-4 w-full table-fixed border-collapse text-sm">
        <thead>
          <tr>
            {COLUMNS.map((c) => (
              <th key={c} scope="col" className="border border-gray-700 bg-gray-100 p-2 text-left align-bottom font-semibold">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: ROWS }, (_, r) => (
            <tr key={r} className="h-20">
              {COLUMNS.map((c) => (
                <td key={c} className="border border-gray-700 p-2" />
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-4 grid gap-4 text-sm sm:grid-cols-3 print:grid-cols-3">
        <div>
          <h2 className="font-semibold">What I noticed</h2>
          <p>Breathing or face changed, body tense, voice changed, pulled away, went quiet.</p>
        </div>
        <div>
          <h2 className="font-semibold">What may have set it off</h2>
          <p>Hungry, tired or sick; a change or transition; noise or crowding; fear; a limit; a visit, court or a phone call.</p>
        </div>
        <div>
          <h2 className="font-semibold">What I tried</h2>
          <p>Connecting: eye level, soft voice, asked about the feeling. Empowering: food, water, rest, movement, a quiet spot, two choices. Correcting: a compromise, a re-do, staying close.</p>
        </div>
      </div>

      <p className="mt-4 text-sm">
        This sheet is a personal record. It does not replace an incident report. If someone is in danger, call 911. For anything else, call your Case
        Specialist.
      </p>
      <p className="mt-2 text-xs text-gray-700">
        Refuge House Crisis Prevention and Decision Tool (preview). TBRI® is a registered trademark of the Karyn Purvis Institute of Child Development at Texas
        Christian University.
      </p>
    </div>
  )
}
