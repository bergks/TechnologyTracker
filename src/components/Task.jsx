import {useState} from 'react'
import "./Task.css"
import inprocessIcon from '../assets/icon-inprocess_white.png'
import checkIcon from '../assets/icon-check_white.png'
import uncompletedIcon from '../assets/circle-svgrepo-com.svg'
import moreIconWhite from '../assets/icon-more-white.svg'
import moreIconBlack from '../assets/icon-more-black.svg'
import ModalMoreInfo from "./ModalMoreInfo.jsx";
import NotesArea from "./NotesArea.jsx";

const Task = (props) => {
    const {
        className = "",
        title,
        id,
        status = "default",
        onTaskStatusChange,
        onNotesChange,
        notes,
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

    const [notesIsVisible, setNotesIsVisible] = useState(false);

    const notesSection = (notesIsVisible) => {
        if (notesIsVisible) {
            return (
                <NotesArea notes={notes}
                           id = {id}
                onNotesChange={onNotesChange}/>
            )
        }
    }

    const getStatusMoreIconPath = () => {
        switch(status) {
            case "inprocess":
                return moreIconWhite;
            case "completed":
                return moreIconWhite;
            default:
                return moreIconBlack;
        }
    }

    return (
        <li
            className="task"
            id={id}
        >
            <div className={"task-item__continer"}>
                <div className={`task-item ${className}`}>
                    <div className="task-item__status-icon"
                         onClick = {(event) => {onTaskStatusChange(id, status)}}>
                        <img
                            src={getStatusIconPath()}
                            alt={`${status} icon`}
                            className="status-icon"
                        />
                    </div>
                    <div className="task-item__label">
                        {title}
                    </div>
                    <div className="task-item__status-icon"
                    onClick={(event) => setNotesIsVisible(!notesIsVisible)}>
                        <img
                            src={getStatusMoreIconPath()}
                            alt={`${status} icon`}
                            className="status-icon"
                        />
                    </div>
                </div>
                <div>
                    {notesSection(notesIsVisible)}
                </div>
            </div>
        </li>
)
}

export default Task