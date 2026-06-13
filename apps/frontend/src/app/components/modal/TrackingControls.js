'use client'

/**
 * TrackingControls.js
 * Location: src/components/modal/TrackingControls.js
 *
 * ─────────────────────────────────────────────────────────────────
 * WHAT THIS DOES
 * ─────────────────────────────────────────────────────────────────
 * The "TRACKING CONTROLS" section of the modal containing:
 *
 *   1. Pause Tracking toggle
 *      - A toggle switch (on/off)
 *      - Title + description explaining what pausing does
 *
 *   2. Update Frequency dropdown
 *      - A select element with preset interval options
 *      - Title + description explaining the setting
 *
 * PROPS:
 *   isPaused      — boolean, current pause state
 *   onPauseToggle — function() called when toggle is clicked
 *   frequency     — string, current frequency value e.g. "30"
 *   onFrequencyChange — function(value) called when dropdown changes
 *
 * DESIGN DECISIONS:
 *   Each control row uses the same card style (bg-gray-50, rounded-xl)
 *   as the stat boxes above — creates a consistent "settings panel" feel.
 *
 *   The toggle switch is custom-built with Tailwind (no external library)
 *   so it matches the project's coral brand color perfectly.
 *
 *   The section label "TRACKING CONTROLS" uses the same eyebrow style
 *   as all other section labels in this codebase.
 */

/* ── Pause Icon ─────────────────────────────────────────────────── */
function PauseIcon() {
  return (
    <svg
      width="15" height="15" viewBox="0 0 24 24"
      fill="currentColor"
    >
      <rect x="6" y="4" width="4" height="16" rx="1" />
      <rect x="14" y="4" width="4" height="16" rx="1" />
    </svg>
  )
}

/* ── Clock/Frequency Icon ───────────────────────────────────────── */
function FrequencyIcon() {
  return (
    <svg
      width="15" height="15" viewBox="0 0 24 24"
      fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}

/* ── Toggle Switch ──────────────────────────────────────────────────
   A custom sliding toggle switch built with Tailwind.
   The outer div is the track; the inner div is the thumb.

   When isOn=true:
     - Track background: coral (#F05A28)
     - Thumb position: translate-x-5 (slides right)

   When isOn=false:
     - Track background: gray
     - Thumb position: translate-x-0.5 (sits left)
─────────────────────────────────────────────────────────────────── */
function ToggleSwitch({ isOn, onToggle }) {
  return (
    <button
      onClick={onToggle}
      role="switch"
      aria-checked={isOn}
      className={`
        relative shrink-0
        w-11 h-6 rounded-full
        transition-colors duration-200 ease-in-out
        focus:outline-none focus:ring-2 focus:ring-[#F05A28]/30
        ${isOn ? 'bg-[#F05A28]' : 'bg-gray-200'}
      `}
    >
      {/* Thumb — the white circle that slides left/right */}
      <span className={`
        absolute top-0.5
        w-5 h-5 rounded-full bg-white
        shadow-sm
        transition-transform duration-200 ease-in-out
        ${isOn ? 'translate-x-5' : 'translate-x-0.5'}
      `} />
    </button>
  )
}

/* ── Control Row ────────────────────────────────────────────────────
   A single control item: icon + text on the left, control on the right.

   Props:
     icon        — icon element
     title       — control name
     description — short explanation text
     control     — the interactive element (toggle or dropdown)
─────────────────────────────────────────────────────────────────── */
function ControlRow({ icon, title, description, control }) {
  return (
    /*
     * White card with light gray background.
     * flex row: icon+text on the left, the control on the right.
     * items-center keeps everything vertically aligned.
     */
    <div className="
      flex items-center gap-4
      bg-gray-50 border border-gray-100
      rounded-xl px-4 py-3.5
    ">
      {/* Icon in a dark circle — matches the design reference */}
      <div className="
        shrink-0
        w-9 h-9 rounded-full
        bg-gray-800 text-white
        flex items-center justify-center
      ">
        {icon}
      </div>

      {/* Title + description — grows to fill available space */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-gray-800 leading-tight">
          {title}
        </p>
        <p className="text-xs text-gray-400 font-light mt-0.5 leading-snug">
          {description}
        </p>
      </div>

      {/* The interactive control (toggle or select) on the far right */}
      <div className="shrink-0">
        {control}
      </div>
    </div>
  )
}

/* ── Frequency Dropdown ─────────────────────────────────────────────
   A styled native <select> element.
   We use a wrapper div to add the custom chevron arrow icon.

   Why native select?
   Simpler, accessible, works on all devices including mobile.
   Styled to match the modal's design system.
─────────────────────────────────────────────────────────────────── */
function FrequencySelect({ value, onChange }) {
  return (
    <div className="relative">
      {/* The actual select element — appearance-none hides the default arrow */}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="
          appearance-none
          pl-3 pr-8 py-2
          text-sm font-semibold text-gray-700
          bg-white border border-gray-200
          rounded-xl
          cursor-pointer
          focus:outline-none focus:ring-2 focus:ring-[#F05A28]/30 focus:border-[#F05A28]/40
          transition-colors duration-150
        "
      >
        <option value="15">Every 15 mins</option>
        <option value="30">Every 30 mins</option>
        <option value="60">Every 1 hour</option>
        <option value="360">Every 6 hours</option>
        <option value="720">Every 12 hours</option>
        <option value="1440">Every 24 hours</option>
      </select>

      {/* Custom chevron icon layered on top of the select */}
      <div className="
        absolute right-2.5 top-1/2 -translate-y-1/2
        pointer-events-none text-gray-400
      ">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>
    </div>
  )
}

/* ── Main Component ─────────────────────────────────────────────── */
export default function TrackingControls({
  isPaused,
  onPauseToggle,
  frequency,
  onFrequencyChange,
}) {
  return (
    <div>
      {/* Section eyebrow label — matches the design reference */}
      <p className="
        text-[0.65rem] font-bold tracking-[0.14em] uppercase
        text-gray-500 mb-3
      ">
        Tracking Controls
      </p>

      {/* Control rows stacked vertically */}
      <div className="flex flex-col gap-3">

        {/* 1. Pause Tracking */}
        <ControlRow
          icon={<PauseIcon />}
          title="Pause Tracking"
          description="Temporarily stop price updates without deleting history."
          control={
            <ToggleSwitch
              isOn={isPaused}
              onToggle={onPauseToggle}
            />
          }
        />

        {/* 2. Update Frequency */}
        <ControlRow
          icon={<FrequencyIcon />}
          title="Update Frequency"
          description="How often should we check Jumia?"
          control={
            <FrequencySelect
              value={frequency}
              onChange={onFrequencyChange}
            />
          }
        />

      </div>
    </div>
  )
}
