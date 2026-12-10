import { useState } from "react";
import { useDebounce } from "./hooks/useDebounce";

// Day 160
// Note auto-save

const Day160 = () => {
    const [text, setText] = useState<string>("");

    const debouncedText = useDebounce(text, 700);

    const status = text !== debouncedText ? "Typing..." : text === debouncedText && text.trim() !== "" ? "All changes saved!" : "Enter something";

    return (
        <div>
            <h1>
                Auto-save Status
            </h1>
            <div>
                <textarea
                    placeholder="Type your note here..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                ></textarea>
                <p>
                    {status}
                </p>
            </div>
        </div>
    );
};

export default Day160;