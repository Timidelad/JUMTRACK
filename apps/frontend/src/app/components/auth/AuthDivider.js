/**
 * AuthDivider.js
 * Location: src/components/auth/AuthDivider.js
 *
 * ─────────────────────────────────────────────────────────────────
 * WHAT THIS DOES
 * ─────────────────────────────────────────────────────────────────
 * The "or continue with" separator line between the main form
 * submit button and the Google sign-in option.
 *
 * PROPS:
 *   text — string, defaults to "or continue with"
 *
 * LAYOUT:
 *   Three items in a flex row:
 *     [line ──] [text] [── line]
 *
 *   The two lines use flex-1 so they grow equally on each side,
 *   perfectly centering the text regardless of screen width.
 *
 * DESIGN DECISION:
 *   Very subtle styling — light gray lines, small muted text.
 *   The divider should recede visually. It's a navigation hint,
 *   not a content element. It should not compete with the buttons.
 */

export default function AuthDivider({ text = 'or continue with' }) {
  return (
    <div className="flex items-center gap-3">
      {/* Left line */}
      <div className="flex-1 h-px bg-gray-200" />

      {/* Center text */}
      <span className="text-xs text-gray-400 font-medium whitespace-nowrap">
        {text}
      </span>

      {/* Right line */}
      <div className="flex-1 h-px bg-gray-200" />
    </div>
  )
}
