import { useState } from "react";
import type { HomeProps } from "../interfaces/Home.Props";
import type { Task } from "../interfaces/types/Task";

function Home({ tasks, addTask, toggleTask, removeTask }: HomeProps) {

    const [input, setInput] = useState('');

    const handleSubmit = (e: React.FormEvent) => {

        e.preventDefault();

        if (!input.trim()) return;

        addTask(input);

        setInput('');

    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Add a new task..."
                />
                <button type="submit">Add</button>
            </form>

            <ul>
                {tasks.map((task: Task) => (
                    <li key={task.id}>
                        <span
                            onClick={() => toggleTask(task.id)}
                            style={{
                                textDecoration: task.completed ? 'line-through' : 'none',
                                cursor: 'pointer',
                            }}
                        >
                            {task.title}
                        </span>
                        <button onClick={() => removeTask(task.id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Home;