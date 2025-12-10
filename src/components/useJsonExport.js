// useJsonExport.js
import useTechnologies from "./useTechnologies.js";
import { useCallback } from "react";

const useJsonExport = () => {
    const { userTechnologies } = useTechnologies();

    const exportToJSON = useCallback(() => {
        try {
            if (!userTechnologies || userTechnologies.length === 0) {
                alert('Нет данных для экспорта');
                return;
            }

            // преобразуем данные в JSON-строку с форматированием
            const dataStr = JSON.stringify(userTechnologies, null, 2);

            // создаем Blob объект из строки
            const dataBlob = new Blob([dataStr], { type: 'application/json' });

            // создаем временную ссылку для скачивания
            const url = URL.createObjectURL(dataBlob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `technologies_${new Date().toISOString().split('T')[0]}.json`;

            // программно кликаем по ссылке для начала скачивания
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            // освобождаем память
            URL.revokeObjectURL(url);

        } catch (error) {
            alert('❌ Ошибка экспорта данных');
            console.error('Ошибка экспорта:', error);
        }
    }, [userTechnologies]);

    return { exportToJSON };
};

export default useJsonExport;