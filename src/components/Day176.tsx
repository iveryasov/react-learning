import { useReducer, createContext, useContext } from "react";

// Day 176
// Cloud Server Configurator
// useContext + useReducer

type ServerRegion = "us-east" | "eu-central" | "ap-south";

type ServerRam = 2 | 4 | 8 | 16;

type ServerState = {
    id: string;
    region: ServerRegion;
    ram: ServerRam;
    storage: number;
};

type ServerAction =
    | { type: "CHANGE_REGION", payload: ServerRegion }
    | { type: "CHANGE_RAM", payload: ServerRam }
    | { type: "CHANGE_STORAGE", payload: 50 | -50 };

type ServerContextType = {
    server: ServerState;
    dispatchServer: (action: ServerAction) => void;
};

const initialServer: ServerState = {
    id: crypto.randomUUID().slice(0, 6),
    region: "eu-central",
    ram: 4,
    storage: 50
};

const serverReducer = (state: ServerState, action: ServerAction): ServerState => {
    switch (action.type) {
        case "CHANGE_REGION":
            return { ...state, region: action.payload };
        case "CHANGE_RAM":
            return { ...state, ram: action.payload };
        case "CHANGE_STORAGE": {
            if (state.storage + action.payload < 50) {
                return state;
            }
            return { ...state, storage: state.storage + action.payload };
        }
        default:
            return state;
    };
};

const ServerContext = createContext<ServerContextType | null>(null);

const ServerProvider = ({ children }: { children: React.ReactNode }) => {
    const [server, dispatchServer] = useReducer(serverReducer, initialServer);

    return (
        <ServerContext.Provider value={{ server, dispatchServer }}>
            {children}
        </ServerContext.Provider>
    );
};

const useServer = () => {
    const context = useContext(ServerContext);
    
    if (!context) throw new Error("Context is empty");

    return context;
};

const ServerSummary = () => {
    const { server } = useServer();

    const billing = (server.ram * 5) + (server.storage * 0.2);

    return (
        <div className="flex flex-col gap-6">
            <h2>
                Server summary
            </h2>
            <div className="flex flex-col gap-2">
                <h3>
                    Server {server.id}
                </h3>
                <p>
                    Region: {server.region}
                </p>
                <p>
                    RAM: {server.ram}
                </p>
                <p>
                    Storage (SSD): {server.storage}
                </p>
            </div>
            <div className="flex flex-col gap-2">
                <h3>
                    Billing summary
                </h3>
                <p>
                    ${billing}
                </p>
            </div>
        </div>
    );
};

const ServerControls = () => {
    const { dispatchServer } = useServer();

    return (
        <div className="flex flex-col gap-6">
            <h2>
                Server controls
            </h2>
            <div className="flex flex-col gap-2">
                <h3>
                    Select a region
                </h3>
                <div className="flex gap-2">
                    {["us-east", "eu-central", "ap-south"].map(region => (
                        <button
                            key={region}
                            onClick={() => dispatchServer({ type: "CHANGE_REGION", payload: region as ServerRegion })}
                        >
                            {region}
                        </button>
                    ))}
                </div>
            </div>
            <div className="flex flex-col gap-2">
                <h3>
                    Select a RAM
                </h3>
                <div className="flex gap-2">
                    {[2, 4, 8, 16].map(ram => (
                        <button
                            key={ram}
                            onClick={() => dispatchServer({ type: "CHANGE_RAM", payload: ram as ServerRam })}
                        >
                            {ram} GB
                        </button>
                    ))}
                </div>
            </div>
            <div className="flex flex-col gap-2">
                <h3>
                    Change SSD
                </h3>
                <div className="flex gap-2">
                    <button onClick={() => dispatchServer({ type: "CHANGE_STORAGE", payload: 50 })}>
                        +50GB
                    </button>
                    <button onClick={() => dispatchServer({ type: "CHANGE_STORAGE", payload: -50 })}>
                        -50 GB
                    </button>
                </div>
            </div>
        </div>
    );
};

const Day176 = () => {

    return (
        <div className="flex flex-col gap-8 p-6">
            <h1>
                Cloud Server Configurator
            </h1>
            <ServerProvider>
                <ServerSummary />
                <ServerControls />
            </ServerProvider>
        </div>
    );
};

export default Day176;