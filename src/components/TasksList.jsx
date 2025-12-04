import Task from "./Task.jsx";
import './TasksList.css'

const TasksList = (props) => {
    const {
        tasks = [],
    } = props

    return (
        <ul className="tasks-list">
            {tasks.map((task) =>
                <Task
                className= {task.isComplete}
                title={task.title}
                id = {task.id}
                key={task.id}
                status = {task.isComplete}/>
            )}
        </ul>
    )
}

export default TasksList