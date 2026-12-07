import { useState, useRef } from "react";
import { useOnClickOutside } from "./hooks/useOnClickOutside";

// Day 157
// useOnClickOutside and Dropdown

const Day157 = () => {
    const dropdownRef = useRef<HTMLDivElement>(null);
    const [isOpen, setIsOpen] = useState<boolean>(false);

    useOnClickOutside(dropdownRef, () => {
        setIsOpen(false);
    });

    return (
        <div ref={dropdownRef}>
            <h1>
                Account Settings
            </h1>
            {isOpen && (
                <div>
                    <h2>Modal menu</h2>
                    <p>Welcome!</p>
                </div>
            )}
            <button 
                onClick={() => setIsOpen(true)}
                disabled={isOpen}
            >
                Open menu
            </button>
        </div>
    );
};

export default Day157;