import { useState, useEffect } from 'react';

const useJsonImport = () => {
    const [technologies, setTechnologies] = useState([]);
    const [status, setStatus] = useState("");
    const [isDragging, setIsDragging] = useState(false);

    // Загружаем сохраненные данные из localStorage при инициализации
    useEffect(() => {
        const savedTechnologies = localStorage.getItem('imported_technologies');
        if (savedTechnologies) {
            try {
                const parsed = JSON.parse(savedTechnologies);
                if (Array.isArray(parsed)) {
                    setTechnologies(parsed);
                    setStatus(`Загружено ${parsed.length} сохраненных технологий`);
                    setTimeout(() => setStatus(''), 3000);
                }
            } catch (error) {
                console.error('Ошибка загрузки сохраненных данных:', error);
            }
        }
    }, []);

    // Сохраняем технологии в localStorage при их изменении
    useEffect(() => {
        if (technologies.length > 0) {
            localStorage.setItem('imported_technologies', JSON.stringify(technologies));
        } else {
            localStorage.removeItem('imported_technologies');
        }
    }, [technologies]);

    const importJson = (event) => {
        const file = event.target.files[0];
        if (!file) return;
        const reader = new FileReader();

        // обработчик завершения чтения файла
        reader.onload = (e) => {
            try {
                const imported = JSON.parse(e.target.result);

                // проверка что импортированные данные - это массив
                if (!Array.isArray(imported)) {
                    throw new Error('Неверный формат данных');
                }

                // Также сохраняем имя файла в localStorage
                localStorage.setItem('imported_filename', file.name);

                setTechnologies(imported);
                setStatus(`Импортировано ${imported.length} технологий из файла "${file.name}"`);
                setTimeout(() => setStatus(''), 3000);
            } catch (error) {
                setStatus('Ошибка импорта: неверный формат файла');
                console.error('Ошибка импорта:', error);
            }
        };

        // запускаем асинхронное чтение файла как текста
        reader.readAsText(file);

        // сбрасываем значение input для возможности повторного импорта того же файла
        event.target.value = '';
    };

    // Обработчики drag-and-drop
    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);

        const file = e.dataTransfer.files[0];
        if (file && file.type === 'application/json') {
            const reader = new FileReader();
            reader.onload = (event) => {
                try {
                    const imported = JSON.parse(event.target.result);
                    if (Array.isArray(imported)) {
                        // Также сохраняем имя файла в localStorage
                        localStorage.setItem('imported_filename', file.name);

                        setTechnologies(imported);
                        setStatus(`Импортировано ${imported.length} технологий из файла "${file.name}"`);
                        setTimeout(() => setStatus(''), 3000);
                    }
                } catch (error) {
                    setStatus('Ошибка импорта: неверный формат файла');
                }
            };
            reader.readAsText(file);
        }
    };

    // Функция для удаления сохраненных данных
    const clearImportedData = () => {
        setTechnologies([]);
        localStorage.removeItem('imported_technologies');
        localStorage.removeItem('imported_filename');
        setStatus('Импортированные данные очищены');
        setTimeout(() => setStatus(''), 3000);
    };

    // Получаем имя сохраненного файла
    const getFileName = () => {
        return localStorage.getItem('imported_filename') || null;
    };

    return {
        handleDragOver,
        handleDragLeave,
        handleDrop,
        importJson,
        technologies,
        status,
        isDragging,
        clearImportedData,
        getFileName
    };
};

export default useJsonImport;