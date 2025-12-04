const ProgressInfo = props => {
    const{
        total,
        info,
        status,
    } = props;

    const StatusName =(status) => {
        if (status === 'inprocess') {
            return 'В процессе'
        }
        else if (status === "completed") {
            return 'Завершено'
        }
        else{
            return 'Не начато'
        }
    }

    const getTaskWord = (count) => {
        if (!Number.isInteger(count) || count < 0) {
            return 'задач';
        }

        const cases = [2, 0, 1, 1, 1, 2];
        const words = ['задача', 'задачи', 'задач'];

        return words[
            count % 100 > 4 && count % 100 < 20
                ? 2
                : cases[Math.min(count % 10, 5)]
            ];
    };

    return (
        <div className="progress-info">
            {StatusName(status)} {info} {getTaskWord(info)} из {total}
        </div>
    )
}

export default ProgressInfo;