const QuickActions = (props) => {
   const {
       onAllCompleted,
       onResetAll,
       onChooseRandom,
   } = props

    return(
        <div className="QuickActions">
            <button
                className="QuickActions__Button
                 QuickAction__Button-all-comlete"
                onClick={onAllCompleted}>
                Отметить все выполнеными
            </button>

            <button
                className="QuickActions__Button
                 QuickAction__Button-reset-all"
                onClick={onResetAll}>
                Сбросить все
            </button>

            <button
                className="QuickActions__Button
                 QuickAction__Button-chooce-random"
                onClick={onChooseRandom}>
                Выбрать случайно
            </button>
        </div>
    )
}
export default QuickActions