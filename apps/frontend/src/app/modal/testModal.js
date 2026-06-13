"use client"
import { X } from "lucide-react";
import { useState } from "react";
export default function TestModal({ data, onClose }) {
    const [dataState, setDataState] = useState(data);
    return (
        <>
            <X size={20} onClick={onClose} />
            <div>{dataState.name}</div>
        </>
    )
}