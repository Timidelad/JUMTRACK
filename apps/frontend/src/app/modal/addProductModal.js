"use client"
import { X, Check } from "lucide-react";
import { useState } from "react";
import axios from "@/lib/axios";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { ClipLoader } from "react-spinners";

function CloseIcon() {
    return (
        <svg
            width="14" height="14" viewBox="0 0 24 24"
            fill="none" stroke="currentColor"
            strokeWidth="2.5" strokeLinecap="round"
        >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
    )
}

function ArrowIcon() {
    return (
        <svg
            width="15" height="15" viewBox="0 0 24 24"
            fill="none" stroke="currentColor"
            strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
        >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
        </svg>
    )
}

function SpinnerIcon() {
    return (
        <svg
            className="animate-spin"
            width="16" height="16" viewBox="0 0 24 24"
            fill="none" stroke="currentColor"
            strokeWidth="2.5" strokeLinecap="round"
        >
            {/* Full circle — faded track */}
            <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
            {/* Quarter arc — the spinning part */}
            <path d="M12 2a10 10 0 0110 10" strokeOpacity="1" />
        </svg>
    )
}

export default function AddProductModal({ onClose }) {
    const [productURL, setProductURL] = useState("");
    const [isValid, setIsValid] = useState(null);
    const [loading, setLoading] = useState(false);
    const userId = localStorage.getItem("userId");
    const token = localStorage.getItem("token");
    const router = useRouter();
    const [isFocused, setIsFocused] = useState(false)
    // const [message, setMessage] = useState(true);
    const borderClass = isFocused
        ? 'border-[#F05A28]/50 shadow-[0_0_0_3px_rgba(240,90,40,0.10)]'
        : 'border-gray-200 hover:border-gray-300';

    function LinkIcon({ isFocused }) {
        const color = isFocused ? '#F05A28' : '#9CA3AF'
        return (
            <svg
                width="15" height="15" viewBox="0 0 24 24"
                fill="none" stroke={color} strokeWidth="2.2"
                strokeLinecap="round" strokeLinejoin="round"
                className="transition-colors duration-200"
            >
                <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
                <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
            </svg>
        )
    }
    const validateInput = (value) => {
        // const pattern = /^https?:\/\/(www\.)?jumia\.[a-z.]+\/[a-zA-Z0-9._-]+-\d+\.html$/i;
        const pattern = /^https?:\/\/(www\.)?jumia\.[a-z.]+\/[a-zA-Z0-9._-]+-[a-zA-Z0-9]+\.html$/i;
        if (value === "") {
            // setMessage("")
            setIsValid(null);
            return;
        }

        if (pattern.test(value)) {
            // setMessage(true);
            setIsValid(true);
        } else {
            // setMessage(false);
            setIsValid(false);
        }
    }
    const handleChange = (e) => {
        const value = e.target.value;
        setProductURL(value);
        validateInput(value)
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true)
        try {
            const response = await axios.put("/addproduct", {
                productURL,
                userId
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (response.status === 201) {
                toast.success("Product added successfully!");
                setProductURL("");
                setIsValid(null);
                onClose();
                window.location.reload();
                setLoading(false);
            }
        } catch (error) {
            console.log(error)
            const status = error.response.status;
            const message = error.response.data.message;
            if (status === 400) {
                toast.error(message)
                setLoading(false)
            } else {
                toast.error("Something went wrong. Please try again later.")
                setLoading(false)
            }
        }
    }
    return (
        // background overlay
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4 py-6" onClick={() => !loading && onClose()}>
            {/* modal board */}
            <div
                className="
                w-full max-w-md
                bg-white rounded-3xl
                shadow-[0_24px_80px_rgba(0,0,0,0.16)]
                p-6
                "
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-start justify-between mb-5">
                    {/* Title + subtitle */}
                    <div className="flex-1 min-w-0 pr-4">
                        <h2
                            className="text-xl font-extrabold text-gray-900 tracking-tight mb-1 leading-tight"
                            style={{ fontFamily: "'Instrument Serif', serif" }}
                        >
                            Track a New Jumia Product
                        </h2>
                        <p className="text-xs text-gray-400 font-light leading-relaxed">
                            Paste your Jumia product link below to start tracking its price.
                        </p>
                    </div>

                    {/* Close button — circle style matching the design reference */}
                    <button
                        onClick={() => !loading && onClose()}
                        disabled={loading}
                        aria-label="Close"
                        className="
                            shrink-0
                            w-8 h-8 rounded-full
                            bg-gray-100 hover:bg-gray-200
                            flex items-center justify-center
                            text-gray-500 hover:text-gray-800
                            transition-colors duration-150
                            disabled:opacity-40 disabled:cursor-not-allowed
            "
                    >
                        <CloseIcon />
                    </button>
                </div>

                <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-2">
                        <label
                            htmlFor="jumia-url-input"
                            className="text-[0.78rem] font-bold text-gray-800 tracking-tight"
                        >
                            Jumia Product Link
                        </label>

                        <div className="relative flex items-center">

                            {/* Link icon — absolute positioned inside the input */}
                            <div className="
          absolute left-3.5 top-1/2 -translate-y-1/2
          pointer-events-none z-10
        ">
                                <LinkIcon isFocused={isFocused} />
                            </div>

                            {/* The actual text input */}
                            <div className="flex flex-row w-full items-center gap-1.5">
                                <input
                                    id="jumia-url-input"
                                    type="url"
                                    value={productURL}
                                    onChange={handleChange}
                                    onFocus={() => setIsFocused(true)}
                                    onBlur={() => setIsFocused(false)}
                                    placeholder="https://www.jumia.com.ng/product-name..."
                                    disabled={loading}
                                    className={`
                                    w-full
                                    pl-10 pr-4 py-3
                                    bg-gray-50 border rounded-xl
                                    text-sm text-gray-800 font-medium
                                    placeholder:text-gray-400 placeholder:font-normal
                                    outline-none
                                    transition-all duration-200
                                    disabled:opacity-50 disabled:cursor-not-allowed
                                    ${borderClass}
                                `}
                                />
                                {isValid === true && (
                                    <Check className="text-green-600" />
                                )}
                                {isValid === false && (
                                    <X className="text-red-600" />
                                )}
                            </div>
                        </div>

                    </div>
                    {/* button */}
                    <button type="button" onClick={handleSubmit} disabled={!isValid || loading} className={`w-full flex items-center justify-center gap-2.5
        py-3.5 px-6 rounded-2xl
        text-white text-sm font-bold tracking-tight
        transition-all duration-200
        ${loading || !isValid
                            /* Disabled: slightly faded, no hover effects, not-allowed cursor */
                            ? 'bg-[#F05A28]/60 cursor-not-allowed shadow-none'
                            /* Active: full coral, lift + shadow on hover */
                            : `
            bg-[#F05A28] hover:bg-[#FF7A4D]
            shadow-[0_4px_16px_rgba(240,90,40,0.35)]
            hover:shadow-[0_6px_22px_rgba(240,90,40,0.45)]
            hover:-translate-y-0.5
            active:translate-y-0 active:shadow-sm
          `
                        }`}>
                        {loading ? <SpinnerIcon /> : <ArrowIcon />}
                        <span>{loading ? 'Tracking...' : 'Track Product'}</span>
                    </button>
                </div>
            </div>
        </div >
        // <div className="fixed inset-0 bg-[#070D11] flex items-center justify-center px-3">
        //     <div className="w-[400px]  bg-[#1F2937] rounded-2xl px-[15px] py-5">
        //         <div className="flex flex-row items-center justify-between">
        //             <div className="text-[25px] font-bold leading-none">Track A New Jumia Product</div>
        //             <X onClick={onClose} size={30} />
        //         </div>
        //         <p className="text-[#99a1ad] font-normal leading-none mt-3">Paste your jumia product link below to start tracking its prices</p>
        //         <form className="flex flex-col gap-3 mt-5" onSubmit={handleSubmit}>
        //             <div className="flex flex-col gap-2">
        //                 <label className="text-[16px] font-medium">Jumia Product Link</label>
        //                 <div className="flex flex-row w-full items-center gap-1.5">
        //                     <input
        //                         type="text"
        //                         value={productURL}
        //                         onChange={handleChange}
        //                         className=" bg-[#374151] p-2 rounded-2xl w-full"
        //                         placeholder="https://www.jumia.com.ng/product-name..."
        //                     />
        //                     {isValid === true && (
        //                         <Check className="text-green-600" />
        //                     )}
        //                     {isValid === false && (
        //                         <X className="text-red-600" />
        //                     )}
        //                 </div>
        //             </div>
        //             <button type="submit" disabled={!isValid || loading} className={`p-2 w-full flex flex-row gap-1 items-center justify-center rounded-2xl ${isValid ? "bg-[#F97316] text-white cursor-pointer" : "bg-[#8B5C38] text-[#8F949A] cursor-not-allowed"} ${loading && "bg-[#8B5C38] text-[#8F949A] cursor-not-allowed"}`}>
        //                 {loading && <ClipLoader size={20} color="#999797" />}Track Product</button>
        //         </form>
        //     </div>
        //     {/* <X onClick={onClose} size={30} /> */}
        // </div>
    )
}