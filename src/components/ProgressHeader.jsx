import ProgressBar from "./ProgressBar.jsx";
import ProgressInfo from "./ProgressInfo.jsx";
import './ProgressHeader.css'

const ProgressHeader = props => {
    const {
        total,
        completed,
        inprocess,
        uncompleted,
        technologies = [] // получаем все технологии для анализа
    } = props

    // Расчет процентов для прогресс баров
    const completedPercent = total > 0 ? Math.round((completed / total) * 100) : 0;
    const inprocessPercent = total > 0 ? Math.round((inprocess / total) * 100) : 0;
    const uncompletedPercent = total > 0 ? Math.round((uncompleted / total) * 100) : 0;

    // Анализ дедлайнов
    const withDeadline = technologies.filter(tech => tech.deadline).length;
    const withoutDeadline = total - withDeadline;
    const withDeadlinePercent = total > 0 ? Math.round((withDeadline / total) * 100) : 0;
    const withoutDeadlinePercent = total > 0 ? Math.round((withoutDeadline / total) * 100) : 0;

    // Анализ сложности
    const beginnerTechs = technologies.filter(tech => tech.difficulty === 'beginner').length;
    const intermediateTechs = technologies.filter(tech => tech.difficulty === 'intermediate').length;
    const advancedTechs = technologies.filter(tech => tech.difficulty === 'advanced').length;

    const beginnerPercent = total > 0 ? Math.round((beginnerTechs / total) * 100) : 0;
    const intermediatePercent = total > 0 ? Math.round((intermediateTechs / total) * 100) : 0;
    const advancedPercent = total > 0 ? Math.round((advancedTechs / total) * 100) : 0;

    const getDifficultyLabel = (level) => {
        switch(level) {
            case 'beginner': return 'Начальный';
            case 'intermediate': return 'Средний';
            case 'advanced': return 'Продвинутый';
            default: return level;
        }
    };

    return (
        <div className="progress-header">
            <div className="progress-header-grid">

                {/* Первый блок - прогресс бары по статусам */}
                <div className="progress-section">
                    <h3>Прогресс по статусам</h3>
                    <div>
                        <ProgressInfo
                            total={total}
                            info={completed}
                            status="completed"
                        />
                        <ProgressBar
                            total={total}
                            info='completed'
                            part={completed}
                        />
                    </div>

                    <div>
                        <ProgressInfo
                            total={total}
                            info={inprocess}
                            status="inprocess"
                        />
                        <ProgressBar
                            total={total}
                            info='inprocess'
                            part={inprocess}/>
                    </div>
                    <div>
                        <ProgressInfo
                            total={total}
                            info={uncompleted}
                            status="uncompleted"
                        />
                        <ProgressBar
                            total={total}
                            info='uncompleted'
                            part={uncompleted}/>
                    </div>
                </div>

                {/* Второй блок - дедлайны */}
                <div className="deadlines-section">
                    <h3>Сроки выполнения</h3>
                    <div className="deadlines-stats">
                        <div className="deadline-item">
                            <span className="deadline-label">С дедлайном</span>
                            <span className="deadline-count">{withDeadline}</span>
                            <span className="deadline-percent">{withDeadlinePercent}%</span>
                        </div>
                        <ProgressBar
                            total={total}
                            info='withDeadline'
                            part={withDeadline}/>

                        <div className="deadline-item">
                            <span className="deadline-label">Без дедлайна</span>
                            <span className="deadline-count">{withoutDeadline}</span>
                            <span className="deadline-percent">{withoutDeadlinePercent}%</span>
                        </div>
                        <ProgressBar
                            total={total}
                            info='withoutDeadline'
                            part={withoutDeadline}/>
                    </div>
                </div>

                {/* Третий блок - сложность (занимает всю ширину) */}
                <div className="difficulty-section">
                    <h3>Распределение по сложности</h3>
                    <div className="difficulty-bars">
                        <div className="difficulty-item beginner">
                            <span className="difficulty-icon">🎯</span>
                            <h4 className="difficulty-title">{getDifficultyLabel('beginner')}</h4>
                            <div className="difficulty-count">{beginnerTechs}</div>
                            <p className="difficulty-percent">{beginnerPercent}% от общего количества</p>
                        </div>

                        <div className="difficulty-item intermediate">
                            <span className="difficulty-icon">⚡</span>
                            <h4 className="difficulty-title">{getDifficultyLabel('intermediate')}</h4>
                            <div className="difficulty-count">{intermediateTechs}</div>
                            <p className="difficulty-percent">{intermediatePercent}% от общего количества</p>
                        </div>

                        <div className="difficulty-item advanced">
                            <span className="difficulty-icon">🏆</span>
                            <h4 className="difficulty-title">{getDifficultyLabel('advanced')}</h4>
                            <div className="difficulty-count">{advancedTechs}</div>
                            <p className="difficulty-percent">{advancedPercent}% от общего количества</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProgressHeader;