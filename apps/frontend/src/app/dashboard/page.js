'use client'

/**
 * page.js — UPDATED to include AddProductModal
 * Location: src/app/products/page.js
 *
 * ─────────────────────────────────────────────────────────────────
 * WHAT CHANGED FROM THE PREVIOUS VERSION
 * ─────────────────────────────────────────────────────────────────
 * Added three things:
 *
 *   1. Import AddProductModal at the top
 *   2. One new state: isAddModalOpen
 *   3. handleAddProduct now opens the modal instead of alert()
 *   4. handleTrackProduct — your API call goes here
 *   5. <AddProductModal /> rendered at the bottom of the page
 *
 * Everything else (sidebar, search, grid, ProductModal) is unchanged.
 *
 * ─────────────────────────────────────────────────────────────────
 * HOW IT WORKS
 * ─────────────────────────────────────────────────────────────────
 * The floating + button (FAB) and the EmptyState button both call
 * handleAddProduct() which sets isAddModalOpen = true.
 *
 * The modal's onSubmit prop points to handleTrackProduct(url).
 * This is where you make your real API call.
 * If the call succeeds → the modal shows a success state and closes.
 * If the call fails → the modal shows the API error message.
 */

import { useEffect, useState } from 'react'
import Sidebar from '../components/layout/Sidebar'
import ProductsTopbar from '../components/layout/ProductsTopbar'
import ProductSearchBar from '../components/products/ProductSearchBar'
import ProductsGrid from '../components/products/ProductsGrid'
import ProductModal from '../components/modal/ProductModal'
import AddProductModal from '../modal/addProductModal'   /* NEW */
import axios from "@/lib/axios";
import { BounceLoader } from "react-spinners";

const MOCK_PRODUCTS = [
    {
        id: 1,
        name: "Adidas Ultraboost 22 Running Shoe",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
        status: "active",
        category: "Footwear",
        currentPrice: 45000,
        originalPrice: 50000,
        changePercent: -10,
        discountPct: -10,
        soldBy: "Adidas Official Store",
        lastChecked: "15m ago",
        interval: "30 mins",
        jumiaUrl: "https://www.jumia.com.ng",
    },
    {
        id: 2,
        name: "Sony WH-1000XM4 Wireless Headphones",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
        status: "price_up",
        category: "Audio",
        currentPrice: 155000,
        originalPrice: 147000,
        changePercent: 5,
        discountPct: 5,
        soldBy: "Sony Nigeria",
        lastChecked: "8m ago",
        interval: "15 mins",
        jumiaUrl: "https://www.jumia.com.ng",
    },
    {
        id: 3,
        name: "Apple MacBook Air M2 — 8GB / 256GB",
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80",
        status: "no_change",
        category: "Laptops",
        currentPrice: 950000,
        originalPrice: 950000,
        changePercent: 0,
        discountPct: 0,
        soldBy: "Apple Store NG",
        lastChecked: "1h ago",
        interval: "60 mins",
        jumiaUrl: "https://www.jumia.com.ng",
    },
    {
        id: 4,
        name: "Samsung Galaxy S23 Ultra 5G — 256GB/8GB RAM",
        image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&q=80",
        status: "paused",
        category: "Smartphones",
        currentPrice: 850000,
        originalPrice: 950000,
        changePercent: -11,
        discountPct: -11,
        soldBy: "Samsung Official",
        lastChecked: "3h ago",
        interval: "30 mins",
        jumiaUrl: "https://www.jumia.com.ng",
    },
]

