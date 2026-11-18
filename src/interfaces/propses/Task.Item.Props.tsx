import type { Task } from "../types/Task";

export interface TaskItemProps {

    task: Task;

    toggleTask: (id: number) => void;

    removeTask: (id: number) => void;

}