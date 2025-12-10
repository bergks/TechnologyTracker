import Task from "./Task.jsx";
import './TasksList.css'

const TasksList = (props) => {
    const {
        tasks = [],
        onTaskStatusChange,
        filteredTasks,
    } = props

    const hasTasks = tasks.length > 0
    const isEmptyFilteredTasks = filteredTasks?.length === 0;

    if (!hasTasks) {
        return (<div className="task__empty-message">Заданий нет</div>)
    }

    if (hasTasks && isEmptyFilteredTasks) {
        return (<div className="todo__empty-message">Задания не найдены</div>)
    }

    return (
        <ul className="tasks-list">
            {(filteredTasks ?? tasks).map((task) =>
                <Task
                    key={task.id}
                    className={task.isComplete}
                    title={task.title}
                    id={task.id}
                    description={task.description}
                    status={task.isComplete}
                    deadline={task.deadline}
                    onTaskStatusChange={onTaskStatusChange}
                />
            )}
        </ul>
    )
}

export default TasksList