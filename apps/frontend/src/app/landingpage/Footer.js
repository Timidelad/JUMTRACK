import { ChartLine, } from 'lucide-react';
export default function Footer() {
    return (
        <div className='flex flex-col w-full justify-center items-center gap-3 my-[50px] border-t border-t-gray-500 pt-10'>
            <div className="flex gap-2 items-center text-white">
                <ChartLine size={20} color="#F97316" />
                <div className="text-lg font-bold tracking-tight text-white">JumTrack</div>
            </div>
            <div className='flex flex-row gap-2 lg:gap-5 text-[15px] font-light'>
                <div>Features</div>
                <div>Contact</div>
                <div>Privacy Policy</div>
                <div>Terms of Service</div>
            </div>
            <div className='text-[15px] font-light'>© 2025 JumTrack. All right reserved</div>
        </div>
    )
}