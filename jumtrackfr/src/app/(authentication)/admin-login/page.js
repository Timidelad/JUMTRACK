"use client";

import axios from "@/lib/axios";
import { useState } from "react";
import { useRouter } from 'next/navigation';
import toast from "react-hot-toast";

function LogoMark() {
    return (
        <div className="flex items-center justify-center gap-2.5 mb-6">
            {/* The coral square with chart icon — same as the sidebar logo */}
            <div className="w-9 h-9 bg-[#F05A28] rounded-xl flex items-center justify-center text-white shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                    <polyline points="16 7 22 7 22 13" />
                </svg>
            </div>
            <span
                className="text-lg font-extrabold text-gray-900 tracking-tight"
                style={{ fontFamily: "'Instrument Serif', serif" }}
            >
                JumTrack
            </span>
        </div>
    )
}

/* ── Eye Open Icon ──────────────────────────────────────────────── */
function EyeIcon() {
    return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
        </svg>
    )
}

/* ── Eye Closed (Slash) Icon ────────────────────────────────────── */
function EyeOffIcon() {
    return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" />
            <line x1="1" y1="1" x2="23" y2="23" />
        </svg>
    )
}

export default function AdminLogin() {
    const router = useRouter();
    const [isVisible, setIsVisible] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const eyeButton = (
        <button
            type="button"
            onClick={() => setIsVisible((v) => !v)}
            aria-label={isVisible ? 'Hide password' : 'Show password'}
            className={`
        p-1 rounded-lg
        transition-colors duration-150
        disabled:opacity-40
        ${isVisible
                    ? 'text-[#F05A28] hover:text-[#F05A28]/70'  /* Coral when visible */
                    : 'text-gray-400 hover:text-gray-600'        /* Gray when hidden  */
                }
      `}
        >
            {isVisible ? <EyeOffIcon /> : <EyeIcon />}
        </button>
    )

    function Spinner() {
        return (
            <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
                <path d="M12 2a10 10 0 0110 10" />
            </svg>
        )
    }

    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true)
        try {
            const response = await axios.post("/admin/login", formData);
            // console.log(response)
            if (response.status === 200) {
                localStorage.setItem("adminToken", response.data.token)
                localStorage.setItem("adminId", response.data.admin.id)
                localStorage.setItem("adminUsername", response.data.admin.username)
                localStorage.setItem("adminEmail", response.data.admin.email)
                toast.success("Logged in successfully!")
                router.push('/admin')
                setIsSubmitting(false)
                setFormData({
                    email: "",
                    password: "",
                })
            }
        } catch (error) {
            console.log(error)
            const status = error.response.status;
            const message = error.response.data.message;
            if (status === 400) {
                toast.error(message)
                localStorage.removeItem("adminToken")
                localStorage.removeItem("adminId")
                localStorage.removeItem("adminUsername")
                localStorage.removeItem("adminEmail")
                setIsSubmitting(false)
            } else {
                toast.error("Something went wrong. Please try again later.")
                localStorage.removeItem("adminToken")
                localStorage.removeItem("adminId")
                localStorage.removeItem("adminUsername")
                localStorage.removeItem("adminEmail")
                setIsSubmitting(false)
            }
        }
    }
    return (
        <main className="
      min-h-screen
      bg-[#F5F2ED]
      flex items-center justify-center
      px-4 py-12
    ">

            {/* auth card */}
            <div className="
      w-full max-w-md mx-auto
      bg-white rounded-3xl
      shadow-[0_4px_32px_rgba(22,18,14,0.09),0_1px_4px_rgba(22,18,14,0.05)]
      p-6 sm:p-8
    ">
                {/* login form */}
                <form className="flex flex-col gap-5" onSubmit={handleSubmit}>

                    <div className="text-center">
                        <LogoMark />
                        <h1
                            className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight leading-tight mb-1.5"
                            style={{ fontFamily: "'Instrument Serif', serif" }}
                        >
                            Hello Admin, Welcome Back!
                        </h1>
                        <p className="text-sm text-gray-400 font-light">
                            Sign in to your admin account.
                        </p>
                    </div>

                    {/* fields */}

                    <div className="flex flex-col gap-4">
                        {/* email */}
                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="email" className="text-[0.78rem] font-semibold text-gray-700 tracking-tight">Email</label>
                            <div className={`
                  relative flex items-center
                  bg-white border rounded-xl
                  transition-all duration-200
                  border-[#F05A28]/50 shadow-[0_0_0_3px_rgba(240,90,40,0.10)]
                `}>
                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email"
                                    required
                                    className={`
                  w-full bg-transparent outline-none
                  px-4 py-3
                  text-sm text-gray-800 font-medium
                  placeholder:text-gray-400 placeholder:font-normal
                  disabled:opacity-50 disabled:cursor-not-allowed
                `}
                                />
                            </div>
                        </div>

                        {/* password */}
                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="password" className="text-[0.78rem] font-semibold text-gray-700 tracking-tight">Password</label>
                            <div className={`
                  relative flex items-center
                  bg-white border rounded-xl
                  transition-all duration-200
                  border-[#F05A28]/50 shadow-[0_0_0_3px_rgba(240,90,40,0.10)]
                `}>
                                <input
                                    id="password"
                                    type={isVisible ? 'text' : 'password'}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Enter your password"
                                    required
                                    className={`
                  w-full bg-transparent outline-none
                  px-4 py-3
                  text-sm text-gray-800 font-medium
                  placeholder:text-gray-400 placeholder:font-normal
                  disabled:opacity-50 disabled:cursor-not-allowed ${eyeButton ? 'pr-12' : ''}
                  
                `}
                                />
                                {eyeButton && (
                                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                                        {eyeButton}
                                    </div>
                                )}
                            </div>
                        </div>
                        {/* submit button */}
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className={`
              w-full flex items-center justify-center gap-2.5
              py-3.5 px-6 rounded-xl
              text-white text-sm font-bold tracking-tight
              transition-all duration-200
              ${isSubmitting
                                    ? 'bg-[#F05A28]/60 cursor-not-allowed shadow-none'
                                    : `
                  bg-[#F05A28] hover:bg-[#FF7A4D]
                  shadow-[0_4px_16px_rgba(240,90,40,0.35)]
                  hover:shadow-[0_6px_22px_rgba(240,90,40,0.45)]
                  hover:-translate-y-0.5
                  active:translate-y-0 active:shadow-sm
                `
                                }
            `}
                        >
                            {isSubmitting && <Spinner />}
                            <span>{isSubmitting ? 'Signing in...' : 'Sign In'}</span>
                        </button>
                    </div>
                </form>
            </div>
        </main>
    )
}