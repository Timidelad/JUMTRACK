/**
 * UrlInput.js
 * Location: src/components/modal/UrlInput.js
 *
 * ─────────────────────────────────────────────────────────────────
 * WHAT THIS DOES
 * ─────────────────────────────────────────────────────────────────
 * A labelled URL text input with three visual states:
 *   - Default  → gray border, neutral
 *   - Focused  → coral border + soft coral glow ring
 *   - Error    → red border + red error message below
 *
 * PROPS:
 *   value       — string, the current input value (controlled)
 *   onChange    — function(value) called on every keystroke
 *   error       — string | null, error message to show below input.
 *                 Pass null or "" to hide the error.
 *   disabled    — boolean, disables the input during form submission
 *
 * DESIGN DECISIONS:
 *   - The label "Jumia Product Link" is bold and small — it sits
 *     above the input like a form field label, not a heading.
 *   - The input has extra left padding (pl-4) to give room for the
 *     link icon that sits inside it on the left.
 *   - The error message uses red text with a small warning icon
 *     so it's clear without being alarming.
 *   - Rounded-xl (12px radius) matches all other inputs in the
 *     codebase (search bar, frequency dropdown in the other modal).
 */

/* ── Link Icon (inside the input on the left) ───────────────────── */
function LinkIcon({ hasError, isFocused }) {
  const color = hasError ? '#EF4444' : isFocused ? '#F05A28' : '#9CA3AF'
  return (
    <svg
      width="15" height="15" viewBox="0 0 24 24"
      fill="none" stroke={color} strokeWidth="2.2"
      strokeLinecap="round" strokeLinejoin="round"
      className="transition-colors duration-200"
    >
      <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
    </svg>
  )
}

/* ── Warning Icon (shown next to the error message) ─────────────── */
function WarningIcon() {
  return (
    <svg
      width="12" height="12" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2.2"
      strokeLinecap="round" strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  )
}

import { useState } from 'react'

export default function UrlInput({ value, onChange, error, disabled }) {

  /* Track focus state locally so we can style the border + icon */
  const [isFocused, setIsFocused] = useState(false)

  const hasError = Boolean(error)

  /* ── Border color logic ────────────────────────────────────────
     Priority: error > focused > default
     Error overrides focus so the user always sees the problem.
  ─────────────────────────────────────────────────────────────── */
  const borderClass = hasError
    ? 'border-red-400 shadow-[0_0_0_3px_rgba(239,68,68,0.10)]'
    : isFocused
    ? 'border-[#F05A28]/50 shadow-[0_0_0_3px_rgba(240,90,40,0.10)]'
    : 'border-gray-200 hover:border-gray-300'

  return (
    <div className="flex flex-col gap-2">

      {/* ── Field label ────────────────────────────────────────────
          Small, bold, dark. Sits directly above the input.
          htmlFor links it to the input's id for accessibility
          (clicking the label focuses the input).
      ──────────────────────────────────────────────────────────── */}
      <label
        htmlFor="jumia-url-input"
        className="text-[0.78rem] font-bold text-gray-800 tracking-tight"
      >
        Jumia Product Link
      </label>

      {/* ── Input wrapper ──────────────────────────────────────────
          We wrap the input in a div so we can layer the link icon
          inside it on the left side using absolute positioning.
      ──────────────────────────────────────────────────────────── */}
      <div className="relative flex items-center">

        {/* Link icon — absolute positioned inside the input */}
        <div className="
          absolute left-3.5 top-1/2 -translate-y-1/2
          pointer-events-none z-10
        ">
          <LinkIcon hasError={hasError} isFocused={isFocused} />
        </div>

        {/* The actual text input */}
        <input
          id="jumia-url-input"
          type="url"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="https://www.jumia.com.ng/product-name..."
          disabled={disabled}
          autoComplete="off"
          spellCheck={false}
          className={`
            w-full
            pl-10 pr-4 py-3
            bg-gray-50 border rounded-xl
            text-sm text-gray-800 font-medium
            placeholder:text-gray-400 placeholder:font-normal
            outline-none
            transition-all duration-200
            disabled:opacity-50 disabled:cursor-not-allowed
            ${borderClass}
          `}
        />
      </div>

      {/* ── Error message ──────────────────────────────────────────
          Only renders when the error prop has a truthy value.
          Small icon + red text, both inline.
      ──────────────────────────────────────────────────────────── */}
      {hasError && (
        <div className="flex items-center gap-1.5 text-red-500">
          <WarningIcon />
          <span className="text-xs font-medium">{error}</span>
        </div>
      )}
    </div>
  )
}
