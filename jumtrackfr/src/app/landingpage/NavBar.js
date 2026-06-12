"use client";
import { ChartLine, Menu, X } from 'lucide-react';
import { useState } from 'react';
export default function NavBar() {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <header className="mt-5 flex items-center justify-between px-4 lg:px-[120px]">
            <div className="flex gap-2 items-center text-white">
                <ChartLine size={20} color="#F97316" />
                <div className="text-lg font-bold tracking-tight text-white">JumTrack</div>
            </div>
            <div onClick={() => setIsOpen(!isOpen)} className="lg:hidden text-white cursor-pointer">
                {isOpen ? <X size={20} /> : <Menu size={20} />}
            </div>
            <div className='hidden lg:flex items-center text-white justify-between font-medium gap-5'>
                <div>How it works</div>
                <div>Features</div>
            </div>
            <div className='hidden lg:flex items-center text-white justify-between font-medium gap-5'>
                <div>Login</div>
                <div>Sign Up</div>
            </div>
        </header>
    )
}