/**
 * src/app/admin/page.js
 *
 * This file exists purely to redirect /admin → /admin/dashboard.
 * When someone navigates to /admin, Next.js immediately sends them
 * to the dashboard without showing a blank page.
 *
 * This is a server component (no 'use client') so the redirect
 * happens server-side — no flash, instant navigation.
 */

import { redirect } from 'next/navigation'

export default function AdminRootPage() {
  redirect('/admin/dashboard')
}
