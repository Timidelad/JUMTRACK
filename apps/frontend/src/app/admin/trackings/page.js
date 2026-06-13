'use client'

/**
 * src/app/admin/trackings/page.js
 *
 * ─────────────────────────────────────────────────────────────────
 * TRACKINGS MANAGEMENT PAGE — EVERYTHING IN ONE FILE
 * No external component imports. Zero dependencies beyond React.
 * ─────────────────────────────────────────────────────────────────
 *
 * HOW THIS PAGE WORKS (full data flow):
 * ──────────────────────────────────────
 * 1. Page loads → "Set your filters and search" initial state
 * 2. Admin sets STATUS dropdown (All / Active / Paused)
 * 3. Admin sets FAILURES number input (e.g. 2 = trackings with ≥2 failures)
 * 4. Admin clicks "Search" → axios GET /tracking fires with:
 *      { email, page, limit, active?, minFailures? }
 *      Authorization: Bearer <token>
 * 5. Backend returns:
 *      { success: true, trackings: [...], pagination: { total, page, limit, pages } }
 * 6. Rows render. "Showing 1 to 20 of 40 results" appears below.
 * 7. Admin types in "Search by user or product…" → filters rows CLIENT-SIDE
 *    instantly on userId.username, userId.email, productId.productName.
 * 8. Admin clicks page 2 / Next → new API call with { page: 2, ...same filters }
 * 9. Empty data → EmptyState component renders inside the table
 *
 * BACKEND FIELD MAPPING:
 * ──────────────────────
 *   tracking.userId.username      → User name column
 *   tracking.userId.email         → User email (sub-line)
 *   tracking.productId.productName → Product column
 *   tracking.active (boolean)     → Status badge (true=Active, false=Paused)
 *   tracking.failureCount         → Failure Count column
 *   tracking.lastKnownPrice       → Last Known Price (₦ formatted)
 *   tracking.lastCheckedAt (Date) → Last Checked (relative time)
 *   tracking.nextCheckAt  (Date)  → Next Check (relative time)
 *
 * COMPONENTS IN THIS FILE (definition order):
 * ─────────────────────────────────────────────
 *  1.  TOKENS          — all colors, fonts, sizes in one object
 *  2.  SVG Icons       — IcoSearch, IcoChevronDown/Left/Right, IcoInbox, IcoFilter, IcoDots, IcoSpinner
 *  3.  PageHeader      — "Trackings Management" title block
 *  4.  SearchInput     — local text filter input
 *  5.  StatusDropdown  — All / Active / Paused <select>
 *  6.  FailuresInput   — number input for min failure threshold
 *  7.  SearchButton    — coral CTA with loading spinner
 *  8.  FilterBar       — assembles 4-7 in a white card
 *  9.  StatusBadge     — Active / Paused / Error colored pill
 *  10. FailurePill     — failure count number with color-coded bg
 *  11. SkeletonCell    — single animated loading bar
 *  12. SkeletonRow     — one full animated placeholder row
 *  13. SkeletonBody    — 6 SkeletonRows while loading
 *  14. InitialState    — pre-search prompt (inside tbody)
 *  15. EmptyState      — zero results state (inside tbody)
 *  16. TrackingCells   — the actual <td> cells for one tracking row
 *  17. TableHeader     — <thead> column labels
 *  18. TableBody       — picks correct state: loading/initial/empty/data
 *  19. PageBtn         — single prev/number/next pagination button
 *  20. Pagination      — "Showing X to Y of Z" + page buttons
 *  21. TrackingsPage   — DEFAULT EXPORT, owns all state + data fetching
 */

import { useState, useEffect, useCallback } from 'react'
import axios from "@/lib/axios";

/* ================================================================
   1. TOKENS — change any value here to update the whole page
   ================================================================ */
const K = {
  coral: '#F05A28',
  coralHover: '#FF7A4D',
  coralAlpha: 'rgba(240,90,40,0.10)',
  coralShadow: '0 4px 14px rgba(240,90,40,0.30)',

  bg: '#F5F2ED',
  card: '#FFFFFF',
  border: '#EDE8E2',
  focusBorder: 'rgba(240,90,40,0.45)',
  tableHead: '#FAFAF8',
  rowHover: '#FAF8F5',

  dark: '#16120E',
  mid: '#3D3830',
  light: '#9E9388',

  greenBg: '#ECFDF5', greenTxt: '#16A34A', greenDot: '#22C55E',
  amberBg: '#FFFBEB', amberTxt: '#D97706', amberDot: '#F59E0B',
  redBg: '#FEF2F2', redTxt: '#DC2626', redDot: '#EF4444',

  skel: '#EDE9E3',
  shadow: '0 2px 12px rgba(22,18,14,0.06)',
  serif: "'Instrument Serif', serif",
  sans: "'Geologica', sans-serif",
}

const LIMIT = 20  /* rows per page — must match your backend's default */


/* ================================================================
   2. ICONS
   ================================================================ */
