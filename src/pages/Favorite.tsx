import type React from "react";
import { useState } from "react";
import TaskList from "../components/Task.List";
import { useTasks } from "../context/Task.Context";
import type { Task } from "../interfaces/types/Task";

const Favorite = (): React.JSX.Element => {
    const { tasks, toggleTask, removeTask, updateTask, toggleFavorite } = useTasks();

    const [filter] = useState<'all' | 'active' | 'completed'>('all');
    
    const filteredTask: Task[] = tasks.filter(task => {
        const matchesStatus: boolean =
            filter === 'active' ? !task.completed :
                filter === 'completed' ? task.completed :
                    true;

        return matchesStatus && task.isFavorite;
    });

    return (
        <main className="container">
            <h1>Мои избранные задачи</h1>
            <TaskList
                tasks={filteredTask}
                removeTask={removeTask}
                toggleTask={toggleTask}
                updateTask={updateTask}
                toggleFavorite={toggleFavorite}
            />
        </main>
    );
}

export default Favorite;