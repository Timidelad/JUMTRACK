'use client'
/**
 * src/app/admin/notifications/page.js
 * Stub — replace when you build the Notifications section.
 */
const FONT = { serif: "'Instrument Serif', serif", sans: "'Geologica', sans-serif" }
const COLOR = { textDark: '#16120E', textLight: '#9E9388' }
const BRAND = { coral: '#F05A28' }

export default function AdminNotificationsPage() {
  return (
    <div className="px-6 sm:px-8 py-8" style={{ fontFamily: FONT.sans }}>
      <div className="flex items-center gap-2 mb-2">
        <span className="w-5 h-0.5 rounded-full" style={{ background: BRAND.coral }} />
        <p className="text-[0.65rem] font-bold tracking-[0.18em] uppercase" style={{ color: BRAND.coral }}>Admin</p>
      </div>
      <h1 className="text-3xl font-extrabold mb-2" style={{ color: COLOR.textDark, fontFamily: FONT.serif }}>
        Notifications
      </h1>
      <p className="text-sm" style={{ color: COLOR.textLight }}>
        Notification management will be built here.
      </p>
    </div>
  )
}
