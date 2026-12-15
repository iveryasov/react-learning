import { useReducer } from "react";

// Day 164
// Basic counter
// Beginning of learning useReducer

// State is an object with a single field
type State = { count: number };

// Action - possible commands
type Action = 
    | { type: "INCREMENT" }
    | { type: "DECREMENT" }
    | { type: "RESET" };

const reducer = (state: State, action: Action): State => {
    switch (action.type) {
        case "INCREMENT":
            return { count: state.count + 1 };
        case "DECREMENT":
            return { count: state.count - 1 };
        case "RESET":
            return { count: 0 };
        default:
            return state;
    }
};

const Day164 = () => {
    const [state, dispatch] = useReducer(reducer, { count: 0 });

    return (
        <div>
            <h1>
                Basic counter
            </h1>
            <p>
                Current score: {state.count}
            </p>
            <div>
                <button onClick={() => dispatch({ type: "INCREMENT" })}>
                    +1
                </button>
                <button onClick={() => dispatch({ type: "DECREMENT" })}>
                    -1
                </button>
                <button onClick={() => dispatch({ type: "RESET" })}>
                    Reset
                </button>
            </div>
        </div>
    );
};

export default Day164;