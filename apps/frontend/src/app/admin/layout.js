'use client'

/**
 * src/app/admin/layout.js
 *
 * ─────────────────────────────────────────────────────────────────
 * FULLY RESPONSIVE ADMIN LAYOUT
 * ─────────────────────────────────────────────────────────────────
 * Desktop (lg+):  Fixed sidebar always visible on the left.
 * Mobile/Tablet:  Sidebar is hidden off-screen. A hamburger button
 *                 in the top bar opens it as a slide-in drawer.
 *                 A dark overlay closes it when tapped.
 *
 * HOW THE MOBILE SIDEBAR WORKS:
 *   - Sidebar uses `translate-x-[-100%]` when closed → off-screen left
 *   - Sidebar uses `translate-x-0` when open → slides in from left
 *   - A `transition-transform duration-300` makes it animate smoothly
 *   - The overlay is `fixed inset-0 bg-black/40` behind the sidebar
 *   - On lg+ screens the sidebar is always `translate-x-0` regardless
 *     of the open/closed state (via `lg:translate-x-0` class)
 *
 * COMPONENTS IN THIS FILE:
 *   1. DESIGN TOKENS
 *   2. Icon components (all SVGs inline)
 *   3. NavItem            — single sidebar link with active state
 *   4. NavSection         — labeled group of nav items
 *   5. AdminAvatar        — profile block pinned to sidebar bottom
 *   6. Sidebar            — the full sidebar panel
 *   7. MobileTopbar       — hamburger + logo bar shown on mobile only
 *   8. AdminLayout        — default export, the full shell
 */

import { useState, useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import Link from 'next/link'
import ProtectAdminRoute from '../components/route/ProtectAdminRoute';

/* ================================================================
   1. DESIGN TOKENS — change here to restyle everything
   ================================================================ */
const BRAND = {
  coral: '#F05A28',
  coralLight: '#FF7A4D',
  coralBg: '#FEF0EB',
}
const COLOR = {
  sidebarBg: '#FFFFFF',
  pageBg: '#F5F2ED',
  border: '#EDE8E2',
  textDark: '#16120E',
  textMid: '#3D3830',
  textLight: '#9E9388',
  navHoverBg: '#F7F4F0',
  logoutText: '#E5372A',
  logoutHoverBg: '#FEF0EB',
}
const FONT = {
  serif: "'Instrument Serif', serif",
  sans: "'Geologica', sans-serif",
}

/* Sidebar width — change this one value and it updates everywhere */
const SIDEBAR_WIDTH = 'w-64'
const SIDEBAR_WIDTH_PX = '256px'


/* ================================================================
   2. ICONS — all SVGs inline
   ================================================================ */
function IconDashboard() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  )
}
function IconTrackings() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  )
}
function IconNotifications() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 01-3.46 0" />
    </svg>
  )
}
function IconUsers() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
    </svg>
  )
}
function IconLogs() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  )
}
function IconLogout() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  )
}
function IconChart() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  )
}
/* Hamburger / menu icon for mobile topbar */
function IconMenu() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  )
}
/* X / close icon */
function IconClose() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}


/* ================================================================
   3. NavItem
   ================================================================
   A single navigation link. Highlights when its route is active.
   Calls onNavigate after clicking so the mobile drawer closes.

   PROPS:
     href         — route string
     icon         — JSX icon
     label        — link text
     isActive     — boolean
     isLogout     — boolean (red styling)
     onNavigate   — function() called after click (closes mobile drawer)
   ================================================================ */
function NavItem({ href, icon, label, isActive, isLogout = false, onNavigate }) {

  const baseStyle = {
    color: isActive
      ? BRAND.coral
      : isLogout
        ? COLOR.logoutText
        : COLOR.textMid,
    background: isActive ? BRAND.coralBg : 'transparent',
  }

  return (
    <Link
      href={href}
      onClick={onNavigate}
      className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150 no-underline"
      style={baseStyle}
      onMouseEnter={(e) => {
        if (!isActive) {
          e.currentTarget.style.background = isLogout
            ? COLOR.logoutHoverBg
            : COLOR.navHoverBg
        }
      }}
      onMouseLeave={(e) => {
        if (!isActive) e.currentTarget.style.background = 'transparent'
      }}
    >
      <span className="shrink-0">{icon}</span>
      <span>{label}</span>
      {isActive && (
        <span className="ml-auto w-1.5 h-1.5 rounded-full shrink-0"
          style={{ background: BRAND.coral }} />
      )}
    </Link>
  )
}


