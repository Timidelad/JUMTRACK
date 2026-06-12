'use client'

/**
 * Sidebar.js
 * Location: src/components/layout/Sidebar.js
 *
 * ─────────────────────────────────────────────────────────────────
 * WHAT THIS COMPONENT DOES
 * ─────────────────────────────────────────────────────────────────
 * Renders the left navigation sidebar with:
 *   - JumTrack logo at the top
 *   - Dashboard nav button
 *   - Settings nav button
 *   - Logout button at the bottom
 *
 * RESPONSIVE BEHAVIOUR:
 *   - On DESKTOP (lg screens and above):
 *     The sidebar is always visible on the left side of the page.
 *
 *   - On MOBILE (below lg):
 *     The sidebar is hidden off-screen to the left.
 *     When the user clicks the hamburger menu button (in the Topbar),
 *     the sidebar slides in from the left as a drawer.
 *     A dark overlay appears behind it so the user can click outside
 *     to close it.
 *
 * ─────────────────────────────────────────────────────────────────
 * PROPS
 * ─────────────────────────────────────────────────────────────────
 *   activeNav    — string, e.g. "dashboard" or "settings"
 *                  Used to highlight the currently active nav item
 *
 *   mobileOpen   — boolean, controls whether the mobile drawer is open
 *                  (this state lives in the parent layout)
 *
 *   onMobileClose — function, called when the user closes the drawer
 *                   (clicks the X button or clicks the dark overlay)
 */

import Link from 'next/link'
import { useRouter } from "next/navigation";

/* ── Logo Icon ──────────────────────────────────────────────────────
   The small chart/tracking icon used in the JumTrack brand logo.
─────────────────────────────────────────────────────────────────── */
function LogoIcon() {
  return (
    <svg
      width="18" height="18" viewBox="0 0 24 24"
      fill="none" stroke="currentColor"
      strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
    >
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  )
}

/* ── Dashboard Icon ─────────────────────────────────────────────────
   Four small squares (grid icon) representing the dashboard.
─────────────────────────────────────────────────────────────────── */
function DashboardIcon({ isActive }) {
  return (
    <svg
      width="18" height="18" viewBox="0 0 24 24"
      fill="none"
      stroke={isActive ? '#F05A28' : 'currentColor'}
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    >
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  )
}

/* ── Settings Icon ──────────────────────────────────────────────────
   Gear/cog icon for the Settings nav item.
─────────────────────────────────────────────────────────────────── */
function SettingsIcon({ isActive }) {
  return (
    <svg
      width="18" height="18" viewBox="0 0 24 24"
      fill="none"
      stroke={isActive ? '#F05A28' : 'currentColor'}
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83
               2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33
               1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09
               A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06
               a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15
               a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09
               A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06
               a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68
               a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09
               a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06
               a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9
               a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09
               a1.65 1.65 0 00-1.51 1z" />
    </svg>
  )
}

/* ── Logout Icon ────────────────────────────────────────────────────
   Arrow pointing out of a box — standard logout symbol.
─────────────────────────────────────────────────────────────────── */
function LogoutIcon() {
  return (
    <svg
      width="17" height="17" viewBox="0 0 24 24"
      fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    >
      <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  )
}

/* ── Close Icon ─────────────────────────────────────────────────────
   X icon used on the mobile close button inside the sidebar.
─────────────────────────────────────────────────────────────────── */
function CloseIcon() {
  return (
    <svg
      width="18" height="18" viewBox="0 0 24 24"
      fill="none" stroke="currentColor"
      strokeWidth="2.5" strokeLinecap="round"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}

/* ── NavItem ────────────────────────────────────────────────────────
   A single clickable navigation row in the sidebar.

   Props:
     href     — where the link goes
     icon     — the icon element to render
     label    — the text label
     isActive — highlights this item in coral if it's the current page
     onClick  — called when clicked (used to close mobile drawer)
─────────────────────────────────────────────────────────────────── */
function NavItem({ href, icon, label, isActive, onClick }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`
        flex items-center gap-3 px-4 py-2.5 rounded-xl mx-2 mb-1
        text-sm font-medium
        transition-all duration-150
        ${isActive
          /* Active state: soft coral background + coral text */
          ? 'bg-[#F05A28]/10 text-[#F05A28] font-semibold'
          /* Inactive state: gray text, subtle hover background */
          : 'text-gray-500 hover:bg-gray-100 hover:text-gray-800'
        }
      `}
    >
      {/* Nav icon */}
      <span className="shrink-0">{icon}</span>

      {/* Nav label */}
      <span>{label}</span>

      {/* Active indicator dot — only visible on the active item */}
      {isActive && (
        <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#F05A28]" />
      )}
    </Link>
  )
}

