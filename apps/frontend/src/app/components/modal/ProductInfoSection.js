/**
 * ProductInfoSection.js
 * Location: src/components/modal/ProductInfoSection.js
 *
 * ─────────────────────────────────────────────────────────────────
 * WHAT THIS DOES
 * ─────────────────────────────────────────────────────────────────
 * The top content area of the modal showing:
 *   - Product image (left, square with rounded corners)
 *   - Category badge (purple pill)
 *   - Tracking status badge (green dot + text)
 *   - Current price (large, bold)
 *   - Original price (strikethrough) + discount pill (coral/red)
 *   - "Sold by" row
 *
 * PROPS — all come from the product object passed by the parent:
 *   image         — image URL string
 *   category      — e.g. "Electronics"
 *   status        — "active" | "paused" | "price_up" | "no_change"
 *   currentPrice  — number, e.g. 450000
 *   originalPrice — number, e.g. 600000
 *   discountPct   — number, e.g. -25 (negative = price dropped)
 *   soldBy        — string, seller name
 *
 * DESIGN DECISIONS:
 *   - The category badge uses an indigo/purple color to visually
 *     separate it from the coral brand accent — gives it a "tag" feel.
 *   - The discount pill is coral-red because that's a deal signal.
 *   - The current price is the largest text in this section —
 *     it's the most important data point for a price tracker.
 *   - Image uses object-contain (not cover) so full product is visible,
 *     matching the product card style on the main page.
 */

/* ── Helper: format number as Naira ────────────────────────────────
   e.g. 450000 → "₦450,000"
─────────────────────────────────────────────────────────────────── */
function formatNaira(amount) {
  return '₦' + amount.toLocaleString('en-NG')
}

/* ── Store Icon (for "Sold by") ─────────────────────────────────── */
function StoreIcon() {
  return (
    <svg
      width="13" height="13" viewBox="0 0 24 24"
      fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    >
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  )
}

/* ── Category Badge ─────────────────────────────────────────────── */
function CategoryBadge({ category }) {
  return (
    <span className="
      inline-block px-2.5 py-0.5 rounded-full
      text-[0.65rem] font-bold tracking-wider uppercase
      bg-indigo-50 text-indigo-600
      border border-indigo-100
    ">
      {category}
    </span>
  )
}

/* ── Tracking Status Badge ──────────────────────────────────────── */
function TrackingStatusBadge({ status }) {

  /*
   * Config maps each status to its own color and label.
   * Easy to add new statuses here without touching the render code.
   */
  const config = {
    active: { dot: 'bg-emerald-500', text: 'text-emerald-700', bg: 'bg-emerald-50 border-emerald-200', label: 'Tracking Active' },
    paused: { dot: 'bg-amber-500', text: 'text-amber-700', bg: 'bg-amber-50 border-amber-200', label: 'Paused' },
  }

  const c = config[status] || config.no_change

  return (
    <span className={`
      inline-flex items-center gap-1.5
      px-2.5 py-0.5 rounded-full
      text-[0.65rem] font-bold
      border ${c.bg} ${c.text}
    `}>
      {/* Animated pulse dot for active, static dot for others */}
      <span className={`
        w-1.5 h-1.5 rounded-full shrink-0 ${c.dot}
        ${status === 'active' ? 'animate-pulse' : ''}
      `} />
      {c.label}
    </span>
  )
}

/* ── Discount Pill ──────────────────────────────────────────────── */
function DiscountPill({ discountPct }) {
  /* discountPct is negative for a drop (e.g. -25), positive for a rise */
  const isDiscount = discountPct < 0

  return (
    <span className={`
      inline-block px-2.5 py-0.5 rounded-full
      text-[0.65rem] font-bold
      ${isDiscount
        ? 'bg-red-100 text-red-600'      /* Red pill for discounts — deal alert */
        : 'bg-amber-100 text-amber-700'  /* Amber for price increases */
      }
    `}>
      {isDiscount
        ? `${discountPct}% OFF`
        : `+${discountPct}% UP`
      }
    </span>
  )
}

/* ── Main Component ─────────────────────────────────────────────── */
export default function ProductInfoSection({
  image,
  status,
  product,
  currentPrice,
  originalPrice,
  discountPct,
}) {
  return (
    /*
     * Two-column layout:
     *   Left  → square product image
     *   Right → all text info (badges, prices, sold by)
     *
     * gap-5 gives breathing room between image and text.
     * items-start aligns both columns to the top.
     */
    <div className="flex items-start gap-5">

      {/* ── Product Image ──────────────────────────────────────────
          Fixed size square with rounded corners, light gray background.
          object-contain shows the full product (not cropped).
          flex-shrink-0 prevents the image from squishing on small screens.
      ──────────────────────────────────────────────────────────── */}
      <div className="
        shrink-0
        w-[110px] h-[110px] sm:w-[130px] sm:h-[130px]
        rounded-2xl bg-gray-50
        border border-gray-100
        overflow-hidden
        flex items-center justify-center
      ">
        <img
          src={image}
          alt="Product"
          className="w-full h-full object-contain p-2"
        />
      </div>

      {/* ── Right column: all product text info ────────────────────
          min-w-0 allows text to truncate properly in a flex child.
      ──────────────────────────────────────────────────────────── */}
      <div className="flex-1 min-w-0">

        {/* Badges row — category + tracking status side by side */}
        <div className="flex items-center gap-2 flex-wrap mb-3">
          {product.active === true ? (<div className="bg-emerald-50 border-emerald-200 text-emerald-700 inline-flex items-center gap-1.5
      px-2.5 py-0.5 rounded-full
      text-[0.65rem] font-bold
      border"><span className='w-1.5 h-1.5 rounded-full shrink-0 bg-emerald-500'></span>Tracking active</div>) : (<div className='bg-amber-50 border-amber-200 text-amber-700 inline-flex items-center gap-1.5
      px-2.5 py-0.5 rounded-full
      text-[0.65rem] font-bold
      border'><span className='w-1.5 h-1.5 rounded-full shrink-0 bg-amber-500'></span>Tracking paused</div>)}
        </div>

        {/* Current price — largest text in this section */}
        <p
          className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight mb-1"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          {formatNaira(currentPrice)}
        </p>

        {/* Original price + discount pill on the same row */}
        <div className="flex items-center gap-2 flex-wrap mb-3">
          {/* Strikethrough original price */}
          <span className="text-sm text-gray-400 line-through font-medium">
            {formatNaira(originalPrice)}
          </span>

          {/* Discount/increase pill */}
          <span className="inline-block px-2.5 py-0.5 rounded-full text-[0.65rem] font-bold bg-red-100 text-red-600">{discountPct}% OFF</span>
        </div>
      </div>
    </div>
  )
}