function IcoSearch({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  )
}
function IcoChevronDown() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  )
}
function IcoLeft() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15 18 9 12 15 6" />
    </svg>
  )
}
function IcoRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  )
}
function IcoInbox() {
  return (
    <svg width="38" height="38" viewBox="0 0 24 24" fill="none"
      stroke={K.skel} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="21 8 21 21 3 21 3 8" /><rect x="1" y="3" width="22" height="5" />
      <line x1="10" y1="12" x2="14" y2="12" />
    </svg>
  )
}
function IcoFilter() {
  return (
    <svg width="38" height="38" viewBox="0 0 24 24" fill="none"
      stroke={K.skel} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
    </svg>
  )
}
function IcoDots() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <circle cx="12" cy="5" r="1.5" /><circle cx="12" cy="12" r="1.5" />
      <circle cx="12" cy="19" r="1.5" />
    </svg>
  )
}
function IcoSpinner() {
  return (
    <svg className="animate-spin" width="15" height="15" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
      <path d="M12 2a10 10 0 0110 10" />
    </svg>
  )
}


/* ================================================================
   3. PageHeader
   ================================================================
   Title + eyebrow + subtitle — same pattern as dashboard/other pages.
   ================================================================ */
function PageHeader() {
  return (
    <div className="mb-6 sm:mb-8">
      <div className="flex items-center gap-2 mb-1.5">
        <span className="w-5 h-0.5 rounded-full" style={{ background: K.coral }} />
        <p className="text-[0.62rem] font-bold tracking-[0.18em] uppercase"
          style={{ color: K.coral }}>Admin</p>
      </div>
      <h1
        className="text-2xl sm:text-3xl xl:text-4xl font-extrabold tracking-tight leading-tight mb-1.5"
        style={{ color: K.dark, fontFamily: K.serif }}
      >
        Trackings Management
      </h1>
      <p className="text-xs sm:text-sm font-light" style={{ color: K.light }}>
        Monitor and manage all product tracking jobs in the system
      </p>
    </div>
  )
}


/* ================================================================
   4. SearchInput
   ================================================================
   "Search by user or product…" — client-side filter only.
   Does NOT trigger an API call. Filters the loaded rows instantly.

   PROPS: value (string), onChange (fn)
   ================================================================ */
function SearchInput({ value, onChange }) {
  const [focused, setFocused] = useState(false)
  return (
    <div className="relative flex-1 min-w-0">
      <div
        className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
        style={{ color: focused ? K.coral : K.light }}
      >
        <IcoSearch size={15} />
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by user or product..."
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="w-full pl-10 pr-4 py-3 rounded-xl border text-sm font-medium outline-none transition-all duration-200"
        style={{
          color: K.dark,
          background: K.card,
          borderColor: focused ? K.focusBorder : K.border,
          boxShadow: focused ? `0 0 0 3px ${K.coralAlpha}` : 'none',
          fontFamily: K.sans,
        }}
      />
    </div>
  )
}


/* ================================================================
   5. StatusDropdown
   ================================================================
   All / Active / Paused selector.
   Native <select> for full accessibility + mobile support.
   appearance-none hides the browser chrome; custom chevron overlaid.

   PROPS: value ("all"|"active"|"paused"), onChange (fn)
   ================================================================ */
function StatusDropdown({ value, onChange }) {
  const [focused, setFocused] = useState(false)
  return (
    <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
      <span className="text-[0.6rem] font-bold tracking-widest uppercase hidden sm:block"
        style={{ color: K.light }}>Status</span>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="appearance-none pl-3 pr-8 py-2.5 rounded-xl border text-sm font-semibold outline-none cursor-pointer transition-all duration-200"
          style={{
            color: K.dark, background: K.card,
            borderColor: focused ? K.focusBorder : K.border,
            boxShadow: focused ? `0 0 0 3px ${K.coralAlpha}` : 'none',
            fontFamily: K.sans, minWidth: '86px',
          }}
        >
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="paused">Paused</option>
        </select>
        <span className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
          style={{ color: K.light }}>
          <IcoChevronDown />
        </span>
      </div>
    </div>
  )
}


/* ================================================================
   6. FailuresInput
   ================================================================
   Numeric "minimum failures" threshold.
   e.g. "3" → show only trackings with failureCount ≥ 3.

   PROPS: value (string), onChange (fn)
   ================================================================ */
function FailuresInput({ value, onChange }) {
  const [focused, setFocused] = useState(false)
  return (
    <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
      <span className="text-[0.6rem] font-bold tracking-widest uppercase hidden sm:block"
        style={{ color: K.light }}>Failures</span>
      <input
        type="number"
        min="0"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="0+"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="pl-3 pr-2 py-2.5 rounded-xl border text-sm font-semibold outline-none transition-all duration-200"
        style={{
          color: K.dark, background: K.card,
          borderColor: focused ? K.focusBorder : K.border,
          boxShadow: focused ? `0 0 0 3px ${K.coralAlpha}` : 'none',
          fontFamily: K.sans, width: '70px',
        }}
      />
    </div>
  )
}


