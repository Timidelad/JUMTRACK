'use client'

/**
 * page.js
 * Location: src/app/verify-otp/page.js
 *
 * ─────────────────────────────────────────────────────────────────
 * EVERYTHING IS IN THIS ONE FILE — NO EXTERNAL COMPONENT IMPORTS
 * ─────────────────────────────────────────────────────────────────
 * All sub-components are defined at the top of this file and used
 * below. This makes it easy to understand and modify in one place.
 *
 * Components defined in this file (in order):
 *   1.  LogoMark         — the JumTrack logo above the card
 *   2.  PageBackground   — the warm gradient background
 *   3.  OtpCard          — the white card container
 *   4.  CardHeader       — title, subtitle, and email display
 *   5.  OtpDigitBox      — a single OTP digit input square
 *   6.  OtpInputRow      — the row of 6 OtpDigitBox components
 *   7.  ErrorMessage     — red error text shown below the inputs
 *   8.  VerifyButton     — the coral "Verify Code" submit button
 *   9.  ResendRow        — "Didn't receive the code? Resend Code"
 *   10. SupportLink      — the "Contact Support" link at the bottom
 *   11. VerifyOtpPage    — the main page (default export)
 *
 * ─────────────────────────────────────────────────────────────────
 * HOW IT WORKS
 * ─────────────────────────────────────────────────────────────────
 * The 6 OTP boxes behave as a single connected input:
 *
 *   - Typing a digit auto-advances focus to the next box
 *   - Pressing Backspace clears the current box and moves focus back
 *   - Pressing ArrowLeft / ArrowRight moves focus between boxes
 *   - Pasting a 6-digit code fills all boxes at once
 *   - The "Verify Code" button is disabled until all 6 boxes are filled
 *
 * The "Resend Code" button has a 60-second cooldown timer that
 * starts after the user clicks it. It shows a countdown so the
 * user knows when they can resend again.
 *
 * ─────────────────────────────────────────────────────────────────
 * HOW TO CONNECT YOUR BACKEND
 * ─────────────────────────────────────────────────────────────────
 * Find handleVerify() and handleResend() in VerifyOtpPage.
 * Replace the mock delays with your real API calls.
 * Instructions are in the comments inside those functions.
 *
 * ─────────────────────────────────────────────────────────────────
 * HOW TO PASS THE USER'S EMAIL
 * ─────────────────────────────────────────────────────────────────
 * The email is shown in the card subtitle. You can pass it via:
 *   - URL search params:  /verify-otp?email=user@example.com
 *   - Your auth context / session (replace the hardcoded value below)
 */

