/**
 * ModalOverlay.js
 * Location: src/components/modal/ModalOverlay.js
 *
 * ─────────────────────────────────────────────────────────────────
 * WHAT THIS DOES
 * ─────────────────────────────────────────────────────────────────
 * Renders the dark blurred background that appears behind the modal.
 * Clicking this overlay closes the modal (same as clicking X).
 *
 * This is a separate component so the overlay logic is isolated —
 * easy to restyle (change opacity, blur amount) in one place.
 *
 * PROPS:
 *   onClose — function called when user clicks the backdrop
 *
 * DESIGN DECISION:
 *   bg-black/50 gives a 50% opaque black — dark enough to focus
 *   attention on the modal but not so dark it feels alarming.
 *   backdrop-blur-sm adds a subtle frosted glass effect behind the
 *   modal, matching the topbar style used across this codebase.
 *
 *   The overlay sits at z-50. The modal panel inside must be z-50
 *   or higher to render on top of this.
 */

export default function ModalOverlay({ onClose }) {
  return (
    /*
     * fixed inset-0 — covers the ENTIRE viewport
     * z-50         — sits above all page content
     * flex items-center justify-center — centers the modal inside it
     *
     * We attach onClick to the overlay div itself.
     * The modal panel inside stops click propagation so clicks
     * on the modal don't bubble up and accidentally close it.
     */
    <div
      onClick={onClose}
      className="
        fixed inset-0 z-50
        flex items-center justify-center
        bg-black/50 backdrop-blur-sm
        px-4 py-6
        animate-fade-in
      "
      aria-modal="true"
      role="dialog"
    >
      {/* Children (the modal panel) render here via the parent */}
      {/* This div is just the backdrop — the panel is passed as a child
          by the parent ProductModal component */}
    </div>
  )
}
