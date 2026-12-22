import { useReducer, useState } from "react";

// Day 170
// Expense tracker with filtering

type ExpenseCategory = "Food" | "Transport" | "Entertainment";
type AllCategories = "All" | ExpenseCategory;

type Expense = {
    id: string;
    name: string;
    amount: number;
    category: ExpenseCategory;
};

type ExpensesState = {
    expenses: Expense[];
    activeFilter: AllCategories;
};

type ExpenseAction =
    | { type: "ADD_EXPENSE", payload: Expense }
    | { type: "DELETE_EXPENSE", payload: string }
    | { type: "CHANGE_FILTER", payload: AllCategories };

const expenseReducer = (state: ExpensesState, action: ExpenseAction): ExpensesState => {
    switch (action.type) {
        case "ADD_EXPENSE":
            return { ...state, expenses: [...state.expenses, { id: action.payload.id, name: action.payload.name, amount: action.payload.amount, category: action.payload.category }]};
        case "DELETE_EXPENSE":
            return { ...state, expenses: state.expenses.filter(exp => exp.id !== action.payload)};
        case "CHANGE_FILTER":
            return { ...state, activeFilter: action.payload };
        default:
            return state;
    }
};

type ExpenseFormProps = {
    dispatch: React.Dispatch<ExpenseAction>;
};

const ExpenseForm = ({ dispatch }: ExpenseFormProps) => {
    const [expenseName, setExpenseName] = useState<string>("");
    const [expenseAmount, setExpenseAmount] = useState<string>("");
    const [expenseCategory, setExpenseCategory] = useState<ExpenseCategory>("Food");

    return (
        <div>
            <div>
                <input
                    type="text"
                    placeholder="Type expense name"
                    value={expenseName}
                    onChange={(e) => setExpenseName(e.target.value)}
                />
                <input
                    type="number"
                    placeholder="Type expense amount"
                    value={expenseAmount}
                    onChange={(e) => setExpenseAmount(e.target.value)}
                />
                <select
                    value={expenseCategory}
                    onChange={(e) => setExpenseCategory(e.target.value as ExpenseCategory)}
                >
                    <option value="Food">
                        Food
                    </option>
                    <option value="Transport">
                        Transport
                    </option>
                    <option value="Entertainment">
                        Entertainment
                    </option>
                </select>
                <div>
                    <button
                        disabled={expenseName.length === 0 || expenseAmount.length === 0}
                        onClick={() => {
                            dispatch({ type: "ADD_EXPENSE", payload: { id: crypto.randomUUID().slice(0, 3), name: expenseName, amount: Number(expenseAmount), category: expenseCategory }});
                            setExpenseName("");
                            setExpenseAmount("");
                        }}
                    >
                        Create expense
                    </button>
                </div>
            </div>
        </div>
    )
};

type FilterBarProps = {
    activeFilter: AllCategories;
    dispatch: React.Dispatch<ExpenseAction>;
};

const FilterBar = ({ activeFilter, dispatch }: FilterBarProps) => {
    return (
        <div>
            <div>
                {["All", "Food", "Transport", "Entertainment"].map(category =>
                    <button
                        key={category}
                        className={activeFilter === category ? "active" : ""}
                        onClick={() => dispatch({ type: "CHANGE_FILTER", payload: category as AllCategories })}
                    >
                        {category}
                    </button>
                )}
            </div>
        </div>
    )
};

type ExpenseItemProps = {
    expense: Expense;
    dispatch: React.Dispatch<ExpenseAction>;
};

const ExpenseItem = ({ expense, dispatch }: ExpenseItemProps) => {
    return (
        <div>
            <div>
                <h3>
                    {expense.category}. {expense.name}
                </h3>
                <p>
                    Amount: {expense.amount}
                </p>
                <p>
                    Category: {expense.category}
                </p>
                <button
                    onClick={() => dispatch({ type: "DELETE_EXPENSE", payload: expense.id })}
                >
                    Delete expense
                </button>
            </div>
        </div>
    )
};

const initialState: ExpensesState = {
    expenses: [],
    activeFilter: "All",
};

const Day170 = () => {
    const [state, dispatch] = useReducer(expenseReducer, initialState);

    const filteredExpenses = state.activeFilter === "All" ? state.expenses : 
        state.expenses.filter(exp => exp.category === state.activeFilter);

    const totalSum = filteredExpenses.reduce((sum, exp) => sum + exp.amount, 0);

    return (
        <div>
            <h1>
                Expense tracker
            </h1>
            <p>
                Total expenses: {totalSum}
            </p>

            <ExpenseForm dispatch={dispatch} />

            <FilterBar activeFilter={state.activeFilter} dispatch={dispatch} />

            {filteredExpenses.map(exp => (
                <ExpenseItem key={exp.id} expense={exp} dispatch={dispatch} />
            ))}
        </div>
    );
};

export default Day170;