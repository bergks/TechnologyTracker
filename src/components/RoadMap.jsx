import {useCallback, useState} from "react";
import TasksList from "./TasksList.jsx";
import ProgressHeader from "./ProgressHeader.jsx";
import QuickActions from "./QuickActions.jsx";
import FilterTasks from "./FilterTasks.jsx";

const RoadMap = () => {

    const [tasks, setTasks] = useState([
        {id: 'task1', title: 'Task 1', isComplete: 'completed'},
        {id: 'task2', title: 'Task 2', isComplete: 'inprocess'},
        {id: 'task3', title: 'Task 3', isComplete: 'uncompleted'},
    ]);

    const [filter, setFilter] = useState('all');

    const changeFilter = (filterName) => {
        setFilter(filterName);
    }

    const getFilteredTasks = () => {
        switch(filter) {
            case 'completed':
                return tasks.filter(task => task.isComplete === 'completed');
            case 'inprocess':
                return tasks.filter(task => task.isComplete === 'inprocess');
            case 'uncompleted':
                return tasks.filter(task => task.isComplete === 'uncompleted');
            case 'all':
            default:
                return tasks;
        }
    }

    const changeTaskStatus = (id, status) => {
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

    return (
        <div className="RoadMap">
            <FilterTasks onChangeFilter = {changeFilter} />
            <ProgressHeader
            total = {tasks.length}
            inprocess = {tasks.filter(t => t.isComplete === 'inprocess').length}
            completed = {tasks.filter(t => t.isComplete === 'completed').length}
            uncompleted = {tasks.filter(t => t.isComplete === 'uncompleted').length}/>
            <QuickActions
            onAllCompleted = {markAllTasksCompleted}
            onResetAll = {resetAllTasks}
            onChooseRandom = {chooseRandomTask}/>
            <TasksList tasks={getFilteredTasks()}
                       onTaskStatusChange = {changeTaskStatus}/>
        </div>
    )
}

export default RoadMap