import { useState, useEffect, useRef } from "react";

// Day 154
// Scroll reaction

const useEventListener = <K extends keyof WindowEventMap>(eventName: K, handler: (event: WindowEventMap[K]) => void) => {
    const savedHandler = useRef(handler);

    useEffect(() => {
        savedHandler.current = handler;
    }, [handler]);

    useEffect(() => {
        const eventListener = (event: WindowEventMap[K]) => {
            savedHandler.current(event);
        };

        console.log("Attached event!");
        window.addEventListener(eventName, eventListener);

        return () => window.removeEventListener(eventName, eventListener);
    }, [eventName]);
};

const Day154 = () => {
    const [isScrolled, setIsScrolled] = useState<boolean>(false);

    useEventListener("scroll", () => {
        setIsScrolled(window.scrollY > 50);
    })

    return (
        <div className="h-[2000px]">
            <header className="fixed">
                <p>{isScrolled ? "You scrolled 50 pixels" : "Scroll 50 pixels"}</p>
            </header>
            <h1>Scroll block</h1>
        </div>
    );
};

export default Day154;