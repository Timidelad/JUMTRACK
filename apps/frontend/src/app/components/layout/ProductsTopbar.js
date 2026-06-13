'use client'

/**
 * ProductsTopbar.js
 * Location: src/components/layout/ProductsTopbar.js
 *
 * ─────────────────────────────────────────────────────────────────
 * WHAT THIS COMPONENT DOES
 * ─────────────────────────────────────────────────────────────────
 * The thin top bar that sits above the products page content.
 * It contains:
 *   - A hamburger menu button (only visible on mobile)
 *   - A page title (only visible on mobile, as a breadcrumb hint)
 *
 * On DESKTOP, the topbar is minimal because the sidebar is always
 * visible and the page header (h1) does the heavy lifting.
 *
 * On MOBILE, the topbar is important because:
 *   1. The sidebar is hidden — the hamburger opens it
 *   2. It gives the user context for which page they're on
 *
 * ─────────────────────────────────────────────────────────────────
 * PROPS
 * ─────────────────────────────────────────────────────────────────
 *   onMenuOpen — function, called when the hamburger is clicked.
 *                This should set mobileOpen = true in the parent.
 */

/* ── Hamburger Menu Icon ────────────────────────────────────────────
   Three horizontal lines. Classic mobile menu trigger icon.
─────────────────────────────────────────────────────────────────── */
function HamburgerIcon() {
  return (
    <svg
      width="22" height="22" viewBox="0 0 24 24"
      fill="none" stroke="currentColor"
      strokeWidth="2.2" strokeLinecap="round"
    >
      <line x1="3" y1="6"  x2="21" y2="6"  />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  )
}

export default function ProductsTopbar({ onMenuOpen }) {
  return (
    /*
     * The topbar is sticky so it stays at the top while the user scrolls.
     * bg-white/80 + backdrop-blur gives a frosted glass effect.
     *
     * lg:hidden hides the entire topbar on desktop because the
     * sidebar is always visible there and the topbar isn't needed.
     */
    <header
      className="
        lg:hidden
        sticky top-0 z-30
        flex items-center gap-3
        px-4 py-3.5
        bg-white/90 backdrop-blur-lg
        border-b border-gray-100
        shadow-[0_1px_8px_rgba(22,18,14,0.06)]
      "
    >
      {/* Hamburger button — opens the mobile sidebar drawer */}
      <button
        onClick={onMenuOpen}
        aria-label="Open navigation menu"
        className="
          p-2 rounded-xl
          text-gray-500 hover:text-gray-800
          hover:bg-gray-100
          transition-colors duration-150
        "
      >
        <HamburgerIcon />
      </button>

      {/* Mobile page title — shows which page the user is on */}
      <span
        className="text-base font-bold text-gray-900 tracking-tight"
        style={{ fontFamily: "'Instrument Serif', serif" }}
      >
        Tracked Products
      </span>
    </header>
  )
}
