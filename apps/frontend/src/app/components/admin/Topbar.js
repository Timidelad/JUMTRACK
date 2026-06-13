import { Menu, Bell, X } from 'lucide-react';
export default function Topbar({ toggleMenu }) {
    return (
        <div className='bg-white shadow-2xl flex items-center justify-between px-3 py-3 fixed top-0 left-0 right-0'>
            <div className='flex gap-2.5'>
                <div onClick={toggleMenu} className='md:hidden'><Menu /></div>
                <div className='text-[#F05A28] text-[18px] font-bold'>Jumtrack</div>
            </div>
            <div className="inline-flex p-1 border rounded-[30%] border-[#6e6d6d]"><Bell /></div>
        </div>
    )
}