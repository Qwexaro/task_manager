import type React from "react";
import { useTasks } from "../context/Task.Context"; // Проверьте точное имя файла контекста

const Stats = (): React.JSX.Element => {
    const { tasks } = useTasks();

    const completedCount = tasks.filter(task => task.completed).length;
    
    const activeCount = tasks.length - completedCount;

    return (
        <main className="container">
            <h1>Статистика</h1>
            <div className="stats">
                <div>
                    <h2>{tasks.length}</h2>
                    <p>Всего задач</p>
                </div>
                <div>
                    <h2>{activeCount}</h2>
                    <p>Активные</p>
                </div>
                <div>
                    <h2>{completedCount}</h2>
                    <p>Готовые</p>
                </div>
            </div>
        </main>
    );
};

export default Stats;
