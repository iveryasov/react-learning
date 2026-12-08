import { useState, useRef } from "react";
import { useOnClickOutside } from "./hooks/useOnClickOutside";

// Day 158
// Personal Dashboard (Тренировка модальных окон)

const Day158 = () => {
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const modalRef = useRef<HTMLDivElement>(null);

    useOnClickOutside(modalRef, () => {
        setIsModalOpen(false);
    });

    return (
        <div>
            <h1>
                Welcome to Your Dashboard
            </h1>
            <p>
                Manage your workspace and stay productive.
            </p>

            <button 
                onClick={() => setIsModalOpen(true)}
            >
                Open Modal
            </button>

            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                    <div ref={modalRef} className="w-full max-w-md rounded-lg bg-white p-8 shadow-xl text-center">
                        <h2>
                            Welcome Back!
                        </h2>
                        <p>
                            You are successfully logged into your workspace.
                        </p>

                        <button 
                            onClick={() => setIsModalOpen(false)}
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Day158;