import type React from "react";
import type { StatsProps } from "../interfaces/propses/Stats.Props";

const Stats = ({ tasks }: StatsProps): React.JSX.Element =>
    <main className="container">
        <h1>Статистика</h1>
        <div className="stats">
            <div>
                <h2>{tasks.length}</h2>
                <p>Всего задач</p>
            </div>
            <div>
                <h2>{tasks.length - tasks.filter(task => task.completed).length}</h2>
                <p>Активные</p>
            </div>
            <div>
                <h2>{tasks.filter(task => task.completed).length}</h2>
                <p>Готовые</p>
            </div>
        </div>
    </main>;

export default Stats;