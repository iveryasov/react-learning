import type { RefObject } from "react";
import { useEventListener } from './useEventListener';

export const useOnClickOutside = (ref: RefObject<HTMLElement | null>, handler: (event: MouseEvent) => void) => {
    useEventListener("mousedown", (event) => {
        const element = ref.current;

        if (!element || element.contains(event.target as Node)) return;

        handler(event);
    })
};