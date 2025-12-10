import "../styles/FilterTasks.css";

const FilterTasks = (props) => {
    const {
        onChangeFilter,
        currentFilter = 'all' // значение по умолчанию
    } = props;

    // Функция для проверки активного фильтра
    const isActive = (filterType) => currentFilter === filterType;

    return (
        <div className="filter-tasks__container">
            <div className="filter-tasks__buttons-row">
                <button
                    className = {`filter-tasks__button`}
                    onClick={() => onChangeFilter('all')}
                >
                    Все задания
                </button>

                <button
                    className = {`filter-tasks__button`}
                    onClick={() => onChangeFilter('completed')}
                >
                    Завершенные
                </button>

                <button
                    className = {`filter-tasks__button`}
                    onClick={() => onChangeFilter('inprocess')}
                >
                    Начатые
                </button>

                <button
                    className = {`filter-tasks__button`}
                    onClick={() => onChangeFilter('uncompleted')}
                >
                    Не начатые
                </button>
            </div>
        </div>
    )
}

export default FilterTasks;