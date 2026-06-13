/**
 * EmptyState.js
 *
 * Shown in two scenarios:
 *   1. The user has no tracked products yet (isSearching = false)
 *   2. The user searched for something but nothing matched (isSearching = true)
 *
 * Props:
 *   isSearching  — boolean. Changes the icon, title, and subtitle text.
 *   searchQuery  — the string the user searched for (used in the "no results" message)
 *   onAddProduct — called when user clicks the "Add Product" button
 *
 * Design decision:
 *   The empty state is centered in the grid area and takes up enough
 *   vertical space to feel intentional, not broken. The icon is large
 *   and slightly muted to not compete with the surrounding UI.
 */

export default function EmptyState({ isSearching, searchQuery, onAddProduct }) {
  return (
    /*
     * Full-width container that spans all grid columns.
     * Uses col-span-full to sit across the entire grid area.
     * Centered content with generous vertical padding.
     */
    <div className="
      col-span-full
      flex flex-col items-center justify-center
      py-20 px-6 text-center
    ">

      {/* ── Illustration area ─────────────────────────────────────
          A soft circular background with an icon inside.
          We use two circles (outer + inner) for a layered effect.
      ──────────────────────────────────────────────────────────── */}
      <div className="relative mb-6">
        {/* Outer soft circle */}
        <div className="w-24 h-24 rounded-full bg-[#F05A28]/8 flex items-center justify-center">
          {/* Inner slightly stronger circle */}
          <div className="w-14 h-14 rounded-full bg-[#F05A28]/12 flex items-center justify-center">

            {/* Icon changes based on whether user is searching or not */}
            {isSearching ? (
              /* Search icon — for "no results" state */
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none"
                stroke="#F05A28" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                <line x1="8" y1="11" x2="14" y2="11" />
              </svg>
            ) : (
              /* Box/package icon — for "no products yet" state */
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none"
                stroke="#F05A28" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/>
                <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
                <line x1="12" y1="22.08" x2="12" y2="12"/>
              </svg>
            )}
          </div>
        </div>
      </div>

      {/* ── Title ─────────────────────────────────────────────────
          Serif font matches the page header style.
      ──────────────────────────────────────────────────────────── */}
      <h3
        className="text-xl font-bold text-gray-800 mb-2"
        style={{ fontFamily: "'Instrument Serif', serif" }}
      >
        {isSearching
          ? `No results for "${searchQuery}"`
          : "No tracked products yet"
        }
      </h3>

      {/* Subtitle / supporting text */}
      <p className="text-sm text-gray-400 font-light max-w-xs mb-6 leading-relaxed">
        {isSearching
          ? "Try searching for a different product name or clear your search."
          : "Start tracking your first Jumia product to monitor price changes and get alerts."
        }
      </p>

      {/* ── CTA button ────────────────────────────────────────────
          Only shown in the "no products" state, not in the
          "no search results" state (clearing search is enough there).
      ──────────────────────────────────────────────────────────── */}
      {!isSearching && (
        <button
          onClick={onAddProduct}
          className="
            flex items-center gap-2
            bg-[#F05A28] hover:bg-[#FF7A4D]
            text-white text-sm font-bold
            px-5 py-2.5 rounded-xl
            shadow-[0_4px_14px_rgba(240,90,40,0.35)]
            hover:shadow-[0_6px_20px_rgba(240,90,40,0.40)]
            hover:-translate-y-0.5
            transition-all duration-200
          "
        >
          {/* Plus icon */}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="3" strokeLinecap="round">
            <line x1="12" y1="5" x2="12" y2="19"/>
            <line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Add Your First Product
        </button>
      )}
    </div>
  )
}