import { useState, useRef, useEffect, useCallback } from 'react'
import { Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import axios from "@/lib/axios";

/* ================================================================
   DESIGN TOKENS
   Change these values to restyle the entire page in one place.
   ================================================================ */
const BRAND = {
  coral: '#F05A28',
  coralLight: '#FF7A4D',
  coralAlpha: 'rgba(240, 90, 40, 0.12)',
}

const FONT = {
  serif: "'Instrument Serif', serif",
  sans: "'Geologica', sans-serif",
}

/* Number of OTP digits — change to 4 or 8 if your backend uses different */
const OTP_LENGTH = 6

/* Resend cooldown in seconds */
const RESEND_COOLDOWN = 60


/* ================================================================
   COMPONENT 1 — LogoMark
   ================================================================
   The JumTrack logo displayed above the white card.
   Sits outside the card so it floats above it (matching the design).
   ================================================================ */
function LogoMark() {
  return (
    /*
     * Flex row centering the icon circle and the brand name.
     * mb-6 provides space between the logo and the card below it.
     */
    <div className="flex items-center justify-center gap-3 mb-7">

      {/* Coral square with the trending-up chart icon */}
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0 shadow-[0_4px_12px_rgba(240,90,40,0.30)]"
        style={{ background: BRAND.coral }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2.5"
          strokeLinecap="round" strokeLinejoin="round"
        >
          <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
          <polyline points="16 7 22 7 22 13" />
        </svg>
      </div>

      {/* Brand name in the display serif font */}
      <span
        className="text-xl font-extrabold text-gray-900 tracking-tight"
        style={{ fontFamily: FONT.serif }}
      >
        JumTrack
      </span>
    </div>
  )
}


/* ================================================================
   COMPONENT 2 — PageBackground
   ================================================================
   The full-screen background with a warm gradient.
   The coral blob top-left and lavender blob bottom-right match
   the design reference's soft two-tone gradient feel.
   ================================================================ */
function PageBackground({ children }) {
  return (
    /*
     * min-h-screen — fills at least the full viewport height
     * relative + overflow-hidden — keeps the gradient blobs clipped
     * flex items-center justify-center — centers the card vertically
     * px-4 py-16 — horizontal padding on mobile + top/bottom breathing room
     */
    <div
      className="
        relative min-h-screen overflow-hidden
        flex flex-col items-center justify-center
        px-4 py-16
      "
      style={{ background: '#F5F2ED' }}
    >
      {/* ── Coral blob (top-left) ─────────────────────────────────
          A large, blurred, semi-transparent circle gives the warm
          coral glow in the upper-left corner of the design reference.
          pointer-events-none prevents it from blocking clicks.
      ──────────────────────────────────────────────────────────── */}
      <div
        className="absolute -top-32 -left-32 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(240,90,40,0.18) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      {/* ── Lavender blob (bottom-right) ─────────────────────────
          The cool lavender/blue tint in the lower-right corner,
          complementing the warm coral on the opposite side.
      ──────────────────────────────────────────────────────────── */}
      <div
        className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(180,160,230,0.20) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      {/* Page content (logo + card) sits above the blobs */}
      <div className="relative z-10 w-full flex flex-col items-center">
        {children}
      </div>
    </div>
  )
}


/* ================================================================
   COMPONENT 3 — OtpCard
   ================================================================
   The white rounded card container.
   Used as a layout wrapper — children go inside.
   ================================================================ */
function OtpCard({ children }) {
  return (
    /*
     * w-full max-w-md — fills mobile width, caps at 448px on desktop
     * rounded-3xl (24px) — consistent with all other auth cards in
     *   this codebase (signup, product modals, etc.)
     * p-8 on desktop, p-6 on mobile — generous inner padding
     */
    <div className="
      w-full max-w-md
      bg-white rounded-3xl
      shadow-[0_4px_32px_rgba(22,18,14,0.09),0_1px_4px_rgba(22,18,14,0.05)]
      p-6 sm:p-8
    ">
      {children}
    </div>
  )
}


/* ================================================================
   COMPONENT 4 — CardHeader
   ================================================================
   The title, subtitle text, and highlighted email address.
   Sits at the top of the card, centered.
   ================================================================ */
function CardHeader({ email }) {
  return (
    /*
     * text-center — all header content is centered
     * mb-7 — pushes the OTP boxes down with comfortable breathing room
     */
    <div className="text-center mb-8">

      {/* Page title in Instrument Serif — matches all auth page headings */}
      <h1
        className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight leading-tight mb-3"
        style={{ fontFamily: FONT.serif }}
      >
        Verify your account
      </h1>

      {/* Two-line subtitle: instruction + email on its own line */}
      <p className="text-sm text-gray-500 font-light leading-relaxed">
        Enter the 6-digit code sent to your email
        <br />
        {/* Email is bold + darker so it stands out from the surrounding text */}
        <span className="font-semibold text-gray-800 mt-0.5 inline-block">
          {email || 'your email address'}
        </span>
      </p>
    </div>
  )
}


/* ================================================================
   COMPONENT 5 — OtpDigitBox
   ================================================================
   A single square input box for one digit of the OTP code.
   This is one of six identical boxes rendered in a row.

   PROPS:
     index        — which position in the code (0–5)
     value        — the single character currently in this box
     inputRef     — React ref for this input (for programmatic focus)
     onChange     — function(index, value) called when user types
     onKeyDown    — function(index, event) for Backspace/Arrow handling
     onPaste      — function(event) for paste handling
     hasError     — boolean, turns the border red
     isVerified   — boolean, turns the border green on success
   ================================================================ */
function OtpDigitBox({
  index,
  value,
  inputRef,
  onChange,
  onKeyDown,
  onPaste,
  hasError,
  isVerified,
}) {

  /* ── Border color logic ──────────────────────────────────────────
     Priority: verified (green) > error (red) > filled (coral) > empty (gray)
     The coral border on a filled box gives visual confirmation that
     the digit was received, before the user submits.
  ─────────────────────────────────────────────────────────────────*/
  const borderClass = isVerified
    ? 'border-emerald-400 shadow-[0_0_0_3px_rgba(52,211,153,0.12)]'
    : hasError
      ? 'border-red-400 shadow-[0_0_0_3px_rgba(239,68,68,0.10)]'
      : value
        ? 'border-[#F05A28] shadow-[0_0_0_3px_rgba(240,90,40,0.10)]'
        : 'border-gray-200 hover:border-gray-300'

  return (
    <input
      ref={inputRef}
      type="text"
      inputMode="numeric"    /* shows numeric keyboard on mobile */
      maxLength={1}          /* only accepts 1 character */
      value={value}
      onChange={(e) => onChange(index, e.target.value)}
      onKeyDown={(e) => onKeyDown(index, e)}
      onPaste={onPaste}
      aria-label={`Digit ${index + 1}`}
      className={`
        w-11 h-14 sm:w-12 sm:h-16
        text-center text-xl font-bold text-gray-900
        bg-gray-50 border-2 rounded-2xl
        outline-none
        transition-all duration-150
        caret-transparent
        select-none
        ${borderClass}
      `}
      style={{ fontFamily: FONT.serif }}
    />
  )
}


/* ================================================================
   COMPONENT 6 — OtpInputRow
   ================================================================
   Renders the 6 OtpDigitBox components side by side.
   Handles all the keyboard/paste logic that makes them act as
   one connected unit.

   PROPS:
     digits       — array of 6 strings (the current code)
     setDigits    — state setter from the parent
     inputRefs    — array of 6 React refs (one per box)
     hasError     — boolean, colours all boxes red on wrong code
     isVerified   — boolean, colours all boxes green on success
   ================================================================ */
function OtpInputRow({ digits, setDigits, inputRefs, hasError, isVerified }) {

  /* ── Handle typing in a box ─────────────────────────────────────
     Filters to digits only (strips letters and symbols).
     After typing, auto-advances focus to the next box.
  ─────────────────────────────────────────────────────────────────*/
  function handleChange(index, rawValue) {
    /* Only keep the last character, and only if it's a digit */
    const digit = rawValue.replace(/\D/g, '').slice(-1)

    /* Update just this position in the digits array */
    const updated = [...digits]
    updated[index] = digit
    setDigits(updated)

    /* Auto-advance to the next box if a digit was entered */
    if (digit && index < OTP_LENGTH - 1) {
      inputRefs[index + 1].current?.focus()
    }
  }

  /* ── Handle special keys ────────────────────────────────────────
     Backspace: clear the current box and move focus left.
     ArrowLeft: move focus left without changing content.
     ArrowRight: move focus right without changing content.
  ─────────────────────────────────────────────────────────────────*/
  function handleKeyDown(index, e) {

    if (e.key === 'Backspace') {
      e.preventDefault()

      if (digits[index]) {
        /* Case 1: this box has a digit — clear it, stay here */
        const updated = [...digits]
        updated[index] = ''
        setDigits(updated)
      } else if (index > 0) {
        /* Case 2: this box is already empty — go back and clear previous */
        const updated = [...digits]
        updated[index - 1] = ''
        setDigits(updated)
        inputRefs[index - 1].current?.focus()
      }
    }

    if (e.key === 'ArrowLeft' && index > 0) {
      e.preventDefault()
      inputRefs[index - 1].current?.focus()
    }

    if (e.key === 'ArrowRight' && index < OTP_LENGTH - 1) {
      e.preventDefault()
      inputRefs[index + 1].current?.focus()
    }
  }

  /* ── Handle paste ───────────────────────────────────────────────
     If user pastes something like "483920", it fills all boxes.
     We strip non-digits and take the first OTP_LENGTH characters.
  ─────────────────────────────────────────────────────────────────*/
  function handlePaste(e) {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, OTP_LENGTH)

    if (!pasted) return

    const updated = [...digits]
    for (let i = 0; i < pasted.length; i++) {
      updated[i] = pasted[i]
    }
    setDigits(updated)

    /* Focus the box after the last pasted digit */
    const nextIndex = Math.min(pasted.length, OTP_LENGTH - 1)
    inputRefs[nextIndex].current?.focus()
  }

  return (
    /*
     * The 6 boxes in a horizontal row.
     * justify-center centers them inside the card.
     * gap-2.5 sm:gap-3 — slightly tighter on mobile, comfortable on desktop.
     */
    <div className="flex items-center justify-center gap-2 sm:gap-3 mb-6">
      {digits.map((digit, index) => (
        <OtpDigitBox
          key={index}
          index={index}
          value={digit}
          inputRef={inputRefs[index]}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onPaste={handlePaste}
          hasError={hasError}
          isVerified={isVerified}
        />
      ))}
    </div>
  )
}