/* ── Main Sidebar Component ─────────────────────────────────────────
   This is the default export — what you import in your layout.
─────────────────────────────────────────────────────────────────── */
export default function Sidebar({ activeNav, mobileOpen, onMobileClose }) {
  const router = useRouter();
  function clearUserSession() {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    router.push("/");
  }
  return (
    <>
      {/*
        ── MOBILE OVERLAY ───────────────────────────────────────────
        A semi-transparent dark layer that appears BEHIND the sidebar
        when it slides in on mobile. Clicking it closes the sidebar.

        - Only rendered on mobile (lg:hidden)
        - Only visible when mobileOpen is true
        - z-40 puts it above the page content but below the sidebar (z-50)
      ─────────────────────────────────────────────────────────────── */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
          onClick={onMobileClose}
          aria-hidden="true"
        />
      )}

      {/*
        ── SIDEBAR PANEL ────────────────────────────────────────────
        The actual sidebar container.

        POSITIONING:
        - fixed: stays in place even when the page scrolls
        - top-0 left-0 bottom-0: stretches full height
        - z-50: sits above the dark overlay (z-40)

        RESPONSIVE TRANSFORM:
        - On mobile: default is -translate-x-full (hidden off left edge)
          When mobileOpen=true: translate-x-0 (slides into view)
        - On desktop (lg:): always translate-x-0 (always visible)
          AND we switch from fixed to static positioning so it
          sits naturally in the flex layout
      ─────────────────────────────────────────────────────────────── */}
      <aside
        className={`
          fixed top-0 left-0 bottom-0 z-50
          w-[230px]
          bg-white border-r border-gray-100
          flex flex-col
          shadow-[2px_0_16px_rgba(22,18,14,0.06)]
          transition-transform duration-300 ease-in-out

          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}

          lg:translate-x-0
          lg:static lg:z-auto
          lg:shadow-none
        `}
      >

        {/* ── LOGO AREA ────────────────────────────────────────────
            Top section with the JumTrack brand name and icon.
            The close button (×) only appears on mobile.
        ──────────────────────────────────────────────────────────── */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-gray-100">

          {/* Logo: icon + brand name */}
          <Link
            href="/"
            className="flex items-center gap-2.5 text-gray-900 no-underline"
          >
            {/* Orange square with chart icon inside */}
            <div className="w-8 h-8 bg-[#F05A28] rounded-xl flex items-center justify-center text-white shrink-0">
              <LogoIcon />
            </div>
            {/* Brand name in the serif display font */}
            <span
              className="text-base font-extrabold text-gray-900 tracking-tight"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              JumTrack
            </span>
          </Link>

          {/* Close (×) button — only shows on mobile, hidden on desktop */}
          <button
            onClick={onMobileClose}
            aria-label="Close sidebar"
            className="
              lg:hidden
              p-1.5 rounded-lg
              text-gray-400 hover:text-gray-700
              hover:bg-gray-100
              transition-colors duration-150
            "
          >
            <CloseIcon />
          </button>
        </div>

        {/* ── NAVIGATION LINKS ─────────────────────────────────────
            The main nav items stacked vertically.
            flex-1 makes this section grow and push the logout
            button to the very bottom of the sidebar.
        ──────────────────────────────────────────────────────────── */}
        <nav className="flex-1 pt-4 overflow-y-auto">

          {/* Dashboard link */}
          <NavItem
            href="/dashboard"
            icon={<DashboardIcon isActive={activeNav === 'dashboard'} />}
            label="Dashboard"
            isActive={activeNav === 'dashboard'}
            onClick={onMobileClose}
          />

          {/* Settings link */}
          {/* <NavItem
            href="/settings"
            icon={<SettingsIcon isActive={activeNav === 'settings'} />}
            label="Settings"
            isActive={activeNav === 'settings'}
            onClick={onMobileClose}
          /> */}

        </nav>

        {/* ── LOGOUT BUTTON ────────────────────────────────────────
            Pinned to the bottom of the sidebar.
            Separated from the nav by a top border.
            This is a button, not a Link, because logout usually
            triggers an action (clearing session) before redirecting.
        ──────────────────────────────────────────────────────────── */}
        <div className="px-3 py-4 border-t border-gray-100">
          <button
            onClick={() => {
              clearUserSession()
              /* TODO: Add your logout logic here
                 e.g. signOut() from next-auth, or clear your auth token */
              console.log('Logout clicked')
            }}
            className="
              w-full flex items-center gap-3 px-4 py-2.5 rounded-xl
              text-sm font-medium text-gray-500
              hover:bg-red-50 hover:text-red-600
              transition-all duration-150
            "
          >
            <LogoutIcon />
            <span>Logout</span>
          </button>
        </div>

      </aside>
    </>
  )
}
