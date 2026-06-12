'use client'

/**
 * src/app/admin/dashboard/page.js
 *
 * ─────────────────────────────────────────────────────────────────
 * FULLY RESPONSIVE ADMIN DASHBOARD — ALL COMPONENTS IN ONE FILE
 * ─────────────────────────────────────────────────────────────────
 *
 * RESPONSIVE BREAKPOINTS USED:
 *   Default (0px+)  → mobile-first: single column stacks
 *   sm  (640px+)    → 2-column grids, slightly larger text
 *   md  (768px+)    → donut chart layout adjusts
 *   lg  (1024px+)   → side-by-side layouts, full charts
 *   xl  (1280px+)   → 4-column stat grid, max widths
 *
 * COMPONENTS IN THIS FILE:
 *   1.  DESIGN TOKENS
 *   2.  Icon components
 *   3.  PageHeader
 *   4.  StatBadge
 *   5.  StatCard
 *   6.  StatsGrid
 *   7.  SectionHeader
 *   8.  ScrapesBarChart
 *   9.  CategoryDonut
 *   10. ChartRow
 *   11. ProductStatusBadge
 *   12. TopProductsTable
 *   13. ActivityDot
 *   14. ActivityFeed
 *   15. BottomRow
 *   16. AdminDashboardPage  ← default export
 */

import { useState, useEffect } from 'react'
import axios from "@/lib/axios";
import { BounceLoader } from "react-spinners";

/* ================================================================
   1. DESIGN TOKENS
   ================================================================ */
const BRAND = {
  coral: '#F05A28',
  coralLight: '#FF7A4D',
  coralBg: '#FEF0EB',
  teal: '#0D5C63',
}
const COLOR = {
  pageBg: '#F5F2ED',
  white: '#FFFFFF',
  border: '#EDE8E2',
  textDark: '#16120E',
  textMid: '#3D3830',
  textLight: '#9E9388',
  cardBg: '#FFFFFF',
  green: '#16A34A',
  greenBg: '#F0FDF4',
  red: '#DC2626',
  redBg: '#FEF2F2',
}
const FONT = {
  serif: "'Instrument Serif', serif",
  sans: "'Geologica', sans-serif",
}


/* ================================================================
   2. ICON COMPONENTS — all SVG inline
   ================================================================ */
function IconUsers() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
    </svg>
  )
}
function IconProducts() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
      <line x1="12" y1="22.08" x2="12" y2="12" />
    </svg>
  )
}
function IconTrackings() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  )
}
function IconActiveTrackings() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polygon points="10 8 16 12 10 16 10 8" />
    </svg>
  )
}
function IconBell() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 01-3.46 0" />
    </svg>
  )
}
function IconSuccess() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  )
}
function IconWarning() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  )
}


/* ================================================================
   3. PageHeader
   ================================================================
   Title block at the top of the dashboard.
   Responsive: title scales from text-2xl on mobile to text-4xl on xl.
   ================================================================ */
function PageHeader() {
  return (
    <div className="mb-6 sm:mb-8">
      <div className="flex items-center gap-2 mb-2">
        <span className="w-5 h-0.5 rounded-full" style={{ background: BRAND.coral }} />
        <p className="text-[0.65rem] font-bold tracking-[0.18em] uppercase"
          style={{ color: BRAND.coral }}>
          Admin
        </p>
      </div>
      <h1
        className="text-2xl sm:text-3xl xl:text-4xl font-extrabold tracking-tight leading-tight mb-1.5"
        style={{ color: COLOR.textDark, fontFamily: FONT.serif }}
      >
        System Analytics
      </h1>
      <p className="text-xs sm:text-sm font-light" style={{ color: COLOR.textLight }}>
        Overview of platform activity and scraping performance
      </p>
    </div>
  )
}


/* ================================================================
   4. StatBadge
   ================================================================
   The "+5.2%" change pill on each stat card.
   PROPS: value (string), positive (boolean)
   ================================================================ */
