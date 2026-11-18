import type { Task } from "../types/Task";

export interface HomeProps {

    tasks: Task[];

    toggleTask: (id: number) => void;

    addTask: (title: string) => void;

    removeTask: (id: number) => void;

}