"use client";

import axios from "@/lib/axios";
import { useState } from "react";
import toast from "react-hot-toast";
// import { ClipLoader } from "react-spinners";
import { useRouter } from 'next/navigation';
export default function Login() {
    const router = useRouter();
    const [status, setStatus] = useState(false);
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    // handle change
    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus(true);

        try {
            const response = await axios.post("/authentication/login", formData);
            // console.log(response)
            if (response.status === 200) {
                localStorage.setItem("token", response.data.token)
                localStorage.setItem("userId", response.data.user.id)
                router.push('/dashboard')
                setStatus(false)
            }
        } catch (error) {
            // console.log(error)
            const status = error.response.status;
            const message = error.response.data.message;
            if (status === 400) {
                toast.error(message)
                setStatus(false)
            } else {
                toast.error("Something went wrong. Please try again later.")
                setStatus(false)
            }
        }
    };
    return (
        <div className=" bg-[#1F2937] shadow-2xl w-full lg:w-[400px] px-6 py-5  rounded flex flex-col gap-5">
            <div>
                <h1 className="text-[28px] text-white leading-none font-bold">Welcome back to JumTrack</h1>
                <p className="text-[17px] text-[#cfcfcf]">Log in to continue tracking deals.</p>
            </div>
            <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
                <div className="flex flex-col gap-1.5">
                    <label className="font-semibold">Email</label>
                    <input
                        type="email"
                        name="email"
                        onChange={handleChange}
                        placeholder="Enter your email address"
                        className="full border border-[#6d6c6c] rounded-[5px] px-2 py-2"
                        required
                    />
                </div>
                <div className="flex flex-col gap-1.5">
                    <div className="flex justify-between">
                        <label className="font-semibold">Password</label>
                        <div className="text-[#F97316] font-semibold">Forgot your password?</div>
                    </div>
                    <input
                        placeholder="Enter your password"
                        type="password"
                        name="password"
                        onChange={handleChange}
                        className="full border border-[#6d6c6c] rounded-[5px] px-2 py-2"
                        required
                    />
                </div>
                <button
                    disabled={status}
                    type="submit"
                    className={`flex flex-row gap-1 items-center justify-center w-full my-5 py-2 rounded  ${status
                        ? "cursor-not-allowed bg-gray-400 text-white"
                        : "cursor-pointer bg-[#F97316] text-[#ffffff] "}`}>
                    {status && <ClipLoader size={20} color="#ffffff" />}Login</button>
            </form>
            <div className="text-center">Dont have an account? <span className="text-[#F97316] font-semibold">Sign up</span></div>
        </div>
    )
}

// className="bg-[#F97316] text-white rounded-[5px] px-4 py-2 font-semibold"