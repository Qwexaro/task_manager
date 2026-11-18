import type { Task } from "./types/Task";

export interface HomeProps {

    tasks: Task[];

    addTask: (title: string) => void;

    toggleTask: (id: number) => void;

    removeTask: (id: number) => void;

}