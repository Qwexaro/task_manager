import type { Task } from "../types/Task";

export interface TaskListProps {

    tasks: Task[];

    removeTask: (id: number) => void;

    toggleTask: (id: number) => void;

    updateTask: (id: number, newTitle: string, newPriority: string) => void;

    toggleFavorite: (id: number) => void;

}