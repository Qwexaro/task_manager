import type React from "react"
import type { TaskListProps } from "../interfaces/propses/Task.List.Props"
import TaskItem from "./Task.Item"

const TaskList = ({ tasks, removeTask, toggleTask, updateTask, toggleFavorite }: TaskListProps): React.JSX.Element =>
    tasks.length === 0 ? <p>Задач пока нет</p> :
        <div className="task-list">
            {tasks.map(task => (
                <TaskItem key={task.id} task={task} removeTask={removeTask} toggleTask={toggleTask} updateTask={updateTask} toggleFavorite={toggleFavorite} />
            ))}
        </div>

export default TaskList;