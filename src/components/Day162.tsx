import { useEffect } from "react";
import { useToggle } from "./hooks/useToggle";
import { useMediaQuery } from "./hooks/useMediaQuery";

// Day 162
// Smart Sidebar (useToggle + useMediaQuery)

const Day162 = () => {
    // Calling useMediaQuery
    const isMobile = useMediaQuery("(max-width: 768px)");

    // Calling useToggle
    const [isSidebarOpen, toggleSidebar, setIsSidebarOpen] = useToggle(!isMobile);

    useEffect(() => {
        setIsSidebarOpen(!isMobile);
    }, [isMobile, setIsSidebarOpen]);

    return (
        <div>
            <h1>
                Smart sidebar
            </h1>
            {isMobile && (
                <button 
                    onClick={toggleSidebar}
                >
                    {isSidebarOpen ? "Close sidebar" : "Open sidebar"}
                </button>
            )}
            {(!isMobile || isSidebarOpen) && (
                <aside>
                    <h2>Sidebar</h2>
                </aside>
            )}
        </div>
    );
};

export default Day162;