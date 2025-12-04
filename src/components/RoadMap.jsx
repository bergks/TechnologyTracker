import TasksList from "./TasksList.jsx";
import ProgressHeader from "./ProgressHeader.jsx";

const RoadMap = () => {
    const tasks = [
        {id: 'task1', title: 'Task 1', isComplete: 'completed'},
        {id: 'task2', title: 'Task 2', isComplete: 'inprocess'},
        {id: 'task3', title: 'Task 3', isComplete: 'uncompleted'},
    ]

    return (
        <div className="RoadMap">
            <TasksList tasks={tasks}/>
            <ProgressHeader
            total = {tasks.length}
            inprocess = {tasks.filter(t => t.isComplete === 'inprocess').length}
            completed = {tasks.filter(t => t.isComplete === 'completed').length}
            uncompleted = {tasks.filter(t => t.isComplete === 'uncompleted').length}/>
        </div>
    )
}

export default RoadMap