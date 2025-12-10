import ModalMoreInfo from "./ModalMoreInfo.jsx";
import {useState} from "react";
import JsonExport from "./useJsonExport.js";
import "../styles/QuickActions.css";
import useJsonExport from "./useJsonExport.js"; // Импортируем стили

const QuickActions = (props) => {
    const {
        onAllCompleted,
        onResetAll,
        onChooseRandom,
        randomTask,
    } = props

    const {
        exportToJSON
    } = useJsonExport()

    const [showExportModal, setShowExportModal] = useState(false);

    const handleChooseRandom = () => {
        onChooseRandom();
        setShowExportModal(true);
    };

    const modalTitle = randomTask === null ? 'Нельзя выбрать задание, потому что нет не начатых заданий'
        : `Выбрано задание ${randomTask.title}`

    return(
        <div className="QuickActions">
            <div className="QuickActions__buttons-container">
                <button
                    className="QuickActions__Button QuickAction__Button-all-comlete"
                    onClick={onAllCompleted}>
                    Отметить все выполненными
                </button>

                <button
                    className="QuickActions__Button QuickAction__Button-reset-all"
                    onClick={onResetAll}>
                    Сбросить все
                </button>

                <button
                    className="QuickActions__Button QuickAction__Button-chooce-random"
                    onClick={handleChooseRandom}>
                    Выбрать случайно
                </button>

                <button
                    className="QuickActions__Button QuickAction__Button-chooce-random"
                    onClick={exportToJSON}>
                    Экспорт в JSON
                </button>
            </div>

            <ModalMoreInfo
                isOpen = {showExportModal}
                onClose = {() => setShowExportModal(false)}
                title = "Выбрано случайное задание">
                {modalTitle}
                <button onClick={() => setShowExportModal(false)}>
                    Закрыть
                </button>
            </ModalMoreInfo>
        </div>
    )
}
export default QuickActions