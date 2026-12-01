import { useState, useEffect } from "react";

// Day 152
// useEventListener: closing the panel with Escape

// Custom hook useEventListener
const useEventListener = <K extends keyof WindowEventMap>(eventName: K, handler: (event: WindowEventMap[K]) => void) => {
    useEffect(() => {
        window.addEventListener(eventName, handler);

        return () => window.removeEventListener(eventName, handler);
    }, [eventName, handler]);
};

const Day152 = () => {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [lastKey, setLastKey] = useState<string>("");

    useEventListener("keydown", (event) => {
        setLastKey(event.key);

        if (event.key === "Escape") {
            setIsOpen(false);
        }
    });

    return (
        <div>
            <h1>Hidden panel (useEventListener)</h1>
            <button onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? "Close panel" : "Open panel"}
            </button>
            {isOpen && (
                <section>
                    <h2>Keyboard panel</h2>
                    <p>Press Escape to close this panel</p>
                    <p>Last key: {lastKey}</p>
                </section>
            )}
        </div>
    );
};

export default Day152;