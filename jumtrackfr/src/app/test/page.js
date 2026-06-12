"use client"

import Image from "next/image";
import { EllipsisVertical, Play, Pause } from "lucide-react";
export default function Test() {
    const imageUrl = "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/02/7695814/1.jpg?4625";
    return (
        <div className="p-3 flex flex-col gap-4 md:flex-row md:flex-wrap">
            {/* product1 */}
            <div className="h-[400px] w-full md:w-[48%] lg:w-[32%] bg-[#272E35] relative rounded-2xl shadow-2xl">
                <div className="h-[180px] w-full relative">
                    <Image
                        src={imageUrl}
                        alt="Product image"
                        fill
                        className="object-cover"
                    />
                </div>
                <div className="flex flex-col gap-1.5 mx-2 mt-2">
                    <h2 className="text-[14px] leading-1px font-medium ">itel A100 6.75'' 90hz Bright Display IP65 5000mah 15W T7250 Octa-core 128+3GB - Star Titanium</h2>
                    <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-[50%] bg-amber-500"></div>
                        <span className="text-[12px] text-[#A9A9A9]">Tracking Paused</span>
                    </div>
                </div>

                {/* pricing */}
                <div className="my-2.5 mx-2">
                    <div className="flex gap-1 items-center">
                        <span className="text-[17px] font-medium text-[#A5B4FC]">#850,000</span>
                        <span className="text-[12px] line-through font-medium text-[#A9A9A9]">#950,000</span>
                    </div>
                    <div className="inline-flex bg-[#27553D] text-[14px] text-[#62df90] py-1  px-2 rounded-2xl">-11% Discount</div>
                </div>

                <hr className="w-full text-[#585858] px-4" />

                <div className="flex items-center mt-2.5 mx-2">
                    <div className="flex items-center justify-center gap-2 py-1 w-full bg-[#3c425f] rounded-3xl text-[14px] font-normal"><Play size={15} /> Resume</div>
                    <button><EllipsisVertical size={20} color="#A5B4FC" /></button>
                </div>

            </div>

            {/* product 2 */}
            <div className="h-[400px] w-full md:w-[48%] lg:w-[32%] bg-[#272E35] relative rounded-2xl shadow-2xl">
                <div className="h-[180px] w-full relative">
                    <Image
                        src={imageUrl}
                        alt="Product image"
                        fill
                        className="object-cover"
                    />
                </div>
                <div className="flex flex-col gap-1.5 mx-2 mt-2">
                    <h2 className="text-[14px] leading-1px font-medium ">itel A100 6.75'' 90hz Bright Display IP65 5000mah 15W T7250 Octa-core 128+3GB - Star Titanium</h2>
                    <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-[50%] bg-amber-500"></div>
                        <span className="text-[12px] text-[#A9A9A9]">Tracking Paused</span>
                    </div>
                </div>

                {/* pricing */}
                <div className="my-2.5 mx-2">
                    <div className="flex gap-1 items-center">
                        <span className="text-[17px] font-medium text-[#A5B4FC]">#850,000</span>
                        <span className="text-[12px] line-through font-medium text-[#A9A9A9]">#950,000</span>
                    </div>
                    <div className="inline-flex bg-[#27553D] text-[14px] text-[#62df90] py-1  px-2 rounded-2xl">-11% Discount</div>
                </div>

                <hr className="w-full text-[#585858] px-4" />

                <div className="flex items-center mt-2.5 mx-2">
                    <div className="flex items-center justify-center gap-2 py-1 w-full bg-[#3c425f] rounded-3xl text-[14px] font-normal"><Play size={15} /> Resume</div>
                    <button><EllipsisVertical size={20} color="#A5B4FC" /></button>
                </div>

            </div>

            {/* product 3 */}
            <div className="h-[400px] w-full md:w-[48%] lg:w-[32%] bg-[#272E35] relative rounded-2xl shadow-2xl">
                <div className="h-[180px] w-full relative">
                    <Image
                        src={imageUrl}
                        alt="Product image"
                        fill
                        className="object-cover"
                    />
                </div>
                <div className="flex flex-col gap-1.5 mx-2 mt-2">
                    <h2 className="text-[14px] leading-1px font-medium ">itel A100 6.75'' 90hz Bright Display IP65 5000mah 15W T7250 Octa-core 128+3GB - Star Titanium</h2>
                    <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-[50%] bg-amber-500"></div>
                        <span className="text-[12px] text-[#A9A9A9]">Tracking Paused</span>
                    </div>
                </div>

                {/* pricing */}
                <div className="my-2.5 mx-2">
                    <div className="flex gap-1 items-center">
                        <span className="text-[17px] font-medium text-[#A5B4FC]">#850,000</span>
                        <span className="text-[12px] line-through font-medium text-[#A9A9A9]">#950,000</span>
                    </div>
                    <div className="inline-flex bg-[#27553D] text-[14px] text-[#62df90] py-1  px-2 rounded-2xl">-11% Discount</div>
                </div>

                <hr className="w-full text-[#585858] px-4" />

                <div className="flex items-center mt-2.5 mx-2">
                    <div className="flex items-center justify-center gap-2 py-1 w-full bg-[#3c425f] rounded-3xl text-[14px] font-normal"><Play size={15} /> Resume</div>
                    <button><EllipsisVertical size={20} color="#A5B4FC" /></button>
                </div>

            </div>

            {/* product 2 */}
            <div className="h-[400px] w-full md:w-[48%] lg:w-[32%] bg-[#272E35] relative rounded-2xl shadow-2xl">
                <div className="h-[180px] w-full relative">
                    <Image
                        src={imageUrl}
                        alt="Product image"
                        fill
                        className="object-cover"
                    />
                </div>
                <div className="flex flex-col gap-1.5 mx-2 mt-2">
                    <h2 className="text-[14px] leading-1px font-medium ">itel A100 6.75'' 90hz Bright Display IP65 5000mah 15W T7250 Octa-core 128+3GB - Star Titanium</h2>
                    <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-[50%] bg-amber-500"></div>
                        <span className="text-[12px] text-[#A9A9A9]">Tracking Paused</span>
                    </div>
                </div>

                {/* pricing */}
                <div className="my-2.5 mx-2">
                    <div className="flex gap-1 items-center">
                        <span className="text-[17px] font-medium text-[#A5B4FC]">#850,000</span>
                        <span className="text-[12px] line-through font-medium text-[#A9A9A9]">#950,000</span>
                    </div>
                    <div className="inline-flex bg-[#27553D] text-[14px] text-[#62df90] py-1  px-2 rounded-2xl">-11% Discount</div>
                </div>

                <hr className="w-full text-[#585858] px-4" />

                <div className="flex items-center mt-2.5 mx-2">
                    <div className="flex items-center justify-center gap-2 py-1 w-full bg-[#3c425f] rounded-3xl text-[14px] font-normal"><Play size={15} /> Resume</div>
                    <button><EllipsisVertical size={20} color="#A5B4FC" /></button>
                </div>

            </div>
        </div>
    )
}