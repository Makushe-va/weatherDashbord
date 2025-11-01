import { useEffect, useState } from "react";
import TaskForm from "../components/TaskForm";
import TaskItem from "../components/TaskItem";
import { loadTasks, saveTasks } from "../utils/localStorage";

export default function Home() {
    const [tasks, setTasks] = useState(() => loadTasks());

    useEffect(() => {
        saveTasks(tasks);
    }, [tasks]);

    const addTask = ({ title, description }) => {
        const newTask = {
            id: Date.now(),
            title,
            description,
            status: "active",
            createdAt: new Date().toISOString(),
        };
        setTasks(prev => [newTask, ...prev]);
    };

    const toggleTask = (id) => {
        setTasks(prev =>
            prev.map(t =>
                t.id === id ? { ...t, status: t.status === "active" ? "completed" : "active" } : t
            )
        );
    };

    const deleteTask = (id) => {
        setTasks(prev => prev.filter(t => t.id !== id));
    };

    return (
        <div className="container mt-4">
            <h1 className="mb-3">Todo Manager</h1>
            <TaskForm onAdd={addTask} />

            {tasks.length === 0 ? (
                <p>No tasks yet. Add one!</p>
            ) : (
                tasks.map(task => (
                    <TaskItem
                        key={task.id}
                        task={task}
                        onToggle={toggleTask}
                        onDelete={deleteTask}
                    />
                ))
            )}
        </div>
    );
}