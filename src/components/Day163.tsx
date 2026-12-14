import { useState } from "react";
import { useToggle } from "./hooks/useToggle";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { usePrevious } from "./hooks/usePrevious";

// Day 163
// Dashboard Metric Card

const Day163 = () => {
    const [isEditing, toggleEditing] = useToggle(false);
    const [score, setScore] = useLocalStorage("user-score", 100);
    const prevScore = usePrevious(score);

    const [draft, setDraft] = useState("");

    const delta = prevScore === undefined ? 0 : score - prevScore;

    const hasChange = delta !== 0;
    const isPositive = delta > 0;

    const colorClass = isPositive ? "text-green-500" : "text-red-500";
    const arrow = isPositive ? "▲" : "▼";

    const handleButtonClick = () => {
        if (isEditing) {
            if (draft !== "") {
                setScore(Number(draft));
            }
        } else {
            setDraft(String(score));
        }

        toggleEditing();
    };

    return (
        <div>
            <h1>
                Dashboard Metric Card
            </h1>
            {!isEditing && (
                <div>
                    <h2
                        className="text-3xl"
                    >
                        Current score: {score}
                    </h2>
                    {hasChange && (
                        <p
                            className={colorClass}
                        >
                            Difference: {arrow} {Math.abs(delta)}
                        </p>
                    )}
                </div>
            )}
            {isEditing && (
                <div>
                    <input 
                        type="number"
                        placeholder="Enter a new score"
                        value={draft}
                        onChange={(e) => setDraft(e.target.value)}
                    />
                </div>
            )}
            <button onClick={handleButtonClick}>
                {isEditing ? "Save score" : "Change score"}
            </button>
        </div>
    );
};

export default Day163;