import type { Task } from "../types/Task";

export interface TaskItemProps {

    task: Task;

    toggleTask: (id: number) => void;

    removeTask: (id: number) => void;

    updateTask: (id: number, newTitle: string, newPriority: string) => void;

    toggleFavorite: (id: number) => void;

}