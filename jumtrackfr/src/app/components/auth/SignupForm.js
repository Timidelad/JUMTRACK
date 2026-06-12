'use client'

/**
 * SignupForm.js
 * Location: src/components/auth/SignupForm.js
 *
 * ─────────────────────────────────────────────────────────────────
 * WHAT THIS DOES
 * ─────────────────────────────────────────────────────────────────
 * The complete signup form assembled from smaller components.
 * This component owns all the form state and validation logic.
 *
 * Contains:
 *   - Page title + subtitle
 *   - Full Name input
 *   - Email Address input
 *   - Password input (with show/hide toggle)
 *   - Sign Up button (with loading state)
 *   - "or continue with" divider
 *   - Google sign-in button
 *   - "Already have an account? Log in" link
 *
 * PROPS:
 *   onSubmit       — async function({ name, email, password })
 *                    Your API call goes here. Throw on error.
 *   onGoogleSignIn — function() triggers Google OAuth
 *   loginHref      — string, the URL for the login page
 *                    default: "/login"
 *
 * ─────────────────────────────────────────────────────────────────
 * VALIDATION RULES
 * ─────────────────────────────────────────────────────────────────
 *   Full Name  → required, minimum 2 characters
 *   Email      → required, must match email pattern
 *   Password   → required, minimum 8 characters
 *
 *   Validation runs only when the user tries to submit, not on
 *   every keystroke. This avoids showing errors before the user
 *   has finished typing (a common, annoying UX mistake).
 *
 *   Once they submit and errors appear, errors clear field-by-field
 *   as the user corrects each one.
 *
 * ─────────────────────────────────────────────────────────────────
 * LAYOUT STRUCTURE
 * ─────────────────────────────────────────────────────────────────
 *
 *  [AuthCard]
 *    [Header: logo + title + subtitle]
 *    [Full Name input]
 *    [Email input]
 *    [Password input]
 *    [Sign Up button]
 *    [AuthDivider]
 *    [GoogleButton]
 *    [Login link row]
 */

import { useState } from 'react'
import Link from 'next/link'
import AuthInput from './AuthInput'
import PasswordInput from './PasswordInput'
import AuthButton from './AuthButton'
import AuthDivider from './AuthDivider'
import GoogleButton from './GoogleButton'

/* ── Validation helpers ─────────────────────────────────────────────
   Each returns an error string if invalid, or null if valid.
   Keep all validation logic here — easy to find and modify.
─────────────────────────────────────────────────────────────────── */
function validateName(value) {
  if (!value.trim()) return 'Full name is required.'
  if (value.trim().length < 2) return 'Name must be at least 2 characters.'
  return null
}

function validateEmail(value) {
  if (!value.trim()) return 'Email address is required.'
  /* Simple email pattern — catches obvious mistakes */
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(value.trim())) return 'Please enter a valid email address.'
  return null
}

function validatePassword(value) {
  if (!value) return 'Password is required.'
  if (value.length < 8) return 'Password must be at least 8 characters.'
  return null
}

/* ── Logo mark ──────────────────────────────────────────────────── */
function LogoMark() {
  return (
    <div className="flex items-center justify-center gap-2.5 mb-6">
      {/* The coral square with chart icon — same as the sidebar logo */}
      <div className="w-9 h-9 bg-[#F05A28] rounded-xl flex items-center justify-center text-white shrink-0">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
          <polyline points="16 7 22 7 22 13" />
        </svg>
      </div>
      <span
        className="text-lg font-extrabold text-gray-900 tracking-tight"
        style={{ fontFamily: "'Instrument Serif', serif" }}
      >
        JumTrack
      </span>
    </div>
  )
}

