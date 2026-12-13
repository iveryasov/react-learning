import { useState, useEffect } from "react";

export const useMediaQuery = (query: string) => {
    const [isMatching, setIsMatching] = useState(window.matchMedia(query).matches);

    useEffect(() => {
        const media = window.matchMedia(query);

        const listener = (event: MediaQueryListEvent) => {
            setIsMatching(event.matches);
        };

        media.addEventListener("change", listener);

        return () => media.removeEventListener("change", listener);
    }, [query]);

    return isMatching;
};