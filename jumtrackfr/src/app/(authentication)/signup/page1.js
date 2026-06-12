"use client"

import { useState } from "react";
import axios from "@/lib/axios";
import toast from "react-hot-toast";
import { ClipLoader } from "react-spinners";
import { useRouter } from 'next/navigation';
export default function Signup() {
    const router = useRouter();
    const [status, setStatus] = useState(false);
    const [formData, setFormData] = useState({
        username: "",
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
        setStatus(true)

        try {
            const response = await axios.post("/authentication/register", formData);
            if (response.status === 201) {
                toast.success("Account created successfully! Please log in.")
                router.push('/login')
                setStatus(false)
                setFormData({
                    username: "",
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
                <h1 className="text-[28px] text-white leading-none text-center font-bold">Welcome back to JumTrack</h1>
            </div>
            <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
                <div className="flex flex-col gap-1.5">
                    <label className="font-semibold">Username</label>
                    <input
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        placeholder="Enter your username"
                        className="full border border-[#6d6c6c] rounded-[5px] px-2 py-2"
                        required
                    />
                </div>
                <div className="flex flex-col gap-1.5">
                    <label className="font-semibold">Email Adress</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email address"
                        className="full border border-[#6d6c6c] rounded-[5px] px-2 py-2"
                        required
                    />
                </div>
                <div className="flex flex-col gap-1.5">
                    <label className="font-semibold">Password</label>
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Enter your password"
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
                    {status && <ClipLoader size={20} color="#ffffff" />}Sign Up</button>
            </form>
            <div className="text-center">Already have an account? <span className="text-[#F97316] font-semibold">Log in</span></div>
        </div>
    )
}