/**
 * TrackButton.js
 * Location: src/components/modal/TrackButton.js
 *
 * ─────────────────────────────────────────────────────────────────
 * WHAT THIS DOES
 * ─────────────────────────────────────────────────────────────────
 * The coral "Track Product" submit button with two states:
 *
 *   Default  → "Track Product" label with an arrow icon
 *   Loading  → spinning loader + "Tracking..." label, button disabled
 *
 * PROPS:
 *   isLoading — boolean, switches the button into its loading state
 *   disabled  — boolean, disables the button (e.g. when input is empty)
 *   onClick   — function, called when button is clicked
 *
 * DESIGN DECISIONS:
 *   Full width (w-full) so it spans the entire modal — this is the
 *   single primary action and deserves maximum visual weight.
 *
 *   The coral color (#F05A28) is the brand accent used consistently
 *   across all CTAs in this codebase (landing page, dashboard FAB,
 *   product card hover states).
 *
 *   A subtle shadow under the button gives it a "pressable" feel.
 *   The shadow reduces on hover (hover:-translate-y-0.5 lifts it
 *   slightly so the shadow appears unchanged — classic button press).
 *
 *   Loading state disables the button AND changes the cursor to
 *   not-allowed so the user gets clear feedback that submission
 *   is in progress.
 */

/* ── Spinner Icon ───────────────────────────────────────────────── */
function SpinnerIcon() {
  return (
    <svg
      className="animate-spin"
      width="16" height="16" viewBox="0 0 24 24"
      fill="none" stroke="currentColor"
      strokeWidth="2.5" strokeLinecap="round"
    >
      {/* Full circle — faded track */}
      <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
      {/* Quarter arc — the spinning part */}
      <path d="M12 2a10 10 0 0110 10" strokeOpacity="1" />
    </svg>
  )
}

/* ── Arrow Icon (default state) ─────────────────────────────────── */
function ArrowIcon() {
  return (
    <svg
      width="15" height="15" viewBox="0 0 24 24"
      fill="none" stroke="currentColor"
      strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  )
}

export default function TrackButton({ isLoading, disabled, onClick }) {

  /* Button is non-interactive when loading OR when explicitly disabled */
  const isDisabled = isLoading || disabled

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={isDisabled}
      className={`
        w-full flex items-center justify-center gap-2.5
        py-3.5 px-6 rounded-2xl
        text-white text-sm font-bold tracking-tight
        transition-all duration-200
        ${isDisabled
          /* Disabled: slightly faded, no hover effects, not-allowed cursor */
          ? 'bg-[#F05A28]/60 cursor-not-allowed shadow-none'
          /* Active: full coral, lift + shadow on hover */
          : `
            bg-[#F05A28] hover:bg-[#FF7A4D]
            shadow-[0_4px_16px_rgba(240,90,40,0.35)]
            hover:shadow-[0_6px_22px_rgba(240,90,40,0.45)]
            hover:-translate-y-0.5
            active:translate-y-0 active:shadow-sm
          `
        }
      `}
    >
      {/* Icon — spinner when loading, arrow when ready */}
      {isLoading ? <SpinnerIcon /> : <ArrowIcon />}

      {/* Label — changes based on loading state */}
      <span>{isLoading ? 'Tracking...' : 'Track Product'}</span>
    </button>
  )
}
