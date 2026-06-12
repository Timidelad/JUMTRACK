"use client";
// import Toggle from "@/components/Toggle"
import Image from "next/image";
import { EllipsisVertical, Play, X, Pause } from "lucide-react";
import { useState } from "react";
import ProductDetails from "../modal/productDetailsModal";
import axios from "@/lib/axios";
import toast from "react-hot-toast";
export default function ProductCard({ productData, productStatus }) {
    const [productDataState, setProductStateData] = useState(productData);
    const [open, isOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const token = localStorage.getItem("token");
    // console.log(productDataState)

    async function pauseTracking(e) {
        e.preventDefault();
        setLoading(true)
        try {
            const response = await axios.put("/tracking", {
                trackingId: productData._id,
                status: false
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (response.status === 200) {
                toast.success("Tracking Paused")
                setLoading(false)
                window.location.reload();
            }
        } catch (error) {
            const status = error.response.status;;
            if (status === 400) {
                toast.error("Unable to pause tracking")
                setLoading(false)
            } else {
                toast.error("Unable to pause tracking")
                setLoading(false)
            }
        }


    }

    async function resumeTracking(e) {
        e.preventDefault();
        setLoading(true)
        try {
            const response = await axios.put("/tracking", {
                trackingId: productData._id,
                status: true
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (response.status === 200) {
                toast.success("Tracking Resumed")
                setLoading(false)
                window.location.reload();
            }
        } catch (error) {
            const status = error.response.status;
            if (status === 400) {
                toast.error("Unable to resume tracking")
                setLoading(false)
            } else {
                toast.error("Unable to resume tracking")
                setLoading(false)
            }
        }

    }

    return (<>
        <div className="h-[400px] w-full md:w-[48%] lg:w-[32%] bg-[#272E35] relative rounded-2xl shadow-2xl">
            <div className="h-[180px] w-full relative">
                <Image
                    src={productDataState.productId.productImageURL}
                    alt="Product image"
                    fill
                    className="object-cover"
                    loading="eager"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 100vw"
                />
            </div>
            <div className="flex flex-col gap-1.5 mx-2 mt-2">
                <h2 className="text-[14px] leading-1px font-medium ">{productDataState.productId.productName}</h2>
                {productStatus ? (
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
            </div>

            {/* pricing */}
            <div className="my-2.5 mx-2">
                <div className="flex gap-1 items-center">
                    <span className="text-[17px] font-medium text-[#A5B4FC]">₦{productDataState.productId.currentPrice.toLocaleString()}</span>
                    <span className="text-[12px] line-through font-medium text-[#A9A9A9]">₦{productDataState.productId.oldPrice.toLocaleString()}</span>
                </div>
                <div className="inline-flex bg-[#27553D] text-[14px] text-[#62df90] py-1  px-2 rounded-2xl">{productDataState.productId.discountPercentage}</div>
            </div>

            <hr className="w-full text-[#585858] px-4" />

            <div className="flex items-center justify-center gap-4 mt-2.5 mx-2">
                {productStatus ? (
                    <button disabled={loading} type="button" onClick={(e) => pauseTracking(e)} className="flex items-center justify-center gap-2 py-1 w-full bg-[#3c425f] rounded-3xl text-[14px] font-normal cursor-pointer"><Pause size={15} /> Pause Tracking</button>
                ) : (
                    <button disabled={loading} type="button" onClick={(e) => resumeTracking(e)} className="flex items-center justify-center gap-2 py-1 w-full bg-[#3c425f] rounded-3xl text-[14px] font-normal cursor-pointer"><Play size={15} /> Resume Tracking</button>
                )}
                <button type="button" onClick={() => isOpen(true)}><EllipsisVertical size={20} color="#A5B4FC" className="cursor-pointer" /></button>
            </div>

        </div>
        {open && (
            <ProductDetails
                productData={productDataState}
                onClose={() => isOpen(false)}
            />
        )}
    </>
    )
}