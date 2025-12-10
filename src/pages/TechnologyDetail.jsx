import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import UseTechnologies from "../components/useTechnologies.js";
import NotesArea from "../components/NotesArea.jsx";
import ModalMoreInfo from "../components/ModalMoreInfo.jsx";
import '../styles/TechnologyDetail.css';

const TechnologyDetail = () => {
    const {
        userTechnologies: technologies,
        changeNotes,
        changeTaskStatusInCard,
        updateTechnologyDeadline
    } = UseTechnologies();

    const {id} = useParams();
    const technology = technologies.find((tech) => tech.id === id);
    const [isOpenModalTime, setIsOpenModalTime] = useState(false);
    const [deadline, setDeadline] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Инициализация формы при открытии модалки
    useEffect(() => {
        if (technology && isOpenModalTime) {
            setDeadline(technology.deadline || '');
            setError('');
        }
    }, [technology, isOpenModalTime]);

    const validateDeadline = (date) => {
        if (!date) {
            return ''; // Пустая дата - это нормально
        }

        const deadlineDate = new Date(date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (deadlineDate < today) {
            return 'Дедлайн не может быть в прошлом';
        }

        return '';
    };

    const handleDeadlineChange = (e) => {
        const newDeadline = e.target.value;
        setDeadline(newDeadline);
        setError(validateDeadline(newDeadline));
    };

    const handleSaveDeadline = async () => {
        const validationError = validateDeadline(deadline);
        if (validationError) {
            setError(validationError);
            return;
        }

        setIsSubmitting(true);

        try {
            await updateTechnologyDeadline(id, deadline || null);
            setIsOpenModalTime(false);
            setError('');
        } catch (err) {
            setError('Ошибка при сохранении дедлайна');
            console.error('Ошибка сохранения:', err);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleResetDeadline = () => {
        setDeadline('');
        setError('');
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'Не установлен';

        const date = new Date(dateString);
        return date.toLocaleDateString('ru-RU', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    };

    const getStatusText = (status) => {
        switch(status) {
            case 'uncompleted': return 'Не начато';
            case 'inprocess': return 'В процессе';
            case 'completed': return 'Завершено';
            default: return status;
        }
    };

    const getDifficultyText = (difficulty) => {
        switch(difficulty) {
            case 'beginner': return 'Начальный';
            case 'intermediate': return 'Средний';
            case 'advanced': return 'Продвинутый';
            default: return difficulty;
        }
    };

    const getCategoryText = (category) => {
        switch(category) {
            case 'frontend': return 'Frontend';
            case 'backend': return 'Backend';
            case 'database': return 'База данных';
            case 'devops': return 'DevOps';
            case 'other': return 'Другое';
            default: return category;
        }
    };

    const getDaysRemaining = (deadlineDate) => {
        if (!deadlineDate) return null;

        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const deadline = new Date(deadlineDate);

        const diffTime = deadline - today;
        return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    };

    const getDeadlineStatusText = () => {
        if (!technology.deadline) return '';

        const days = getDaysRemaining(technology.deadline);

        if (days < 0) {
            return '⏰ Срок истёк';
        } else if (days === 0) {
            return '⏳ Срок сегодня';
        } else if (days === 1) {
            return '⏳ Остался 1 день';
        } else {
            return `⏳ Осталось ${days} дней`;
        }
    };

    if (!technology) {
        return (
            <div className="technology-not-found">
                <h1>Технология не найдена</h1>
                <p>Технология с id {id} не существует</p>
                <Link to="/home" className="back-link">
                    ← Назад к списку
                </Link>
            </div>
        );
    }

    return (
        <div className="technology-detail">
            <div className="detail-header">
                <Link to="/home" className="back-link">
                    ← Назад
                </Link>
                <div className="header-actions">
                    <button
                        onClick={() => setIsOpenModalTime(true)}
                        className="btn-change-deadline"
                        aria-label="Изменить срок изучения"
                    >
                        Изменить срок
                    </button>

                    <select
                        value={technology.isComplete}
                        onChange={(event) => changeTaskStatusInCard(technology.id, event.target.value)}
                        className="status-select"
                        aria-label="Статус изучения"
                        id="seectStatus"
                    >
                        <option name="1" value="uncompleted">Не начато</option>
                        <option name="2" value="inprocess">В процессе</option>
                        <option name="3" value="completed">Завершено</option>
                    </select>
                </div>
            </div>

            <div className="technology-content">
                <div className="technology-card">
                    <h1 className="technology-title">{technology.title}</h1>

                    {/* Статус и метаинформация */}
                    <div className="technology-section">
                        <h2 className="section-title">Информация о технологии</h2>

                        <div className="technology-status">
                            <span className={`status-badge ${technology.isComplete}`}>
                                {getStatusText(technology.isComplete)}
                            </span>
                        </div>

                        <div className="technology-meta">
                            <div className="meta-item">
                                <span className="meta-label">Категория:</span>
                                <span className="meta-value">{getCategoryText(technology.category)}</span>
                            </div>

                            <div className="meta-item">
                                <span className="meta-label">Сложность:</span>
                                <span className={`meta-value difficulty-badge ${technology.difficulty}`}>
                                    {getDifficultyText(technology.difficulty)}
                                </span>
                            </div>

                            <div className="meta-item">
                                <span className="meta-label">Срок изучения:</span>
                                <span className={`meta-value ${!technology.deadline ? 'no-deadline' : ''}`}>
                                    {formatDate(technology.deadline)}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Дедлайн */}
                    <div className="deadline-section">
                        <h2 className="section-title">Срок изучения</h2>
                        <div className="deadline-display">
                            <span className={`deadline-text ${!technology.deadline ? 'no-deadline' : ''}`}>
                                {formatDate(technology.deadline)}
                            </span>
                            {technology.deadline && (
                                <span className="deadline-info">
                                    {getDeadlineStatusText()}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Описание */}
                    <div className="description-section">
                        <h2 className="section-title">Описание</h2>
                        <p className="description-text">{technology.description || 'Описание отсутствует'}</p>
                    </div>

                    {/* Ресурсы */}
                    {(technology.resources && technology.resources.length > 0) && (
                        <div className="resources-section">
                            <h2 className="section-title">Ресурсы для изучения</h2>
                            <ul className="resources-list">
                                {technology.resources.map((resource, index) => (
                                    <li key={index} className="resource-item">
                                        <a
                                            href={resource.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="resource-link"
                                        >
                                            <span className="resource-icon">🔗</span>
                                            <span>{resource.name}</span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Заметки */}
                    <div className="notes-section">
                        <NotesArea
                            notes={technology.notes}
                            onNotesChange={changeNotes}
                            id={technology.id}
                        />
                    </div>
                </div>
            </div>

            <ModalMoreInfo
                isOpen={isOpenModalTime}
                onClose={() => setIsOpenModalTime(false)}
                title="Изменение сроков изучения"
            >
                <div className="deadline-form">
                    <div className="form-group">
                        <label htmlFor="deadline-input" className="form-label">
                            Установите срок изучения
                            <span className="optional-marker"> (необязательно)</span>
                        </label>
                        <input
                            id="deadline-input"
                            type="date"
                            value={deadline}
                            onChange={handleDeadlineChange}
                            className={`form-input ${error ? 'error' : ''}`}
                            min={new Date().toISOString().split('T')[0]}
                            aria-required="false"
                            aria-invalid={!!error}
                            aria-describedby={error ? "deadline-error" : undefined}
                        />
                        {error && (
                            <span
                                id="deadline-error"
                                className="error-message"
                                role="alert"
                                aria-live="polite"
                            >
                                ⚠️ {error}
                            </span>
                        )}
                    </div>

                    <div className="form-info">
                        <p className="hint">
                            <strong>Совет:</strong> Установите реалистичный дедлайн для планирования обучения.
                        </p>
                        <p className="hint">
                            Оставьте поле пустым, если хотите изучать без конкретного срока.
                        </p>
                    </div>

                    <div className="form-actions">
                        <button
                            type="button"
                            onClick={handleResetDeadline}
                            className="btn-secondary"
                            disabled={isSubmitting}
                        >
                            Сбросить срок
                        </button>

                        <div className="action-buttons">
                            <button
                                type="button"
                                onClick={() => setIsOpenModalTime(false)}
                                className="btn-cancel"
                                disabled={isSubmitting}
                            >
                                Отмена
                            </button>

                            <button
                                type="button"
                                onClick={handleSaveDeadline}
                                className="btn-primary"
                                disabled={isSubmitting || !!error}
                                aria-busy={isSubmitting}
                            >
                                {isSubmitting ? 'Сохранение...' : 'Сохранить'}
                            </button>
                        </div>
                    </div>
                </div>
            </ModalMoreInfo>
        </div>
    );
}

export default TechnologyDetail;