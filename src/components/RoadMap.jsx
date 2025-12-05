import {useEffect, useState} from "react";
import useTechnologies from "./useTechnologies.js";
import TasksList from "./TasksList.jsx";
import ProgressHeader from "./ProgressHeader.jsx";
import QuickActions from "./QuickActions.jsx";
import FilterTasks from "./FilterTasks.jsx";
import Search from "./Search.jsx";
import filterTasks from "./FilterTasks.jsx";

const RoadMap = () => {

    {/*const [tasks, setTasks] = useState(() => {
            const savedTasks = localStorage.getItem("tasks");

            if (savedTasks) {
                return JSON.parse(savedTasks);
            } else {
                return [
                    {id: 'task1', title: 'Task 1', isComplete: 'completed', description: 'Task1 description', notes: ''},
                    {id: 'task2', title: 'Task 2', isComplete: 'inprocess', description: 'Task2 description', notes: ''},
                    {id: 'task3', title: 'Task 3', isComplete: 'uncompleted', description: 'Task3 description', notes: ''},
                ];
            }
        }
    );*/}

    {/*const [filter, setFilter] = useState('all');

    const [searchQuery, setSearchQuery] = useState('');

    const changeFilter = (filterName) => {
        setFilter(filterName);
    }

    const getFilteredTasks = () => {
        const tasksToFilter = filteredTasks ?? tasks;

        switch(filter) {
            case 'completed':
                return tasksToFilter.filter(task => task.isComplete === 'completed');
            case 'inprocess':
                return tasksToFilter.filter(task => task.isComplete === 'inprocess');
            case 'uncompleted':
                return tasksToFilter.filter(task => task.isComplete === 'uncompleted');
            case 'all':
            default:
                return tasks;
        }
    }*/}

    {/*const changeTaskStatus = (id, status) => {
        setTasks(
            tasks.map((task) => {
                if (task.id === id) {
                    if (status === 'completed') {
                        return{...task, isComplete: 'uncompleted'};
                    }
                    else if (status === 'uncompleted') {
                        return {...task, isComplete: 'inprocess'};
                    }
                    else if (status === 'inprocess') {
                        return {...task, isComplete: 'completed'};
                    }
                }
                return task;
            })
        )
    }*/}

    {/*const changeNotes = (id, notes) => {
        setTasks(tasks.map((task) => {
            if (task.id === id) {
                return {...task, notes: notes};
            }
            return task;
        }))
    }

    const markAllTasksCompleted = () => {
        setTasks (
            tasks.map((task) => {
                return {...task, isComplete: 'completed'};
            })
        )
    }

    const resetAllTasks = () => {
        setTasks (
            tasks.map((task) => {
                return {...task, isComplete: 'uncompleted'};
            })
        )
    }

    const chooseRandomTask = () => {
        const uncompletedTasks = tasks.filter(task => task.isComplete === 'uncompleted');
        if (uncompletedTasks.length === 0) {
            alert('Все задания уже выполнены или в процессе.\nНельзя выбрать новое задание!')
            return;
        }
        const randomTaskId = Math.floor(Math.random() * uncompletedTasks.length);
        setTasks(
            tasks.map((task) => {
                if (task.id === uncompletedTasks[randomTaskId].id) {
                    alert(`Выбрано задание ${task.title}`)
                    return {...task, isComplete: 'inprocess'};
                }
                return task;
            })
        )
    }

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks])

    const clearSearchQuery = searchQuery.trim().toLowerCase();
    const filteredTasks = clearSearchQuery.length > 0
        ? tasks.filter(({title}) => title.toLowerCase().includes(clearSearchQuery))
        : null;*/}

    const {technologies,
        changeNotes,
        changeTaskStatus,
        changeFilter,
        getFilteredTasks,
        chooseRandomTask,
        resetAllTasks,
        markAllTasksCompleted,
        setSearchQuery,
        searchQuery,
        filteredTasks,
        randomTask} = useTechnologies();

    return (
        <div className="RoadMap">
            <FilterTasks onChangeFilter = {changeFilter} />
            <ProgressHeader
            total = {technologies.length}
            inprocess = {technologies.filter(t => t.isComplete === 'inprocess').length}
            completed = {technologies.filter(t => t.isComplete === 'completed').length}
            uncompleted = {technologies.filter(t => t.isComplete === 'uncompleted').length}/>
            <QuickActions
            onAllCompleted = {markAllTasksCompleted}
            onResetAll = {resetAllTasks}
            onChooseRandom = {chooseRandomTask}
            randomTask = {randomTask}/>
            <Search
            value = {searchQuery}
            onInput = {setSearchQuery}/>
            <TasksList tasks={getFilteredTasks()}
                        filteredTasks ={filteredTasks}
                       onTaskStatusChange = {changeTaskStatus}
            onNotesChange = {changeNotes}/>
        </div>
    )
}

export default RoadMap