function StatBadge({ value, positive }) {
  return (
    <span
      className="text-[0.65rem] font-bold px-2 py-0.5 rounded-full whitespace-nowrap"
      style={{
        color: positive ? COLOR.green : COLOR.red,
        background: positive ? COLOR.greenBg : COLOR.redBg,
      }}
    >
      {value}
    </span>
  )
}


/* ================================================================
   5. StatCard
   ================================================================
   Single metric card — icon + badge on top, label + value below.

   RESPONSIVE:
     - p-4 on mobile, p-5 on sm+ — slightly tighter on small screens
     - Value text: text-xl on mobile, text-2xl on sm+
     - Icon circle: w-10 on mobile, w-11 on sm+
   ================================================================ */
function StatCard({ icon, iconBg, iconColor, badge, badgePositive, label, value }) {
  return (
    <div
      className="rounded-2xl p-4 sm:p-5 flex flex-col gap-3 transition-all duration-200 hover:-translate-y-0.5 cursor-default"
      style={{
        background: COLOR.cardBg,
        border: `1px solid ${COLOR.border}`,
        boxShadow: '0 2px 12px rgba(22,18,14,0.06)',
      }}
    >
      {/* Top row: icon + badge */}
      <div className="flex items-start justify-between">
        <div
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl flex items-center justify-center shrink-0"
          style={{ background: iconBg, color: iconColor }}
        >
          {icon}
        </div>
        {/* <StatBadge value={badge} positive={badgePositive} /> */}
      </div>

      {/* Bottom: label + value */}
      <div>
        <p className="text-xs font-medium mb-1" style={{ color: COLOR.textLight }}>
          {label}
        </p>
        <p
          className="text-xl sm:text-2xl font-extrabold tracking-tight"
          style={{ color: COLOR.textDark, fontFamily: FONT.serif }}
        >
          {value}
        </p>
      </div>
    </div>
  )
}


/* ================================================================
   6. StatsGrid
   ================================================================
   Responsive grid of all 7 stat cards.

   RESPONSIVE GRID LAYOUT:
   ┌──────────────────────────────────────────────────────────────┐
   │ Mobile  (< sm):  1 column  — cards stack full width          │
   │ Tablet  (sm+):   2 columns — pairs of cards                  │
   │ Desktop (xl+):   4 columns (row 1) / 3 columns (row 2)       │
   └──────────────────────────────────────────────────────────────┘
   ================================================================ */
// function StatsGrid() {
//   /* REPLACE WITH YOUR API CALL */
//   const topStats = [
//     { icon: <IconUsers />, iconBg: '#EFF6FF', iconColor: '#3B82F6', badge: '+5.2%', badgePositive: true, label: 'Total Users', value: '1,240' },
//     { icon: <IconProducts />, iconBg: '#FEF3C7', iconColor: '#D97706', badge: '+3.1%', badgePositive: true, label: 'Total Products', value: '830' },
//     { icon: <IconTrackings />, iconBg: '#F3F4F6', iconColor: '#6B7280', badge: '+12.4%', badgePositive: true, label: 'Total Trackings', value: '3,560' },
//     { icon: <IconActiveTrackings />, iconBg: '#ECFDF5', iconColor: '#10B981', badge: '+8.7%', badgePositive: true, label: 'Active Trackings', value: '3,120' },
//   ]
//   const bottomStats = [
//     { icon: <IconBell />, iconBg: '#FFFBEB', iconColor: '#D97706', badge: '+12%', badgePositive: true, label: 'Notifications Sent (24h)', value: '87' },
//     { icon: <IconSuccess />, iconBg: '#ECFDF5', iconColor: '#10B981', badge: '-2.1%', badgePositive: false, label: 'Scrape Success Rate', value: '94%' },
//     { icon: <IconWarning />, iconBg: '#FEF2F2', iconColor: '#EF4444', badge: '+4%', badgePositive: false, label: 'Unsuccessful Scrapes', value: '12' },
//   ]

