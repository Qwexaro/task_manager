import type { Task } from "../types/Task";

export interface HomeProps {

    tasks: Task[];

    toggleTask: (id: number) => void;

    addTask: (title: string, priority: string) => void;

    removeTask: (id: number) => void;

    updateTask: (id: number, newTitle: string, newPriority: string) => void;

}


// I had an experience with having a bug in my front-end web project but with the help 
// of tests written by me i managed to catch it
// 
