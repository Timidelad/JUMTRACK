import { Link2, ChartLine, BellRing } from 'lucide-react';
export default function Why() {
    return (
        <div className="lg:px-[120px] px-4 w-full flex gap-7 flex-col items-center my-[100px]">
            <div>
                <h1 className="leading-none text-center text-[25px] font-extrabold md:w-[500px] lg:text-[40px] text-white">Simple Steps to Start Saving</h1>
                <p className="font-normal leading-none text-center text-[14px] md:w-[500px] lg:text-[17px] text-white mt-2">Follow these simple steps to begin tracking prices and saving  money on your favourite jumia products.</p>
            </div>
            <div className='flex flex-col lg:flex-row  gap-5'>
                <div className='flex flex-col items-center justify-center gap-2 rounded-2xl shadow-md p-6 lg:w-[330px] bg-[#2A3341] border border-[#464E5B]'>
                    <div className='flex items-center justify-center rounded-[50%] bg-[#FFD5B8] w-[70px] h-[70px]'>
                        <Link2 size={20} color="#F97316" />
                    </div>
                    <h2 className=' font-semibold text-[20px] text-white'>1. Paste Product Link</h2>
                    <p className='text-center leading-none text-[17px] font-normal text-[#CCCCCC]  '>Copy the URL of the jumia product you want to track and paste it into our system</p>
                </div>
                <div className='flex flex-col items-center justify-center gap-2 rounded-2xl shadow-md p-6 lg:w-[330px] bg-[#2A3341] border border-[#464E5B]'>
                    <div className='flex items-center justify-center rounded-[50%] bg-[#CDACFA] w-[70px] h-[70px]'>
                        <ChartLine size={20} color="#7720ED" />
                    </div>
                    <h2 className=' font-semibold text-[20px] text-white'>2. Track Price Changes</h2>
                    <p className='text-center leading-none text-[17px] font-normal text-[#CCCCCC]'>Our tool will monitor the products price and keep a detailed history of any changes</p>
                </div>
                <div className='flex flex-col items-center justify-center gap-2 rounded-2xl shadow-md p-6 md:w-[33%] lg:w-[330px] bg-[#2A3341] border border-[#464E5B]'>
                    <div className='flex items-center justify-center rounded-[50%] bg-[#F3E3A7] w-[70px] h-[70px]'>
                        <BellRing size={20} color="#FAC800" />
                    </div>
                    <h2 className=' font-semibold text-[20px] text-white'>3. Get Notified</h2>
                    <p className='text-center leading-none text-[17px] font-normal text-[#CCCCCC]'>Receive an instant notification via whatsapp as soon as the price drops to your dersired amount</p>
                </div>
            </div>
        </div>
    )
}