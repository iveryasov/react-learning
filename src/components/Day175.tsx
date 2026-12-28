import { useReducer, createContext, useContext } from "react";

// Day 175
// SaaS Subscription Builder

type SubPlan = "Pro" | "Free";

type SubState = {
    plan: SubPlan;
    seats: number;
    isYearly: boolean;
};

type SubAction =
    | { type: "CHANGE_PLAN" }
    | { type: "ADD_MEMBER" }
    | { type: "DELETE_MEMBER" }
    | { type: "BILLING_PERIOD" }
    | { type: "RESET" };

type SubContextType = {
    subscription: SubState;
    dispatchSubscription: (action: SubAction) => void;
};

const initialSub: SubState = {
    plan: "Free",
    seats: 1,
    isYearly: true
};

const SubReducer = (state: SubState, action: SubAction): SubState => {
    switch (action.type) {
        case "CHANGE_PLAN":
            return { ...state, plan: state.plan === "Free" ? "Pro" : "Free" };
        case "ADD_MEMBER":
            return { ...state, seats: state.seats + 1 };
        case "DELETE_MEMBER": {
            if (state.seats > 1) {
                return { ...state, seats: state.seats - 1 };
            } else {
                return state;
            }
        }
        case "BILLING_PERIOD":
            return { ...state, isYearly: !state.isYearly };
        case "RESET":
            return initialSub;
        default:
            return state;
    };
};

const BillingContext = createContext<SubContextType | null>(null);

const BillingProvider = ({ children }: { children: React.ReactNode }) => {
    const [subscription, dispatchSubscription] = useReducer(SubReducer, initialSub);

    return (
        <BillingContext.Provider value={{ subscription, dispatchSubscription }}>
            {children}
        </BillingContext.Provider>
    );
};

const useBilling = () => {
    const context = useContext(BillingContext);
    
    if (!context) throw new Error("Context is empty");

    return context;
};

const BillingSummary = () => {
    const { subscription } = useBilling();

    const finalPrice = subscription.isYearly ? (subscription.seats * 10) * 0.8 : subscription.seats * 10;

    return (
        <div className="flex flex-col gap-1 m-2">
            <h2>
                Summary
            </h2>
            <p>
                Your plan: {subscription.plan}
            </p>
            <p>
                Your seats: {subscription.seats}
            </p>
            <p>
                Final price: ${subscription.plan === "Free" ? "0" : finalPrice}
            </p>
            {subscription.plan === "Pro" && subscription.isYearly && (
                <p>
                    You get a 20% discount because you're on an annual subscription
                </p>
            )}
            {subscription.plan === "Pro" && !subscription.isYearly && (
                <p>
                    Don't have an annual subscription. Switch to one and get a 20% discount
                </p>
            )}
        </div>
    );
};

const PlanControls = () => {
    const { dispatchSubscription } = useBilling();

    return (
        <div className="flex flex-col gap-1 m-2">
            <h2>
                Subscription panel
            </h2>
            <div className="flex flex-wrap gap-3">
                <button onClick={() => dispatchSubscription({ type: "CHANGE_PLAN" })}>
                    Change plan
                </button>
                <button onClick={() => dispatchSubscription({ type: "ADD_MEMBER" })}>
                    Add member
                </button>
                <button onClick={() => dispatchSubscription({ type: "DELETE_MEMBER" })}>
                    Delete member
                </button>
                <button onClick={() => dispatchSubscription({ type: "BILLING_PERIOD" })}>
                    Switch billing
                </button>
                <button onClick={() => dispatchSubscription({ type: "RESET" })}>
                    Reset subscription
                </button>
            </div>
        </div>
    );
};

const Day175 = () => {

    return (
        <div className="flex flex-col gap-1 m-2">
            <h1>
                SaaS subscription builder
            </h1>
            <BillingProvider>
                <BillingSummary />
                <PlanControls />
            </BillingProvider>
        </div>
    );
};

export default Day175;