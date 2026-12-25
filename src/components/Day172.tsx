import { createContext, useContext, useState } from "react";

// Day 172
// Authorization and roles
// Getting to know useContext

type UserRole = "admin" | "guest";

type User = {
    name: string; 
    role: UserRole;
};

type Context = {
    user: User | null;
    login: (name: string, role: UserRole) => void;
    logout: () => void;
};

export const AuthContext = createContext<Context | null>(null);

export const AuthProvider = ({ children }: {children: React.ReactNode}) => {
    const [user, setUser] = useState<User | null>(null);

    const login = (name: string, role: UserRole) => {
        setUser({
            name: name,
            role: role
        });
    };

    const logout = () => {
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

const Navbar = () => {
    const context = useContext(AuthContext);

    if (!context) throw new Error("useAuth must be used within AuthProvider");

    const { user, login, logout } = context;

    return (
        <div className="bg-emerald-200 border-b-4 border-slate-800 p-4">
            <h2 className="text-xl font-bold mb-2">
                Navbar
            </h2>
            {!user && (
                <div className="flex gap-2">
                    <button className="bg-white rounded px-3 py-1" onClick={() => login("user_8337", "admin" as UserRole)}>
                        Log in as Admin
                    </button>
                    <button className="bg-white rounded px-3 py-1" onClick={() => login("user_3426", "guest" as UserRole)}>
                        Log in as Guest
                    </button>
                </div>
            )}
            {user && (
                <button className="bg-white rounded px-3 py-1" onClick={() => logout()}>
                    Log out
                </button>
            )}
        </div>
    );
};

const Sidebar = () => {
    const context = useContext(AuthContext);

    if (!context) throw new Error("useAuth must be used within AuthProvider");

    const { user } = context;

    return (
        <div className="bg-amber-100 border-r-4 border-slate-800 p-4">
            <h2 className="text-xl font-bold mb-2">
                Sidebar
            </h2>
            <div className="flex flex-col gap-2">
                <button className="bg-white rounded px-3 py-1">
                    Home
                </button>
                <button className="bg-white rounded px-3 py-1">
                    Profile
                </button>
                {user && user.role === "admin" && (
                    <button className="bg-white rounded px-3 py-1">
                        Admin panel
                    </button>
                )}
            </div>
        </div>
    );
};

const ProfileCard = () => {
    const context = useContext(AuthContext);

    if (!context) throw new Error("useAuth must be used within AuthProvider");

    const { user } = context;

    return (
        <div className="flex-1 flex flex-col items-center bg-violet-100 p-4">
            <h2 className="text-xl font-bold mb-2">
                Profile Card
            </h2>
            {!user && (
                <p className="text-gray-600">
                    You are not logged in. Access denied
                </p>
            )}
            {user && (
                <div className={`text-white py-4 px-6 rounded-xl ${
                    user.role === "admin" ? `bg-red-700` : `bg-blue-700`
                }`}>
                    <h3>
                        {user.name}
                    </h3>
                    <p>
                        {user.role}
                    </p>
                </div>
            )}
        </div>
    );
};

const Day172 = () => {

    return (
        <div>
            <h1 className="text-2xl font-bold p-4">
                Role-Based Dashboard
            </h1>
            <AuthProvider>
                <Navbar />
                <div className="flex min-h-80">
                    <Sidebar />
                    <ProfileCard />
                </div>
            </AuthProvider>
        </div>
    );
};

export default Day172;