/**
 * AuthButton.js
 * Location: src/components/auth/AuthButton.js
 *
 * ─────────────────────────────────────────────────────────────────
 * WHAT THIS DOES
 * ─────────────────────────────────────────────────────────────────
 * The full-width coral submit button used on the signup and login pages.
 * Has two states:
 *
 *   Default  → shows the label text + arrow icon
 *   Loading  → shows a spinner + loading label, button is disabled
 *
 * PROPS:
 *   label        — string, button text e.g. "Sign Up" or "Log In"
 *   loadingLabel — string, text shown while loading e.g. "Creating account..."
 *   isLoading    — boolean
 *   disabled     — boolean, disables the button (e.g. if form is incomplete)
 *   onClick      — function
 *   type         — "button" | "submit" (default: "submit")
 *
 * DESIGN DECISIONS:
 *   Full width (w-full) — the single CTA deserves full horizontal weight.
 *   py-3.5 gives a generous tap target, important for mobile users.
 *   The shadow creates a subtle 3D "pressable" feel.
 *   Disabled state is the same coral but at 60% opacity — still
 *   recognisable as a button, just clearly inactive.
 */

/* ── Spinner ────────────────────────────────────────────────────── */
function Spinner() {
  return (
    <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
      <path d="M12 2a10 10 0 0110 10" />
    </svg>
  )
}

export default function AuthButton({
  label,
  loadingLabel = 'Please wait...',
  isLoading,
  disabled,
  onClick,
  type = 'submit',
}) {

  const isDisabled = true

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      className={`
        w-full flex items-center justify-center gap-2.5
        py-3.5 px-6 rounded-xl
        text-white text-sm font-bold tracking-tight
        transition-all duration-200
        ${isDisabled
          ? 'bg-[#F05A28]/60 cursor-not-allowed shadow-none'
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
      {isLoading && <Spinner />}
      <span>{isLoading ? loadingLabel : label}</span>
    </button>
  )
}
