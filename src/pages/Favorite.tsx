import type React from "react";
import { useState } from "react";
import TaskList from "../components/Task.List";
import { useTasks } from "../context/Task.Context";
import type { Task } from "../interfaces/types/Task";

const Favorite = (): React.JSX.Element => {
    const { tasks } = useTasks();

    const [filter] = useState<'all' | 'active' | 'completed'>('all');

    const filteredTask: Task[] = tasks.filter(task => {

        if (task.isHidden) return false;

        const matchesStatus: boolean =
            filter === 'active' ? !task.completed :
                filter === 'completed' ? task.completed :
                    true;

        return matchesStatus && task.isFavorite;

    });


    return (
        <main className="container">
            <h1>Мои избранные задачи</h1>
            <TaskList tasks={filteredTask} />
        </main>
    );
}

export default Favorite;