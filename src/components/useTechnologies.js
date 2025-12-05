import useLocalStorage from "./useLocalStorage.js";
import {useState} from "react";

const initialTasks = [
    {id: 'task1', title: 'Task 1', isComplete: 'completed', description: 'Task1 description', notes: ''},
    {id: 'task2', title: 'Task 2', isComplete: 'inprocess', description: 'Task2 description', notes: ''},
    {id: 'task3', title: 'Task 3', isComplete: 'uncompleted', description: 'Task3 description', notes: ''},
]

function useTechnologies() {
    const [technologies, setTechnologies] = useLocalStorage('technologies',
        initialTasks);

    const [filter, setFilter] = useState('all');

    const [searchQuery, setSearchQuery] = useState('');

    const [randomTask, setRandomTask] = useState(null);

    const changeFilter = (filterName) => {
        setFilter(filterName);
    }

    const getFilteredTasks = () => {
        const tasksToFilter = filteredTasks ?? technologies;

        switch(filter) {
            case 'completed':
                return tasksToFilter.filter(task => task.isComplete === 'completed');
            case 'inprocess':
                return tasksToFilter.filter(task => task.isComplete === 'inprocess');
            case 'uncompleted':
                return tasksToFilter.filter(task => task.isComplete === 'uncompleted');
            case 'all':
            default:
                return technologies;
        }
    }

    const changeTaskStatus = (id, status) => {
        setTechnologies(
            technologies.map((task) => {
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
    }

    const changeNotes = (id, notes) => {
        setTechnologies(technologies.map((task) => {
            if (task.id === id) {
                return {...task, notes: notes};
            }
            return task;
        }))
    }

    const markAllTasksCompleted = () => {
        setTechnologies (
            technologies.map((task) => {
                return {...task, isComplete: 'completed'};
            })
        )
    }

    const resetAllTasks = () => {
        setTechnologies (
            technologies.map((task) => {
                return {...task, isComplete: 'uncompleted'};
            })
        )
    }

    const chooseRandomTask = () => {
        const uncompletedTasks = technologies.filter(task => task.isComplete === 'uncompleted');
        if (uncompletedTasks.length === 0) {
            setRandomTask(null);
            return;
        }
        const randomTaskId = Math.floor(Math.random() * uncompletedTasks.length);
        setTechnologies(
            technologies.map((task) => {
                if (task.id === uncompletedTasks[randomTaskId].id) {
                    return {...task, isComplete: 'inprocess'};
                }
                return task;
            })
        )
        setRandomTask(uncompletedTasks[randomTaskId]);
    }

    const clearSearchQuery = searchQuery.trim().toLowerCase();
    const filteredTasks = clearSearchQuery.length > 0
        ? technologies.filter(({title}) => title.toLowerCase().includes(clearSearchQuery))
        : null;

    return {
    technologies,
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
    randomTask,}
}

export default useTechnologies;