/* ================================================================
   7. SearchButton
   ================================================================
   Coral "Search" CTA. Disabled + spinner while request is in-flight.
   PROPS: isLoading (bool), onClick (fn)
   ================================================================ */
function SearchButton({ isLoading, onClick }) {
  return (
    <button
      onClick={onClick}
      disabled={isLoading}
      className="flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-white text-sm font-bold shrink-0 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
      style={{
        background: isLoading ? `${K.coral}aa` : K.coral,
        boxShadow: isLoading ? 'none' : K.coralShadow,
        fontFamily: K.sans,
      }}
      onMouseEnter={(e) => { if (!isLoading) e.currentTarget.style.background = K.coralHover }}
      onMouseLeave={(e) => { if (!isLoading) e.currentTarget.style.background = K.coral }}
    >
      {isLoading ? <IcoSpinner /> : <IcoSearch size={14} />}
      <span>{isLoading ? 'Searching...' : 'Search'}</span>
    </button>
  )
}


/* ================================================================
   8. FilterBar
   ================================================================
   White card housing all 4 filter controls.

   RESPONSIVE:
   Mobile  → SearchInput full-width row 1; controls row 2
   sm+     → All controls in a single row, SearchInput flex-1
   ================================================================ */
function FilterBar({
  searchText, onSearchTextChange,
  status, onStatusChange,
  minFailures, onMinFailuresChange,
  onSearch, isLoading,
}) {
  return (
    <div
      className="rounded-2xl p-3 sm:p-4 mb-5 sm:mb-6"
      style={{ background: K.card, border: `1px solid ${K.border}`, boxShadow: K.shadow }}
      onKeyDown={(e) => { if (e.key === 'Enter') onSearch() }}
    >
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        {/* Text search — flex-1 on desktop, full-width on mobile */}
        <SearchInput value={searchText} onChange={onSearchTextChange} />
        {/* Filter controls always in a horizontal row */}
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap sm:flex-nowrap">
          <StatusDropdown value={status} onChange={onStatusChange} />
          <FailuresInput value={minFailures} onChange={onMinFailuresChange} />
          <div className="ml-auto sm:ml-0">
            <SearchButton isLoading={isLoading} onClick={onSearch} />
          </div>
        </div>
      </div>
    </div>
  )
}


/* ================================================================
   9. StatusBadge
   ================================================================
   Accepts EITHER:
     - a boolean  (true = active, false = paused) — from our backend's
       `active` field which is stored as a boolean in MongoDB
     - a string   ("active" | "paused" | "error") — for flexibility

   Backend field: tracking.active (boolean)
     true  → Active  (green, pulsing dot)
     false → Paused  (amber dot)

   PROPS: status (boolean | string)
   ================================================================ */