/* ================================================================
   COMPONENT 7 — ErrorMessage
   ================================================================
   The red error message shown below the OTP boxes when the code
   is wrong or expired. Hidden when errorText is null.

   PROPS:
     errorText — string | null
   ================================================================ */
function ErrorMessage({ errorText }) {
  if (!errorText) return null

  return (
    <div className="flex items-center justify-center gap-1.5 text-red-500 mb-4">
      {/* Small warning icon */}
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
      <span className="text-xs font-medium">{errorText}</span>
    </div>
  )
}


/* ================================================================
   COMPONENT 8 — VerifyButton
   ================================================================
   The coral "Verify Code →" submit button.

   PROPS:
     isLoading  — boolean, shows spinner during API call
     disabled   — boolean, grayed out until all boxes are filled
     onClick    — function
   ================================================================ */
function VerifyButton({ isLoading, disabled, onClick }) {

  const isDisabled = isLoading || disabled

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={isDisabled}
      className={`
        w-full flex items-center justify-center gap-2.5
        py-3.5 px-6 rounded-2xl
        text-white text-sm font-bold tracking-tight
        transition-all duration-200
        ${isDisabled
          /* Disabled: faded coral, no-hover, not-allowed cursor */
          ? 'cursor-not-allowed shadow-none'
          /* Active: full coral with lift + shadow on hover */
          : 'hover:-translate-y-0.5 active:translate-y-0'
        }
      `}
      style={{
        background: isDisabled
          ? 'rgba(240, 90, 40, 0.50)'
          : BRAND.coral,
        boxShadow: isDisabled
          ? 'none'
          : '0 4px 16px rgba(240, 90, 40, 0.35)',
      }}
    >
      {/* Spinner (shown while loading) */}
      {isLoading ? (
        <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
          <path d="M12 2a10 10 0 0110 10" />
        </svg>
      ) : (
        /* Arrow icon (default state) */
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      )}

      <span>{isLoading ? 'Verifying...' : 'Verify Code'}</span>
    </button>
  )
}


