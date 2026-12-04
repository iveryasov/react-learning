import { useState, useEffect, useRef } from "react";

// Day 155
// Adaptive Sidebar (Resize event)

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

const Day155 = () => {
    const [isMobile, setIsMobile] = useState<boolean>(window.innerWidth < 768);

    useEventListener("resize", () => {
        setIsMobile(window.innerWidth < 768);
    });

    return (
        <div>
            <h1>Adaptive Sidebar</h1>
            {isMobile ? (
                <p>Burger menu</p>
            ) : (
                <aside>Sidebar</aside>
            )}
        </div>
    );
};

export default Day155;