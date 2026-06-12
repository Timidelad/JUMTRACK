/**
 * PriceChangePill.js
 *
 * The small colored pill that shows the price change percentage.
 * Examples: "-10% Price Down" (green), "+5% Increase" (red), "Stable Price" (gray)
 *
 * Props:
 *   changePercent — number, e.g. -10 or 5 or 0
 *   label         — optional custom label string. If not passed, a default is used.
 *
 * Design decision:
 *   - Negative change (price dropped) = green — this is GOOD for the user
 *   - Positive change (price went up)  = red   — this is BAD for the user
 *   - Zero change                       = gray  — neutral
 */

export default function PriceChangePill({ changePercent, label }) {

  /* ── Determine color based on direction ─────────────────────────
     A price DROP is good news for the shopper, so we show green.
     A price RISE is bad news, so we show red.
  ─────────────────────────────────────────────────────────────── */
  const isDown   = changePercent < 0
  const isUp     = changePercent > 0
  const isStable = changePercent === 0

  /* Build the display label if none was provided */
  const displayLabel = label
    ? label
    : isDown
    ? `${changePercent}% Price Down`
    : isUp
    ? `+${changePercent}% Increase`
    : "Stable Price"

  /* Pick background + text color based on direction */
  const pillStyle = isDown
    ? "bg-emerald-100 text-emerald-700"
    : isUp
    ? "bg-red-100 text-red-600"
    : "bg-gray-100 text-gray-500"

  return (
    <span className={`
      inline-block px-2.5 py-1 rounded-full
      text-xs font-semibold
      ${pillStyle}
    `}>
      {displayLabel}
    </span>
  )
}
