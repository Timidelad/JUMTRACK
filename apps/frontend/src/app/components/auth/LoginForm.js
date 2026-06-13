'use client'

/**
 * LoginForm.js
 * Location: src/components/auth/LoginForm.js
 *
 * ─────────────────────────────────────────────────────────────────
 * WHAT THIS DOES
 * ─────────────────────────────────────────────────────────────────
 * The login form — reuses every auth component already built:
 *   AuthInput, PasswordInput, AuthButton, AuthDivider, GoogleButton.
 *
 * Contains:
 *   - Logo + title
 *   - Email input
 *   - Password input (with show/hide)
 *   - "Forgot password?" link (inline next to the Password label)
 *   - Log In button
 *   - "or continue with" divider
 *   - Google button
 *   - "Don't have an account? Sign up" link
 *
 * PROPS:
 *   onSubmit       — async function({ email, password })
 *   onGoogleSignIn — function()
 *   signupHref     — string, URL for the signup page, default "/signup"
 *   forgotHref     — string, URL for forgot-password page, default "/forgot-password"
 *
 * DESIGN DECISION:
 *   "Forgot password?" is placed as a small link inside the Password
 *   label row (right-aligned). This is the standard, expected position
 *   users look for it — putting it elsewhere causes confusion.
 */

import { useState } from 'react'
import Link from 'next/link'
import AuthInput from './AuthInput'
import PasswordInput from './PasswordInput'
import AuthButton from './AuthButton'
import AuthDivider from './AuthDivider'
import GoogleButton from './GoogleButton'

function validateEmail(value) {
  if (!value.trim()) return 'Email address is required.'
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(value.trim())) return 'Please enter a valid email address.'
  return null
}

function validatePassword(value) {
  if (!value) return 'Password is required.'
  return null
}

function LogoMark() {
  return (
    <div className="flex items-center justify-center gap-2.5 mb-6">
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

export default function LoginForm({
  onSubmit,
  onGoogleSignIn,
  signupHref = '/signup',
  forgotHref = '/forgot-password',
}) {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({ email: null, password: null })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isGoogleLoading, setIsGoogleLoading] = useState(false)
  const [formError, setFormError] = useState(null)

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

  async function handleSubmit(e) {
    if (e && e.preventDefault) e.preventDefault()

    const emailError = validateEmail(email)
    const passwordError = validatePassword(password)

    if (emailError || passwordError) {
      setErrors({ email: emailError, password: passwordError })
      return
    }

    setIsSubmitting(true)
    setFormError(null)

    try {
      await onSubmit({ email: email.trim().toLowerCase(), password })
    } catch (err) {
      setFormError(err.message || 'Invalid email or password.')
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleGoogleSignIn() {
    setIsGoogleLoading(true)
    try {
      await onGoogleSignIn()
    } catch (err) {
      setFormError(err.message || 'Google sign-in failed.')
    } finally {
      setIsGoogleLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">

      {/* Logo + title */}
      <div className="text-center">
        <LogoMark />
        <h1
          className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight leading-tight mb-1.5"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          Welcome back
        </h1>
        <p className="text-sm text-gray-400 font-light">
          Sign in to your JumTrack account.
        </p>
      </div>

      {/* Form-level error */}
      {formError && (
        <div className="flex items-start gap-2.5 px-4 py-3 bg-red-50 border border-red-200 rounded-xl">
          <svg className="shrink-0 mt-0.5" width="14" height="14" viewBox="0 0 24 24"
            fill="none" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <p className="text-xs font-medium text-red-600 leading-snug">{formError}</p>
        </div>
      )}

      <div className="flex flex-col gap-4">

        {/* Email */}
        <AuthInput
          id="login-email"
          label="Email Address"
          type="email"
          value={email}
          onChange={handleEmailChange}
          placeholder="Enter your email address"
          error={errors.email}
          disabled={isSubmitting || isGoogleLoading}
          autoComplete="email"
        />

        {/* Password — with "Forgot password?" link in the label row */}
        <div className="flex flex-col gap-1.5">
          {/* Label row: "Password" on left, "Forgot password?" on right */}
          <div className="flex items-center justify-between">
            <label
              htmlFor="login-password"
              className="text-[0.78rem] font-semibold text-gray-700 tracking-tight"
            >
              Password
            </label>
            <Link
              href={forgotHref}
              className="text-[0.72rem] font-semibold text-[#F05A28] hover:text-[#FF7A4D] transition-colors duration-150"
            >
              Forgot password?
            </Link>
          </div>

          {/*
           * PasswordInput normally renders its own label.
           * Here we pass an empty string label and hide it
           * because we've already rendered the label above
           * (so we can add the "Forgot password?" link beside it).
           * We render just the input part by passing label="" and
           * using a wrapper div that only shows the input + error.
           */}
          <PasswordInput
            id="login-password"
            label=""
            value={password}
            onChange={handlePasswordChange}
            placeholder="Enter your password"
            error={errors.password}
            disabled={isSubmitting || isGoogleLoading}
          />
        </div>
      </div>

      {/* Log In button */}
      <AuthButton
        label="Log In"
        loadingLabel="Signing in..."
        isLoading={isSubmitting}
        disabled={isGoogleLoading}
        type="submit"
      />

      <AuthDivider />

      <GoogleButton
        onClick={handleGoogleSignIn}
        isLoading={isGoogleLoading}
        disabled={isSubmitting}
      />

      {/* Sign up link */}
      <p className="text-center text-sm text-gray-500 font-light">
        Don&apos;t have an account?{' '}
        <Link
          href={signupHref}
          className="font-semibold text-[#F05A28] hover:text-[#FF7A4D] transition-colors duration-150 underline-offset-2 hover:underline"
        >
          Sign up
        </Link>
      </p>
    </form>
  )
}
