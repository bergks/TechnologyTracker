import useJsonImport from "../hooks/useJsonImport.js";

const JsonExport = props => {
    const {
        handleDragOver,
        handleDragLeave,
        handleDrop,
        importJson,
    } = useJsonImport()

    return (
        <>
            <label className="file-input-label">
                Импорт из JSON
                <input
                    type="file"
                    accept=".json"
                    onChange={importJson}
                    style={{ display: 'none' }}
                />
            </label>
            <div
                className={`drop-zone ${isDragging ? 'dragging' : ''}`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
            >
                Перетащите JSON-файл сюда
            </div>
        </>
    )
}

export default JsonExport;