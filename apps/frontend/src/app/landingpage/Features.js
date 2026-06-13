import { Send, LayoutDashboard, BellRing } from 'lucide-react';
export default function Features() {
    return (
        <div className="lg:px-[120px] px-4 w-full flex gap-7 flex-col items-center my-[100px]">
            <div>
                <h1 className="leading-none text-center text-[25px] font-extrabold md:w-[500px] lg:text-[40px]text-white">Why You Will Love JumTrack</h1>
                <p className="font-normal leading-none text-center text-[14px] md:w-[500px] lg:text-[17px text-white mt-2">We have built JumTrack with powerful features to make your shopping experience smarter and more affordable</p>
            </div>
            <div className='flex flex-col lg:flex-row  gap-5'>
                <div className='flex flex-col justify-start gap-4 rounded-2xl shadow-md p-6 lg:w-[330px] bg-[#2A3341] border border-[#464E5B]'>
                    <BellRing size={20} color="#F97316" />
                    <h2 className='font-semibold text-[20px] text-white'>Smart Price Alerts</h2>
                    <p className='text-start leading-none text-[17px] font-normal text-[#CCCCCC]  '>Get real-time notifications so you will never miss a deal on your favorite products</p>
                </div>
                <div className='flex flex-col justify-start gap-4 rounded-2xl shadow-md p-6 lg:w-[330px] bg-[#2A3341] border border-[#464E5B]'>
                    <LayoutDashboard size={20} color="#7720ED" />
                    <h2 className=' font-semibold text-[20px] text-white'>Easy Dashboard</h2>
                    <p className='text-start leading-none text-[17px] font-normal text-[#CCCCCC]'>Manage all your tracked items from a clean and intuitive user dashboard</p>
                </div>
                <div className='flex flex-col justify-start gap-2 rounded-2xl shadow-md p-6 md:w-[33%] lg:w-[330px] bg-[#2A3341] border border-[#464E5B]'>
                    <Send size={20} color="#FAC800" />
                    <h2 className='font-semibold text-[20px] text-white'>Fast and Reliable</h2>
                    <p className='text-start leading-none text-[17px] font-normal text-[#CCCCCC]'>Our service is built for speed and reliability, ensuring you get timely updates</p>
                </div>
            </div>
        </div>
    )
}