function StatusBadge({ status }) {
  const map = {
    active: { label: 'Active', bg: K.greenBg, txt: K.greenTxt, dot: K.greenDot, pulse: true },
    paused: { label: 'Paused', bg: K.amberBg, txt: K.amberTxt, dot: K.amberDot, pulse: false },
    error: { label: 'Error', bg: K.redBg, txt: K.redTxt, dot: K.redDot, pulse: false },
    failed: { label: 'Failed', bg: K.redBg, txt: K.redTxt, dot: K.redDot, pulse: false },
  }

  /*
   * Normalise the incoming value to a map key string.
   * Backend sends `active: true` or `active: false` (boolean).
   * true  → "active"
   * false → "paused"
   * string → lowercase as-is
   */
  let key
  if (status === true) key = 'active'
  else if (status === false) key = 'paused'
  else key = String(status ?? '').toLowerCase()

  const c = map[key] ?? map.paused
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[0.65rem] font-bold whitespace-nowrap"
      style={{ background: c.bg, color: c.txt }}
    >
      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${c.pulse ? 'animate-pulse' : ''}`}
        style={{ background: c.dot }} />
      {c.label}
    </span>
  )
}


/* ================================================================
   10. FailurePill
   ================================================================
   Failure count: 0 = green, 1-2 = amber, 3+ = red
   PROPS: count (number)
   ================================================================ */
function FailurePill({ count }) {
  const n = count ?? 0
  let bg, txt
  if (n === 0) { bg = K.greenBg; txt = K.greenTxt }
  else if (n <= 2) { bg = K.amberBg; txt = K.amberTxt }
  else { bg = K.redBg; txt = K.redTxt }
  return (
    <span
      className="inline-flex items-center justify-center h-6 min-w-7 px-2 rounded-full text-[0.65rem] font-bold"
      style={{ background: bg, color: txt }}
    >
      {n}
    </span>
  )
}


/* ================================================================
   11. SkeletonCell
   ================================================================
   Animated loading bar. Pass Tailwind width class as className.
   ================================================================ */
function SkeletonCell({ className = 'w-20' }) {
  return (
    <div className={`h-3 rounded-full animate-pulse ${className}`}
      style={{ background: K.skel }} />
  )
}


/* ================================================================
   12. SkeletonRow
   ================================================================
   Full animated placeholder row matching TrackingCells column layout.
   PROPS: widths — array of 7 Tailwind width strings
   ================================================================ */
function SkeletonRow({ widths }) {
  return (
    <tr>
      {/* User col: avatar + two lines */}
      <td className="px-4 sm:px-5 py-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full shrink-0 animate-pulse" style={{ background: K.skel }} />
          <div className="flex flex-col gap-1.5">
            <SkeletonCell className={widths[0]} />
            <SkeletonCell className="w-20" />
          </div>
        </div>
      </td>
      <td className="px-4 sm:px-5 py-4"><SkeletonCell className={widths[1]} /></td>
      <td className="px-4 sm:px-5 py-4"><SkeletonCell className={widths[2]} /></td>
      <td className="px-4 sm:px-5 py-4">
        <div className="h-6 w-10 rounded-full animate-pulse" style={{ background: K.skel }} />
      </td>
      <td className="px-4 sm:px-5 py-4">
        <div className="h-6 w-16 rounded-full animate-pulse" style={{ background: K.skel }} />
      </td>
      <td className="px-4 sm:px-5 py-4"><SkeletonCell className={widths[5]} /></td>
      <td className="px-4 sm:px-5 py-4"><SkeletonCell className={widths[6]} /></td>
      <td className="px-4 sm:px-5 py-4">
        <div className="w-7 h-7 rounded-full animate-pulse" style={{ background: K.skel }} />
      </td>
    </tr>
  )
}


/* ================================================================
   13. SkeletonBody
   ================================================================
   6 SkeletonRows with varied widths for an organic loading look.
   ================================================================ */
function SkeletonBody() {
  const rows = [
    ['w-24', 'w-36', 'w-20', '', '', 'w-24', 'w-20'],
    ['w-28', 'w-44', 'w-24', '', '', 'w-20', 'w-24'],
    ['w-20', 'w-28', 'w-16', '', '', 'w-28', 'w-16'],
    ['w-32', 'w-40', 'w-20', '', '', 'w-24', 'w-20'],
    ['w-22', 'w-32', 'w-24', '', '', 'w-20', 'w-24'],
    ['w-26', 'w-36', 'w-20', '', '', 'w-24', 'w-20'],
  ]
  return <>{rows.map((w, i) => <SkeletonRow key={i} widths={w} />)}</>
}


/* ================================================================
   14. InitialState
   ================================================================
   Shown before the first Search click.
   Rendered inside <tbody> via <tr><td colspan="8">.
   ================================================================ */
function InitialState() {
  return (
    <tr>
      <td colSpan={8}>
        <div className="flex flex-col items-center justify-center py-16 sm:py-20 px-6 text-center">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
            style={{ background: K.skel }}>
            <IcoFilter />
          </div>
          <h3 className="text-base sm:text-lg font-bold mb-2"
            style={{ color: K.dark, fontFamily: K.serif }}>
            Set your filters and search
          </h3>
          <p className="text-xs sm:text-sm font-light max-w-xs leading-relaxed"
            style={{ color: K.light }}>
            Choose a status, optionally set a failure threshold,
            then click <strong style={{ color: K.mid }}>Search</strong> to load trackings.
          </p>
        </div>
      </td>
    </tr>
  )
}


/* ================================================================
   15. EmptyState
   ================================================================
   Shown when: API returns 0 results OR local text search = 0 rows.

   PROPS:
     isLocal   — true if text box caused the empty state
     onClear   — fn to clear the text box (shown only when isLocal)
   ================================================================ */
function EmptyState({ isLocal, onClear }) {
  return (
    <tr>
      <td colSpan={8}>
        <div className="flex flex-col items-center justify-center py-16 sm:py-20 px-6 text-center">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
            style={{ background: K.skel }}>
            <IcoInbox />
          </div>
          <h3 className="text-base sm:text-lg font-bold mb-2"
            style={{ color: K.dark, fontFamily: K.serif }}>
            {isLocal ? 'No matching trackings' : 'No trackings found'}
          </h3>
          <p className="text-xs sm:text-sm font-light max-w-xs leading-relaxed mb-4"
            style={{ color: K.light }}>
            {isLocal
              ? 'No trackings match your search text. Try a different keyword or clear the filter.'
              : 'No trackings match the selected filters. Try adjusting the status or failure threshold.'}
          </p>
          {isLocal && (
            <button
              onClick={onClear}
              className="text-sm font-bold underline underline-offset-2 transition-colors duration-150"
              style={{ color: K.coral }}
              onMouseEnter={(e) => e.currentTarget.style.color = K.coralHover}
              onMouseLeave={(e) => e.currentTarget.style.color = K.coral}
            >
              Clear search filter
            </button>
          )}
        </div>
      </td>
    </tr>
  )
}


/* ================================================================
   16. TrackingCells
   ================================================================
   Renders <td> cells for a single tracking row.
   Called inside a <tr> wrapper in TableBody.

   REAL BACKEND SHAPE (after Mongoose .populate()):
   ─────────────────────────────────────────────────
   {
     _id:           ObjectId,
     userId:        { username: string, email: string },   ← populated
     productId:     { productName: string },               ← populated
     lastKnownPrice: number,
     failureCount:   number,
     active:         boolean,   ← TRUE = Active, FALSE = Paused
     lastCheckedAt:  Date | string,
     nextCheckAt:    Date | string,   (may not exist, safe to fallback)
   }

   FIELD MAPPING (backend → display):
     tracking.userId.username  → user name
     tracking.userId.email     → user email
     tracking.productId.productName → product name
     tracking.active (bool)    → StatusBadge (true=Active, false=Paused)
     tracking.failureCount     → FailurePill
     tracking.lastCheckedAt    → formatted date string
     tracking.nextCheckAt      → formatted date string
     tracking.lastKnownPrice   → Naira formatted

   PROPS: tracking (object), onAction (fn)
   ================================================================ */
function TrackingCells({ tracking, onAction }) {

  /* ── Naira formatter ──────────────────────────────────────────── */
  function naira(n) {
    if (n == null) return '—'
    return '₦' + Number(n).toLocaleString('en-NG')
  }

  /* ── Initials from name ───────────────────────────────────────── */
  function initials(name) {
    if (!name) return '?'
    return name.trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase()
  }

  /*
   * ── Date formatter ────────────────────────────────────────────
   * Backend returns ISO date strings (e.g. "2024-12-01T10:30:00.000Z").
   * We format them to a readable relative or absolute string.
   * If the field is missing we show "—".
   */
  function formatDate(dateStr) {
    if (!dateStr) return '—'
    try {
      const date = new Date(dateStr)
      if (isNaN(date.getTime())) return '—'

      const now = new Date()
      const diffMs = now - date
      const diffMins = Math.floor(diffMs / 60000)
      const diffHours = Math.floor(diffMins / 60)
      const diffDays = Math.floor(diffHours / 24)

      if (diffMins < 1) return 'Just now'
      if (diffMins < 60) return `${diffMins}m ago`
      if (diffHours < 24) return `${diffHours}h ago`
      if (diffDays < 7) return `${diffDays}d ago`

      /* Older than 7 days → show short date */
      return date.toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' })
    } catch {
      return '—'
    }
  }

  /*
   * ── Safely pull user fields from the populated userId object ──
   * Backend does: .populate('userId', 'username email')
   * So tracking.userId = { _id, username, email }
   */
  const user = tracking.userId || {}
  const userName = user.fullname || '—'
  const userEmail = user.email || ''

  /*
   * ── Safely pull product name from the populated productId ─────
   * Backend does: .populate('productId', 'productName')
   * So tracking.productId = { _id, productName }
   */
  const productName = tracking.productId?.productName || '—'

  return (
    <>
      {/* ── USER ─────────────────────────────────────────────────── */}
      <td className="px-4 sm:px-5 py-3.5">
        <div className="flex items-center gap-2.5 min-w-0">
          {/* Always initials avatar — backend has no avatar URL field */}
          <div
            className="w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-white text-[0.58rem] font-bold"
            style={{ background: K.coral }}
          >
            {initials(userName)}
          </div>

          <div className="min-w-0">
            <p
              className="text-xs font-semibold leading-snug truncate max-w-[110px] sm:max-w-[140px]"
              style={{ color: K.dark }}
              title={userName}
            >
              {userName}
            </p>
            <p
              className="text-[0.6rem] leading-snug truncate max-w-[110px] sm:max-w-[140px]"
              style={{ color: K.light }}
              title={userEmail}
            >
              {userEmail}
            </p>
          </div>
        </div>
      </td>

      {/* ── PRODUCT ─────────────────────────────────────────────── */}
      <td className="px-4 sm:px-5 py-3.5">
        <p
          className="text-xs sm:text-sm font-medium truncate max-w-[140px] sm:max-w-[200px]"
          style={{ color: K.dark }}
          title={productName}
        >
          {productName}
        </p>
      </td>

      {/* ── LAST KNOWN PRICE ────────────────────────────────────── */}
      <td className="px-4 sm:px-5 py-3.5 whitespace-nowrap">
        <span
          className="text-xs sm:text-sm font-bold"
          style={{ color: K.dark, fontFamily: K.serif }}
        >
          {naira(tracking.lastKnownPrice)}
        </span>
      </td>

      {/* ── FAILURE COUNT ───────────────────────────────────────── */}
      <td className="px-4 sm:px-5 py-3.5">
        <FailurePill count={tracking.failureCount} />
      </td>

      {/* ── STATUS ──────────────────────────────────────────────────
          tracking.active is a boolean from MongoDB.
          StatusBadge accepts true/false directly.
      ──────────────────────────────────────────────────────────── */}
      <td className="px-4 sm:px-5 py-3.5">
        <StatusBadge status={tracking.active} />
      </td>

      {/* ── LAST CHECKED ────────────────────────────────────────── */}
      <td className="px-4 sm:px-5 py-3.5 whitespace-nowrap">
        <span className="text-xs" style={{ color: K.light }}>
          {formatDate(tracking.lastCheckedAt)}
        </span>
      </td>

      {/* ── NEXT CHECK ──────────────────────────────────────────── */}
      <td className="px-4 sm:px-5 py-3.5 whitespace-nowrap">
        <span className="text-xs" style={{ color: K.light }}>
          {formatDate(tracking.nextCheckedAt)}
        </span>
      </td>

      {/* ── ACTIONS ⋮ ───────────────────────────────────────────── */}
      <td className="px-4 sm:px-5 py-3.5 text-right">
        <button
          onClick={() => onAction(tracking)}
          aria-label="Actions"
          className="w-7 h-7 rounded-full inline-flex items-center justify-center transition-colors duration-150 ml-auto"
          style={{ color: K.light }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = K.skel
            e.currentTarget.style.color = K.dark
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent'
            e.currentTarget.style.color = K.light
          }}
        >
          <IcoDots />
        </button>
      </td>
    </>
  )
}


/* ================================================================
   17. TableHeader
   ================================================================
   <thead> — 8 column labels matching TrackingCells order.
   whitespace-pre-line renders the \n in two-word labels.
   ================================================================ */
function TableHeader() {
  const cols = [
    { l: 'User', r: false },
    { l: 'Product', r: false },
    { l: 'Last Known\nPrice', r: false },
    { l: 'Failure\nCount', r: false },
    { l: 'Status', r: false },
    { l: 'Last\nChecked', r: false },
    { l: 'Next\nCheck', r: false },
    { l: 'Actions', r: true },
  ]
  return (
    <thead>
      <tr style={{ background: K.tableHead, borderBottom: `1px solid ${K.border}` }}>
        {cols.map((c) => (
          <th
            key={c.l}
            className={`px-4 sm:px-5 py-3 text-[0.6rem] font-bold tracking-[0.08em] uppercase whitespace-pre-line leading-tight ${c.r ? 'text-right' : 'text-left'}`}
            style={{ color: K.light }}
          >
            {c.l}
          </th>
        ))}
      </tr>
    </thead>
  )
}


/* ================================================================
   18. TableBody
   ================================================================
   State machine for <tbody> content:

   isLoading  → SkeletonBody
   isInitial  → InitialState
   rows === 0 && localQuery → EmptyState (local filter caused it)
   rows === 0              → EmptyState (API returned nothing)
   rows > 0               → TrackingCells per row

   PROPS:
     rows        — filtered tracking objects
     isLoading   — bool
     isInitial   — bool
     localQuery  — string
     onClearLocal — fn
     onAction    — fn(tracking)
   ================================================================ */
function TableBody({ rows, isLoading, isInitial, localQuery, onClearLocal, onAction }) {
  return (
    <tbody>
      {isLoading ? (
        <SkeletonBody />

      ) : isInitial ? (
        <InitialState />

      ) : rows.length === 0 ? (
        <EmptyState isLocal={Boolean(localQuery.trim())} onClear={onClearLocal} />

      ) : (
        rows.map((t, i) => (
          <tr
            key={t._id || t.id || i}
            className="transition-colors duration-100"
            style={{ borderBottom: i < rows.length - 1 ? `1px solid ${K.border}` : 'none' }}
            onMouseEnter={(e) => e.currentTarget.style.background = K.rowHover}
            onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
          >
            <TrackingCells tracking={t} onAction={onAction} />
          </tr>
        ))
      )}
    </tbody>
  )
}


/* ================================================================
   19. PageBtn
   ================================================================
   Single pagination button (Prev, page number, Next).

   PROPS:
     children  — label or icon JSX
     onClick   — fn
     isActive  — bool (current page = coral fill)
     isDisabled — bool
   ================================================================ */
function PageBtn({ children, onClick, isActive, isDisabled }) {
  return (
    <button
      onClick={onClick}
      disabled={isDisabled}
      className="h-9 min-w-9 px-2 sm:px-3 rounded-xl flex items-center justify-center gap-1 text-sm font-semibold border transition-all duration-150 disabled:opacity-35 disabled:cursor-not-allowed"
      style={{
        background: isActive ? K.coral : K.card,
        color: isActive ? '#fff' : K.mid,
        borderColor: isActive ? K.coral : K.border,
        boxShadow: isActive ? '0 2px 8px rgba(240,90,40,0.22)' : 'none',
        fontFamily: K.sans,
      }}
      onMouseEnter={(e) => { if (!isActive && !isDisabled) e.currentTarget.style.background = K.rowHover }}
      onMouseLeave={(e) => { if (!isActive && !isDisabled) e.currentTarget.style.background = K.card }}
    >
      {children}
    </button>
  )
}


/* ================================================================
   20. Pagination
   ================================================================
   "Showing X to Y of Z results" on the left.
   Previous / page numbers (with ellipsis) / Next on the right.

   PAGE WINDOW:
   ≤ 7 pages → show all
   > 7 pages → [1] […] [p-1] [p] [p+1] […] [last]

   PROPS: total (num), page (num), limit (num), onPageChange (fn)
   ================================================================ */
function Pagination({ total, page, limit, onPageChange }) {

  const lastPage = Math.max(1, Math.ceil(total / limit))
  const from = total === 0 ? 0 : (page - 1) * limit + 1
  const to = Math.min(page * limit, total)

  function buildPages() {
    if (lastPage <= 7) return Array.from({ length: lastPage }, (_, i) => i + 1)
    const list = [1]
    if (page > 3) list.push('…')
    for (let p = Math.max(2, page - 1); p <= Math.min(lastPage - 1, page + 1); p++) list.push(p)
    if (page < lastPage - 2) list.push('…')
    list.push(lastPage)
    return list
  }

  return (
    /*
     * Mobile: stacked (text above buttons)
     * sm+:    side-by-side
     */
    <div
      className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 sm:px-5 py-4"
      style={{ borderTop: `1px solid ${K.border}` }}
    >
      {/* "Showing X to Y of Z results" */}
      <p className="text-xs sm:text-sm font-medium order-2 sm:order-1"
        style={{ color: K.light, fontFamily: K.sans }}>
        Showing{' '}
        <span className="font-bold" style={{ color: K.dark }}>{from}</span>
        {' '}to{' '}
        <span className="font-bold" style={{ color: K.dark }}>{to}</span>
        {' '}of{' '}
        <span className="font-bold" style={{ color: K.dark }}>{total.toLocaleString()}</span>
        {' '}results
      </p>

      {/* Page buttons */}
      <div className="flex items-center gap-1.5 order-1 sm:order-2">
        {/* ← Previous */}
        <PageBtn onClick={() => onPageChange(page - 1)} isDisabled={page <= 1}>
          <IcoLeft />
          <span className="hidden sm:inline text-xs">Previous</span>
        </PageBtn>

        {/* Page numbers */}
        {buildPages().map((p, i) =>
          p === '…' ? (
            <span key={`e${i}`} className="px-1 text-sm select-none" style={{ color: K.light }}>…</span>
          ) : (
            <PageBtn key={p} onClick={() => onPageChange(p)} isActive={p === page}>{p}</PageBtn>
          )
        )}

        {/* Next → */}
        <PageBtn onClick={() => onPageChange(page + 1)} isDisabled={page >= lastPage}>
          <span className="hidden sm:inline text-xs">Next</span>
          <IcoRight />
        </PageBtn>
      </div>
    </div>
  )
}


/* ================================================================
   21. TrackingsPage — DEFAULT EXPORT
   ================================================================
   Owns all state. Coordinates fetching, pagination, local filter.

   ─────────────────────────────────────────────────────────────────
   CONNECT YOUR REAL BACKEND
   ─────────────────────────────────────────────────────────────────
   Inside fetchTrackings(), replace the MOCK block with:

     const params = new URLSearchParams({
       page:  currentPage,
       limit: LIMIT,
       ...(filters.status !== 'all' && { status: filters.status }),
       ...(filters.minFailures !== '' && { minFailures: filters.minFailures }),
     })
     const res  = await fetch(`/api/admin/trackings?${params}`)
     if (!res.ok) throw new Error('Failed to fetch')
     const json = await res.json()
     setApiData(json)

   Expected response shape:
     {
       data:  [ { _id, user, product, lastKnownPrice, failureCount,
                  status, lastChecked, nextCheck } ],
       total: 40,
       page:  1,
       limit: 20,
     }
   ================================================================ */
export default function TrackingsPage() {

  /* Live filter input values (update as user changes controls) */
  const [status, setStatus] = useState('all')
  const [minFails, setMinFails] = useState('')
  const [localQuery, setLocalQuery] = useState('')
  const [page, setPage] = useState(1)

  /*
   * committedFilters: what was in effect when Search was last clicked.
   * null = Search has never been clicked.
   * Separating from live inputs means dropdown changes don't auto-fetch.
   */
  const [committed, setCommitted] = useState(null)

  const [apiData, setApiData] = useState({ data: [], total: 0, page: 1, limit: LIMIT })
  const [loading, setLoading] = useState(false)
  const [initial, setInitial] = useState(true)


  /* ── fetchTrackings ──────────────────────────────────────────────
   *
   * Makes the real API request to GET /tracking
   *
   * PARAMS SENT:
   *   email       — admin's email from localStorage (required by verifyAdmin)
   *   active      — true | false | omitted (omit when filter is "all")
   *   minFailures — number | omitted (omit when input is empty)
   *   page        — current page number (1-indexed)
   *   limit       — rows per page (LIMIT constant = 20)
   *
   * AUTH:
   *   Authorization: Bearer <token from localStorage>
   *
   * BACKEND RESPONSE:
   *   {
   *     success: true,
   *     trackings: [ ...populated tracking documents ],
   *     pagination: { total, page, limit, pages }
   *   }
   *
   * NOTE ON BACKEND BUG:
   *   Your backend reads `req.query.active` as a string ("true"/"false")
   *   but compares it to booleans (active === true / active === false).
   *   String "true" !== boolean true, so the filter never applies.
   *   Fix on the backend: change to active === 'true' / active === 'false'
   *   OR: parseInt/JSON.parse the query param.
   *   For now the frontend sends the string "true"/"false" which is what
   *   query params always are — flag this to your backend team.
   * ────────────────────────────────────────────────────────────────── */
  const fetchTrackings = useCallback(async (filters, pg) => {
    setLoading(true)
    try {

      /* Pull credentials from localStorage — same pattern as your existing code */
      const email = localStorage.getItem('adminEmail')
      const token = localStorage.getItem('adminToken')

      /*
       * Build query params.
       * - active: only include when NOT "all" — backend uses this to filter
       * - minFailures: only include when the input has a value
       * We send active as the string "true" or "false" because URL params
       * are always strings. Your backend should compare with === 'true'.
       */
      const params = {
        email,
        page: pg,
        limit: LIMIT,
      }

      if (filters.status !== 'all') {
        /* "active" → true, "paused" → false */
        params.active = filters.status === 'active' ? 'true' : 'false'
      }

      if (filters.minFailures !== '' && filters.minFailures !== null) {
        params.minFailure = filters.minFailures
      }

      const response = await axios.get('/admin-tracking/tracking', {
        params,
        headers: { Authorization: `Bearer ${token}` },
      })

      if (response.status === 200 && response.data.success) {
        /*
         * Backend returns:
         *   response.data.trackings      → the array of rows
         *   response.data.pagination.total → total document count
         *   response.data.pagination.page  → current page
         *   response.data.pagination.limit → limit used
         */
        const { trackings, pagination } = response.data
        setApiData({
          data: trackings || [],
          total: pagination?.total || 0,
          page: pagination?.page || pg,
          limit: pagination?.limit || LIMIT,
        })
      } else {
        /* Unexpected success status — treat as empty */
        setApiData({ data: [], total: 0, page: pg, limit: LIMIT })
      }

    } catch (err) {
      /*
       * Axios throws for non-2xx responses.
       * Log the error and show empty state — don't crash the page.
       */
      console.error('fetchTrackings error:', err?.response?.data || err.message)
      setApiData({ data: [], total: 0, page: pg, limit: LIMIT })
    } finally {
      setLoading(false)
    }
  }, [])


  /* Re-fetch whenever committed filters or page changes */
  useEffect(() => {
    if (!committed) return
    fetchTrackings(committed, page)
  }, [committed, page, fetchTrackings])


  /* Called when Search button is clicked */
  function handleSearch() {
    setInitial(false)
    setLocalQuery('')
    setPage(1)
    /* Spread + _ts ensures useEffect fires even with identical filter values */
    setCommitted({ status, minFailures: minFails, _ts: Date.now() })
  }


  /* Called by Pagination component */
  function handlePageChange(pg) {
    setPage(pg)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }


  /* Called by ⋮ action button */
  function handleAction(tracking) {
    /* TODO: open your action modal / dropdown here */
    console.log('Action for:', tracking._id)
  }


  /*
   * Client-side text filter on the loaded rows.
   * Searches: userId.fullname, userId.email, productId.productName
   * These match the real populated field names from the backend.
   */
  const displayed = localQuery.trim()
    ? apiData.data.filter((t) => {
      const q = localQuery.toLowerCase()
      return (
        t.userId?.fullname?.toLowerCase().includes(q) ||
        t.userId?.email?.toLowerCase().includes(q) ||
        t.productId?.productName?.toLowerCase().includes(q)
      )
    })
    : apiData.data

  const showPagination = !initial && !loading && apiData.total > 0

  return (
    <div
      className="px-4 sm:px-6 lg:px-8 py-5 sm:py-8 max-w-screen-2xl mx-auto"
      style={{ fontFamily: K.sans }}
    >
      <PageHeader />

      <FilterBar
        searchText={localQuery} onSearchTextChange={setLocalQuery}
        status={status} onStatusChange={setStatus}
        minFailures={minFails} onMinFailuresChange={setMinFails}
        onSearch={handleSearch} isLoading={loading}
      />

      {/* Table card */}
      <div
        className="rounded-2xl overflow-hidden"
        style={{ background: K.card, border: `1px solid ${K.border}`, boxShadow: K.shadow }}
      >
        {/*
         * overflow-x-auto  → horizontal scroll on small screens
         * min-w-[720px]    → table never collapses to unusable width
         * WebkitOverflowScrolling → smooth momentum on iOS Safari
         */}
        <div className="overflow-x-auto" style={{ WebkitOverflowScrolling: 'touch' }}>
          <table className="w-full border-collapse" style={{ minWidth: '720px' }}>
            <TableHeader />
            <TableBody
              rows={displayed}
              isLoading={loading}
              isInitial={initial}
              localQuery={localQuery}
              onClearLocal={() => setLocalQuery('')}
              onAction={handleAction}
            />
          </table>
        </div>

        {showPagination && (
          <Pagination
            total={apiData.total}
            page={page}
            limit={LIMIT}
            onPageChange={handlePageChange}
          />
        )}
      </div>

      <div className="h-8" />
    </div>
  )
}