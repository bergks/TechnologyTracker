import useTechnologies from "./useTechnologies.js";
import '../styles/Technology.css';

const Technology = (props) => {
    const {
        technology
    } = props;

    const {
        addTechnology,
        isTechnologyAdded,
        removeTechnology
    } = useTechnologies();

    const isAdded = isTechnologyAdded(technology.id);

    const handleAdd = () => {
        addTechnology(technology);
    };

    const handleRemove = () => {
        if (window.confirm(`Удалить "${technology.title}" из вашего трекера?`)) {
            removeTechnology(technology.id);
        }
    };

    const getDifficultyClass = (difficulty) => {
        switch(difficulty) {
            case 'beginner': return 'difficulty-beginner';
            case 'intermediate': return 'difficulty-intermediate';
            case 'advanced': return 'difficulty-advanced';
            default: return 'difficulty-beginner';
        }
    };

    return (
        <li className="technology-item">
            <div className={`technology-card ${isAdded ? 'added' : 'available'}`}>
                <div className="tech-header">
                    <h3>{technology.title}</h3>
                    <span className={`difficulty-badge ${getDifficultyClass(technology.difficulty)}`}>
                        {technology.difficulty === 'beginner' ? 'Начальный' :
                            technology.difficulty === 'intermediate' ? 'Средний' : 'Продвинутый'}
                    </span>
                </div>

                <p className="tech-description">{technology.description}</p>

                <div className="tech-meta">
                    <span className="tech-category">
                        {technology.category === 'frontend' ? 'Frontend' :
                            technology.category === 'backend' ? 'Backend' :
                                technology.category === 'database' ? 'База данных' :
                                    technology.category === 'devops' ? 'DevOps' : 'Другое'}
                    </span>
                </div>

                <div className="tech-actions">
                    {isAdded ? (
                        <>
                            <button
                                className="remove-button"
                                onClick={handleRemove}
                            >
                                ❌ Удалить из трекера
                            </button>
                            <span className="added-badge">Добавлено</span>
                        </>
                    ) : (
                        <button
                            className="add-button"
                            onClick={handleAdd}
                        >
                            ➕ Добавить в трекер
                        </button>
                    )}
                </div>
            </div>
        </li>
    );
};

export default Technology;