//   return (
//     <div className="flex flex-col gap-3 sm:gap-4 mb-6 sm:mb-8">
//       {/* Row 1: 1col → 2col → 4col */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
//         {topStats.map((s) => <StatCard key={s.label} {...s} />)}
//       </div>
//       {/* Row 2: 1col → 2col → 3col */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
//         {bottomStats.map((s) => <StatCard key={s.label} {...s} />)}
//       </div>
//     </div>
//   )
// }


/* ================================================================
   7. SectionHeader
   ================================================================
   Reusable title row for chart + table sections.
   PROPS: title, subtitle (optional), right (optional JSX)
   ================================================================ */
function SectionHeader({ title, subtitle, right }) {
  return (
    <div className="flex items-start justify-between mb-4 sm:mb-5 gap-2 flex-wrap">
      <div className="min-w-0">
        <h2 className="text-sm sm:text-base font-bold"
          style={{ color: COLOR.textDark, fontFamily: FONT.serif }}>
          {title}
        </h2>
        {subtitle && (
          <p className="text-xs font-light mt-0.5" style={{ color: COLOR.textLight }}>
            {subtitle}
          </p>
        )}
      </div>
      {right && <div className="shrink-0">{right}</div>}
    </div>
  )
}


/* ================================================================
   8. ScrapesBarChart
   ================================================================
   Bar chart for daily scrape counts with 7d / 30d toggle.

   RESPONSIVE:
   - Chart height: h-36 on mobile, h-44 on sm+
   - Bar gap: gap-1 on mobile, gap-1.5 on sm+
   - Day labels: only shown in 7d mode (too crowded for 30d)
   - On very small screens: labels use text-[0.55rem]
   ================================================================ */
