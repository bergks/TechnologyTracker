
import useTechnologies from "./useTechnologies.js";
import TasksList from "./TasksList.jsx";
import ProgressHeader from "./ProgressHeader.jsx";
import QuickActions from "./QuickActions.jsx";
import FilterTasks from "./FilterTasks.jsx";
import Search from "./Search.jsx";

const RoadMap = () => {


    const {userTechnologies: technologies,

        // Функции для работы с добавленными технологиями
        changeNotes,
        changeTaskStatus,
        changeFilter,
        getFilteredTasks,
        chooseRandomTask,
        resetAllTasks,
        markAllTasksCompleted,

        // Поиск и фильтрация
        setSearchQuery,
        searchQuery,
        filteredTasks,

        // Дополнительно
        randomTask} = useTechnologies();

    return (
        <div className="RoadMap">

            <QuickActions
            onAllCompleted = {markAllTasksCompleted}
            onResetAll = {resetAllTasks}
            onChooseRandom = {chooseRandomTask}
            randomTask = {randomTask}/>
            <Search
            value = {searchQuery}
            onInput = {setSearchQuery}/>
            <FilterTasks onChangeFilter = {changeFilter} />
            <TasksList tasks={getFilteredTasks()}
                        filteredTasks ={filteredTasks}
                       onTaskStatusChange = {changeTaskStatus}
            onNotesChange = {changeNotes}/>
        </div>
    )
}

export default RoadMap