/* ================================================================
   COMPONENT 9 — ResendRow
   ================================================================
   "Didn't receive the code? Resend Code"
   The "Resend Code" link has a 60-second cooldown timer.

   PROPS:
     cooldown    — number (seconds remaining) or 0 when ready
     isLoading   — boolean (shows "Sending..." during resend API call)
     onResend    — function called when user clicks Resend
   ================================================================ */
function ResendRow({ cooldown, isLoading, onResend }) {
  return (
    <div className="flex items-center justify-center gap-1.5 mt-5">
      <span className="text-sm text-gray-500 font-light">
        Didn&apos;t receive the code?
      </span>

      {cooldown > 0 ? (
        /* Cooldown active — show countdown timer, link is disabled */
        <span className="text-sm font-semibold" style={{ color: BRAND.coral }}>
          Resend in {cooldown}s
        </span>
      ) : (
        /* Cooldown finished — "Resend Code" is clickable */
        <button
          type="button"
          onClick={onResend}
          disabled={isLoading}
          className="
            text-sm font-semibold
            transition-colors duration-150
            disabled:opacity-50 disabled:cursor-not-allowed
            underline-offset-2 hover:underline
          "
          style={{ color: BRAND.coral }}
        >
          {isLoading ? 'Sending...' : 'Resend Code'}
        </button>
      )}
    </div>
  )
}


/* ================================================================
   COMPONENT 10 — SupportLink
   ================================================================
   The "Contact Support" link at the very bottom of the card.
   Subtle — gray icon + gray text so it doesn't compete with
   the main Verify and Resend actions above it.
   ================================================================ */
function SupportLink({ href = 'mailto:support@jumtrack.com' }) {
  return (
    <div className="flex items-center justify-center mt-5">
      <a
        href={href}
        className="
          flex items-center gap-1.5
          text-xs text-gray-400 font-medium
          hover:text-gray-600
          transition-colors duration-150
        "
      >
        {/* Headset / support icon */}
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 18v-6a9 9 0 0118 0v6" />
          <path d="M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3zM3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3z" />
        </svg>
        Contact Support
      </a>
    </div>
  )
}


