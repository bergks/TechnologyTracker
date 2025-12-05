import "./Task.css"
import inprocessIcon from '../assets/icon-inprocess_white.png'
import checkIcon from '../assets/icon-check_white.png'
import uncompletedIcon from '../assets/circle-svgrepo-com.svg'

const Task = (props) => {
    const {
        className = "",
        title,
        id,
        status = "default",
        onTaskStatusChange,
    } = props;

    const getStatusIconPath = () => {
        switch(status) {
            case "inprocess":
                return inprocessIcon;
            case "completed":
                return checkIcon;
            default:
                return uncompletedIcon;
        }
    };

    return (
        <li
            className={`task-item ${className}`}
            id={id}
            onClick = {(event) => {onTaskStatusChange(id, status)}}
        >
            <div className="task-item__status-icon">
                <img
                    src={getStatusIconPath()}
                    alt={`${status} icon`}
                    className="status-icon"
                />
            </div>
            <div className="task-item__label">
                {title}
            </div>
        </li>
    )
}

export default Task