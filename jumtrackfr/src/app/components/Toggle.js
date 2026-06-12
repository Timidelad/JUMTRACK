"use client"
import { useEffect, useState } from "react"

export default function Toggle({ defaultOn, onChange, isLoading }) {
    const [isOn, setIsOn] = useState(defaultOn)

    useEffect(() => {
        setIsOn(defaultOn)
    }, [defaultOn])

    const toggle = () => {
        const newValue = !isOn
        setIsOn(newValue)

        if (onChange) {
            onChange(newValue)
        }
    }

    return (
        <button
            onClick={toggle}
            disabled={isLoading}
            className={`relative w-14 h-8 flex items-center rounded-full p-1 transition-colors duration-300 ${isOn ? "bg-green-500" : "bg-gray-400"
                } ${isLoading && "cursor-not-allowed"}`}
        >
            <span
                className={`bg-white w-6 h-6 rounded-full shadow-md transform transition-transform duration-300 ${isOn ? "translate-x-6" : "translate-x-0"
                    }`}
            />
        </button>
    )
}