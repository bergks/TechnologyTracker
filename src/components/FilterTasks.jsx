const FilterTasks = (props) => {
    const {
        onChangeFilter
    } = props;
    return (
        <div className="filter-tasks__container">
            <button
                className = "filter-tasks__button filter-tasks__button-all"
                onClick={() => onChangeFilter('all')}
            >
                Все задания
            </button>

            <button
                className = "filter-tasks__button filter-tasks__button-completed"
                onClick={() => onChangeFilter('completed')}
            >
                Завершенные
            </button>

            <button
                className = "filter-tasks__button filter-tasks__button-inprocess"
                onClick={() => onChangeFilter('inprocess')}
            >
                Начатые
            </button>

            <button
                className = "filter-tasks__button filter-tasks__button-uncompleted"
                onClick={() => onChangeFilter('uncompleted')}
            >
                Не начатые
            </button>
        </div>
    )
}

export default FilterTasks;
