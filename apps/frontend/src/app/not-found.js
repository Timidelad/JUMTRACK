'use client'

/**
 * not-found.js  (also works as a standalone page.js)
 * Location: src/app/not-found.js
 *
 * ─────────────────────────────────────────────────────────────────
 * EVERYTHING IS IN THIS ONE FILE — NO EXTERNAL IMPORTS
 * ─────────────────────────────────────────────────────────────────
 * All sub-components live at the top of this file.
 *
 * Components defined here (in order):
 *   1.  Navbar           — top bar with logo + nav links
 *   2.  IllustrationBlob — the large soft circle background
 *   3.  NoSignalIcon     — the crossed-out compass/signal SVG
 *   4.  LostInTransitTag — the white floating pill tag
 *   5.  HeroIllustration — assembles blob + icon + tag
 *   6.  ErrorCode        — the huge "404" number
 *   7.  ErrorHeading     — "Oops! The page you're looking for..."
 *   8.  ErrorSubtext     — the supporting paragraph
 *   9.  BackToHomeButton — filled coral primary CTA
 *   10. ReportIssueButton — outlined secondary CTA
 *   11. ActionRow        — side-by-side button layout
 *   12. Footer           — copyright line at the bottom
 *   13. NotFoundPage     — the default export (assembles everything)
 */

import Link from 'next/link'

/* ================================================================
   DESIGN TOKENS
   Change these one place to restyle the entire page.
   ================================================================ */
const BRAND = {
  coral: '#F05A28',
  coralLight: '#FF7A4D',
  coralAlpha12: 'rgba(240, 90, 40, 0.12)',
  coralAlpha20: 'rgba(240, 90, 40, 0.20)',
}

const COLOR = {
  bg: '#F5F2ED',   /* warm off-white page background             */
  blobFill: '#F2E4D8',   /* the large illustration circle              */
  iconFill: '#E8C9B4',   /* the no-signal icon tint inside the blob    */
  textDark: '#16120E',   /* headings                                   */
  textMid: '#3D3830',   /* body                                       */
  textLight: '#9E9388',   /* muted / footer                             */
  cardBorder: '#E8E3DC',   /* border for the "Lost in Transit" tag       */
}

const FONT = {
  serif: "'Instrument Serif', serif",
  sans: "'Geologica', sans-serif",
}


/* ================================================================
   COMPONENT 1 — Navbar
   ================================================================
   Minimal top navigation bar.
   Shows the JumTrack logo on the left and two links on the right.
   On mobile the links collapse — only the logo is shown.

   DESIGN DECISION:
     The nav is very quiet (transparent bg, no shadow) so it
     doesn't compete with the centred 404 content below it.
     The brand colour only appears on the logo icon, not the text,
     keeping the page feeling calm rather than alarming.
   ================================================================ */
