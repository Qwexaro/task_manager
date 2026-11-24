import { useState } from "react";
import type { TaskFormProps } from "../interfaces/propses/Task.Form.Props";

function TaskForm({ addTask }: TaskFormProps): React.JSX.Element {

    const [input, setInput] = useState('');

    const [priority, setPriority] = useState('Средний');

    const handleSubmit = (e: React.FormEvent) => {

        e.preventDefault();

        if (!input.trim()) return;

        addTask(input, priority);

        setInput('');

        setPriority('Средний');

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
                    <option value="Низкий">Низкий</option>
                    <option value="Средний">Средний</option>
                    <option value="Высокий">Высокий</option>
                </select>

                <button type="submit">Add</button>
            </form>
        </div>
    );
}

export default TaskForm;