export default function TrackedProductsPage() {

    const [mobileOpen, setMobileOpen] = useState(false)
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [searchQuery, setSearchQuery] = useState('')
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [selectedProduct, setSelectedProduct] = useState(null)
    const [isAddModalOpen, setIsAddModalOpen] = useState(false)  /* NEW */

    const filteredProducts = products ? products.filter((product) =>
        product.productId.productName.toLowerCase().includes(searchQuery.toLowerCase())
    ) : []

    function handleViewDetails(product) {
        setSelectedProduct(product)
        setIsModalOpen(true)
    }

    function handleCloseModal() {
        setIsModalOpen(false)
        setTimeout(() => setSelectedProduct(null), 200)
    }

    function handlePause(productId, nextStatus) {
        setProducts((prev) =>
            prev.map((p) => {
                if (p._id !== productId) return p
                const resolvedStatus = typeof nextStatus === 'boolean' ? nextStatus : !p.active
                return { ...p, active: resolvedStatus }
            })
        )

        setSelectedProduct((prev) => {
            if (!prev || prev._id !== productId) return prev
            const resolvedStatus = typeof nextStatus === 'boolean' ? nextStatus : !prev.active
            return { ...prev, active: resolvedStatus }
        })
    }

    function handleIntervalUpdate(productId, nextInterval) {
        setProducts((prev) =>
            prev.map((p) => {
                if (p._id !== productId) return p
                return { ...p, interval: nextInterval }
            })
        )

        setSelectedProduct((prev) => {
            if (!prev || prev._id !== productId) return prev
            return { ...prev, interval: nextInterval }
        })
    }

    function handleRemove(productId) {
        setProducts((prev) => prev.filter((p) => p.id !== productId))
        if (selectedProduct?.id === productId) handleCloseModal()
    }

    function handleStopTracking(productId) {
        handleRemove(productId)
    }

    /* ── NEW: Opens the Add Product modal ───────────────────────────
       Called by the FAB button and the EmptyState CTA button.
    ─────────────────────────────────────────────────────────────────*/
    function handleAddProduct() {
        setIsAddModalOpen(true)
    }

    /* ── NEW: Handles the actual API call ───────────────────────────
       This function receives the validated Jumia URL from the modal.
       Replace the mock delay below with your real fetch() call.
  
       The function must:
         - Return a resolved Promise on success (so modal shows success state)
         - Throw an error on failure (so modal shows the error message)
    ─────────────────────────────────────────────────────────────────*/
    async function handleTrackProduct(jumiaUrl) {
        /* ── REPLACE THIS with your real API call ───────────────────
           Example with fetch:
    
           const response = await fetch('/api/track-product', {
             method: 'POST',
             headers: { 'Content-Type': 'application/json' },
             body: JSON.stringify({ url: jumiaUrl }),
           })
    
           if (!response.ok) {
             const data = await response.json()
             throw new Error(data.message || 'Failed to add product')
           }
    
           const newProduct = await response.json()
           setProducts((prev) => [newProduct, ...prev])
        ─────────────────────────────────────────────────────────────*/

        /* Mock: simulate a 1.5 second API call */
        await new Promise((resolve) => setTimeout(resolve, 1500))

        /* Mock: add a placeholder product to the list */
        const mockNewProduct = {
            id: Date.now(),
            name: "New Tracked Product",
            image: "https://placehold.co/400x200/F5F2ED/7A7068?text=Product",
            status: "active",
            category: "General",
            currentPrice: 0,
            originalPrice: 0,
            changePercent: 0,
            discountPct: 0,
            soldBy: "",
            lastChecked: "Just now",
            interval: "30 mins",
            jumiaUrl: jumiaUrl,
        }
        setProducts((prev) => [mockNewProduct, ...prev])
    }

    useEffect(() => {
        const fetchProducts = async () => {
            const userId = localStorage.getItem("userId");
            try {
                const response = await axios.get("/getproducts", { params: { userId } });
                if (response.data.products.length > 0) {
                    const products = response.data.products;
                    setProducts(products);
                    // console.log(pro)
                }
            } catch (error) {
                console.log("Error fetching products:", error);
                setProducts([])
            } finally {
                setLoading(false);
            }
        }
        fetchProducts();
    }, [])

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <BounceLoader color="#F05A28" size={80} />
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-[#F5F2ED]">
            <div className="flex h-screen overflow-hidden">

                <Sidebar
                    activeNav="dashboard"
                    mobileOpen={mobileOpen}
                    onMobileClose={() => setMobileOpen(false)}
                />

                <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
                    <ProductsTopbar onMenuOpen={() => setMobileOpen(true)} />

                    <main className="flex-1 overflow-y-auto">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">

                            <div className="mb-7">
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="w-5 h-0.5 rounded-full bg-[#F05A28]" />
                                    <p className="text-[0.68rem] font-bold tracking-[0.18em] uppercase text-[#F05A28]">
                                        My Products
                                    </p>
                                </div>
                                <h1
                                    className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 leading-tight"
                                    style={{ fontFamily: "'Instrument Serif', serif" }}
                                >
                                    Your Tracked Products
                                </h1>
                                <p className="mt-1.5 text-sm text-gray-500 font-light">
                                    {products.length === 0
                                        ? 'No products being tracked yet.'
                                        : `Monitoring ${products.length} product${products.length !== 1 ? 's' : ''} for price changes`
                                    }
                                </p>
                            </div>

                            {products.length > 0 && (
                                <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
                                    <ProductSearchBar value={searchQuery} onChange={setSearchQuery} />
                                    {searchQuery && (
                                        <p className="text-sm text-gray-400 font-medium shrink-0">
                                            Showing{' '}
                                            <span className="text-gray-700 font-semibold">{filteredProducts.length}</span>
                                            {' '}of{' '}
                                            <span className="text-gray-700 font-semibold">{products.length}</span>
                                            {' '}products
                                        </p>
                                    )}
                                </div>
                            )}

                            <ProductsGrid
                                products={filteredProducts}
                                allProducts={products}
                                searchQuery={searchQuery}
                                onPause={handlePause}
                                onRemove={handleRemove}
                                onViewDetails={handleViewDetails}
                                onAddProduct={handleAddProduct}
                            />

                            <div className="h-20" />
                        </div>
                    </main>
                </div>
            </div>

            {/* Floating + button — now opens the AddProductModal */}
            <button
                onClick={handleAddProduct}
                aria-label="Add new product"
                className="
          fixed bottom-8 right-8 z-40
          w-14 h-14 rounded-full
          bg-[#F05A28] hover:bg-[#FF7A4D]
          text-white
          shadow-[0_6px_24px_rgba(240,90,40,0.40)]
          hover:shadow-[0_8px_32px_rgba(240,90,40,0.50)]
          hover:-translate-y-1
          transition-all duration-200
          flex items-center justify-center
        "
            >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2.8" strokeLinecap="round">
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
            </button>

            {/* Product details modal (from the previous build) */}
            <ProductModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                product={selectedProduct}
                onStopTracking={handleStopTracking}
                onPause={handlePause}
                onIntervalUpdate={handleIntervalUpdate}
            />

            {/* NEW: Add product modal */}
            {isAddModalOpen && (<AddProductModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                onSubmit={handleTrackProduct}
            />)}
        </div>
    )
}
