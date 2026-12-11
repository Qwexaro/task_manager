import type React from "react";
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

type Theme = "light" | "dark";

const Navbar = (): React.JSX.Element => {
    const [theme, setTheme] = useState<Theme>(() => {
        const saved = localStorage.getItem("theme");
        if (saved === "light" || saved === "dark") return saved;
        return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    });

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme((prev) => (prev === "light" ? "dark" : "light"));
    };

    return (
        <nav>
            <h2>task_manager</h2>
            <div>
                <NavLink to="/">Главная</NavLink>
                <NavLink to="/stats">Статистика</NavLink>
                <NavLink to="/favorite">Избранные</NavLink>
                <NavLink to="/hide">Скрытые</NavLink>
                <button
                    type="button"
                    className="theme-toggle"
                    onClick={toggleTheme}
                    aria-label={theme === "light" ? "Включить тёмную тему" : "Включить светлую тему"}
                    title={theme === "light" ? "Включить тёмную тему" : "Включить светлую тему"}
                >
                    {theme === "light" ? "🌙 Тёмная" : "☀️ Светлая"}
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
