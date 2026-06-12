'use client'

/**
 * AuthInput.js
 * Location: src/components/auth/AuthInput.js
 *
 * ─────────────────────────────────────────────────────────────────
 * WHAT THIS DOES
 * ─────────────────────────────────────────────────────────────────
 * A single reusable form input used for all text fields on the
 * signup and login pages. Handles three visual states:
 *
 *   Default → gray border
 *   Focused → coral border + soft glow ring
 *   Error   → red border + red error message below
 *
 * PROPS:
 *   id          — string, unique ID linking the label to the input
 *   label       — string, the field label shown above (e.g. "Full Name")
 *   type        — string, input type: "text" | "email" | "password" | "url"
 *   value       — string, controlled value from parent state
 *   onChange    — function(value) called on every keystroke
 *   placeholder — string, ghost text when the field is empty
 *   error       — string | null, validation error message
 *   disabled    — boolean, disables input during form submission
 *   rightElement — optional JSX, rendered inside the input on the right
 *                  (used for the password show/hide eye button)
 *   autoComplete — string, browser autocomplete hint
 *
 * DESIGN DECISIONS:
 *   - bg-white input on bg-white card: the subtle border + shadow
 *     makes the input feel slightly recessed — clean and modern.
 *   - Coral focus ring matches every other interactive element
 *     in this codebase (search bar, dropdowns, toggle switch).
 *   - The label uses a slightly heavier weight (font-semibold) so
 *     it's clearly a label, not body copy, even at small size.
 *   - Error state turns BOTH border AND icon coral-red simultaneously
 *     so the user gets multiple visual signals, not just text.
 */

import { useState } from 'react'

export default function AuthInput({
  id,
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  error,
  disabled,
  rightElement,
  autoComplete,
}) {

  /* Track focus locally so we can apply the coral ring on focus */
  const [isFocused, setIsFocused] = useState(false)

  const hasError = Boolean(error)

  /* ── Border + ring classes ──────────────────────────────────────
     Priority: error > focused > default
     We stack border + ring so both change together.
  ─────────────────────────────────────────────────────────────────*/
  const wrapperBorderClass = hasError
    ? 'border-red-400 shadow-[0_0_0_3px_rgba(239,68,68,0.10)]'
    : isFocused
    ? 'border-[#F05A28]/50 shadow-[0_0_0_3px_rgba(240,90,40,0.10)]'
    : 'border-gray-200 hover:border-gray-300'

  return (
    /* Outer column: label on top, input below, error at the bottom */
    <div className="flex flex-col gap-1.5">

      {/* ── Label ─────────────────────────────────────────────────
          htmlFor must match the input's id so clicking the label
          moves focus into the input (accessibility requirement).
      ──────────────────────────────────────────────────────────── */}
      <label
        htmlFor={id}
        className="text-[0.78rem] font-semibold text-gray-700 tracking-tight"
      >
        {label}
      </label>

      {/* ── Input wrapper ──────────────────────────────────────────
          A div wraps the input + any rightElement (e.g. eye icon).
          This lets us position the right element absolutely inside.
      ──────────────────────────────────────────────────────────── */}
      <div className={`
        relative flex items-center
        bg-white border rounded-xl
        transition-all duration-200
        ${wrapperBorderClass}
      `}>

        {/* The text input itself */}
        <input
          id={id}
          type={type}
          value={handleChange.value}
          onChange={(e) => onChange(handleChange)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          disabled={disabled}
          autoComplete={autoComplete}
          spellCheck={false}
          className={`
            w-full bg-transparent outline-none
            px-4 py-3
            text-sm text-gray-800 font-medium
            placeholder:text-gray-400 placeholder:font-normal
            disabled:opacity-50 disabled:cursor-not-allowed
            ${rightElement ? 'pr-12' : ''}
          `}
        />

        {/* ── Right element slot ──────────────────────────────────
            If a rightElement is passed (e.g. the eye icon button),
            it renders here, absolutely positioned to the right.
        ──────────────────────────────────────────────────────────── */}
        {rightElement && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            {rightElement}
          </div>
        )}
      </div>

      {/* ── Error message ──────────────────────────────────────────
          Only renders when error has a value.
          Small icon + red text, inline.
      ──────────────────────────────────────────────────────────── */}
      {hasError && (
        <div className="flex items-center gap-1.5 text-red-500">
          {/* Small warning circle */}
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <span className="text-xs font-medium">{error}</span>
        </div>
      )}
    </div>
  )
}
