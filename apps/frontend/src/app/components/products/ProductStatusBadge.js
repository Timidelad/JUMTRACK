/**
 * ProductStatusBadge.js
 *
 * A small pill badge that shows the current tracking status of a product.
 * Sits just below the product name on the card.
 *
 * Props:
 *   status — one of: "active" | "price_up" | "paused" | "no_change"
 *
 * Each status maps to its own dot color + label + background color,
 * so it's easy to add a new status by following the same pattern.
 */

export default function ProductStatusBadge({ status }) {

  /* ── Status config map ──────────────────────────────────────────
     Each key maps to:
       dot    — the color of the small circle indicator
       label  — the human-readable text shown in the badge
       style  — Tailwind classes for the badge background/text color
  ─────────────────────────────────────────────────────────────── */
  const statusConfig = {
    active: {
      dot: "bg-emerald-500",
      label: "Price Tracking Active",
      style: "text-emerald-700",
    },
    price_up: {
      dot: "bg-red-500",
      label: "Price Up",
      style: "text-red-600",
    },
    paused: {
      dot: "bg-amber-500",
      label: "Tracking Paused",
      style: "text-amber-600",
    },
    no_change: {
      dot: "bg-gray-400",
      label: "No Recent Change",
      style: "text-gray-500",
    },
  }

  /* Fall back to "no_change" if an unknown status is passed in */
  const config = statusConfig[status] || statusConfig.no_change

  return (
    /* Badge row — dot + label side by side */
    <div className="flex items-center gap-1.5">
      {/* Colored dot indicator */}
      <span className={`w-2 h-2 rounded-full shrink-0 ${config.dot}`} />
      {/* Status label text */}
      <span className={`text-xs font-medium ${config.style}`}>
        {config.label}
      </span>
    </div>
  )
}
