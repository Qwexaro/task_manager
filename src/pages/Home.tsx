import TaskForm from "../components/Task.Form";
import TaskList from "../components/Task.List";
import React, { useState, useMemo } from "react";
import type { Task } from "../interfaces/types/Task";
import { useTasks } from "../context/Task.Context";

type StatusFilter = "all" | "active" | "completed";
type PriorityFilter = "all" | "High" | "Medium" | "Low";
type SortOption =
    | "newest"
    | "oldest"
    | "alpha-asc"
    | "alpha-desc"
    | "priority-desc"
    | "priority-asc";

const PRIORITY_WEIGHT: Record<string, number> = {
    High: 3,
    Medium: 2,
    Low: 1,
};

const Home = (): React.JSX.Element => {
    const { tasks } = useTasks();

    const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
    const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>("all");
    const [sortBy, setSortBy] = useState<SortOption>("newest");
    const [search, setSearch] = useState("");

    const processedTasks: Task[] = useMemo(() => {
        const normalizedSearch = search.trim().toLowerCase();

        // 1. Фильтрация (возвращает новый массив, не мутируя контекст)
        const filtered = tasks.filter((task) => {
            if (task.isHidden) return false;

            const matchesStatus =
                statusFilter === "active"
                    ? !task.completed
                    : statusFilter === "completed"
                        ? task.completed
                        : true;

            const matchesPriority =
                priorityFilter === "all" ? true : task.priority === priorityFilter;

            const matchesSearch = task.title
                .toLowerCase()
                .includes(normalizedSearch);

            return matchesStatus && matchesPriority && matchesSearch;
        });

        // 2. Сортировка отфильтрованного списка
        return filtered.sort((a, b) => {
            switch (sortBy) {
                case "oldest":
                    return a.id - b.id;
                case "newest":
                    return b.id - a.id;
                case "alpha-asc":
                    return a.title.localeCompare(b.title, "ru", { sensitivity: "base" });
                case "alpha-desc":
                    return b.title.localeCompare(a.title, "ru", { sensitivity: "base" });
                case "priority-desc":
                    return (PRIORITY_WEIGHT[b.priority] ?? 0) - (PRIORITY_WEIGHT[a.priority] ?? 0);
                case "priority-asc":
                    return (PRIORITY_WEIGHT[a.priority] ?? 0) - (PRIORITY_WEIGHT[b.priority] ?? 0);
                default:
                    return 0;
            }
        });
    }, [tasks, statusFilter, priorityFilter, sortBy, search]);

    const hasActiveFilters =
        statusFilter !== "all" || priorityFilter !== "all" || search.trim() !== "";

    const handleResetFilters = () => {
        setStatusFilter("all");
        setPriorityFilter("all");
        setSearch("");
    };

    return (
        <main className="container">
            <h1>Мои задачи</h1>
            <TaskForm />

            <input
                type="text"
                className="search"
                placeholder="Поиск задач по названию..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <div className="toolbar">
                <div className="filters">
                    <button
                        type="button"
                        className={statusFilter === "all" ? "active" : ""}
                        onClick={() => setStatusFilter("all")}
                    >
                        Все
                    </button>
                    <button
                        type="button"
                        className={statusFilter === "active" ? "active" : ""}
                        onClick={() => setStatusFilter("active")}
                    >
                        Активные
                    </button>
                    <button
                        type="button"
                        className={statusFilter === "completed" ? "active" : ""}
                        onClick={() => setStatusFilter("completed")}
                    >
                        Завершенные
                    </button>
                </div>

                <div className="toolbar-controls">
                    <select
                        className="toolbar-select"
                        aria-label="Фильтр по приоритету"
                        value={priorityFilter}
                        onChange={(e) => setPriorityFilter(e.target.value as PriorityFilter)}
                    >
                        <option value="all">Приоритет: Все</option>
                        <option value="High">Только High</option>
                        <option value="Medium">Только Medium</option>
                        <option value="Low">Только Low</option>
                    </select>

                    <select
                        className="toolbar-select"
                        aria-label="Сортировка задач"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as SortOption)}
                    >
                        <option value="newest">Сначала новые (↓)</option>
                        <option value="oldest">Сначала старые (↑)</option>
                        <option value="alpha-asc">По алфавиту (А → Я)</option>
                        <option value="alpha-desc">По алфавиту (Я → А)</option>
                        <option value="priority-desc">По важности (High → Low)</option>
                        <option value="priority-asc">По важности (Low → High)</option>
                    </select>
                </div>
            </div>

            {hasActiveFilters && (
                <div className="filter-status-bar">
                    <span>Найдено задач: {processedTasks.length}</span>
                    <button type="button" className="btn-reset-filters" onClick={handleResetFilters}>
                        Сбросить фильтры
                    </button>
                </div>
            )}

            <TaskList tasks={processedTasks} />
        </main>
    );
};

export default Home;