function ScrapesBarChart() {
  const [view, setView] = useState('7d')

  /* REPLACE WITH YOUR API CALL */
  const data7d = [
    { day: 'Mon', scrapes: 320 },
    { day: 'Tue', scrapes: 415 },
    { day: 'Wed', scrapes: 380 },
    { day: 'Thu', scrapes: 490 },
    { day: 'Fri', scrapes: 445 },
    { day: 'Sat', scrapes: 280 },
    { day: 'Sun', scrapes: 510 },
  ]
  const data30d = Array.from({ length: 30 }, (_, i) => ({
    day: `${i + 1}`,
    scrapes: 200 + ((i * 73 + 137) % 300),
  }))

  const activeData = view === '7d' ? data7d : data30d
  const maxVal = Math.max(...activeData.map((d) => d.scrapes))

  const toggle = (
    <div className="flex rounded-lg overflow-hidden border text-xs font-semibold"
      style={{ borderColor: COLOR.border }}>
      {['7d', '30d'].map((v) => (
        <button
          key={v}
          onClick={() => setView(v)}
          className="px-2.5 py-1.5 transition-colors duration-150"
          style={{
            background: view === v ? BRAND.coral : COLOR.white,
            color: view === v ? COLOR.white : COLOR.textLight,
          }}
        >
          {v}
        </button>
      ))}
    </div>
  )

  return (
    <div
      className="rounded-2xl p-4 sm:p-5"
      style={{
        background: COLOR.cardBg,
        border: `1px solid ${COLOR.border}`,
        boxShadow: '0 2px 12px rgba(22,18,14,0.06)',
      }}
    >
      <SectionHeader
        title="Scraping Activity"
        subtitle={`Daily scrape count — last ${view === '7d' ? '7 days' : '30 days'}`}
        right={toggle}
      />

      {/* Chart bars */}
      <div className="flex items-end gap-1 sm:gap-1.5 h-36 sm:h-44">
        {activeData.map((d, i) => {
          const heightPct = Math.round((d.scrapes / maxVal) * 100)
          const isLast = i === activeData.length - 1
          return (
            <div key={i} className="flex-1 flex flex-col items-center gap-0.5 sm:gap-1 group min-w-0">
              {/* Hover tooltip */}
              <div
                className="text-[0.55rem] sm:text-[0.6rem] font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-150 truncate w-full text-center"
                style={{ color: BRAND.coral }}
              >
                {d.scrapes}
              </div>
              {/* Bar */}
              <div
                className="w-full rounded-t-md transition-all duration-500"
                style={{
                  height: `${heightPct}%`,
                  background: isLast ? BRAND.coral : '#E8E3DC',
                  minHeight: '3px',
                }}
              />
              {/* X label — 7d only */}
              {view === '7d' && (
                <p className="text-[0.5rem] sm:text-[0.6rem] font-medium text-center truncate w-full"
                  style={{ color: COLOR.textLight }}>
                  {d.day}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}


/* ================================================================
   9. CategoryDonut
   ================================================================
   CSS conic-gradient donut chart + legend list.

   RESPONSIVE:
   - Donut + legend: row on md+, stacked (column) on mobile
   - Donut size: w-24 h-24 on mobile, w-32 h-32 on sm+
   - Legend text: text-[0.65rem] on mobile, text-xs on sm+
   ================================================================ */
function CategoryDonut() {
  /* REPLACE WITH YOUR API CALL */
  const categories = [
    { label: 'Smartphones', pct: 38, color: BRAND.coral },
    { label: 'Laptops', pct: 22, color: '#3B82F6' },
    { label: 'Televisions', pct: 18, color: '#10B981' },
    { label: 'Gaming', pct: 12, color: '#F59E0B' },
    { label: 'Audio', pct: 10, color: '#8B5CF6' },
  ]

  let cum = 0
  const gradient = `conic-gradient(${categories.map((c) => {
    const from = cum; cum += c.pct
    return `${c.color} ${from}% ${cum}%`
  }).join(', ')})`

  return (
    <div
      className="rounded-2xl p-4 sm:p-5"
      style={{
        background: COLOR.cardBg,
        border: `1px solid ${COLOR.border}`,
        boxShadow: '0 2px 12px rgba(22,18,14,0.06)',
      }}
    >
      <SectionHeader title="Category Breakdown" subtitle="Tracked products by category" />

      {/*
       * Responsive layout:
       *   Mobile: donut centered above legend (flex-col items-center)
       *   md+:    donut left, legend right (flex-row)
       */}
      <div className="flex flex-col md:flex-row items-center gap-4 sm:gap-6">

        {/* Donut — smaller on mobile */}
        <div className="relative shrink-0 w-24 h-24 sm:w-32 sm:h-32">
          <div className="w-full h-full rounded-full" style={{ background: gradient }} />
          <div
            className="absolute inset-0 m-auto w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center"
            style={{ background: COLOR.cardBg }}
          >
            <span className="text-[0.55rem] sm:text-xs font-bold text-center leading-tight"
              style={{ color: COLOR.textLight }}>
              {categories.length}<br />cats
            </span>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-col gap-1.5 sm:gap-2 flex-1 min-w-0 w-full md:w-auto">
          {categories.map((cat) => (
            <div key={cat.label} className="flex items-center gap-2">
              <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full shrink-0"
                style={{ background: cat.color }} />
              <span className="text-[0.65rem] sm:text-xs font-medium flex-1 truncate"
                style={{ color: COLOR.textMid }}>
                {cat.label}
              </span>
              <span className="text-[0.65rem] sm:text-xs font-bold shrink-0"
                style={{ color: COLOR.textDark }}>
                {cat.pct}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}


/* ================================================================
   10. ChartRow
   ================================================================
   Bar chart + donut side by side on lg+, stacked on mobile.
   ================================================================ */
function ChartRow() {
  return (
    <div className="flex flex-col lg:flex-row gap-3 sm:gap-4 mb-6 sm:mb-8">
      <div className="flex-1 min-w-0"><ScrapesBarChart /></div>
      <div className="flex-1 min-w-0"><CategoryDonut /></div>
    </div>
  )
}


/* ================================================================
   11. ProductStatusBadge
   ================================================================ */
function ProductStatusBadge({ status }) {
  const config = {
    active: { label: 'Active', bg: '#ECFDF5', color: '#16A34A', dot: '#22C55E' },
    paused: { label: 'Paused', bg: '#FFFBEB', color: '#D97706', dot: '#F59E0B' },
    price_up: { label: 'Price Up', bg: '#FEF2F2', color: '#DC2626', dot: '#EF4444' },
    no_change: { label: 'Stable', bg: '#F9FAFB', color: '#6B7280', dot: '#9CA3AF' },
  }
  const c = config[status] || config.no_change
  return (
    <span
      className="inline-flex items-center gap-1 sm:gap-1.5 px-1.5 sm:px-2 py-0.5 rounded-full text-[0.6rem] sm:text-[0.65rem] font-bold whitespace-nowrap"
      style={{ background: c.bg, color: c.color }}
    >
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: c.dot }} />
      {c.label}
    </span>
  )
}


/* ================================================================
   12. TopProductsTable
   ================================================================
   Most tracked products table.

   RESPONSIVE:
   - The table is wrapped in overflow-x-auto so it scrolls
     horizontally on small screens rather than being crushed.
   - The "Category" column is hidden on mobile (hidden sm:table-cell)
     to reduce horizontal overflow on very small screens.
   - Product name max-w is smaller on mobile (max-w-[120px]) and
     larger on desktop (sm:max-w-[180px]).
   ================================================================ */
function TopProductsTable() {
  /* REPLACE WITH YOUR API CALL */
  const products = [
    { name: 'Samsung Galaxy S23 Ultra', category: 'Smartphones', trackers: 342, status: 'active' },
    { name: 'Sony WH-1000XM4', category: 'Audio', trackers: 287, status: 'active' },
    { name: 'Apple MacBook Air M2', category: 'Laptops', trackers: 264, status: 'price_up' },
    { name: 'LG 55" OLED 4K TV', category: 'Televisions', trackers: 219, status: 'active' },
    { name: 'PlayStation 5 Console', category: 'Gaming', trackers: 198, status: 'no_change' },
    { name: 'Dyson V15 Detect Vacuum', category: 'Appliances', trackers: 176, status: 'paused' },
    { name: 'Adidas Ultraboost 22', category: 'Footwear', trackers: 154, status: 'active' },
  ]

  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{
        background: COLOR.cardBg,
        border: `1px solid ${COLOR.border}`,
        boxShadow: '0 2px 12px rgba(22,18,14,0.06)',
      }}
    >
      <div className="px-4 sm:px-5 pt-4 sm:pt-5 pb-3 sm:pb-4">
        <SectionHeader
          title="Most Tracked Products"
          subtitle="Top products by active tracker count"
        />
      </div>

      {/* Horizontal scroll wrapper for small screens */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse min-w-[400px]">
          <thead>
            <tr style={{ background: '#FAFAF8', borderBottom: `1px solid ${COLOR.border}` }}>
              <th className="px-4 sm:px-5 py-2.5 sm:py-3 text-left text-[0.6rem] font-bold tracking-widest uppercase" style={{ color: COLOR.textLight }}>Product</th>
              {/* Category column hidden on mobile */}
              <th className="hidden sm:table-cell px-4 sm:px-5 py-2.5 sm:py-3 text-left text-[0.6rem] font-bold tracking-widest uppercase" style={{ color: COLOR.textLight }}>Category</th>
              <th className="px-4 sm:px-5 py-2.5 sm:py-3 text-left text-[0.6rem] font-bold tracking-widest uppercase" style={{ color: COLOR.textLight }}>Status</th>
              <th className="px-4 sm:px-5 py-2.5 sm:py-3 text-left text-[0.6rem] font-bold tracking-widest uppercase" style={{ color: COLOR.textLight }}>Trackers</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p, i) => (
              <tr
                key={i}
                className="transition-colors duration-100"
                style={{ borderBottom: i < products.length - 1 ? `1px solid ${COLOR.border}` : 'none' }}
                onMouseEnter={(e) => e.currentTarget.style.background = '#FAF8F5'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
              >
                <td className="px-4 sm:px-5 py-3 sm:py-3.5">
                  <span
                    className="font-semibold block max-w-[120px] sm:max-w-[180px] truncate text-xs sm:text-sm"
                    style={{ color: COLOR.textDark }}
                  >
                    {p.name}
                  </span>
                </td>
                <td className="hidden sm:table-cell px-4 sm:px-5 py-3 sm:py-3.5">
                  <span className="text-xs" style={{ color: COLOR.textLight }}>{p.category}</span>
                </td>
                <td className="px-4 sm:px-5 py-3 sm:py-3.5">
                  <ProductStatusBadge status={p.status} />
                </td>
                <td className="px-4 sm:px-5 py-3 sm:py-3.5">
                  <span className="font-bold text-xs sm:text-sm" style={{ color: COLOR.textDark, fontFamily: FONT.serif }}>
                    {p.trackers.toLocaleString()}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}


/* ================================================================
   13. ActivityDot
   ================================================================ */
function ActivityDot({ type }) {
  const colors = {
    price_drop: BRAND.coral,
    price_up: '#EF4444',
    new_user: '#3B82F6',
    error: '#F59E0B',
    scrape: '#10B981',
  }
  return (
    <span
      className="w-2 h-2 rounded-full shrink-0 mt-1"
      style={{ background: colors[type] || COLOR.textLight }}
    />
  )
}


/* ================================================================
   14. ActivityFeed
   ================================================================
   Recent system events timeline.

   RESPONSIVE:
   - Event text wraps naturally — no fixed width.
   - Timestamps use whitespace-nowrap so they never wrap.
   - Gap reduces on mobile (py-2.5 vs py-3).
   ================================================================ */
function ActivityFeed() {
  /* REPLACE WITH YOUR API CALL */
  const activities = [
    { type: 'price_drop', text: 'iPhone 15 Pro dropped ₦45,000', time: '2m ago' },
    { type: 'new_user', text: 'New user: ada@gmail.com', time: '8m ago' },
    { type: 'scrape', text: '1,240 products scraped successfully', time: '15m ago' },
    { type: 'price_up', text: 'Samsung S23 increased ₦12,000', time: '31m ago' },
    { type: 'error', text: '3 scrape failures on Jumia', time: '47m ago' },
    { type: 'new_user', text: 'New user: kemi@yahoo.com', time: '1h ago' },
    { type: 'scrape', text: 'Scheduled scrape cycle completed', time: '2h ago' },
  ]

  return (
    <div
      className="rounded-2xl p-4 sm:p-5"
      style={{
        background: COLOR.cardBg,
        border: `1px solid ${COLOR.border}`,
        boxShadow: '0 2px 12px rgba(22,18,14,0.06)',
      }}
    >
      <SectionHeader title="Recent Activity" subtitle="Live feed of system events" />
      <div className="flex flex-col">
        {activities.map((a, i) => (
          <div
            key={i}
            className="flex items-start gap-3 py-2.5 sm:py-3"
            style={{ borderBottom: i < activities.length - 1 ? `1px solid ${COLOR.border}` : 'none' }}
          >
            <ActivityDot type={a.type} />
            <p
              className="flex-1 text-[0.7rem] sm:text-xs font-medium leading-relaxed"
              style={{ color: COLOR.textMid }}
            >
              {a.text}
            </p>
            <span
              className="shrink-0 text-[0.6rem] sm:text-[0.65rem] font-medium whitespace-nowrap"
              style={{ color: COLOR.textLight }}
            >
              {a.time}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}


/* ================================================================
   15. BottomRow
   ================================================================
   Products table + activity feed.

   RESPONSIVE:
   - Mobile: stacked (flex-col)
   - lg+: side by side — table gets 60% (flex-[1.4]), feed gets 40%
   ================================================================ */
function BottomRow() {
  return (
    <div className="flex flex-col lg:flex-row gap-3 sm:gap-4">
      <div className="flex-[1.4] min-w-0"><TopProductsTable /></div>
      <div className="flex-1 min-w-0"><ActivityFeed /></div>
    </div>
  )
}


/* ================================================================
   16. AdminDashboardPage — DEFAULT EXPORT
   ================================================================
   Assembles all sections. Padding is responsive:
     px-4 on mobile → px-6 on sm → px-8 on lg
     py-5 on mobile → py-8 on sm+
   ================================================================ */
export default function AdminDashboardPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const fetchData = async () => {
      const email = localStorage.getItem('adminEmail');
      const token = localStorage.getItem('adminToken');
      try {
        const response = await axios.get("/admin-dashboard", {
          params: { email },
          headers: { Authorization: `Bearer ${token}` }
        });
        if (response.status === 200) {
          setData(response.data.data);
        }
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
        setData([]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [])
  // console.log(data);
  function StatsGrid() {
    /* REPLACE WITH YOUR API CALL */
    const topStats = [
      { icon: <IconUsers />, iconBg: '#EFF6FF', iconColor: '#3B82F6', label: 'Total Users', value: data.totalUsers },
      { icon: <IconProducts />, iconBg: '#FEF3C7', iconColor: '#D97706', badge: '+3.1%', badgePositive: true, label: 'Total Products', value: data.totalProducts },
      { icon: <IconTrackings />, iconBg: '#F3F4F6', iconColor: '#6B7280', badge: '+12.4%', badgePositive: true, label: 'Total Trackings', value: data.totalTrackings },
      { icon: <IconActiveTrackings />, iconBg: '#ECFDF5', iconColor: '#10B981', badge: '+8.7%', badgePositive: true, label: 'Active Trackings', value: data.activeTrackings },
    ]
    const bottomStats = [
      { icon: <IconBell />, iconBg: '#FFFBEB', iconColor: '#D97706', badge: '+12%', badgePositive: true, label: 'Notifications Sent (24h)', value: data.notificationsLast24h },
      { icon: <IconSuccess />, iconBg: '#ECFDF5', iconColor: '#10B981', badge: '-2.1%', badgePositive: false, label: 'Scrape Success Rate', value: `${data.scrapesSuccessRate}%` },
      { icon: <IconWarning />, iconBg: '#FEF2F2', iconColor: '#EF4444', badge: '+4%', badgePositive: false, label: 'Unsuccessful Scrapes', value: data.unsuccessfulScrapes },
    ]

    if (loading) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <BounceLoader color="#F05A28" size={80} />
        </div>
      )
    }

    return (
      <div className="flex flex-col gap-3 sm:gap-4 mb-6 sm:mb-8">
        {/* Row 1: 1col → 2col → 4col */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
          {topStats.map((s) => <StatCard key={s.label} {...s} />)}
        </div>
        {/* Row 2: 1col → 2col → 3col */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {bottomStats.map((s) => <StatCard key={s.label} {...s} />)}
        </div>
      </div>
    )
  }
  return (
    <div
      className="px-4 sm:px-6 lg:px-8 py-5 sm:py-8 max-w-screen-2xl mx-auto"
      style={{ fontFamily: FONT.sans }}
    >
      <PageHeader />
      <StatsGrid />
      {/* <ChartRow /> */}
      {/* <BottomRow /> */}
      <div className="h-6 sm:h-8" />
    </div>
  )
}
