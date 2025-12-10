import useLocalStorage from "./useLocalStorage.js";
import {useState} from "react";

// Пустой массив - пользователь начинает с чистого листа
const initialUserTechnologies = [];

function useTechnologies() {
    // Технологии пользователя (добавленные им)
    const [userTechnologies, setUserTechnologies] = useLocalStorage('user_technologies', initialUserTechnologies);

    const [filter, setFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [randomTask, setRandomTask] = useState(null);

    // Добавить технологию к пользователю
    const addTechnology = (technology) => {
        // Проверяем, не добавлена ли уже
        if (userTechnologies.some(t => t.id === technology.id)) {
            alert(`Технология "${technology.title}" уже добавлена!`);
            return;
        }

        // Добавляем с базовыми полями пользователя
        setUserTechnologies(prev => [...prev, {
            ...technology,
            isComplete: 'uncompleted',
            notes: '',
            addedAt: new Date().toISOString(),
            isUserAdded: true
        }]);
    };

    const changeFilter = (filterName) => {
        setFilter(filterName);
    }

    // Удалить технологию у пользователя
    const removeTechnology = (id) => {
        setUserTechnologies(prev => prev.filter(tech => tech.id !== id));
    };

    // Проверить, добавлена ли технология пользователем
    const isTechnologyAdded = (id) => {
        return userTechnologies.some(tech => tech.id === id);
    };

    // Получить добавленные технологии
    const getAddedTechnologies = () => {
        return userTechnologies;
    };

    const updateTechnologyDeadline = (id, deadline) => {
        setUserTechnologies(prev =>
            prev.map((technology) => {
                if (technology.id === id) {
                    return {...technology, deadline: deadline};
                }
                return technology;
            }))
    }

    // Остальные функции работают ТОЛЬКО с userTechnologies
    const changeTaskStatus = (id, status) => {
        setUserTechnologies(prev =>
            prev.map((task) => {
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
        );
    };

    const changeTaskStatusInCard = (id, status) => {
        setUserTechnologies(prev =>
        prev.map((task) => {
            if (task.id === id) {
                return {...task, isComplete: status};
            }
            return task;
        }))
    }

    const changeNotes = (id, notes) => {
        setUserTechnologies(prev =>
            prev.map((task) => {
                if (task.id === id) {
                    return {...task, notes: notes};
                }
                return task;
            })
        );
    };

    const getFilteredTasks = () => {
        const tasksToFilter = filteredTasks ?? userTechnologies;

        switch(filter) {
            case 'completed':
                return tasksToFilter.filter(task => task.isComplete === 'completed');
            case 'inprocess':
                return tasksToFilter.filter(task => task.isComplete === 'inprocess');
            case 'uncompleted':
                return tasksToFilter.filter(task => task.isComplete === 'uncompleted');
            case 'all':
            default:
                return userTechnologies;
        }
    };

    // Обновляем функции для работы с userTechnologies
    const markAllTasksCompleted = () => {
        setUserTechnologies(prev =>
            prev.map((task) => ({
                ...task,
                isComplete: 'completed'
            }))
        );
    };

    const resetAllTasks = () => {
        setUserTechnologies(prev =>
            prev.map((task) => ({
                ...task,
                isComplete: 'uncompleted'
            }))
        );
    };

    const chooseRandomTask = () => {
        const uncompletedTasks = userTechnologies.filter(task => task.isComplete === 'uncompleted');
        if (uncompletedTasks.length === 0) {
            setRandomTask(null);
            return;
        }
        const randomIndex = Math.floor(Math.random() * uncompletedTasks.length);
        const selectedTask = uncompletedTasks[randomIndex];

        setUserTechnologies(prev =>
            prev.map((task) => {
                if (task.id === selectedTask.id) {
                    return {...task, isComplete: 'inprocess'};
                }
                return task;
            })
        );
        setRandomTask(selectedTask);
    };

    const clearSearchQuery = searchQuery.trim().toLowerCase();
    const filteredTasks = clearSearchQuery.length > 0
        ? userTechnologies.filter(({title}) => title.toLowerCase().includes(clearSearchQuery))
        : null;

    return {
        // Основные данные
        userTechnologies,
        addTechnology,
        removeTechnology,
        isTechnologyAdded,
        getAddedTechnologies,

        // Функции для работы с добавленными технологиями
        changeNotes,
        changeFilter,
        changeTaskStatus,
        changeTaskStatusInCard,
        updateTechnologyDeadline,
        getFilteredTasks,
        chooseRandomTask,
        resetAllTasks,
        markAllTasksCompleted,

        // Поиск и фильтрация
        setSearchQuery,
        searchQuery,
        filteredTasks,

        // Дополнительно
        randomTask
    };
}

export default useTechnologies;