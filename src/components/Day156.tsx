import { useState, useEffect, useRef } from "react";

// Day 156
// Network Status Indicator

const useEventListener = <K extends keyof WindowEventMap>(eventName: K, handler: (event: WindowEventMap[K]) => void) => {
    const savedHandler = useRef(handler);

    useEffect(() => {
        savedHandler.current = handler;
    }, [handler]);

    useEffect(() => {
        const eventListener = (event: WindowEventMap[K]) => {
            savedHandler.current(event);
        };

        window.addEventListener(eventName, eventListener);

        return () => window.removeEventListener(eventName, eventListener);
    }, [eventName]);
};

const Day156 = () => {
    const [isOnline, setIsOnline] = useState(navigator.onLine);
    
    useEventListener("online", () => {
        setIsOnline(true);
    });

    useEventListener("offline", () => {
        setIsOnline(false);
    });

    return (
        <div className="m-2">
            {!isOnline && (
                <div className="bg-red-300">
                    <p className="font-semibold text-white text-center">
                        No internet connection. Please check your network and try again.
                    </p>
                </div>
            )}

            <h1>
                Welcome to Developer Hub
            </h1>

            <p>
                Explore your workspace, manage your projects and
                track your development progress.
            </p>

            <button
                className="p-2 bg-slate-200 border rounded-xl
                hover:cursor-pointer hover:scale-102 transition
                disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!isOnline}
            >
                Get Started
            </button>
        </div>
    );
};

export default Day156;