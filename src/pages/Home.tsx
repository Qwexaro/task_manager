import TaskForm from "../components/Task.Form";
import type { HomeProps } from "../interfaces/propses/Home.Props";
import TaskList from "../components/Task.List";
import React, { useState } from "react";
import type { Task } from "../interfaces/types/Task";

const Home = ({ tasks, addTask, toggleTask, removeTask, updateTask }: HomeProps): React.JSX.Element => {
    
    const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
    
    const [search, setSearch] = useState('');

    const filteredTask: Task[] = tasks.filter(task => {
        const matchesStatus: boolean =
            filter === 'active' ? !task.completed :
                filter === 'completed' ? task.completed :
                    true;

        const matchesSearch: boolean = task.title
            .toLowerCase()
            .includes(search.trim().toLowerCase());

        return matchesStatus && matchesSearch;
    });

    return (
        <main className="container">
            <h1>Мои задачи</h1>
            <TaskForm addTask={addTask} />
            <input
                type="text"
                className="search"
                placeholder="Поиск задач..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
            <div className="filters">
                <button
                    className={filter === 'all' ? 'active' : ''}
                    onClick={() => setFilter('all')}
                >
                    Все
                </button>
                <button
                    className={filter === 'active' ? 'active' : ''}
                    onClick={() => setFilter('active')}
                >
                    Активные
                </button>
                <button
                    className={filter === 'completed' ? 'active' : ''}
                    onClick={() => setFilter('completed')}
                >
                    Завершенные
                </button>
            </div>
            <TaskList
                tasks={filteredTask}
                removeTask={removeTask}
                toggleTask={toggleTask}
                updateTask={updateTask}
            />
        </main>
    );
};

export default Home;