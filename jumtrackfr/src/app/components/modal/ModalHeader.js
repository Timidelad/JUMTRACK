/**
 * ModalHeader.js
 * Location: src/components/modal/ModalHeader.js
 *
 * ─────────────────────────────────────────────────────────────────
 * WHAT THIS DOES
 * ─────────────────────────────────────────────────────────────────
 * The top bar of the modal containing:
 *   - A small shopping bag icon on the left
 *   - The product name as the modal title
 *   - An × close button on the right
 *
 * PROPS:
 *   productName — string, e.g. "Sony PlayStation 5 Console"
 *   onClose     — function called when user clicks the × button
 *
 * DESIGN DECISION:
 *   The header is separated from the modal body by a bottom border.
 *   The title uses Instrument Serif (same as all headings in this
 *   codebase) for consistency with the landing page and dashboard.
 *   The close button is subtle (gray) so it doesn't compete with
 *   the product name visually.
 */

/* ── Close (×) Icon ─────────────────────────────────────────────── */
function CloseIcon() {
  return (
    <svg
      width="16" height="16" viewBox="0 0 24 24"
      fill="none" stroke="currentColor"
      strokeWidth="2.5" strokeLinecap="round"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}

/* ── Shopping Bag Icon ──────────────────────────────────────────── */
function BagIcon() {
  return (
    <svg
      width="18" height="18" viewBox="0 0 24 24"
      fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    >
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 01-8 0" />
    </svg>
  )
}

export default function ModalHeader({ productName, onClose }) {
  return (
    /*
     * Flex row: icon + title on the left, close button on the right.
     * pb-4 border-b separates the header from the modal body.
     * items-center vertically aligns icon, text, and button.
     */
    <div className="flex items-center justify-between pb-4 border-b border-gray-100">

      {/* Left side — icon + product name */}
      <div className="flex items-center gap-2.5 min-w-0">

        {/* Bag icon in a soft gray circle */}
        <div className="
          w-8 h-8 rounded-full bg-gray-100
          flex items-center justify-center
          shrink-0 text-gray-500
        ">
          <BagIcon />
        </div>

        {/* Product name — truncates if too long for the modal width */}
        <h2
          className="
            text-base font-bold text-gray-900
            tracking-tight truncate
          "
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          {productName}
        </h2>
      </div>

      {/* Right side — close button */}
      <button
        onClick={onClose}
        aria-label="Close modal"
        className="
          shrink-0 ml-3
          w-8 h-8 rounded-full
          flex items-center justify-center
          text-gray-400 hover:text-gray-700
          hover:bg-gray-100
          transition-colors duration-150
        "
      >
        <CloseIcon />
      </button>
    </div>
  )
}
