import ProgressBar from "./ProgressBar.jsx";
import ProgressInfo from "./ProgressInfo.jsx";
import './ProgressHeader.css'

const ProgressHeader = props => {
    const {
        total,
        completed,
        inprocess,
        uncompleted,
    } = props

    return (
        <div className="progress-header">
            <div>
                <ProgressInfo
                    total={total}
                    info={completed}
                    status="completed"
                />
                <ProgressBar
                total={total}
                info='completed'
                part={completed}
                />
            </div>

            <div>
                <ProgressInfo
                    total={total}
                    info={inprocess}
                    status="inprocess"
                />
                <ProgressBar
                total={total}
                info='inprocess'
                part={inprocess}/>
            </div>
            <div>
                <ProgressInfo
                    total={total}
                    info={uncompleted}
                    status="uncompleted"
                />
                <ProgressBar
                    total={total}
                    info='uncompleted'
                    part={uncompleted}/>
            </div>
        </div>
    )
}

export default ProgressHeader;