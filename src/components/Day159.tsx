import { useState, useRef } from "react";
import { useOnClickOutside } from "./hooks/useOnClickOutside";
import { useEventListener } from "./hooks/useEventListener";

// Day 159
// Modal windows and hotkeys practice (Combining two hooks)

const Day159 = () => {
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const modalRef = useRef<HTMLDivElement>(null);

    // Close on click outside the modal
    useOnClickOutside(modalRef, () => setIsModalOpen(false));

    // Close on Escape key press
    useEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            setIsModalOpen(false);
        }
    });

    return (
        <div className="grid justify-items-center text-center gap-4 px-4 py-10">
            <div className="flex flex-col items-center gap-4">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
                    Workspace app
                </h1>
                <p>
                    Create a new task, add your ideas, and keep everything organized in one place.
                </p>

                <button 
                    onClick={() => setIsModalOpen(true)}
                    className="px-4 py-2 text-base md:text-lg bg-blue-400 border-2 border-blue-300 text-white rounded-full
                    cursor-pointer hover:border-blue-500 hover:bg-blue-600 active:scale-97 transition"
                >
                    Create New Task
                </button>
            </div>
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div 
                        ref={modalRef}
                        className="bg-white w-full max-w-md flex flex-col items-center text-center rounded-lg gap-4 p-8"
                    >
                        <h2 className="text-2xl md:text-3xl font-semibold text-gray-700">
                            Create task
                        </h2>

                        <input
                            type="text"
                            placeholder="Task title"
                            className="w-full md:w-1/2"
                        />

                        <p className="text-sm text-gray-500">
                            Press Escape or click outside the modal to close it without creating a task
                        </p>

                        <button onClick={() => setIsModalOpen(false)}>
                            Confirm
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Day159;