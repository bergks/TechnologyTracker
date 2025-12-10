import './ProgressBar.css'
const ProgressBar = props => {
    const{
        total,
        info,
        part,
    } = props;

    return(
        <div className="progress-bar__container">
            <div className={`progress-bar progress-bar-${info}`}>
                <div className={`progress-bar-inner progress-bar-inner-${info}`}
                     style={{width: `${(part*100)/total}%`}}></div>
            </div>
            <div className="progress-bar__percent">
                {total > 0 ? Math.round((part * 100) / total) : 0}%
            </div>
        </div>
    )
}
export default ProgressBar;
