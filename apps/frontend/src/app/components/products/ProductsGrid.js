/**
 * ProductsGrid.js  — UPDATED VERSION
 * Location: src/components/products/ProductsGrid.js
 *
 * ─────────────────────────────────────────────────────────────────
 * WHAT CHANGED FROM THE PREVIOUS VERSION
 * ─────────────────────────────────────────────────────────────────
 * ONE change: onViewDetails prop added and passed to each ProductCard.
 *
 * The page passes onViewDetails to this grid,
 * and this grid passes it down to each ProductCard.
 * This is called "prop drilling" — keeping data flowing downward.
 *
 * Everything else is identical to the previous version.
 */

import ProductCard from './ProductCard'
import EmptyState from './EmptyState'

export default function ProductsGrid({
  products,
  allProducts,
  searchQuery,
  onPause,
  onRemove,
  onViewDetails,   /* NEW — passed down to each card */
  onAddProduct,
}) {

  const isSearching = searchQuery.trim().length > 0
  const isEmpty = products.length === 0

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

      {isEmpty ? (
        <EmptyState
          isSearching={isSearching}
          searchQuery={searchQuery}
          onAddProduct={onAddProduct}
        />
      ) : (
        products.map((product) => (
          <ProductCard
            key={product._id}
            product={product}
            onPause={onPause}
            onRemove={onRemove}
            onViewDetails={onViewDetails}   /* NEW — wires the button to the modal */
          />
        ))
      )}
    </div>
  )
}
