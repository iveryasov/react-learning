import { useReducer, useState } from "react";

// Day 168
// GitHub User Finder

type GithubUser = {
    login: string;
    avatar_url: string;
    name: string;
    followers: number;
    public_repos: number;
};

type FetchState = {
    data: GithubUser | null;
    isLoading: boolean;
    error: string | null;
};

// Actions
type FetchAction =
    | { type: "FETCH_START" }
    | { type: "FETCH_SUCCESS", payload: GithubUser }
    | { type: "FETCH_ERROR", payload: string };

const fetchReducer = (state: FetchState, action: FetchAction): FetchState => {
    switch (action.type) {
        case "FETCH_START":
            return { data: null, isLoading: true, error: null };
        case "FETCH_SUCCESS":
            return { data: action.payload, isLoading: false, error: null };
        case "FETCH_ERROR":
            return { data: null, isLoading: false, error: action.payload };
        default:
            return state;
    }
};

const Day168 = () => {
    const [query, setQuery] = useState<string>("");
    const [state, dispatch] = useReducer(fetchReducer, { data: null, isLoading: false, error: null });

    const searchUser = async () => {
        dispatch({ type: "FETCH_START" });

        try {
            const response = await fetch(`https://api.github.com/users/${query}`);

            if (!response.ok) {
                throw new Error("Server responded with error");
            }

            const result = await response.json();

            dispatch({ type: "FETCH_SUCCESS", payload: result });
        } catch (err) {
            if (err instanceof Error) {
                dispatch({ type: "FETCH_ERROR", payload: err.message });
            } else {
                dispatch({ type: "FETCH_ERROR", payload: "Server responded with error" });
            }
        }
    };

    return (
        <div>
            <h1>
                GitHub User Finder
            </h1>
            <input
                type="text"
                placeholder="Type username"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
            <button 
                disabled={query.length === 0}
                onClick={searchUser}
            >
                Search
            </button>
            {state.isLoading && (
                <p>
                    Loading...
                </p>
            )}
            {state.error && (
                <p className="text-red-500">
                    {state.error}
                </p>
            )}
            {state.data && (
                <div>
                    <h2>
                        {state.data?.name} - {state.data?.login}
                    </h2>
                    <img 
                        src={state.data?.avatar_url} 
                        alt="Github user avatar"
                    />
                    <p>
                        Public repos: {state.data?.public_repos} | Followers: {state.data?.followers}
                    </p>
                </div>
            )}
        </div>
    );
};

export default Day168;