/**
 * TrackingStats.js
 * Location: src/components/modal/TrackingStats.js
 *
 * ─────────────────────────────────────────────────────────────────
 * WHAT THIS DOES
 * ─────────────────────────────────────────────────────────────────
 * Renders the two info boxes in the modal:
 *   Left box:  "LAST CHECKED" → e.g. "15m ago"
 *   Right box: "INTERVAL"     → e.g. "30 mins"
 *
 * These sit side by side in a two-column grid.
 *
 * PROPS:
 *   lastChecked — string, e.g. "15m ago", "2h ago", "Just now"
 *   interval    — string, e.g. "30 mins", "1 hour", "6 hours"
 *
 * DESIGN DECISION:
 *   Both boxes use the same soft gray background (bg-gray-50) to
 *   group them visually as "system metadata" — different from the
 *   product info above and the controls below.
 *   The eyebrow label is uppercase + tight tracking, consistent with
 *   all section labels used across this codebase.
 */

/* ── Clock Icon ─────────────────────────────────────────────────── */
function ClockIcon() {
  return (
    <svg
      width="13" height="13" viewBox="0 0 24 24"
      fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}

/* ── Refresh/Interval Icon ──────────────────────────────────────── */
function IntervalIcon() {
  return (
    <svg
      width="13" height="13" viewBox="0 0 24 24"
      fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    >
      <polyline points="23 4 23 10 17 10" />
      <path d="M20.49 15a9 9 0 11-2.12-9.36L23 10" />
    </svg>
  )
}

/* ── Single Stat Box ─────────────────────────────────────────────── */
function StatBox({ icon, label, value }) {
  return (
    /*
     * Each stat box is a soft gray rounded rectangle.
     * Two of these are placed in a grid-cols-2 by the parent.
     */
    <div className="
      bg-gray-50 border border-gray-100
      rounded-xl px-4 py-3.5
    ">
      {/* Eyebrow label — icon + uppercase text */}
      <div className="flex items-center gap-1.5 text-gray-400 mb-1.5">
        {icon}
        <span className="text-[0.6rem] font-bold tracking-[0.12em] uppercase">
          {label}
        </span>
      </div>

      {/* The actual value — bold, prominent */}
      <p
        className="text-lg font-bold text-gray-800 tracking-tight"
        style={{ fontFamily: "'Instrument Serif', serif" }}
      >
        {value}
      </p>
    </div>
  )
}

/* ── Main Component ─────────────────────────────────────────────── */
export default function TrackingStats({ lastCheckedAt, interval }) {
  const minute = Math.floor((new Date() - new Date(lastCheckedAt)) / (1000 * 60));
  return (
    /*
     * Two equal-width boxes in a 2-column grid.
     * gap-3 keeps them close but not cramped.
     */
    <div className="grid grid-cols-2 gap-3">
      <StatBox
        icon={<ClockIcon />}
        label="Last Checked"
        value={`${minute} minutes ago`}
      />
      <StatBox
        icon={<IntervalIcon />}
        label="Interval"
        value={interval}
      />
    </div>
  )
}