/* ================================================================
   4. NavSection
   ================================================================
   A labeled group of nav items (e.g. "SYSTEM").
   ================================================================ */
function NavSection({ label, children }) {
  return (
    <div className="flex flex-col gap-0.5">
      <p className="px-3 mb-1 text-[0.6rem] font-bold tracking-[0.14em] uppercase"
        style={{ color: COLOR.textLight }}>
        {label}
      </p>
      {children}
    </div>
  )
}


/* ================================================================
   5. AdminAvatar
   ================================================================
   Admin profile block pinned to the bottom of the sidebar.
   Replace name/role/initials with your real session data.
   ================================================================ */
function AdminAvatar({ name = 'Alex Rivera', role = 'System Admin', initials = 'AR' }) {
  return (
    <div className="mt-auto pt-4 border-t flex items-center gap-3 px-1"
      style={{ borderColor: COLOR.border }}>
      <div
        className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
        style={{ background: '#0D5C63' }}>
        {initials}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-bold truncate leading-tight"
          style={{ color: COLOR.textDark, fontFamily: FONT.serif }}>{name}</p>
        <p className="text-xs font-medium truncate"
          style={{ color: COLOR.textLight }}>{role}</p>
      </div>
    </div>
  )
}


/* ================================================================
   6. Sidebar
   ================================================================
   The full sidebar panel — logo + nav + avatar.

   RESPONSIVE BEHAVIOUR:
   ┌─────────────────────────────────────────────────────────────┐
   │ Mobile/Tablet (< lg):                                        │
   │   - Position: fixed, full height, z-50                       │
   │   - When closed: translateX(-100%) → off-screen to the left  │
   │   - When open:   translateX(0)     → slides in               │
   │   - transition-transform animates the slide                   │
   │                                                               │
   │ Desktop (lg+):                                                │
   │   - lg:translate-x-0 overrides the JS state                  │
   │   - lg:static → takes up space in the flex layout             │
   │   - Always visible, no overlay needed                         │
   └─────────────────────────────────────────────────────────────┘

   PROPS:
     isOpen       — boolean, mobile drawer open state
     onClose      — function, called to close the drawer
   ================================================================ */
