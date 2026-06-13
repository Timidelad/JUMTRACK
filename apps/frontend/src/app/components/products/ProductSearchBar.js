'use client'

/**
 * ProductSearchBar.js
 *
 * A search input that filters the product list in real-time as the user types.
 * Controlled component — the parent manages the search query state.
 *
 * Props:
 *   value    — the current search string (controlled)
 *   onChange — called with the new string whenever the user types
 *
 * Design decision:
 *   Matches the Topbar search style from the dashboard (same bg, border, focus ring).
 *   The clear (×) button only appears when there is text in the input.
 */

export default function ProductSearchBar({ value, onChange }) {
  return (
    /*
     * Wrapper constrains the width — we don't want a full-width search bar
     * that looks lost on large screens. max-w-sm feels proportional.
     */
    <div className="max-w-sm w-full">
      <div className={`
        relative flex items-center gap-2.5
        bg-white border rounded-xl px-3.5 py-2.5
        transition-all duration-200
        ${value
          ? 'border-[#F05A28]/40 shadow-[0_0_0_3px_rgba(240,90,40,0.08)]'
          : 'border-gray-200 hover:border-gray-300'
        }
      `}>

        {/* Search icon — changes to coral when there is a search value */}
        <svg
          width="15" height="15" viewBox="0 0 24 24" fill="none"
          stroke={value ? '#F05A28' : '#9CA3AF'}
          strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
          className="shrink-0 transition-colors duration-200"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>

        {/* Text input — uncontrolled typing, controlled value */}
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search tracked products..."
          className="
            flex-1 bg-transparent border-none outline-none
            text-sm text-gray-800 font-medium
            placeholder:text-gray-400 placeholder:font-normal
          "
        />

        {/* Clear button — only visible when there is a search query */}
        {value && (
          <button
            onClick={() => onChange('')}
            aria-label="Clear search"
            className="
              shrink-0 w-5 h-5 rounded-full
              flex items-center justify-center
              bg-gray-200 hover:bg-gray-300
              text-gray-500
              transition-colors duration-150
            "
          >
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="3" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}
      </div>
    </div>
  )
}
