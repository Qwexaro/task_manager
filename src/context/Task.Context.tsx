import { createContext, useState, useEffect, useContext } from "react";
import type { TaskContextType } from "../interfaces/contexts/Task.Context.Type";
import type { Task } from "../interfaces/types/Task";

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export function TaskProvider({ children }: { children: React.ReactNode }): React.JSX.Element {
    const [tasks, setTasks] = useState<Task[]>(() => {
        try {
            const saved = localStorage.getItem('tasks');
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (title: string, priority: string) => {
        setTasks((prev) => [
            ...prev,
            { id: Date.now(), title, completed: false, priority, isFavorite: false, isHidden: false },
        ]);
    };

    const toggleTask = (id: number) => {
        setTasks((prev) =>
            prev.map((task) =>
                task.id === id ? { ...task, completed: !task.completed } : task
            )
        );
    };

    const removeTask = (id: number) => {
        setTasks((prev) => prev.filter((task) => task.id !== id));
    };

    const updateTask = (id: number, newTitle: string, newPriority: string) => {
        setTasks((prev) =>
            prev.map((task) =>
                task.id === id ? { ...task, title: newTitle, priority: newPriority } : task
            )
        );
    };

    const toggleFavorite = (id: number) => {
        setTasks((prev) =>
            prev.map((task) =>
                task.id === id ? { ...task, isFavorite: !task.isFavorite } : task
            )
        );
    };

    const toggleHidden = (id: number) => {
        setTasks((prev) =>
            prev.map((task) =>
                task.id === id ? { ...task, isHidden: !task.isHidden } : task
            )
        );
    };

    return (
        <TaskContext.Provider
            value={{ tasks, addTask, removeTask, toggleTask, updateTask, toggleFavorite, toggleHidden }}
        >
            {children}
        </TaskContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTasks(): TaskContextType {
    const context = useContext(TaskContext);
    if (!context) throw new Error('useTasks must be used within a TaskProvider');
    return context;
}
