'use client'

/**
 * PasswordInput.js
 * Location: src/components/auth/PasswordInput.js
 *
 * ─────────────────────────────────────────────────────────────────
 * WHAT THIS DOES
 * ─────────────────────────────────────────────────────────────────
 * A password input that wraps AuthInput and adds a show/hide
 * toggle button (the eye icon) on the right side.
 *
 * Clicking the eye switches the input between type="password"
 * (dots) and type="text" (readable characters).
 *
 * PROPS:
 *   id       — string, unique ID for the input
 *   label    — string, defaults to "Password" if not passed
 *   value    — string, controlled value
 *   onChange — function(value)
 *   error    — string | null
 *   disabled — boolean
 *   placeholder — string
 *
 * DESIGN DECISIONS:
 *   The eye icon button uses a ghost style (no background, just icon)
 *   so it doesn't compete visually with the input field itself.
 *   The icon changes between "eye" and "eye-off" to confirm the state.
 *   Color is gray when hidden, coral when visible — the coral acts
 *   as a visual "on" indicator consistent with other active states.
 */

import { useState } from 'react'
import AuthInput from './AuthInput'

/* ── Eye Open Icon ──────────────────────────────────────────────── */
function EyeIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>
  )
}

/* ── Eye Closed (Slash) Icon ────────────────────────────────────── */
function EyeOffIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/>
      <line x1="1" y1="1" x2="23" y2="23"/>
    </svg>
  )
}

export default function PasswordInput({
  id = 'password',
  label = 'Password',
  value,
  onChange,
  error,
  disabled,
  placeholder = 'Enter your password',
}) {

  /* Toggle between showing and hiding the password */
  const [isVisible, setIsVisible] = useState(false)

  /* The eye button passed as rightElement to AuthInput */
  const eyeButton = (
    <button
      type="button"
      onClick={() => setIsVisible((v) => !v)}
      disabled={disabled}
      aria-label={isVisible ? 'Hide password' : 'Show password'}
      className={`
        p-1 rounded-lg
        transition-colors duration-150
        disabled:opacity-40
        ${isVisible
          ? 'text-[#F05A28] hover:text-[#F05A28]/70'  /* Coral when visible */
          : 'text-gray-400 hover:text-gray-600'        /* Gray when hidden  */
        }
      `}
    >
      {isVisible ? <EyeOffIcon /> : <EyeIcon />}
    </button>
  )

  return (
    <AuthInput
      id={id}
      label={label}
      type={isVisible ? 'text' : 'password'}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      error={error}
      disabled={disabled}
      autoComplete="new-password"
      rightElement={eyeButton}
    />
  )
}
