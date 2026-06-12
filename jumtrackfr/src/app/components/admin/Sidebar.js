import { X, LayoutDashboard, ChartLine } from 'lucide-react';

export default function Sidebar({ toggleMenu }) {
    return (
        <div className='flex flex-col justify-between md:w-[20%] left-0 top-0 bg-white z-30 h-full w-[65%] fixed shadow-2xl'>
            <div className=' flex item-center justify-between pt-2 px-3'>
                <div className='text-[#F05A28] text-[18px] font-bold'>Jumtrack</div>
                <div onClick={toggleMenu} className="md:hidden"><X /></div>
            </div>
            <div>
                <div className="flex flex-row item-center"><LayoutDashboard /> Dashboard</div>
                <div><ChartLine /> Tracking</div>
            </div>
            <div>
                <h3>Timilehin</h3>
                <p>Admin</p>
            </div>
        </div>
    )
}