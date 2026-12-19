import { useReducer } from "react";

// Day 167
// Shopping cart

type CartItem = {
    id: string;
    name: string;
    price: number;
    quantity: number;
};

type CartState = CartItem[];

// Actions
type CartAction =
    | { type: "ADD_ITEM"; payload: { id: string; name: string; price: number } }
    | { type: "INCREMENT"; payload: string }
    | { type: "DECREMENT"; payload: string }
    | { type: "REMOVE"; payload: string }
    | { type: "CLEAR_CART" };

const cartReducer = (state: CartState, action: CartAction): CartState => {
    switch (action.type) {
        case "ADD_ITEM": {
            const existingProduct = state.find(item => item.id === action.payload.id);
            return existingProduct ?
                state.map(item => {
                    if (item.id === action.payload.id) {
                        return { ...item, quantity: item.quantity + 1 };
                    } else {
                        return item;
                    }
                }) : [...state, { ...action.payload, quantity: 1 }];
        } 
        case "INCREMENT":
            return state.map(item => {
                if (item.id === action.payload) {
                    return { ...item, quantity: item.quantity + 1 };
                } else {
                    return item;
                }
            });
        case "DECREMENT":
            return state.map(item => {
                if (item.id === action.payload && item.quantity > 1) {
                    return { ...item, quantity: item.quantity - 1 };
                } else {
                    return item;
                }
            });
        case "REMOVE":
            return state.filter(item => item.id !== action.payload);
        case "CLEAR_CART":
            return [];
        default:
            return state;
    }
};

const Day167 = () => {
    const [cart, dispatch] = useReducer(cartReducer, []);

    const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    return (
        <div>
            <h1>
                Shopping cart
            </h1>
            <div>
                <button onClick={() => dispatch({ type: "ADD_ITEM", payload: { id: "1", name: "MacBook Pro 16", price: 2500 } })}>
                    Add MacBook Pro 16 ($2500)
                </button>
                <button onClick={() => dispatch({ type: "ADD_ITEM", payload: { id: "2", name: "iPhone 15", price: 600 } })}>
                    Add iPhone 15 ($600)
                </button>
                <button onClick={() => dispatch({ type: "ADD_ITEM", payload: { id: "3", name: "Apple Watch", price: 400 } })}>
                    Add Apple Watch ($400)
                </button>
            </div>
            <div>
                {cart.length === 0 && (
                    <p>
                        Cart is empty!
                    </p>
                )}
                {cart.length > 0 && (
                    <div>
                        {cart.map(item => {
                            return (
                                <div key={item.id}>
                                    <h3>
                                        {item.id}. {item.name}
                                    </h3>
                                    <p>
                                        Price: {item.price}
                                    </p>
                                    <p>
                                        In your cart: x{item.quantity}
                                    </p>
                                    <div>
                                        <button onClick={() => dispatch({ type: "INCREMENT", payload: item.id })}>
                                            +
                                        </button>
                                        <button onClick={() => dispatch({ type: "DECREMENT", payload: item.id })}>
                                            -
                                        </button>
                                        <button onClick={() => dispatch({ type: "REMOVE", payload: item.id })}>
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                )}
            </div>
            <div>
                <p className="font-semibold">
                    Total: ${cartTotal}
                </p>
                <button onClick={() => dispatch({ type: "CLEAR_CART" })}>
                    Clear cart
                </button>
            </div>
        </div>
    );
};

export default Day167;