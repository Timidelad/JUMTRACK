'use client'

/**
 * ProductCard.js  — UPDATED VERSION
 * Location: src/components/products/ProductCard.js
 *
 * ─────────────────────────────────────────────────────────────────
 * WHAT CHANGED FROM THE PREVIOUS VERSION
 * ─────────────────────────────────────────────────────────────────
 * ONE change only — the "View Details" button now calls onViewDetails.
 *
 * Before:  the button did nothing (no onClick)
 * After:   onClick={() => onViewDetails(product)
 *
 * The onViewDetails function is passed in as a prop from ProductsGrid,
 * which gets it from the page. When clicked, it sets the selected
 * product in the page's state and opens the modal.
 *
 * Everything else in this file is IDENTICAL to the previous version.
 *
 * ─────────────────────────────────────────────────────────────────
 * PROPS
 * ─────────────────────────────────────────────────────────────────
 *   product        — the product data object
 *   onPause        — function(productId) for pause/resume
 *   onRemove       — function(productId) for removing the product
 *   onViewDetails  — function(product) — NEW — opens the modal
 */

import ProductStatusBadge from './ProductStatusBadge'
import PriceChangePill from './PriceChangePill'
import ProductCardMenu from './ProductCardMenu'

/* Naira formatter — same helper as before */
export function formatNaira(amount) {
  return '₦' + amount.toLocaleString('en-NG')
}

export default function ProductCard({ product, onPause, onRemove, onViewDetails }) {

  const isPaused = product.active === 'paused'

  return (
    <div className="
      bg-white rounded-2xl border border-gray-100
      shadow-[0_2px_16px_rgba(22,18,14,0.07)]
      hover:shadow-[0_8px_32px_rgba(22,18,14,0.11)]
      hover:-translate-y-1
      transition-all duration-300
      overflow-hidden
      flex flex-col
    ">

      {/* Product Image */}
      <div className="relative h-48 overflow-hidden bg-gray-50">
        <img
          src={product.productId.productImageURL}
          alt={product.productId.productName}
          className={`
            w-full h-full object-cover
            transition-transform duration-500
            ${isPaused ? 'opacity-60' : 'opacity-100'}
          `}
        />
        {isPaused && (
          <div className="
            absolute top-3 right-3
            bg-amber-500 text-white
            text-[0.65rem] font-bold uppercase tracking-wider
            px-2.5 py-1 rounded-full
          ">
            Paused
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-4">

        <h3
          className="font-bold text-gray-900 leading-snug mb-1.5 line-clamp-2 text-[0.95rem]"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          {product.productId.productName}
        </h3>

        {/* <div className="mb-3">
          <ProductStatusBadge status={product.active} />
        </div> */}
        {product.active === true ? (
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-[50%] bg-[#62df90]"></div>
            <span className="text-[12px] text-[#A9A9A9]">Tracking Active</span>
          </div>
        ) : (
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-[50%] bg-amber-500"></div>
            <span className="text-[12px] text-[#A9A9A9]">Tracking Paused</span>
          </div>
        )}

        <div className="flex items-baseline gap-2.5 mb-2">
          <span className="text-xl font-extrabold text-[#F05A28] tracking-tight">
            {formatNaira(product.productId.currentPrice)}
          </span>
          <span className="text-sm text-gray-400 font-medium line-through">
            {formatNaira(product.productId.oldPrice)}
          </span>
        </div>

        <div className="mb-4">
          <div className="inline-flex bg-[#27553D] text-[14px] text-[#62df90] py-1  px-2 rounded-2xl">{product.productId.discountPercentage} off</div>
        </div>

        <div className="flex-1" />

        {/* Footer buttons */}
        <div className="flex items-center gap-2">

          {/* * ── VIEW DETAILS BUTTON — KEY CHANGE ─────────────────
             * onClick now calls onViewDetails with the full product object.
             * The page then sets selectedProduct = product and opens the modal. */}

          <button
            onClick={() => onViewDetails(product)}
            className="
                flex-1 flex items-center justify-center gap-2
                py-2.5 px-4 rounded-xl
                bg-[#F05A28]/10 hover:bg-[#F05A28]/20
                text-[#F05A28] text-sm font-semibold
                transition-colors duration-150
              "
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            View Details
          </button>

          {/* Three-dot menu */}
          {/* <ProductCardMenu
            productId={product.id}
            isPaused={isPaused}
            onPause={onPause}
            onRemove={onRemove}
          /> */}
        </div>
      </div>
    </div>
  )
}
