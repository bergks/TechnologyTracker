import Technology from "./Technology.jsx";
import '../styles/TechnologiesList.css';

const TechnologiesList = (props) => {
    const {
        technologies = [],
    } = props

    const hasTasks = technologies?.length > 0

    if (!hasTasks) {
        return (<div className="task__empty-message">Заданий нет</div>)
    }

    return (
        <ul className="tasks-list">
            {technologies?.map((task) =>
                <Technology
                    technology = {task}
                    key={task.id}
                />
            )}
        </ul>
    )
}

export default TechnologiesList;