import { useState, useEffect, useRef } from "react";

// Day 153
// Bulletproof useEventListener + Mouse Tracker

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

const Day153 = () => {
    const [coords, setCoords] = useState({ x: 0, y: 0 });

    useEventListener("mousemove", (event) => {
        setCoords({ x: event.clientX, y: event.clientY });
    });

    return (
        <div>
            <h1>Mouse Tracker</h1>
            <p>Move your mouse!</p>
            <p>X: {coords.x}</p>
            <p>Y: {coords.y}</p>
        </div>
    );
};

export default Day153;