/* ── Main form component ────────────────────────────────────────── */
export default function SignupForm({
  onSubmit,
  onGoogleSignIn,
  loginHref = '/login',
}) {

  /* ── Field state ────────────────────────────────────────────────*/
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: ""
  });

  /* ── Error state — one error string per field ───────────────────
     Stored as an object so we can update individual fields
     without resetting the others.
  ─────────────────────────────────────────────────────────────────*/

  /* ── Loading states ─────────────────────────────────────────────*/
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isGoogleLoading, setIsGoogleLoading] = useState(false)

  /* ── Form-level error (e.g. API returned "email already in use") */

  /* ── Clear an individual field's error as the user types ────────
     This makes the form feel responsive — errors disappear as
     soon as the user starts correcting the problematic field.
  ─────────────────────────────────────────────────────────────────*/
  function handleNameChange(value) {
    setName(value)
    if (errors.name) setErrors((e) => ({ ...e, name: null }))
    if (formError) setFormError(null)
  }

  function handleEmailChange(value) {
    setEmail(value)
    if (errors.email) setErrors((e) => ({ ...e, email: null }))
    if (formError) setFormError(null)
  }

  function handlePasswordChange(value) {
    setPassword(value)
    if (errors.password) setErrors((e) => ({ ...e, password: null }))
    if (formError) setFormError(null)
  }

  /* ── Form submission ────────────────────────────────────────────
     1. Validate all fields
     2. If any are invalid, set their errors and stop
     3. If all valid, call onSubmit with the form data
     4. Handle API errors gracefully
  ─────────────────────────────────────────────────────────────────*/
  async function handleSubmit(e) {
    /* Prevent default form submission if called from a form element */
    if (e && e.preventDefault) e.preventDefault()

    /* Step 1: Validate all fields */
    const nameError = validateName(name)
    const emailError = validateEmail(email)
    const passwordError = validatePassword(password)

    /* Step 2: If any errors, show them and stop */
    if (nameError || emailError || passwordError) {
      setErrors({ name: nameError, email: emailError, password: passwordError })
      return
    }

    /* Step 3: All valid — call the API */
    setIsSubmitting(true)
    setFormError(null)

    try {
      await onSubmit({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
      })
      /* On success: the parent component handles navigation */
    } catch (err) {
      /* Step 4: Show API error (e.g. "email already registered") */
      setFormError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  /* ── Google OAuth ───────────────────────────────────────────────*/
  // async function handleGoogleSignIn() {
  //   setIsGoogleLoading(true)
  //   try {
  //     await onGoogleSignIn()
  //   } catch (err) {
  //     setFormError(err.message || 'Google sign-in failed. Please try again.')
  //   } finally {
  //     setIsGoogleLoading(false)
  //   }
  // }

  return (
    /*
     * We use a <form> element so pressing Enter submits the form
     * (standard browser behaviour for accessibility).
     * onSubmit on the form catches both Enter key and button click.
     */
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">

      {/* ── Logo + Title ──────────────────────────────────────────
          Centered — this is an auth page, not a dashboard.
          The centered layout signals "this is a neutral, brand-level
          screen" rather than an in-app functional screen.
      ──────────────────────────────────────────────────────────── */}
      <div className="text-center">
        <LogoMark />
        <h1
          className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight leading-tight mb-1.5"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          Create your JumTrack Account
        </h1>
        <p className="text-sm text-gray-400 font-light">
          Start tracking Jumia prices in seconds.
        </p>
      </div>

      <form className="flex flex-col gap-4">

        {/* Full Name */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="fullname"
            className="text-[0.78rem] font-semibold text-gray-700 tracking-tight"
          >
            {label}
          </label>
          {/* The text input itself */}
          <input
            id="fullname"
            type="text"
            value={handleChange.value}
            onChange={(e) => onChange(handleChange)}
            placeholder={placeholder}
            className={`
            w-full bg-transparent outline-none
            px-4 py-3
            text-sm text-gray-800 font-medium
            placeholder:text-gray-400 placeholder:font-normal
            disabled:opacity-50 disabled:cursor-not-allowed
            ${rightElement ? 'pr-12' : ''}
          `}
          />
          {/* {rightElement && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                {rightElement}
              </div>
            )} */}
        </div>
        {/* </div> */}
        {/* <AuthInput
          id="signup-name"
          label="Full Name"
          type="text"
          value={name}
          onChange={handleNameChange}
          placeholder="Enter your full name"
          error={errors.name}
          disabled={isSubmitting || isGoogleLoading}
          autoComplete="name"
        /> */}

        {/* Email Address */}
        <AuthInput
          id="signup-email"
          label="Email Address"
          type="email"
          value={email}
          onChange={handleEmailChange}
          placeholder="Enter your email address"
          error={errors.email}
          disabled={isSubmitting || isGoogleLoading}
          autoComplete="email"
        />

        {/* Password — uses PasswordInput for the show/hide toggle */}
        <PasswordInput
          id="signup-password"
          label="Password"
          value={password}
          onChange={handlePasswordChange}
          placeholder="Enter your password"
          error={errors.password}
          disabled={isSubmitting || isGoogleLoading}
        />
      </form>

      {/* ── Sign Up Button ─────────────────────────────────────── */}
      <AuthButton
        label="Sign Up"
        loadingLabel="Creating account..."
        isLoading={isSubmitting}
        disabled={isGoogleLoading}
        type="submit"
      />

      {/* ── Divider ───────────────────────────────────────────────
          Separates the primary action from the OAuth option.
          My -my-1 collapses the gap slightly so divider+button
          feel grouped rather than floating apart.
      ──────────────────────────────────────────────────────────── */}
      {/* <AuthDivider /> */}

      {/* ── Google Button ─────────────────────────────────────── */}
      {/* <GoogleButton
        onClick={handleGoogleSignIn}
        isLoading={isGoogleLoading}
        disabled={isSubmitting}
      /> */}

      {/* ── Login link ────────────────────────────────────────────
          "Already have an account? Log in"
          The "Log in" text uses coral — it's a secondary link but
          needs to be clearly clickable, not invisible in gray.
      ──────────────────────────────────────────────────────────── */}
      <p className="text-center text-sm text-gray-500 font-light">
        Already have an account?{' '}
        <Link
          href={loginHref}
          className="
            font-semibold text-[#F05A28]
            hover:text-[#FF7A4D]
            transition-colors duration-150
            underline-offset-2 hover:underline
          "
        >
          Log in
        </Link>
      </p>

    </form>
  )
}
