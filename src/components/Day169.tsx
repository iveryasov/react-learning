import { useReducer, useState } from "react";

// Day 169
// Task Board

type Task = {
    id: string;
    name: string;
    status: "todo" | "done";
};

type TaskState = Task[];

type TaskAction =
    | { type: "ADD_TASK", payload: string }
    | { type: "CHANGE_STATUS", payload: string }
    | { type: "DELETE_TASK", payload: string };

const taskReducer = (state: TaskState, action: TaskAction): TaskState => {
    switch (action.type) {
        case "ADD_TASK":
            return [...state, { id: crypto.randomUUID().slice(0, 3), name: action.payload, status: "todo" }];
        case "CHANGE_STATUS": {
            return state.map(task => {
                if (task.id === action.payload) {
                    return { ...task, status: task.status === "todo" ? "done" : "todo" };
                } else {
                    return task;
                }
            });
        }
        case "DELETE_TASK":
            return state.filter(task => task.id !== action.payload);
        default:
            return state;
    }
};

type TaskInputProps = {
    dispatch: React.Dispatch<TaskAction>;
};

const TaskInput = ({ dispatch }: TaskInputProps) => {
    const [draft, setDraft] = useState<string>("");

    return (
        <div>
            <input 
                type="text"
                placeholder="Type task name"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
            />
            <button
                disabled={draft.trim().length === 0}
                onClick={() => {
                    dispatch({ type: "ADD_TASK", payload: draft });
                    setDraft("");
                }}
            >
                Create task
            </button>
        </div>
    );
};

type TaskCardProps = {
    task: Task;
    dispatch: React.Dispatch<TaskAction>;
};

const TaskCard = ({ task, dispatch }: TaskCardProps) => {
    return (
        <div>
            <h2>
                {task.id}. {task.name} - {task.status}
            </h2>
            <button
                onClick={() => dispatch({ type: "CHANGE_STATUS", payload: task.id })}
            >
                {task.status === "todo" ? "Mark as Completed" : "Mark as To Do"}
            </button>
            <button
                onClick={() => dispatch({ type: "DELETE_TASK", payload: task.id })}
            >
                Delete task
            </button>
        </div>
    );
};

const Day169 = () => {
    const [tasks, dispatch] = useReducer(taskReducer, []);

    return (
        <div>
            <h1>
                Task Board
            </h1>

            <TaskInput dispatch={dispatch} />

            {tasks.map(task => (
                <TaskCard task={task} dispatch={dispatch} />
            ))}
        </div>
    );
};

export default Day169;