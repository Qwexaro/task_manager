import type { Task } from "../types/Task";

export interface TaskContextType {

    tasks: Task[];

    addTask: (title: string, priority: string) => void;

    toggleTask: (id: number) => void;

    removeTask: (id: number) => void;

    updateTask: (id: number, newTitle: string, newPriority: string) => void;

    toggleFavorite: (id: number) => void;

    toggleHidden: (id: number) => void;

}
