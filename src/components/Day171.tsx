import { useReducer, useState, useEffect } from "react";
import { useLocalStorage } from "./hooks/useLocalStorage";

// Day 171
// Kanban Board

type TaskStatus = "todo" | "in-progress" | "done";

type Task = {
    id: string;
    text: string;
    status: TaskStatus;
};

type TaskState = Task[];

type TaskAction =
    | { type: "ADD_TASK", payload: string }
    | { type: "MOVE_TASK", payload: { id: string, newStatus: TaskStatus }}
    | { type: "DELETE_TASK", payload: string };

const taskReducer = (state: TaskState, action: TaskAction): TaskState => {
    switch (action.type) {
        case "ADD_TASK":
            return [...state, { id: crypto.randomUUID().slice(0, 3), text: action.payload, status: "todo" }];
        case "MOVE_TASK": {
            return state.map(task => {
                if (task.id === action.payload.id) {
                    return { ...task, status: action.payload.newStatus };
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

type KanbanFormProps = {
    dispatch: React.Dispatch<TaskAction>;
};

const KanbanForm = ({ dispatch }: KanbanFormProps) => {
    const [taskName, setTaskName] = useState<string>("");

    return (
        <div>
            <input
                type="text"
                placeholder="Type task name"
                value={taskName}
                onChange={(e) => setTaskName(e.target.value)}
            />
            <button
                disabled={taskName.trim().length === 0}
                onClick={() => {
                    dispatch({ type: "ADD_TASK", payload: taskName });
                    setTaskName("");
                }}
            >
                Create task
            </button>
        </div>
    );
};

type KanbanCardProps = {
    task: Task;
    dispatch: React.Dispatch<TaskAction>;
};

const KanbanCard = ({ task, dispatch }: KanbanCardProps) => {

    return (
        <div>
            <h3>
                {task.id}. {task.text}
            </h3>
            {task.status === "todo" && (
                <div>
                    <button
                        onClick={() => dispatch({ type: "MOVE_TASK", payload: { id: task.id, newStatus: "in-progress" }})}
                    >
                        Start Task
                    </button>
                    <button
                        onClick={() => dispatch({ type: "DELETE_TASK", payload: task.id })}
                    >
                        Delete
                    </button>
                </div>
            )}
            {task.status === "in-progress" && (
                <div>
                    <button
                        onClick={() => dispatch({ type: "MOVE_TASK", payload: { id: task.id, newStatus: "todo" }})}
                    >
                        Back
                    </button>
                    <button
                        onClick={() => dispatch({ type: "MOVE_TASK", payload: { id: task.id, newStatus: "done" }})}
                    >
                        Done
                    </button>
                    <button
                        onClick={() => dispatch({ type: "DELETE_TASK", payload: task.id })}
                    >
                        Delete
                    </button>
                </div>
            )}
            {task.status === "done" && (
                <button
                    onClick={() => dispatch({ type: "DELETE_TASK", payload: task.id })}
                >
                    Delete
                </button>
            )}
        </div>
    );
};

type KanbanColumnProps = {
    title: string;
    status: TaskStatus;
    tasks: TaskState;
    dispatch: React.Dispatch<TaskAction>;
};

const KanbanColumn = ({ title, status, tasks, dispatch }: KanbanColumnProps) => {
    const filteredTasks = tasks.filter(task => task.status === status);

    return (
        <div>
            <h2>
                {title}
            </h2>
            {filteredTasks.map(task => (
                <div 
                    key={task.id}
                >
                    <KanbanCard task={task} dispatch={dispatch} />
                </div>
            ))}
        </div>
    );
};

const Day171 = () => {
    const [savedTasks, setSavedTasks] = useLocalStorage<TaskState>("kanban_data", []);

    const [tasks, dispatch] = useReducer(taskReducer, savedTasks);

    useEffect(() => {
        setSavedTasks(tasks);
    }, [tasks]);

    return (
        <div>
            <h1>
                Kanban Board
            </h1>

            <KanbanForm dispatch={dispatch} />

            <KanbanColumn title="To Do" status="todo" tasks={tasks} dispatch={dispatch} />
            <KanbanColumn title="In Progress" status="in-progress" tasks={tasks} dispatch={dispatch} />
            <KanbanColumn title="Done" status="done" tasks={tasks} dispatch={dispatch} />
        </div>
    );
};

export default Day171;