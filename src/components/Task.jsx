import { useState } from 'react'
import "./Task.css"
import inprocessIcon from '../assets/icon-inprocess_white.png'
import checkIcon from '../assets/icon-check_white.png'
import uncompletedIcon from '../assets/circle-svgrepo-com.svg'
import moreIconWhite from '../assets/icon-more-white.svg'
import moreIconBlack from '../assets/icon-more-black.svg'
import { Link } from "react-router-dom";

const Task = (props) => {
    const {
        className = "",
        title,
        id,
        status = "default",
        description,
        onTaskStatusChange,
        deadline,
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

    const formatDate = (dateString) => {
        if (!dateString) return 'Срок не установлен';

        const date = new Date(dateString);
        return date.toLocaleDateString('ru-RU', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    };

    const getDaysRemaining = () => {
        if (!deadline) return null;

        const deadlineDate = new Date(deadline);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const diffTime = deadlineDate - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        return diffDays;
    };

    const getDeadlineText = () => {
        if (!deadline) return '';

        const daysRemaining = getDaysRemaining();

        if (daysRemaining < 0) {
            return '⏰ Срок истёк';
        } else if (daysRemaining === 0) {
            return '⏳ Срок сегодня';
        } else if (daysRemaining === 1) {
            return '⏳ Остался 1 день';
        } else {
            return `⏳ Осталось ${daysRemaining} дней`;
        }
    };

    return (
        <li className="task" id={id}>
            <div className="task-item__container">
                {/* Карточка теперь div, а не Link */}
                <div className={`task-item ${status} ${className}`}>
                    {/* Статус в левом верхнем углу */}
                    <div
                        className="task-item__status"
                        onClick={() => onTaskStatusChange(id, status)}
                    >
                        <img
                            src={getStatusIconPath()}
                            alt={`${status} icon`}
                            className="status-icon"
                        />
                    </div>

                    {/* Иконка more в правом верхнем углу - теперь единственная ссылка */}
                    <Link
                        to={`/technology/${id}`}
                        className="task-item__more-link"
                        title="Подробнее"
                    >
                        <img
                            src={getStatusMoreIconPath()}
                            alt="more info icon"
                            className="more-icon"
                        />
                    </Link>

                    {/* Заголовок */}
                    <div className="task-item__header">
                        <h3 className="task-item__title">{title}</h3>
                    </div>

                    {/* Описание */}
                    <div className="task-item__description">
                        <p className="task-item__description-text">
                            {description || "Описание отсутствует"}
                        </p>
                    </div>

                    {/* Срок выполнения в правом нижнем углу */}
                    <div className="task-item__deadline">
                        <span className={`deadline-text ${!deadline ? 'no-deadline' : ''}`}>
                            {formatDate(deadline)}
                        </span>
                        {deadline && (
                            <span className="deadline-info">
                                {getDeadlineText()}
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </li>
    )
}

export default Task