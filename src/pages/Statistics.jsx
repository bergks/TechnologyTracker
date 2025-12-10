import ProgressHeader from "../components/ProgressHeader.jsx";
import useTechnologies from "../components/useTechnologies.js";

const Statistics = () => {
    const {userTechnologies: technologies} = useTechnologies();

    return (
        <ProgressHeader
            total={technologies.length}
            inprocess={technologies.filter(t => t.isComplete === 'inprocess').length}
            completed={technologies.filter(t => t.isComplete === 'completed').length}
            uncompleted={technologies.filter(t => t.isComplete === 'uncompleted').length}
            technologies={technologies} // Добавьте это
        />
    )
}

export default Statistics;