function Sidebar({ isOpen, onClose }) {
  const pathname = usePathname()

  function isActive(route) {
    return pathname === route || pathname.startsWith(route + '/')
  }

  /* Close sidebar when route changes (user tapped a link on mobile) */
  function handleNavigate() {
    onClose()
  }
  const router = useRouter();

  function handleLogout(e) {
    e.preventDefault()
    onClose()
    localStorage.removeItem("adminToken")
    localStorage.removeItem("adminId")
    localStorage.removeItem("adminUsername")
    localStorage.removeItem("adminEmail")
    router.push("/");
  }

  return (
    /*
     * RESPONSIVE CLASSES EXPLAINED:
     *
     * fixed top-0 left-0 h-screen z-50
     *   → Always fixed, always full height, always on top
     *
     * -translate-x-full
     *   → Default: sidebar is completely off-screen to the left
     *
     * ${isOpen ? 'translate-x-0' : '-translate-x-full'}
     *   → JS-controlled: when open, slide to x=0 (visible)
     *
     * lg:translate-x-0
     *   → On desktop: ALWAYS at x=0, overrides the JS state
     *   → This means on desktop the sidebar is always visible
     *
     * lg:static
     *   → On desktop: sidebar is static (takes up layout space)
     *   → On mobile: fixed (floats above content)
     *
     * transition-transform duration-300 ease-in-out
     *   → Smooth slide animation
     */
    <aside
      className={`
        fixed top-0 left-0 h-screen z-50
        ${SIDEBAR_WIDTH} flex flex-col
        border-r px-4 py-5
        transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:z-auto
      `}
      style={{
        background: COLOR.sidebarBg,
        borderColor: COLOR.border,
        fontFamily: FONT.sans,
      }}
    >
      {/* ── Logo + Close button row ────────────────────────────────
          On mobile: show a close (×) button alongside the logo.
          On desktop: hide the close button (lg:hidden).
      ──────────────────────────────────────────────────────────── */}
      <div className="flex items-center justify-between mb-7">
        <Link href="/admin/dashboard" onClick={handleNavigate}
          className="flex items-center gap-2.5 no-underline">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center text-white shrink-0"
            style={{ background: BRAND.coral, boxShadow: '0 3px 10px rgba(240,90,40,0.28)' }}>
            <IconChart />
          </div>
          <span className="text-lg font-extrabold tracking-tight"
            style={{ color: COLOR.textDark, fontFamily: FONT.serif }}>
            JumTrack
          </span>
        </Link>

        {/* Close button — only visible on mobile (hidden on lg+) */}
        <button
          onClick={onClose}
          className="lg:hidden w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-150"
          style={{ color: COLOR.textLight }}
          aria-label="Close menu"
          onMouseEnter={e => e.currentTarget.style.background = COLOR.navHoverBg}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
        >
          <IconClose />
        </button>
      </div>

      {/* ── Nav items ──────────────────────────────────────────── */}
      <nav className="flex-1 flex flex-col gap-1 overflow-y-auto">
        <NavItem href="/admin/dashboard" icon={<IconDashboard />} label="Dashboard" isActive={isActive('/admin/dashboard')} onNavigate={handleNavigate} />
        <NavItem href="/admin/trackings" icon={<IconTrackings />} label="Trackings" isActive={isActive('/admin/trackings')} onNavigate={handleNavigate} />
        <NavItem href="/admin/notifications" icon={<IconNotifications />} label="Notifications" isActive={isActive('/admin/notifications')} onNavigate={handleNavigate} />
        <NavItem href="/admin/users" icon={<IconUsers />} label="Users" isActive={isActive('/admin/users')} onNavigate={handleNavigate} />

        <div className="mt-5">
          <NavSection label="System">
            <NavItem href="/admin/logs" icon={<IconLogs />} label="Logs" isActive={isActive('/admin/logs')} onNavigate={handleNavigate} />
            <NavItem href="#" icon={<IconLogout />} label="Logout" isLogout={true} isActive={false} onNavigate={handleLogout} />
          </NavSection>
        </div>
      </nav>

      {/* ── Admin profile block ──────────────────────────────── */}
      <AdminAvatar name="Alex Rivera" role="System Admin" initials="AR" />
    </aside>
  )
}


/* ================================================================
   7. MobileTopbar
   ================================================================
   The top bar shown ONLY on mobile/tablet (hidden on lg+).
   Contains:
     Left:  hamburger menu button (opens the sidebar drawer)
     Center: JumTrack logo / page title
     Right:  empty (can add notification bell etc. later)

   DESIGN DECISION:
     This bar is hidden on desktop (lg:hidden) because the sidebar
     is always visible there and doesn't need a trigger.
     height h-14 matches common mobile header conventions.
     sticky top-0 keeps it visible while the user scrolls.

   PROPS:
     onMenuOpen — function, called when hamburger is pressed
     pageTitle  — string, shown next to the hamburger icon
   ================================================================ */
