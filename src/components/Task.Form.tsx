import type React from "react";
import { useState } from "react";
import { useTasks } from "../context/Task.Context";

function TaskForm(): React.JSX.Element {
    const { addTask } = useTasks();

    const [input, setInput] = useState('');
    const [priority, setPriority] = useState('Medium');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!input.trim()) return;

        addTask(input.trim(), priority);
        setInput('');
        setPriority('Medium');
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

                <select value={priority} onChange={e => setPriority(e.target.value)}>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                </select>

                <button type="submit">Add</button>
            </form>
        </div>
    );
}

export default TaskForm;
