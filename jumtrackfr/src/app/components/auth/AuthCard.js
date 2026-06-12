/**
 * AuthCard.js
 * Location: src/components/auth/AuthCard.js
 *
 * ─────────────────────────────────────────────────────────────────
 * WHAT THIS DOES
 * ─────────────────────────────────────────────────────────────────
 * The white rounded card that wraps the entire auth form.
 * Used by both the signup page and the login page.
 *
 * PROPS:
 *   children — the form content rendered inside the card
 *
 * DESIGN DECISIONS:
 *   max-w-md (448px) — wide enough to feel spacious on desktop,
 *   fills the screen comfortably on mobile with horizontal padding.
 *
 *   The card uses a very subtle shadow (not a heavy drop shadow)
 *   because the background is already a warm off-white — a heavy
 *   shadow would look too dramatic against a light background.
 *
 *   rounded-3xl (24px radius) — matches the modal cards (rounded-3xl)
 *   and the larger buttons (rounded-2xl) in this codebase.
 *   Consistent corner radius = consistent design language.
 *
 *   p-8 on desktop, p-6 on mobile — generous inner padding so the
 *   form fields breathe and don't feel cramped against the card edge.
 */

export default function AuthCard({ children }) {
  return (
    /*
     * w-full — fills its container width
     * max-w-md — caps at 448px on larger screens
     * mx-auto — centers horizontally on the page
     */
    <div className="
      w-full max-w-md mx-auto
      bg-white rounded-3xl
      shadow-[0_4px_32px_rgba(22,18,14,0.09),0_1px_4px_rgba(22,18,14,0.05)]
      p-6 sm:p-8
    ">
      {children}
    </div>
  )
}
