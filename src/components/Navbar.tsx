import type React from "react";
import { Link } from "react-router-dom";

const Navbar = (): React.JSX.Element =>
    <nav>
        <h2>task_manager</h2>
        <div>
            <Link to="/">Главная</Link>
            <Link to="/stats">Статистика</Link>
        </div>
    </nav>

export default Navbar;