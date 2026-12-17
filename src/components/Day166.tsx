import { useReducer } from "react";

// Day 166
// User Profile (Payload + Object State)

type ProfileState = {
    username: string;
    age: number;
    theme: "light" | "dark";
};

type ProfileAction = 
    | { type: "UPDATE_NAME"; payload: string }
    | { type: "INCREMENT_AGE" }
    | { type: "TOGGLE_THEME" };

const profileReducer = (state: ProfileState, action: ProfileAction): ProfileState => {
    switch (action.type) {
        case "UPDATE_NAME":
            return { ...state, username: action.payload };
        case "INCREMENT_AGE":
            return { ...state, age: state.age + 1 };
        case "TOGGLE_THEME":
            return { ...state, theme: state.theme === "light" ? "dark" : "light" };
        default:
            return state;
    }
};

const initialState: ProfileState = {
    username: "Ivan",
    age: 16,
    theme: "dark"
};

const Day166 = () => {
    const [state, dispatch] = useReducer(profileReducer, initialState);

    return (
        <div className={`min-h-screen w-full ${
            state.theme === "light" ? "bg-white text-black" : "bg-black text-white"
        }`}>
            <div className="mx-auto max-w-md px-4 py-8 flex flex-col gap-6">
                <h1 className="text-xl font-bold">
                    Profile settings panel
                </h1>
                <div className="flex flex-col gap-2">
                    <label htmlFor="usernameInput">
                        Change username
                    </label>
                    <input
                        className="max-w-sm border px-3 py-2 rounded-md"
                        type="text"
                        id="usernameInput"
                        placeholder="Type here"
                        value={state.username}
                        onChange={(e) => dispatch({ type: "UPDATE_NAME", payload: e.target.value })}
                    />
                    <div className="flex gap-2">
                        <button
                            className="border px-3 py-2 rounded-md"
                            onClick={() => dispatch({ type: "INCREMENT_AGE" })}
                        >
                            +1 year to age
                        </button>
                        <button
                            className="border px-3 py-2 rounded-md"
                            onClick={() => dispatch({ type: "TOGGLE_THEME" })}
                        >
                            Toggle theme. Current: {state.theme}
                        </button>
                    </div>
                </div>
                <div className="flex flex-col gap-2">
                    <h2 className="text-lg font-semibold">
                        {state.username}
                    </h2>
                    <p>
                        Age: {state.age}
                    </p>
                    <p>
                        Theme: {state.theme}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Day166;