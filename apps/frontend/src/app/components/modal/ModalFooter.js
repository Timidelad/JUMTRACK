/**
 * ModalFooter.js
 * Location: src/components/modal/ModalFooter.js
 *
 * ─────────────────────────────────────────────────────────────────
 * WHAT THIS DOES
 * ─────────────────────────────────────────────────────────────────
 * The bottom action row of the modal with two buttons:
 *
 *   Left  (primary)     — "View on Jumia" → opens the product URL
 *   Right (destructive) — "Stop Tracking" → removes this product
 *
 * PROPS:
 *   jumiaUrl    — string, the product's URL on Jumia to open
 *   onStopTracking — function() called when user confirms stop tracking
 *
 * DESIGN DECISIONS:
 *   The "View on Jumia" button uses a deep navy/indigo color (matching
 *   the design reference exactly) rather than coral — it's the PRIMARY
 *   action that takes the user somewhere useful, so it gets full weight.
 *
 *   "Stop Tracking" is destructive so it uses red text on a white
 *   outlined button. It's intentionally less prominent — we don't want
 *   users accidentally clicking it.
 *
 *   Both buttons are equal height (py-3) and the primary one takes
 *   more width (flex-1) because it's the more frequent action.
 *
 *   The separator line above the footer visually separates actions
 *   from the content above, matching the header separator pattern.
 */

/* ── External Link Icon ─────────────────────────────────────────── */
function ExternalLinkIcon() {
  return (
    <svg
      width="14" height="14" viewBox="0 0 24 24"
      fill="none" stroke="currentColor"
      strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
    >
      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  )
}

/* ── Trash Icon ─────────────────────────────────────────────────── */
function TrashIcon() {
  return (
    <svg
      width="14" height="14" viewBox="0 0 24 24"
      fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    >
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
      <path d="M10 11v6M14 11v6" />
      <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" />
    </svg>
  )
}

export default function ModalFooter({ jumiaUrl, onStopTracking }) {
  return (
    /*
     * Top border separates footer from the content area above.
     * pt-4 gives breathing room between the border and the buttons.
     * Two buttons side by side in a flex row.
     */
    <div className="pt-4 border-t border-gray-100">
      <div className="flex items-center gap-3">

        {/* ── Primary: View on Jumia ────────────────────────────────
            Opens the Jumia product page in a new tab.
            flex-1 makes it wider than the Stop Tracking button,
            reinforcing that this is the main intended action.

            COLOR: Deep navy (#1E3A5F) — strong, trustworthy, matches
            the design reference's dark blue button exactly.
        ──────────────────────────────────────────────────────────── */}
        <a
          href={jumiaUrl || '#'}
          target="_blank"
          rel="noopener noreferrer"
          className="
            flex-1 flex items-center justify-center gap-2
            py-3 px-5 rounded-2xl
            bg-[#1E3A5F] hover:bg-[#162D4A]
            text-white text-sm font-bold
            shadow-[0_4px_14px_rgba(30,58,95,0.30)]
            hover:shadow-[0_6px_20px_rgba(30,58,95,0.40)]
            hover:-translate-y-0.5
            transition-all duration-200
            no-underline
          "
        >
          <ExternalLinkIcon />
          View on Jumia
        </a>

        {/* ── Destructive: Stop Tracking ────────────────────────────
            Triggers the stop tracking action.
            Outlined style (white bg + red border + red text) signals
            "danger zone" without being overwhelming.

            We intentionally do NOT make this full-width — smaller
            target = fewer accidental clicks on a destructive action.
        ──────────────────────────────────────────────────────────── */}
        <button
          onClick={onStopTracking}
          className="
            flex items-center justify-center gap-2
            py-3 px-4 rounded-2xl
            bg-white border border-red-200
            text-red-500 hover:text-red-600
            text-sm font-bold
            hover:bg-red-50 hover:border-red-300
            transition-all duration-150
            whitespace-nowrap
          "
        >
          <TrashIcon />
          Stop Tracking
        </button>
      </div>
    </div>
  )
}
