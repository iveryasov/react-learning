import { useEffect, useRef } from "react";

export const useEventListener = <K extends keyof WindowEventMap>(eventName: K, handler: (event: WindowEventMap[K]) => void) => {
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