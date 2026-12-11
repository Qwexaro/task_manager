import type React from "react";
import TaskList from "../components/Task.List";
import { useTasks } from "../context/Task.Context";
import type { Task } from "../interfaces/types/Task";

const Hide = (): React.JSX.Element => {
    const { tasks } = useTasks();

    const hiddenTasks: Task[] = tasks.filter(task => Boolean(task.isHidden));

    return (
        <main className="container">
            <h1>Скрытые задачи</h1>
            <TaskList tasks={hiddenTasks} />
        </main>
    );
};

export default Hide;
