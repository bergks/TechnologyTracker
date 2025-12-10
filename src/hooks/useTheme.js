// src/hooks/useTheme.js
import { useState, useEffect } from 'react';

const useTheme = () => {
    const [themeMode, setThemeMode] = useState('light');

    // Загружаем тему из localStorage при инициализации
    useEffect(() => {
        const savedTheme = localStorage.getItem('app-theme');
        if (savedTheme) {
            setThemeMode(savedTheme);
        } else {
            // Если тема не сохранена, проверяем системные настройки
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            setThemeMode(prefersDark ? 'dark' : 'light');
        }
    }, []);

    const toggleTheme = () => {
        const newTheme = themeMode === 'light' ? 'dark' : 'light';
        setThemeMode(newTheme);
        localStorage.setItem('app-theme', newTheme);

        // Также обновляем data-theme атрибут для CSS переменных
        document.documentElement.setAttribute('data-theme', newTheme);
    };

    const setTheme = (mode) => {
        setThemeMode(mode);
        localStorage.setItem('app-theme', mode);
        document.documentElement.setAttribute('data-theme', mode);
    };

    return {
        themeMode,
        toggleTheme,
        setTheme,
        isDark: themeMode === 'dark',
        isLight: themeMode === 'light',
    };
};

export default useTheme;