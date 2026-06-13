'use client'

/**
 * ProductCardMenu.js
 *
 * The "⋮" three-dot button that opens a small dropdown menu on each product card.
 * Gives the user quick actions: view details, pause/resume, remove product.
 *
 * Props:
 *   productId  — used to identify which product to act on
 *   isPaused   — boolean, determines whether to show "Pause" or "Resume" option
 *   onPause    — callback when user clicks pause/resume
 *   onRemove   — callback when user clicks remove
 *
 * Layout decision:
 *   The menu is positioned absolute relative to the button,
 *   appearing below-left so it doesn't clip off the right edge of the card.
 */

import { useState, useRef, useEffect } from 'react'

export default function ProductCardMenu({ productId, isPaused, onPause, onRemove }) {

  /* Track whether the dropdown is open */
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef(null)

  /* ── Close the dropdown if user clicks outside it ───────────────
     We attach a mousedown listener to the document and check
     if the click was outside our menu ref.
  ─────────────────────────────────────────────────────────────── */
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  function handlePause() {
    setIsOpen(false)
    onPause(productId)
  }

  function handleRemove() {
    setIsOpen(false)
    onRemove(productId)
  }

  return (
    /* Wrapper needs position:relative so the dropdown anchors to it */
    <div className="relative" ref={menuRef}>

      {/* Three-dot trigger button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="More options"
        className="
          w-8 h-8 rounded-full flex items-center justify-center
          text-gray-400 hover:text-gray-600
          hover:bg-gray-100
          transition-colors duration-150
        "
      >
        {/* Three vertical dots using unicode */}
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="5"  r="1.5" />
          <circle cx="12" cy="12" r="1.5" />
          <circle cx="12" cy="19" r="1.5" />
        </svg>
      </button>

      {/* ── Dropdown menu ──────────────────────────────────────────
          Only renders when isOpen is true.
          Positioned to the left so it doesn't overflow the card.
      ──────────────────────────────────────────────────────────── */}
      {isOpen && (
        <div className="
          absolute right-0 top-9 z-50
          w-44 bg-white
          rounded-xl border border-gray-100
          shadow-[0_8px_30px_rgba(0,0,0,0.10)]
          overflow-hidden
          animate-fade-up
        ">

          {/* View Details option */}
          <button
            onClick={() => setIsOpen(false)}
            className="
              w-full flex items-center gap-2.5 px-4 py-2.5
              text-sm font-medium text-gray-700
              hover:bg-gray-50 transition-colors
            "
          >
            {/* Eye icon */}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
              <circle cx="12" cy="12" r="3"/>
            </svg>
            View Details
          </button>

          {/* Pause / Resume option — label changes based on current state */}
          <button
            onClick={handlePause}
            className="
              w-full flex items-center gap-2.5 px-4 py-2.5
              text-sm font-medium text-gray-700
              hover:bg-gray-50 transition-colors
            "
          >
            {/* Pause icon when active, Play icon when paused */}
            {isPaused ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="5 3 19 12 5 21 5 3"/>
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="6" y="4" width="4" height="16"/>
                <rect x="14" y="4" width="4" height="16"/>
              </svg>
            )}
            {isPaused ? 'Resume Tracking' : 'Pause Tracking'}
          </button>

          {/* Divider line before destructive action */}
          <div className="h-px bg-gray-100 mx-2" />

          {/* Remove option — red because it's destructive */}
          <button
            onClick={handleRemove}
            className="
              w-full flex items-center gap-2.5 px-4 py-2.5
              text-sm font-medium text-red-500
              hover:bg-red-50 transition-colors
            "
          >
            {/* Trash icon */}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
              <path d="M10 11v6M14 11v6"/>
              <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
            </svg>
            Remove Product
          </button>
        </div>
      )}
    </div>
  )
}