function Navbar() {
  return (
    /*
     * sticky top-0 — stays at the top as users scroll
     * z-20 — above page content but well below any modals
     * border-b — a hairline separator from the page content
     */
    <nav
      className="sticky top-0 z-20 border-b"
      style={{ background: COLOR.bg, borderColor: COLOR.cardBorder }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">

        {/* ── Logo ──────────────────────────────────────────────────
            Same coral square + chart icon used in Sidebar.js and
            the auth pages — consistent brand identity.
        ──────────────────────────────────────────────────────────── */}
        <Link href="/" className="flex items-center gap-2.5 no-underline">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center text-white shrink-0"
            style={{
              background: BRAND.coral,
              boxShadow: '0 3px 10px rgba(240,90,40,0.28)',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5"
              strokeLinecap="round" strokeLinejoin="round">
              <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
              <polyline points="16 7 22 7 22 13" />
            </svg>
          </div>
          <span
            className="text-base font-extrabold tracking-tight"
            style={{ color: COLOR.textDark, fontFamily: FONT.serif }}
          >
            JumTrack
          </span>
        </Link>

        {/* ── Nav links — hidden on mobile ──────────────────────────
            sm:flex shows them from 640px+ screens.
            The links are subtle — gray, no underline by default.
        ──────────────────────────────────────────────────────────── */}
        <div className="hidden sm:flex items-center gap-6">
          <Link
            href="/dashboard"
            className="text-sm font-medium transition-colors duration-150"
            style={{ color: COLOR.textLight }}
            onMouseEnter={e => e.target.style.color = COLOR.coral}
            onMouseLeave={e => e.target.style.color = COLOR.textLight}
          >
            Dashboard
          </Link>
        </div>
      </div>
    </nav>
  )
}


/* ================================================================
   COMPONENT 2 — IllustrationBlob
   ================================================================
   The large soft peach circle that sits behind the icon.
   It's a purely decorative element — a big coloured circle
   that gives the illustration area visual weight and warmth.

   DESIGN DECISION:
     No border, no shadow — just a filled circle.
     The softness (fully round, muted colour) makes the error
     feel gentle rather than alarming, which is good UX for a
     page the user didn't intend to reach.
   ================================================================ */
function IllustrationBlob() {
  return (
    /*
     * w-72 h-72 / sm:w-80 sm:h-80 — scales up slightly on desktop
     * rounded-full — makes it a perfect circle
     * absolute + inset-0 m-auto — centers it within the
     * relative container in HeroIllustration
     */
    <div
      className="absolute inset-0 m-auto w-72 h-72 sm:w-80 sm:h-80 rounded-full"
      style={{ background: COLOR.blobFill }}
    />
  )
}


/* ================================================================
   COMPONENT 3 — NoSignalIcon
   ================================================================
   The "no navigation / no signal" SVG icon inside the blob.
   A compass rose with a diagonal slash through it — visually
   communicates "lost / can't find location" which maps well
   to the "page not found" concept.

   DESIGN DECISION:
     The icon uses the same muted peach tone as the blob but
     slightly darker (COLOR.iconFill) so it's visible but not
     harsh. This soft treatment reinforces the "calm error" feel.
   ================================================================ */
function NoSignalIcon() {
  return (
    /*
     * relative z-10 — sits above the blob (z-0)
     * The SVG draws a compass-rose shape with a diagonal
     * no-entry slash superimposed over it.
     */
    <div className="relative z-10">
      <svg
        width="120" height="120" viewBox="0 0 120 120"
        fill="none" xmlns="http://www.w3.org/2000/svg"
      >
        {/*
          * Outer compass circle — just the ring, no fill,
          * so the blob colour shows through the middle.
          */}
        <circle
          cx="60" cy="60" r="44"
          fill={COLOR.iconFill}
          opacity="0.7"
        />

        {/* Compass cardinal point — top arrow (North) */}
        <path
          d="M60 24 L68 52 L60 46 L52 52 Z"
          fill={BRAND.coral}
          opacity="0.85"
        />

        {/* Compass cardinal point — bottom arrow (South) */}
        <path
          d="M60 96 L52 68 L60 74 L68 68 Z"
          fill={COLOR.iconFill}
          opacity="0.9"
        />

        {/* Compass cardinal point — left arrow (West) */}
        <path
          d="M24 60 L52 52 L46 60 L52 68 Z"
          fill={COLOR.iconFill}
          opacity="0.9"
        />

        {/* Compass cardinal point — right arrow (East) */}
        <path
          d="M96 60 L68 68 L74 60 L68 52 Z"
          fill={COLOR.iconFill}
          opacity="0.9"
        />

        {/* Center dot */}
        <circle cx="60" cy="60" r="6" fill={BRAND.coral} opacity="0.7" />

        {/*
          * The diagonal "no-entry" slash — a thick line
          * going from top-right to bottom-left.
          * strokeLinecap="round" makes the ends smooth.
          */}
        <line
          x1="88" y1="28"
          x2="28" y2="92"
          stroke={COLOR.blobFill}
          strokeWidth="10"
          strokeLinecap="round"
        />
        {/* Slightly narrower overlay slash for depth */}
        <line
          x1="86" y1="30"
          x2="30" y2="90"
          stroke={BRAND.coral}
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.5"
        />
      </svg>
    </div>
  )
}


/* ================================================================
   COMPONENT 4 — LostInTransitTag
   ================================================================
   The small white floating pill with a pin icon and "Lost in Transit".
   This is the playful branded detail that makes the 404 page feel
   custom to JumTrack rather than generic.

   DESIGN DECISION:
     White card with a subtle shadow — it "floats" visually above
     the illustration, creating a sense of layered depth.
     The coral pin icon ties it to the brand colour.
     Positioned at the bottom-right of the illustration container
     so it overlaps the blob edge slightly — that overlap is what
     creates the floating/layered illusion.
   ================================================================ */
function LostInTransitTag() {
  return (
    /*
     * absolute bottom-4 right-4 sm:bottom-6 sm:right-10
     * This positions the tag relative to the HeroIllustration
     * container (which must be position:relative).
     * z-20 — floats above the blob and icon
     */
    <div
      className="absolute bottom-4 right-4 sm:bottom-6 sm:right-8 z-20
        flex items-center gap-2
        bg-white rounded-2xl px-4 py-2.5
        shadow-[0_8px_24px_rgba(22,18,14,0.12)]
      "
    >
      {/* Coral map pin icon */}
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
        stroke={BRAND.coral} strokeWidth="2.5"
        strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>

      {/* Tag label */}
      <span
        className="text-sm font-semibold whitespace-nowrap"
        style={{ color: COLOR.textDark }}
      >
        Lost in Transit
      </span>
    </div>
  )
}


/* ================================================================
   COMPONENT 5 — HeroIllustration
   ================================================================
   Assembles the blob, icon, and floating tag into one unit.
   Acts as the positioning context (position:relative) for all
   absolutely positioned children inside it.

   DESIGN DECISION:
     Fixed height (h-72 / h-80) prevents layout shifts and gives
     the illustration a consistent footprint on all screen sizes.
     The blob, icon, and tag all use absolute + relative positioning
     within this container.
   ================================================================ */
function HeroIllustration() {
  return (
    /*
     * relative — establishes the positioning context for children
     * w-full max-w-sm mx-auto — constrains width, centers horizontally
     * h-72 sm:h-80 — fixed height so the blob always fits
     * flex items-center justify-center — centers the icon inside
     */
    <div className="relative w-full max-w-sm mx-auto h-72 sm:h-80 flex items-center justify-center">

      {/* Layer 1 (back): the large soft circle */}
      <IllustrationBlob />

      {/* Layer 2 (middle): the compass/no-signal SVG icon */}
      <NoSignalIcon />

      {/* Layer 3 (front): the floating "Lost in Transit" pill */}
      <LostInTransitTag />
    </div>
  )
}


/* ================================================================
   COMPONENT 6 — ErrorCode
   ================================================================
   The massive "404" number — the most visually dominant element
   on the page (aside from the illustration).

   DESIGN DECISION:
     Uses the coral brand colour so it reads as "brand error", not
     "system crash". The display font (Instrument Serif) gives it
     editorial weight — it feels intentional, not broken.
     text-[9rem] on desktop, text-[7rem] on mobile — large enough
     to feel bold without overflowing on small screens.
   ================================================================ */
function ErrorCode() {
  return (
    <p
      className="text-[7rem] sm:text-[9rem] font-extrabold leading-none tracking-tighter"
      style={{
        color: BRAND.coral,
        fontFamily: FONT.serif,
        /* Subtle text shadow gives the number depth */
        textShadow: '0 4px 24px rgba(240,90,40,0.18)',
      }}
    >
      404
    </p>
  )
}


/* ================================================================
   COMPONENT 7 — ErrorHeading
   ================================================================
   "Oops! The page you're looking for doesn't exist."
   The human-readable error explanation — bold, dark, centred.

   DESIGN DECISION:
     max-w-md constrains the line length so it wraps cleanly on
     any screen without running too wide. Short lines are easier
     to read and feel more confident/designed.
   ================================================================ */
function ErrorHeading() {
  return (
    <h1
      className="text-2xl sm:text-3xl font-extrabold text-center leading-snug max-w-md mx-auto"
      style={{ color: COLOR.textDark, fontFamily: FONT.serif }}
    >
      Looks like you broke the internet
    </h1>
  )
}


/* ================================================================
   COMPONENT 8 — ErrorSubtext
   ================================================================
   The soft supporting paragraph below the heading.
   Lighter color and lighter font weight than the heading —
   it provides context without demanding attention.
   ================================================================ */
function ErrorSubtext() {
  return (
    <p
      className="text-sm sm:text-base text-center leading-relaxed max-w-xs sm:max-w-sm mx-auto font-light"
      style={{ color: COLOR.textMid }}
    >
      Just kidding... but the page you are looking for is not here anymore
    </p>
  )
}


/* ================================================================
   COMPONENT 9 — BackToHomeButton
   ================================================================
   The filled coral primary CTA — "Back to Home".
   The most important action on the page. Full coral background,
   arrow icon, shadow to make it feel pressable.
   ================================================================ */
function BackToHomeButton() {
  return (
    <Link
      href="/"
      className="
        inline-flex items-center justify-center gap-2
        px-7 py-3.5 rounded-2xl
        text-white text-sm font-bold tracking-tight
        no-underline
        transition-all duration-200
        hover:-translate-y-0.5
        active:translate-y-0
      "
      style={{
        background: BRAND.coral,
        boxShadow: '0 4px 16px rgba(240,90,40,0.35)',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background = BRAND.coralLight
        e.currentTarget.style.boxShadow = '0 6px 22px rgba(240,90,40,0.45)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = BRAND.coral
        e.currentTarget.style.boxShadow = '0 4px 16px rgba(240,90,40,0.35)'
      }}
    >
      {/* Left-pointing home icon */}
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2.5"
        strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
      Back to Home
    </Link>
  )
}


/* ================================================================
   COMPONENT 10 — ReportIssueButton
   ================================================================
   The outlined secondary CTA — "Report Issue".
   Less prominent than BackToHomeButton — white background,
   coral border + text. The user should take the primary action
   (go home) but has this option if there's a real problem.

   DESIGN DECISION:
     Outlined rather than filled = secondary action.
     Same border-radius (rounded-2xl) as the primary button so
     they look like a matched pair side by side.
   ================================================================ */
function ReportIssueButton() {
  return (
    <Link
      href="mailto:jumtrack2026@gmail.com"
      className="
        inline-flex items-center justify-center gap-2
        px-7 py-3.5 rounded-2xl
        text-sm font-bold tracking-tight
        bg-white border-2
        no-underline
        transition-all duration-200
        hover:-translate-y-0.5
        active:translate-y-0
      "
      style={{
        color: BRAND.coral,
        borderColor: BRAND.coral,
        boxShadow: '0 2px 8px rgba(240,90,40,0.08)',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background = BRAND.coralAlpha12
        e.currentTarget.style.boxShadow = '0 4px 14px rgba(240,90,40,0.16)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = 'white'
        e.currentTarget.style.boxShadow = '0 2px 8px rgba(240,90,40,0.08)'
      }}
    >
      {/* Flag / report icon */}
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2.5"
        strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
        <line x1="4" y1="22" x2="4" y2="15" />
      </svg>
      Report Issue
    </Link>
  )
}


/* ================================================================
   COMPONENT 11 — ActionRow
   ================================================================
   The side-by-side layout for both CTA buttons.
   On mobile they stack vertically (flex-col), on sm+ they sit
   side by side (sm:flex-row).

   DESIGN DECISION:
     gap-3 — tight enough to look paired, loose enough to breathe.
     On mobile the buttons are full-width (w-full) so they're easy
     to tap. On desktop they're auto-width, sized by content.
   ================================================================ */
function ActionRow() {
  return (
    /*
     * flex-col on mobile → both buttons full-width, stacked
     * sm:flex-row on desktop → side by side, auto width
     */
    <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
      <div className="w-full sm:w-auto">
        <BackToHomeButton />
      </div>
      <div className="w-full sm:w-auto">
        <ReportIssueButton />
      </div>
    </div>
  )
}


/* ================================================================
   COMPONENT 12 — Footer
   ================================================================
   Simple copyright line at the very bottom of the page.
   Matches the light gray / muted style used in the landing page
   footer — consistent typographic treatment.

   DESIGN DECISION:
     No border, no background — just the text.
     Sits at the bottom of the flex column via mt-auto.
     Very small text (text-xs) so it doesn't draw attention.
   ================================================================ */
function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-auto pb-8 pt-12 text-center">
      <p
        className="text-xs font-light"
        style={{ color: COLOR.textLight }}
      >
        © {year} JumTrack. All rights reserved.
      </p>
    </footer>
  )
}


/* ================================================================
   MAIN PAGE — NotFoundPage
   ================================================================
   Next.js renders this file automatically for all 404 errors
   when it's named not-found.js in the /app directory.

   LAYOUT STRUCTURE:
   ─────────────────────────────────────────────────────────
     <page wrapper>                  ← min-h-screen, warm bg
       <Navbar />                    ← sticky top bar
       <main>                        ← centred content column
         <HeroIllustration />        ← blob + icon + tag
         <ErrorCode />               ← "404"
         <ErrorHeading />            ← "Oops! The page..."
         <ErrorSubtext />            ← supporting text
         <ActionRow />               ← two CTA buttons
       </main>
       <Footer />                    ← copyright
     </page wrapper>
   ─────────────────────────────────────────────────────────
   ================================================================ */
export default function NotFoundPage() {
  return (
    /*
     * min-h-screen — always fills at least the full viewport
     * flex flex-col — stacks navbar, main, footer vertically
     * The background colour matches every other page in this codebase.
     */
    <div
      className="min-h-screen flex flex-col"
      style={{ background: COLOR.bg, fontFamily: FONT.sans }}
    >

      {/* Top navigation bar */}
      <Navbar />

      {/* ── Main content ──────────────────────────────────────────
          flex-1 makes main grow to push the footer to the bottom.
          flex flex-col items-center — centers content horizontally.
          gap-6 — consistent vertical rhythm between sections.
          px-4 py-12 — horizontal padding + generous vertical space.
      ──────────────────────────────────────────────────────────── */}
      <main className="
        flex-1 flex flex-col items-center
        px-4 py-8 sm:py-12
        gap-5
      ">

        {/* Illustration: blob + compass icon + floating tag */}
        <HeroIllustration />

        {/* The big coral 404 */}
        <ErrorCode />

        {/* Heading */}
        <ErrorHeading />

        {/* Supporting text */}
        <ErrorSubtext />

        {/* Two CTA buttons */}
        <div className="mt-2">
          <ActionRow />
        </div>

      </main>

      {/* Copyright line */}
      <Footer />
    </div>
  )
}
