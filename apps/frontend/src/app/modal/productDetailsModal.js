"use client"
import Toggle from "../components/Toggle.js";
import { X, Clock, Pause } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import axios from "@/lib/axios";
import toast from "react-hot-toast";

export default function ProductDetails({ onClose, productData }) {
    const [productDetails, setProductDetails] = useState(productData);
    const [loading, setLoading] = useState(false);
    const [dropDownValue, setDropDownValue] = useState(productDetails.interval);
    const [dropDownIsActive, setDropDownIsActive] = useState(false);
    const token = localStorage.getItem("token");
    console.log(productDetails);
    const handleToggleChange = async (value) => {
        setLoading(true)
        if (value) {
            // console.log('tracking is on');
            const response = await axios.put("/tracking", {
                trackingId: productDetails._id,
                status: value
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (response.status === 200) {
                toast.success("Tracking Resumed")
                setLoading(false)
            } else {
                toast.error("Unable to resume tracking")
                setLoading(false)
            }
        } else {
            // console.log('tracking is off')
            const response = await axios.put("/tracking", {
                trackingId: productDetails._id,
                status: value
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (response.status === 200) {
                toast.success("Tracking Paused")
                setLoading(false)
            } else {
                toast.error("Unable to pause tracking")
                setLoading(false)
            }
        }
    }
    // const now = new Date();
    // const createdAt = new Date(productDetails.lastCheckedAt);
    const minute = Math.floor((new Date() - new Date(productDetails.lastCheckedAt)) / (1000 * 60));
    // console.log(now)
    // console.log(productDetails.lastCheckedAt)

    // handle dropdown change
    const handleDropDownChange = (e) => {
        const value = e.target.value;
        setDropDownValue(value)
        setInterval(Number(value))
    }

    // set interval function
    const setInterval = async (number) => {
        setDropDownIsActive(true)
        console.log(`selected interval is ${number}`)
        try {
            const response = await axios.put('/interval', {
                trackingId: productDetails._id,
                interval: number
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (response.status === 200) {
                toast.success("Interval Updated")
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

    const handleDelete = async (e) => {
        try {
            const response = await axios.delete("/tracking/delete", {
                data: {
                    trackingId: productDetails._id,
                    productId: productDetails.productId._id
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
    return (
        <div className="fixed inset-0 bg-[#070D11] flex items-center justify-center px-3 z-50">
            <div className="w-[400px]  bg-[#1F2937] rounded-2xl ">
                <div className="flex flex-row justify-between bg-[#151b24] px-[15px] py-3 rounded-t-[10px]">
                    {/* <h1 className="text-[13px] font-medium">TC8514Mini 4-wire 20000 MAh Digital Display LED Light Compact Portable Power Supply</h1> */}
                    <h1 className="text-[13px] font-medium">{productDetails.productId.productName}</h1>
                    <X size={30} onClick={onClose} className="cursor-pointer" />
                </div>
                <div className="flex flex-row gap-2 px-[15px] my-3">
                    <div>
                        <Image
                            src={productDetails.productId.productImageURL}
                            alt="Product image"
                            width={80}
                            height={80}
                            className="object-cover rounded-2xl"
                            loading="eager"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 100vw"
                        />
                    </div>
                    <div>
                        <div className="bg-[#27553D] rounded-[10px] border border-[#62df90]  inline-flex items-center gap-1 py-0.5 px-2">
                            <span className="w-2 h-2 rounded-[50%] bg-[#62df90]"></span>
                            <span className="text-[#62df90] text-[11px]">Tracking Active</span>
                        </div>
                        <div className="text-[14px] font-bold">₦{productDetails.productId.currentPrice.toLocaleString()}</div>
                        <div className="flex flex-row items-center gap-1">
                            <span className="text-[12px] line-through text-[#A9A9A9]">₦{productDetails.productId.oldPrice.toLocaleString()}</span>
                            <span className="inline-flex bg-[#27553D] text-[12px] text-[#62df90] py-0.5  px-2 rounded-2xl">{productDetails.productId.discountPercentage}</span>
                        </div>
                    </div>
                </div>
                <hr className="text-[#48525e] my-3 mx-[15px]" />
                <div className="flex flex-row gap-3 mb-3 px-[15px]">
                    <div className="w-full py-2.5 pl-1.5 bg-[#151b24] border border-[#333f52] rounded-[10px]">
                        <div className="flex flex-row items-center gap-1">
                            <Clock size={15} />
                            <p className="text-[9px] font-light">LAST CHECKED</p>
                        </div>
                        <p className="text-[15px] font-bold">{minute} minutes ago</p>
                    </div>
                    <div className="w-full py-2.5 pl-1.5 bg-[#151b24] border border-[#333f52] rounded-[10px]">
                        <div className="flex flex-row items-center gap-1">
                            <Clock size={15} />
                            <p className="text-[9px] font-light">INTERVAL</p>
                        </div>
                        <p className="text-[15px] font-bold">{productDetails.interval} minutes</p>
                    </div>
                </div>
                <div className="px-[15px]">
                    <h2 className="text-[12px] font-medium">TRACKING CONTROLS</h2>
                    <div className="my-2.5 flex flex-col gap-2">
                        <div className="bg-[#151b24] border border-[#333f52] flex flex-row items-center justify-between py-3.5 px-2 rounded-[10px] ">
                            <div className="flex flex-row items-center gap-2">
                                <Pause size={15} />
                                <div className="flex flex-col gap-4">
                                    <h3 className="text-[12px] font-normal leading-0">Pause Tracking</h3>
                                    <p className="text-[11px] font-light text-wrap">Temporarily stop tracking a product without deleting history</p>
                                </div>
                            </div>
                            <Toggle
                                defaultOn={productDetails.active}
                                onChange={handleToggleChange}
                                isLoading={loading}
                            />
                        </div>
                        <div className="bg-[#151b24] border border-[#333f52] flex flex-row items-center justify-between py-3.5 px-2 rounded-[10px] ">
                            <div className="flex flex-row items-center gap-2">
                                <Pause size={15} />
                                <div className="flex flex-col gap-4">
                                    <h3 className="text-[12px] font-normal leading-0">Update Interval</h3>
                                    <p className="text-[11px] font-light leading-0">How often should we check jumia?</p>
                                </div>
                            </div>
                            <div>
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

                <div className="px-[15px] flex flex-row gap-3 items-center my-3">
                    <a className="w-full py-1.5 text-[12px] flex flex-row items-center justify-center gap-1 bg-[#F97316] rounded-3xl cursor-pointer">
                        <Clock size={15} />
                        <a href={productDetails.productURL} target="_blank" rel="noopener noreferrer">View on Jumia</a>
                    </a>
                    <button onClick={handleDelete} className="w-full py-1.5 text-[12px] flex flex-row items-center justify-center gap-1 border border-red-600 rounded-3xl text-red-600 cursor-pointer">
                        Delete Tracking
                    </button>
                </div>
            </div>
        </div>
    )
}