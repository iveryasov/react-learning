import { useReducer } from "react";

// Day 165
// Mini media player status

type PlayerStatus = "stopped" | "playing" | "paused";

// State is an object with a single field
type PlayerState = { status: PlayerStatus };

type PlayerAction =
    | { type: "PLAY" }
    | { type: "PAUSE" }
    | { type: "STOP" };

const playerReducer = (state: PlayerState, action: PlayerAction): PlayerState => {
    switch (action.type) {
        case "PLAY":
            return { status: "playing" };
        case "PAUSE":
            return { status: "paused" };
        case "STOP":
            return { status: "stopped" };
        default:
            return state;
    }
};

const Day165 = () => {
    const [state, dispatch] = useReducer(playerReducer, { status: "stopped" });

    return (
        <div>
            <h1>
                Mini media player status
            </h1>
            <p className={
                    state.status === "playing" ? "text-green-500" : 
                    state.status === "stopped" ? "text-red-500" : 
                    "text-slate-500"
                }>
                Current status: {state.status}
            </p>
            <div>
                <button onClick={() => dispatch({ type: "PLAY" })}>
                    Play
                </button>
                <button onClick={() => dispatch({ type: "PAUSE" })}>
                    Pause
                </button>
                <button onClick={() => dispatch({ type: "STOP" })}>
                    Stop
                </button>
            </div>
        </div>
    );
};

export default Day165;