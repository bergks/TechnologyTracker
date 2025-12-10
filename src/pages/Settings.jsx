// src/components/Settings.jsx
import React from 'react';
import useTheme from '../hooks/useTheme';
import '../styles/Setting.css';

const Settings = () => {
    const { themeMode, toggleTheme, setTheme } = useTheme();

    return (
        <div className="settings-container">
            <div className="settings-header">
                <h1>⚙️ Настройки</h1>
                <p>Настройте внешний вид приложения под свои предпочтения</p>
            </div>

            <div className="settings-content">
                <div className="settings-section">
                    <h2>Тема оформления</h2>
                    <p className="settings-description">
                        Выберите тему оформления для комфортной работы в любое время суток
                    </p>

                    <div className="theme-switcher">
                        <div
                            className={`theme-option ${themeMode === 'light' ? 'active' : ''}`}
                            onClick={() => setTheme('light')}
                        >
                            <div className="theme-preview light-theme">
                                <div className="preview-header">
                                    <div className="preview-dot"></div>
                                    <div className="preview-dot"></div>
                                    <div className="preview-dot"></div>
                                </div>
                                <div className="preview-content">
                                    <div className="preview-card"></div>
                                    <div className="preview-card"></div>
                                </div>
                            </div>
                            <div className="theme-info">
                                <h3>Светлая</h3>
                                <p>Идеально для дневного времени</p>
                            </div>
                            {themeMode === 'light' && (
                                <div className="theme-check">✓</div>
                            )}
                        </div>

                        <div
                            className={`theme-option ${themeMode === 'dark' ? 'active' : ''}`}
                            onClick={() => setTheme('dark')}
                        >
                            <div className="theme-preview dark-theme">
                                <div className="preview-header">
                                    <div className="preview-dot"></div>
                                    <div className="preview-dot"></div>
                                    <div className="preview-dot"></div>
                                </div>
                                <div className="preview-content">
                                    <div className="preview-card"></div>
                                    <div className="preview-card"></div>
                                </div>
                            </div>
                            <div className="theme-info">
                                <h3>Тёмная</h3>
                                <p>Комфортно для ночной работы</p>
                            </div>
                            {themeMode === 'dark' && (
                                <div className="theme-check">✓</div>
                            )}
                        </div>
                    </div>

                    <div className="theme-toggle-switch">
                        <label className="switch">
                            <input
                                type="checkbox"
                                checked={themeMode === 'dark'}
                                onChange={toggleTheme}
                            />
                            <span className="slider">
                <span className="slider-icon light">☀️</span>
                <span className="slider-icon dark">🌙</span>
              </span>
                        </label>
                        <span className="switch-label">
              {themeMode === 'light' ? 'Светлая тема' : 'Тёмная тема'}
            </span>
                    </div>

                    <div className="theme-hint">
                        <p>💡 Тема автоматически сохраняется в вашем браузере</p>
                    </div>
                </div>

                <div className="settings-section">
                    <h2>Системные настройки</h2>
                    <button
                        className="reset-theme-btn"
                        onClick={() => {
                            localStorage.removeItem('app-theme');
                            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                            setTheme(prefersDark ? 'dark' : 'light');
                        }}
                    >
                        🔄 Сбросить к системным настройкам
                    </button>
                    <p className="hint">Вернёт тему к настройкам вашей операционной системы</p>
                </div>
            </div>
        </div>
    );
};

export default Settings;