function MobileTopbar({ onMenuOpen, pageTitle = 'Admin' }) {
  return (
    /*
     * lg:hidden — completely invisible on desktop
     * sticky top-0 z-40 — sticks to top of the page, below the
     *   sidebar z-50 so the sidebar slides over the topbar
     */
    <header
      className="lg:hidden sticky top-0 z-40 h-14 flex items-center justify-between px-4 border-b"
      style={{
        background: COLOR.sidebarBg,
        borderColor: COLOR.border,
        fontFamily: FONT.sans,
      }}
    >
      {/* Hamburger button */}
      <button
        onClick={onMenuOpen}
        className="w-9 h-9 rounded-xl flex items-center justify-center transition-colors duration-150"
        style={{ color: COLOR.textDark }}
        aria-label="Open menu"
        onMouseEnter={e => e.currentTarget.style.background = COLOR.navHoverBg}
        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
      >
        <IconMenu />
      </button>

      {/* Center logo */}
      <div className="flex items-center gap-2">
        <div
          className="w-7 h-7 rounded-lg flex items-center justify-center text-white"
          style={{ background: BRAND.coral }}>
          <IconChart />
        </div>
        <span className="text-base font-extrabold tracking-tight"
          style={{ color: COLOR.textDark, fontFamily: FONT.serif }}>
          JumTrack
        </span>
      </div>

      {/* Right placeholder — add notification bell here if needed */}
      <div className="w-9" />
    </header>
  )
}


/* ================================================================
   8. AdminLayout — DEFAULT EXPORT
   ================================================================
   Assembles the sidebar + overlay + topbar + main content area.

   MOBILE OVERLAY:
     When the sidebar is open on mobile, a dark semi-transparent
     overlay covers the main content. Tapping it closes the sidebar.
     It's only visible when isOpen=true AND on mobile (lg:hidden).

   LAYOUT STRUCTURE:
   ─────────────────────────────────────────────────────────────
     <div min-h-screen>
       [Mobile overlay — fixed, dark, tappable]
       <div flex>
         <Sidebar />          ← fixed on mobile, static on desktop
         <div flex-col flex-1>
           <MobileTopbar />   ← only shows on mobile
           <main>             ← page content
             {children}
           </main>
         </div>
       </div>
     </div>
   ─────────────────────────────────────────────────────────────
   ================================================================ */
export default function AdminLayout({ children }) {
  /* Controls whether the mobile sidebar drawer is open */
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const pathname = usePathname()

  /* Close sidebar whenever the route changes */
  useEffect(() => {
    setSidebarOpen(false)
  }, [pathname])

  /* Prevent body scroll when mobile sidebar is open */
  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [sidebarOpen])

  return (
    <ProtectAdminRoute>
      <div className="min-h-screen" style={{ background: COLOR.pageBg, fontFamily: FONT.sans }}>

        {/* ── Mobile overlay ──────────────────────────────────────────
          Shown behind the sidebar when it's open on mobile.
          lg:hidden ensures it never appears on desktop.
          Tapping it calls setSidebarOpen(false) to close the drawer.

          opacity-0 / opacity-100 + pointer-events-none controls
          whether it's visible and clickable without unmounting it
          (avoids animation jank on fast taps).
      ──────────────────────────────────────────────────────────── */}
        <div
          className={`
          fixed inset-0 z-40 lg:hidden
          bg-black/50 backdrop-blur-sm
          transition-opacity duration-300
          ${sidebarOpen
              ? 'opacity-100 pointer-events-auto'
              : 'opacity-0 pointer-events-none'
            }
        `}
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />

        {/* ── Page shell ────────────────────────────────────────────
          flex row:
            Left:  Sidebar (static on desktop, fixed on mobile)
            Right: content column (topbar + main)
      ──────────────────────────────────────────────────────────── */}
        <div className="flex min-h-screen">

          {/* Sidebar — always rendered, position controlled by classes */}
          <Sidebar
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
          />

          {/* Right column: topbar + scrollable main content */}
          <div className="flex flex-col flex-1 min-w-0 overflow-hidden">

            {/* Mobile topbar — hidden on desktop */}
            <MobileTopbar onMenuOpen={() => setSidebarOpen(true)} />

            {/* Main scrollable content area */}
            <main className="flex-1 overflow-y-auto">
              {children}
            </main>

          </div>
        </div>
      </div>
    </ProtectAdminRoute>
  )
}
