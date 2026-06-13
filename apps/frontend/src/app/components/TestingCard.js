"use client"
import { useState } from "react";
import TestModal from "../modal/testModal";

export default function TestingPage({ data }) {
    const [dataState, setDataState] = useState(data);
    const [isOpen, setIsOpen] = useState(false);

    const handleClick = (e) => {
        e.preventDefault();
        setIsOpen(!isOpen);
        // alert(`Clicked on ${dataState.name}`);

    }

    const onClose = () => {
        setIsOpen(false)
    };
    return (
        <>
            <div>
                <div>{dataState.id}</div>
                <div>{dataState.name}</div>
                <button onClick={handleClick}>Click me</button>
            </div>
            {isOpen && (
                <TestModal
                    data={dataState}
                    onClose={onClose}
                />
            )}
        </>
    )
}