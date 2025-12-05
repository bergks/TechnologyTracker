import Task from "./Task.jsx";
import './TasksList.css'

const TasksList = (props) => {
    const {
        tasks = [],
        onTaskStatusChange,
    } = props

    const hasTasks = tasks.length > 0

    if (!hasTasks) {
        return (<div className="task__empty-message">Заданий нет</div>)
    }
    return (
        <ul className="tasks-list">
            {tasks.map((task) =>
                <Task
                className= {task.isComplete}
                title={task.title}
                id = {task.id}
                key={task.id}
                status = {task.isComplete}
                onTaskStatusChange = {onTaskStatusChange}/>
            )}
        </ul>
    )
}

export default TasksList