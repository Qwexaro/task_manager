import TaskForm from "../components/Task.Form";
import type { HomeProps } from "../interfaces/propses/Home.Props";
import TaskList from "../components/Task.List";

const Home = ({ tasks, addTask, toggleTask, removeTask, updateTask }: HomeProps) =>
    <main className="container">
        <h1>Мои задачи</h1>
        <TaskForm addTask={addTask} />
        <TaskList tasks={tasks} removeTask={removeTask} toggleTask={toggleTask} updateTask={updateTask} />
    </main>

export default Home;