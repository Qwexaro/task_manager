import type { TaskItemProps } from "../interfaces/propses/Task.Item.Props";

const TaskItem = ({ task, removeTask, toggleTask }: TaskItemProps): React.JSX.Element =>
    <div className="task-item">
        <span>{task.title}</span>
        <div>
            <button onClick={() => toggleTask(task.id)}>{task.completed ? 'Вернуть' : 'готово'} </button>
            <button onClick={() => removeTask(task.id)}>Удалить</button>
        </div>
    </div>;

export default TaskItem;