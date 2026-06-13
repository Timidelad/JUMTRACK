'use client'

/**
 * ProductModal.js
 * Location: src/components/modal/ProductModal.js
 *
 * ─────────────────────────────────────────────────────────────────
 * WHAT THIS DOES
 * ─────────────────────────────────────────────────────────────────
 * This is the main modal component. It assembles all the smaller
 * sub-components into the full popup UI.
 *
 * Think of this as the "controller" for the modal —
 * it owns the modal's own local state (pause toggle, frequency)
 * and passes down the right props to each section.
 *
 * ─────────────────────────────────────────────────────────────────
 * PROPS
 * ─────────────────────────────────────────────────────────────────
 *   isOpen    — boolean, whether to show the modal
 *   onClose   — function, called to hide the modal
 *   product   — object with all product data (see shape below)
 *   onStopTracking — function(productId), called when user stops tracking
 *
 * PRODUCT OBJECT SHAPE (matches your existing backend data):
 *   {
 *     id:            string | number
 *     name:          string           — e.g. "Sony PlayStation 5 Console"
 *     image:         string           — image URL
 *     category:      string           — e.g. "Electronics"
 *     status:        string           — "active" | "paused" | "price_up" | "no_change"
 *     currentPrice:  number           — e.g. 450000
 *     originalPrice: number           — e.g. 600000
 *     discountPct:   number           — e.g. -25 (negative = cheaper, good)
 *     soldBy:        string           — seller name (optional)
 *     lastChecked:   string           — e.g. "15m ago"
 *     interval:      string           — e.g. "30 mins"
 *     jumiaUrl:      string           — full URL on Jumia
 *   }
 *
 * ─────────────────────────────────────────────────────────────────
 * HOW THE MODAL CLOSES
 * ─────────────────────────────────────────────────────────────────
 * Three ways to close:
 *   1. Click the × button in the header
 *   2. Click the dark overlay behind the modal
 *   3. Press the Escape key (handled by useEffect below)
 *
 * ─────────────────────────────────────────────────────────────────
 * LAYOUT STRUCTURE
 * ─────────────────────────────────────────────────────────────────
 *
 *  [Overlay — dark blurred backdrop fills the screen]
 *    [Modal panel — white card, centered]
 *      [ModalHeader  — title + close button]
 *      [ProductInfoSection — image, badges, prices]
 *      [TrackingStats — last checked + interval boxes]
 *      [TrackingControls — pause toggle + frequency dropdown]
 *      [ModalFooter — View on Jumia + Stop Tracking buttons]
 */

import { useState, useEffect } from 'react'
import ModalHeader from './ModalHeader'
import ProductInfoSection from './ProductInfoSection'
import TrackingStats from './TrackingStats'
import TrackingControls from './TrackingControls'
import ModalFooter from './ModalFooter'
import Toggle from '../Toggle.js'
import axios from "@/lib/axios";
import toast from "react-hot-toast";

function ExternalLinkIcon() {
  return (
    <svg
      width="14" height="14" viewBox="0 0 24 24"
      fill="none" stroke="currentColor"
      strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
    >
      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  )
}

/* ── Trash Icon ─────────────────────────────────────────────────── */
function TrashIcon() {
  return (
    <svg
      width="14" height="14" viewBox="0 0 24 24"
      fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    >
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
      <path d="M10 11v6M14 11v6" />
      <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" />
    </svg>
  )
}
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