/* ================================================================
   MAIN PAGE — VerifyOtpPage
   ================================================================
   The default export that Next.js renders for /verify-otp.

   This component:
     - Reads the user's email from the URL query string
     - Owns all state: digits, loading, error, cooldown, success
     - Calls handleVerify() when the user submits the code
     - Calls handleResend() when the user clicks "Resend Code"
     - Manages the 60-second resend cooldown timer with useEffect
   ================================================================ */
function VerifyOtpContent() {

  const router = useRouter()
  const searchParams = useSearchParams()

  /* Read the user's email from ?email=... in the URL.
     Falls back to a placeholder if not present.
     In your real app this might come from your auth context instead. */
  const email = searchParams.get('email')
  useEffect(() => {
    if (!searchParams.get('email')) {
      router.push('/login')
    }
  }, [])

  /* ── State ──────────────────────────────────────────────────────*/

  /* Array of 6 strings — one per digit box. Empty string = empty box. */
  const [digits, setDigits] = useState(Array(OTP_LENGTH).fill(''))

  /* Submitting the verify code API call */
  const [isVerifying, setIsVerifying] = useState(false)

  /* Resending the code via API */
  const [isResending, setIsResending] = useState(false)

  /* Red error message shown under the boxes (null = hidden) */
  const [errorText, setErrorText] = useState(null)

  /* true once the code is confirmed correct — turns boxes green */
  const [isVerified, setIsVerified] = useState(false)

  /* Seconds remaining on the resend cooldown (0 = can resend now) */
  const [resendCooldown, setResendCooldown] = useState(0)

  /* ── Refs for each digit input ──────────────────────────────────
     We need to programmatically move focus between boxes.
     Array of 6 refs, one for each OtpDigitBox.
  ─────────────────────────────────────────────────────────────────*/
  const inputRefs = useRef(
    Array.from({ length: OTP_LENGTH }, () => ({ current: null }))
  )
  /* Re-create as proper useRef refs on mount */
  const refsArray = Array.from({ length: OTP_LENGTH }, (_, i) => {
    if (!inputRefs.current[i] || typeof inputRefs.current[i] !== 'object') {
      inputRefs.current[i] = { current: null }
    }
    return inputRefs.current[i]
  })

  /* Create stable refs once */
  const boxRefs = useRef(
    Array.from({ length: OTP_LENGTH }, () => ({ current: null }))
  )

  /* Focus the first box when the page loads */
  useEffect(() => {
    boxRefs.current[0]?.current?.focus()
  }, [])

  /* ── Resend cooldown timer ──────────────────────────────────────
     When resendCooldown > 0, tick it down every second.
     Cleans up the interval when cooldown hits 0.
  ─────────────────────────────────────────────────────────────────*/
  useEffect(() => {
    if (resendCooldown <= 0) return

    const timer = setInterval(() => {
      setResendCooldown((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [resendCooldown])

  /* ── Derived values ─────────────────────────────────────────────*/

  /* The complete code string — "483920" — assembled from the 6 boxes */
  const fullCode = digits.join('')

  /* The button is disabled until all 6 boxes have a digit */
  const isCodeComplete = fullCode.length === OTP_LENGTH && !digits.includes('')

  /* Clear the error message whenever the user changes a digit */
  function handleDigitsChange(newDigits) {
    setDigits(newDigits)
    if (errorText) setErrorText(null)
  }

  /* ── handleVerify ───────────────────────────────────────────────
     Called when the user clicks "Verify Code".

     REPLACE the mock below with your real API call.
     Rule: resolve normally on success, throw Error on failure.
  ─────────────────────────────────────────────────────────────────*/
  async function handleVerify() {
    if (!isCodeComplete) return

    setIsVerifying(true)
    setErrorText(null)

    try {
      /* ── REPLACE THIS ────────────────────────────────────────────
         Option A — Custom backend:
           const res = await fetch('/api/auth/verify-otp', {
             method: 'POST',
             headers: { 'Content-Type': 'application/json' },
             body: JSON.stringify({ email, code: fullCode }),
           })
           if (!res.ok) {
             const data = await res.json()
             throw new Error(data.message || 'Invalid code')
           }

         Option B — Supabase:
           const { error } = await supabase.auth.verifyOtp({
             email, token: fullCode, type: 'email',
           })
           if (error) throw new Error(error.message)
      ──────────────────────────────────────────────────────────── */

      /* Mock: simulate 1.5 second API call */
      // await new Promise((resolve) => setTimeout(resolve, 1500))

      /* Mock success/failure — replace this with your real response check */
      // const mockSuccess = fullCode !== '000000' /* any code except 000000 works */
      const response = await axios.post('/authentication/verify-otp', { email, otp: fullCode });
      const mockSuccess = response.status === 200;


      if (!mockSuccess) {
        throw new Error('Invalid or expired code. Please try again.')
      }

      /* ── On success ─────────────────────────────────────────────
         1. Show the green "verified" state on the boxes
         2. Wait briefly so the user sees the success feedback
         3. Navigate to the dashboard (or wherever they should go)
      ─────────────────────────────────────────────────────────────*/
      setIsVerified(true)
      await new Promise((resolve) => setTimeout(resolve, 1000))
      router.push('/login')

    } catch (err) {
      /* Show the error message from the API */
      setErrorText(err.message || 'Verification failed. Please try again.')
      /* Clear the digit boxes so the user can re-enter */
      setDigits(Array(OTP_LENGTH).fill(''))
      /* Re-focus the first box */
      boxRefs.current[0]?.current?.focus()
    } finally {
      setIsVerifying(false)
    }
  }

  /* ── handleResend ───────────────────────────────────────────────
     Called when the user clicks "Resend Code".
     Starts the 60-second cooldown after a successful resend.

     REPLACE the mock below with your real API call.
  ─────────────────────────────────────────────────────────────────*/
  async function handleResend() {
    if (resendCooldown > 0) return

    setIsResending(true)
    setErrorText(null)

    try {
      /* ── REPLACE THIS ────────────────────────────────────────────
         const res = await fetch('/api/auth/resend-otp', {
           method: 'POST',
           headers: { 'Content-Type': 'application/json' },
           body: JSON.stringify({ email }),
         })
         if (!res.ok) throw new Error('Failed to resend code')
      ──────────────────────────────────────────────────────────── */

      /* Mock 1 second delay */
      await new Promise((resolve) => setTimeout(resolve, 1000))

      /* Start the 60 second cooldown */
      setResendCooldown(RESEND_COOLDOWN)
      /* Clear the boxes for the fresh code */
      setDigits(Array(OTP_LENGTH).fill(''))
      boxRefs.current[0]?.current?.focus()

    } catch (err) {
      setErrorText(err.message || 'Failed to resend code. Please try again.')
    } finally {
      setIsResending(false)
    }
  }

  /* ── Render ─────────────────────────────────────────────────────*/
  return (
    <PageBackground>

      {/* Logo floats above the card */}
      <LogoMark />

      {/* White card */}
      <OtpCard>

        {/* Title + email subtitle */}
        <CardHeader email={email} />

        {/* Six digit input boxes */}
        <OtpInputRow
          digits={digits}
          setDigits={handleDigitsChange}
          inputRefs={boxRefs.current}
          hasError={Boolean(errorText)}
          isVerified={isVerified}
        />

        {/* Error message (only visible when errorText is set) */}
        <ErrorMessage errorText={errorText} />

        {/* Success message (shown briefly after correct code) */}
        {isVerified && (
          <div className="flex items-center justify-center gap-2 mb-4 text-emerald-600">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            <span className="text-xs font-semibold">Code verified! Redirecting...</span>
          </div>
        )}

        {/* Submit button */}
        <VerifyButton
          isLoading={isVerifying}
          disabled={!isCodeComplete || isVerified}
          onClick={handleVerify}
        />

        {/* Resend row */}
        {/* <ResendRow
          cooldown={resendCooldown}
          isLoading={isResending}
          onResend={handleResend}
        /> */}

        {/* Contact support link */}
        <SupportLink href="mailto:jumtrack2026@gmail.com" />

      </OtpCard>
    </PageBackground>
  )
}

export default function VerifyOtpPage() {
  return (
    <Suspense fallback={<PageBackground><OtpCard><div className="text-center text-sm text-gray-500">Loading...</div></OtpCard></PageBackground>}>
      <VerifyOtpContent />
    </Suspense>
  )
}
