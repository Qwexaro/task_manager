import { useState } from "react";
import type { TaskItemProps } from "../interfaces/propses/Task.Item.Props";
import { useTasks } from "../context/Task.Context";

const TaskItem = ({ task }: TaskItemProps): React.JSX.Element => {

    const { removeTask, toggleTask, updateTask, toggleFavorite, toggleHidden } = useTasks();

    const [newTitle, setNewTitle] = useState(task.title);

    const [newPriority, setNewPriority] = useState(task.priority);

    const [isEditing, setIsEditing] = useState(false);

    const handleSave = () => {

        if (newTitle.trim() === "") return;

        updateTask(task.id, newTitle.trim(), newPriority);

        setIsEditing(false);

    };

    const handleCancel = () => {

        setNewTitle(task.title);

        setNewPriority(task.priority);

        setIsEditing(false);

    };

    return (
        <div className={`task-item ${task.completed ? "completed" : ""}`}>
            {isEditing ? (
                <>
                    <div className="task-item-content">
                        <input
                            type="text"
                            className="task-edit-input"
                            value={newTitle}
                            onChange={(e) => setNewTitle(e.target.value)}
                            autoFocus
                        />
                        <select
                            className="task-edit-select"
                            value={newPriority}
                            onChange={(e) => setNewPriority(e.target.value)}
                        >
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                        </select>
                    </div>
                    <div className="task-item-actions">
                        <button className="btn-save" onClick={handleSave}>Сохранить</button>
                        <button className="btn-cancel" onClick={handleCancel}>Отмена</button>
                    </div>
                </>
            ) : (
                <>
                    <div className="task-item-content">
                        <span className="task-title">{task.title}</span>
                        <span className={`priority ${task.priority}`}>{task.priority}</span>
                    </div>
                    <div className="task-item-actions">
                        <button className="btn-edit" onClick={() => setIsEditing(true)}>Изменить</button>
                        <button className="btn-toggle" onClick={() => toggleTask(task.id)}>
                            {task.completed ? "Вернуть" : "Готово"}
                        </button>
                        <button className="btn-delete" onClick={() => removeTask(task.id)}>Удалить</button>
                        <button
                            className={`btn-favorite ${task.isFavorite ? "active" : ""}`}
                            onClick={() => toggleFavorite(task.id)}
                        >
                            {task.isFavorite ? "Убрать из избранного" : "В избранное"}
                        </button>
                        <button
                            className="btn-hide"
                            onClick={() => toggleHidden(task.id)}
                        >
                            {task.isHidden ? "Вернуть в список" : "Скрыть задачу"}
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default TaskItem;
