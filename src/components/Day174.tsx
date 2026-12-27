import { useState, createContext, useContext } from "react";

// Day 174
// Theme switcher

const THEMES = {
    light: { background: "bg-white", text: "text-black" },
    dark: { background: "bg-black", text: "text-white" }
};

type Theme = "light" | "dark";

type ThemeContextType = {
    theme: Theme;
    toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType | null>(null);

const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
    const [theme, setTheme] = useState<Theme>("light");

    const toggleTheme = () => {
        setTheme(theme === "light" ? "dark" : "light");
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

const useTheme = () => {
    const context = useContext(ThemeContext);

    if (!context) throw new Error("Context is empty");

    return { theme: THEMES[context.theme], toggleTheme: context.toggleTheme, currentTheme: context.theme };
};

const Header = () => {
    const { toggleTheme, currentTheme } = useTheme();

    return (
        <div>
            <h2>
                Welcome back!
            </h2>
            <p>
                Your personal space for ideas and productivity.
            </p>
            <div>
                <h3>
                    Theme preferences
                </h3>
                <p>
                    Choose how your workspace looks.
                </p>
                <button
                    onClick={toggleTheme}
                >
                    {currentTheme === "light" ? "Change to dark" : "Change to light"}
                </button>
            </div>
        </div>
    );
};

const Content = () => {

    return (
        <div>
            <div>
                <h2>
                    My Projects
                </h2>
                <p>
                    Manage your ideas and projects.
                </p>
            </div>
            <div>
                <h2>
                    My Schedule
                </h2>
                <p>
                    Keep track of your daily plans.
                </p>
            </div>
        </div>
    );
};

const Workspace = () => {
    const { theme } = useTheme();

    return (
        <div
            className={`${theme.background} ${theme.text}`}
        >
            <h1>
                Workspace
            </h1>
            <Header />
            <Content />
        </div>
    );
};

const Day174 = () => {

    return (
        <ThemeProvider>
            <Workspace />
        </ThemeProvider>
    );
};

export default Day174;