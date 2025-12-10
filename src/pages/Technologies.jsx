import { useState, useEffect } from "react";
import useTechnologiesAPI from "../hooks/useTechnolgiesAPI.js";
import Technology from "../components/Technology.jsx";
import Search from "../components/Search.jsx";
import useSearchWithDebounce from "../hooks/useSearchWithDebounce.js";
import useJsonImport from "../hooks/useJsonImport.js";
import "../styles/Technologies.css";

const Technologies = () => {
    const {
        technologies: APITechnologies,
        loading,
        error,
        refresh,
    } = useTechnologiesAPI();

    const {
        technologies: ImportTechnologies,
        importJson,
        handleDrop,
        handleDragOver,
        handleDragLeave,
        isDragging,
        status: importStatus,
        clearImportedData,
        getFileName
    } = useJsonImport();

    const [viewStatus, setViewStatus] = useState('api');
    const [allTechnologies, setAllTechnologies] = useState(APITechnologies);
    const [importFileName, setImportFileName] = useState('');

    // Получаем имя сохраненного файла
    useEffect(() => {
        const fileName = getFileName();
        if (fileName) {
            setImportFileName(fileName);
        }
    }, [ImportTechnologies, getFileName]);

    // Обновляем allTechnologies при изменении APITechnologies
    useEffect(() => {
        if (viewStatus === 'api') {
            setAllTechnologies(APITechnologies);
        }
    }, [APITechnologies, viewStatus]);

    // Обновляем allTechnologies при изменении ImportTechnologies
    useEffect(() => {
        if (viewStatus === 'import') {
            setAllTechnologies(ImportTechnologies);
        }
    }, [ImportTechnologies, viewStatus]);

    const {
        searchQuery,
        setSearchQuery,
        debouncedQuery,
        filteredItems: filteredTechnologies,
        totalCount,
        filteredCount,
        resetSearch
    } = useSearchWithDebounce(allTechnologies, ['title', 'description', 'category', 'difficulty']);

    const changeViewStatus = (status) => {
        setViewStatus(status);
        if (status === 'api') {
            setAllTechnologies(APITechnologies);
        } else if (status === 'import') {
            setAllTechnologies(ImportTechnologies);
        }
    };

    // Обработчик для импорта файла
    const handleFileInput = (event) => {
        importJson(event);
        if (viewStatus !== 'import') {
            setViewStatus('import');
        }
    };

    // Для drag-and-drop
    const handleDropWithCallback = (e) => {
        handleDrop(e);
        if (viewStatus !== 'import') {
            setViewStatus('import');
        }
    };

    // Проверяем, есть ли импортированные данные
    const hasImportedData = ImportTechnologies.length > 0;

    // Удаление импортированных данных
    const handleClearImport = () => {
        if (window.confirm('Удалить импортированные данные?')) {
            clearImportedData();
            setImportFileName('');
            if (viewStatus === 'import') {
                setViewStatus('api');
            }
        }
    };

    if (loading && viewStatus === 'api') {
        return (
            <div className="loading-state">
                <div className="spinner"></div>
                <p>Загружаем технологии из API...</p>
            </div>
        );
    }

    if (error && viewStatus === 'api') {
        return (
            <div className="error-state">
                <h3>⚠️ Ошибка загрузки</h3>
                <p>{error}</p>
                <button onClick={refresh}>Повторить</button>
            </div>
        );
    }

    // Функция для отображения правильного состояния "нет результатов"
    const renderNoResults = () => {
        if (debouncedQuery.trim()) {
            return (
                <>
                    <div className="no-results-icon">🔍</div>
                    <h3>Ничего не найдено</h3>
                    <p>По запросу "{debouncedQuery}" не найдено ни одной технологии</p>
                    <button onClick={resetSearch} className="clear-search-button">
                        ✕ Показать все технологии
                    </button>
                </>
            );
        }

        if (viewStatus === 'api') {
            return (
                <>
                    <div className="no-results-icon">📚</div>
                    <h3>Технологий пока нет</h3>
                    <p>Не удалось загрузить список технологий</p>
                    <button onClick={refresh} className="refresh-button">
                        Попробовать снова
                    </button>
                </>
            );
        } else { // viewStatus === 'import'
            return (
                <>
                    <div className="no-results-icon">📁</div>
                    <h3>Нет импортированных данных</h3>
                    <p>Для просмотра импортированных технологий загрузите JSON файл</p>
                    <div>
                        {/* Скрытый input для импорта */}
                        <input
                            type="file"
                            accept=".json"
                            onChange={handleFileInput}
                            style={{ display: 'none' }}
                            id="file-input-import"
                        />
                        <button
                            onClick={() => document.getElementById('file-input-import')?.click()}
                            className="import-button"
                        >
                            📤 Загрузить JSON файл
                        </button>
                    </div>

                    {/* Drag & Drop зона */}
                    <div
                        className={`drag-drop-zone ${isDragging ? 'dragging' : ''}`}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDropWithCallback}
                    >
                        <div className="drag-drop-content">
                            <div className="drag-drop-icon">📁</div>
                            <p>Или перетащите JSON файл сюда</p>
                        </div>
                    </div>
                </>
            );
        }
    };

    return (
        <div className="technologies-page">
            <header className="page-header">
                <h1>📚 Все технологии Machine Learning</h1>
                <p>Выберите технологии для изучения. Добавленные будут отображаться на главной странице.</p>

                {/* Переключатель режимов */}
                <div className="view-toggle">
                    <button
                        className={viewStatus === 'api' ? 'active' : ''}
                        onClick={() => changeViewStatus('api')}
                    >
                        API
                    </button>

                    <button
                        className={viewStatus === 'import' ? 'active' : ''}
                        onClick={() => {
                            if (hasImportedData) {
                                changeViewStatus('import');
                            } else {
                                // Если нет импортированных данных, показываем input
                                document.getElementById('file-input')?.click();
                            }
                        }}
                    >
                        Импорт {hasImportedData && `(${ImportTechnologies.length})`}
                    </button>
                </div>

                {/* Кнопка удаления импортированных данных */}
                {hasImportedData && (
                    <button onClick={handleClearImport} className="clear-import-btn">
                        🗑️ Очистить импорт
                    </button>
                )}

                {/* Статус импорта */}
                {importStatus && (
                    <div className={`import-status ${importStatus.includes('✅') ? 'success' : importStatus.includes('❌') ? 'error' : ''}`}>
                        {importStatus}
                    </div>
                )}

                {/* Скрытый input для импорта */}
                <input
                    id="file-input"
                    type="file"
                    accept=".json"
                    onChange={handleFileInput}
                    style={{ display: 'none' }}
                />

                {/* Информация о файле */}
                {viewStatus === 'import' && importFileName && (
                    <div className="file-info">
                        Файл: {importFileName}
                    </div>
                )}

                <div className="controls">
                    <Search
                        value={searchQuery}
                        onInput={setSearchQuery}
                        placeholder="Поиск по названию, описанию, категории или сложности..."
                    />
                    <button onClick={refresh} className="refresh-button">
                        🔄 Обновить список
                    </button>
                </div>

                <div className="stats">
                    <span>Всего: {totalCount}</span>
                    <span>Найдено: {filteredCount}</span>
                    {debouncedQuery.trim() && (
                        <button
                            onClick={resetSearch}
                            className="clear-search-button"
                        >
                            ✕ Очистить поиск
                        </button>
                    )}
                </div>
            </header>

            <div className="technologies-grid">
                {filteredTechnologies.length > 0 ? (
                    filteredTechnologies.map(tech => (
                        <Technology
                            key={tech.id}
                            technology={tech}
                            searchQuery={debouncedQuery}
                        />
                    ))
                ) : (
                    <div className="no-results">
                        {renderNoResults()}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Technologies;