export default function ProductModal({ isOpen, onClose, product, onPause, onIntervalUpdate }) {
  const [loading, setLoading] = useState(false);
  const [dropDownValue, setDropDownValue] = useState(product?.interval);
  const [dropDownIsActive, setDropDownIsActive] = useState(false);
  const token = typeof window !== 'undefined' ? localStorage.getItem("token") : null;

  useEffect(() => {
    if (product?.interval) {
      setDropDownValue(product.interval);
    }
  }, [product]);
  const handleToggleChange = async (value) => {
    setLoading(true)
    try {
      const response = await axios.put("/tracking", {
        trackingId: product._id,
        status: value
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.status === 200) {
        toast.success(value ? "Tracking Resumed" : "Tracking Paused")
        onPause(product._id, value)
      } else {
        toast.error(value ? "Unable to resume tracking" : "Unable to pause tracking")
      }
    } catch (error) {
      console.log(error)
      toast.error(value ? "Unable to resume tracking" : "Unable to pause tracking")
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (e) => {
    try {
      const response = await axios.delete("/tracking/delete", {
        data: {
          trackingId: product._id,
          productId: product.productId._id
        },
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.status === 200) {
        toast.success("Tracking Deleted")
        window.location.reload();
      }
    } catch (error) {
      console.log(error)
      const status = error.response.status;
      if (status === 400) {
        toast.error("Unable to delete tracking")
      } else {
        toast.error("Unable to delete tracking")
      }
    }
  }

  // handle dropdown change
  const handleDropDownChange = (e) => {
    const value = e.target.value;
    setDropDownValue(value)
    updateInterval(Number(value))
  }

  const updateInterval = async (number) => {
    setDropDownIsActive(true)
    // console.log(`selected interval is ${number}`)
    try {
      const response = await axios.put('/interval', {
        trackingId: product._id,
        interval: number
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.status === 200) {
        toast.success("Interval Updated")
        if (onIntervalUpdate) {
          onIntervalUpdate(product._id, number)
        }
        setDropDownIsActive(false)
      }
    } catch (error) {
      console.log(error)
      const status = error.response.status;
      if (status === 400) {
        toast.error("Unable to set interval")
        setDropDownIsActive(false)
      } else {
        toast.error("unable to set dropdown")
        setDropDownIsActive(false)
      }
    }
  }

  useEffect(() => {
    if (!isOpen) return

    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  /* ── Prevent body scroll when modal is open ─────────────────────
     Without this, the background page scrolls while the modal is open.
  ─────────────────────────────────────────────────────────────────*/
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    /* Cleanup when component unmounts */
    return () => { document.body.style.overflow = '' }
  }, [isOpen])


  function handleStopTracking() {
    onStopTracking(product.id)
    onClose()
    /* onStopTracking is defined in the parent (your products page)
       and handles removing the product from the list + API call */
  }

  /* ── Don't render anything if the modal is closed ───────────────
     This is more efficient than always rendering and just hiding it.
  ─────────────────────────────────────────────────────────────────*/
  if (!isOpen || !product) return null

  return (
    /*
     * ── OVERLAY ─────────────────────────────────────────────────
     * Covers the entire screen. Clicking it closes the modal.
     * fixed inset-0 = covers viewport regardless of scroll position.
     * z-50 = sits above everything else on the page.
     */
    <div
      className="
        fixed inset-0 z-50
        flex items-center justify-center
        bg-black/50 backdrop-blur-sm
        px-4 py-6
      "
      onClick={onClose}
    >
      {/*
        * ── MODAL PANEL ──────────────────────────────────────────
        * The white card that holds all the content.
        *
        * e.stopPropagation() — VERY IMPORTANT.
        * Without this, clicking anywhere inside the modal would
        * bubble up to the overlay div and close the modal.
        *
        * w-full max-w-lg — responsive width:
        *   On mobile: fills width (minus px-4 padding from overlay)
        *   On desktop: capped at 512px (max-w-lg)
        *
        * max-h-[90vh] overflow-y-auto — if content is very tall on
        * a small phone, the modal scrolls internally rather than
        * overflowing off screen.
        *
        * animate-slide-up — subtle entrance animation (defined in globals.css)
        */}
      <div
        className="
          w-full max-w-lg
          bg-white rounded-3xl
          shadow-[0_24px_80px_rgba(0,0,0,0.18)]
          max-h-[90vh] overflow-y-auto
          p-5 sm:p-6
          flex flex-col gap-5
        "
        onClick={(e) => e.stopPropagation()}
      >

        {/* 1. Header — product name + close button */}
        <ModalHeader
          productName={product.productId.productName}
          onClose={onClose}
        />

        {/* 2. Product info — image, badges, price, sold by */}
        <ProductInfoSection
          image={product.productId.productImageURL}
          product={product}
          status={product.active}
          currentPrice={product.productId.currentPrice}
          originalPrice={product.productId.oldPrice}
          discountPct={product.productId.discountPercentage}
        />

        {/* 3. Tracking stats — last checked + interval */}
        <TrackingStats
          lastCheckedAt={product.lastCheckedAt}
          interval={`${product.interval} mins`}
        />

        {/* 4. Tracking controls — pause toggle + frequency dropdown */}
        <div>
          <p className="text-[0.65rem] font-bold tracking-[0.14em] uppercase text-gray-500 mb-3">
            Tracking Controls</p>
          <div className="flex flex-col gap-3">
            {/* pause tracking */}
            <div className="flex items-center gap-4 bg-gray-50 border border-gray-100 rounded-xl px-4 py-3.5">
              <div className="shrink-0 w-9 h-9 rounded-full bg-gray-800 text-white flex items-center justify-center">
                <PauseIcon />
              </div>
              {/* Title + description — grows to fill available space */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-800 leading-tight">
                  Pause Tracking
                </p>
                <p className="text-xs text-gray-400 font-light mt-0.5 leading-snug">
                  Temporarily stop price updates without deleting history.
                </p>
              </div>
              <div className="shrink-0">
                <Toggle
                  defaultOn={product.active}
                  onChange={handleToggleChange}
                  isLoading={loading}
                />
              </div>
            </div>
            {/* interval */}
            <div className="flex items-center gap-4 bg-gray-50 border border-gray-100 rounded-xl px-4 py-3.5">
              <div className="shrink-0 w-9 h-9 rounded-full bg-gray-800 text-white flex items-center justify-center">
                <FrequencyIcon />
              </div>
              {/* Title + description — grows to fill available space */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-800 leading-tight">
                  Update Frequency
                </p>
                <p className="text-xs text-gray-400 font-light mt-0.5 leading-snug">
                  How often should we check Jumia?
                </p>
              </div>
              <div className="shrink-0">
                <select
                  value={dropDownValue}
                  onChange={handleDropDownChange}
                  className="border p-2 rounded"
                  disabled={dropDownIsActive}
                >
                  <option value="5">5</option>
                  <option value="10">10</option>
                  <option value="15">15</option>
                  <option value="20">20</option>
                  <option value="25">25</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* footer action */}
        <div className="pt-4 border-t border-gray-100">
          <div className="flex items-center gap-3">
            <a
              href={product.productURL}
              target="_blank"
              rel="noopener noreferrer"
              className="
            flex-1 flex items-center justify-center gap-2
            py-3 px-5 rounded-2xl
            bg-[#F05A28] hover:bg-[#f85822]
            text-white text-sm font-bold
            shadow-[0_4px_14px_rgba(30,58,95,0.30)]
            hover:shadow-[0_6px_20px_rgba(30,58,95,0.40)]
            hover:-translate-y-0.5
            transition-all duration-200
            no-underline
          "
            >
              <ExternalLinkIcon />
              View on Jumia
            </a>
            {/* delete button */}
            <button
              onClick={handleDelete}
              className="
            flex items-center justify-center gap-2
            py-3 px-4 rounded-2xl
            bg-white border border-red-200
            text-red-500 hover:text-red-600
            text-sm font-bold
            hover:bg-red-50 hover:border-red-300
            transition-all duration-150
            whitespace-nowrap
          "
            >
              <TrashIcon />
              Stop Tracking
            </button>
          </div>
        </div>
        {/* <TrackingControls
          isPaused={isPaused}
          onPauseToggle={handlePauseToggle}
          frequency={frequency}
          onFrequencyChange={handleFrequencyChange}
        /> */}

        {/* 5. Footer — action buttons */}
        {/* <ModalFooter
          jumiaUrl={product.jumiaUrl}
          onStopTracking={handleStopTracking}
        /> */}

      </div>
    </div>
  )
}
