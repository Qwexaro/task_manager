import { useState } from "react";
import type { TaskItemProps } from "../interfaces/propses/Task.Item.Props";

const TaskItem = ({ task, removeTask, toggleTask, updateTask }: TaskItemProps): React.JSX.Element => {

    const [newTitle, setNewTitle] = useState(task.title);

    const [isEditing, setIsEditing] = useState(false);

    const handleSave = () => {

        if (newTitle.trim() === '') return;

        updateTask(task.id, newTitle);

        setIsEditing(false);

    }

    return (
        <div className="task-item">
            {isEditing ? (<input value={newTitle} onChange={e => setNewTitle(e.target.value)} />
            ) : (
                <div>
                    <span className={task.completed ? 'completed' : ''}>{task.title}</span>
                    <span>{task.priority}</span>
                </div>
            )};
            {isEditing ? (
                <>
                    <button onClick={handleSave}>Сохранить</button>
                    <button onClick={() => { setNewTitle(task.title); setIsEditing(false); }}>Отмена</button>
                </>
            ) : (
                <div>
                    <button onClick={() => setIsEditing(true)}>Изменить</button>
                    <button onClick={() => toggleTask(task.id)}>{task.completed ? 'Вернуть' : 'готво'}</button>
                </div>
            )}
            <span>{task.title}</span>
            <div>
                <button onClick={() => setIsEditing(true)}>Изменить</button>
                <button onClick={() => toggleTask(task.id)}>{task.completed ? 'Вернуть' : 'готово'}</button>
                <button onClick={() => removeTask(task.id)}>Удалить</button>
            </div>
        </div>
    );
}


export default TaskItem;