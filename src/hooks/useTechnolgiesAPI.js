import { useState, useEffect } from 'react';

// URL вашего GitHub Gist
const GIST_API_URL = "https://gist.githubusercontent.com/bergks/06d2c83bc223a3404666031d6456486c/raw/1010211ef13e96e54fcd290e73fa3313fa23893b/technologies.json";

// Fallback данные на случай если API недоступно
const FALLBACK_TECHNOLOGIES = [
    {
        "id": "python-basics",
        "title": "Python Basics",
        "description": "Основы языка Python: синтаксис, структуры данных, функции, ООП. Обязательно для всех ML-специалистов.",
        "category": "foundations",
        "difficulty": "beginner",
        "resources": [
            {
                "name": "Python Official Tutorial",
                "url": "https://docs.python.org/3/tutorial/"
            },
            {
                "name": "Real Python (лучший ресурс)",
                "url": "https://realpython.com/"
            },
            {
                "name": "Python для анализа данных (книга)",
                "url": "https://wesmckinney.com/book/"
            }
        ],
        "isComplete": "uncompleted",
        "notes": "",
        "order": 1
    },
    {
        "id": "python-data-science-libs",
        "title": "Python Data Science Libraries",
        "description": "NumPy для числовых вычислений, Pandas для работы с данными, Matplotlib/Seaborn для визуализации.",
        "category": "foundations",
        "difficulty": "beginner",
        "resources": [
            {
                "name": "NumPy Documentation",
                "url": "https://numpy.org/doc/"
            },
            {
                "name": "Pandas Documentation",
                "url": "https://pandas.pydata.org/docs/"
            },
            {
                "name": "Matplotlib Tutorials",
                "url": "https://matplotlib.org/stable/tutorials/index.html"
            }
        ],
        "isComplete": "uncompleted",
        "notes": "",
        "order": 2
    },
    {
        "id": "version-control-git",
        "title": "Version Control (Git)",
        "description": "Основы Git для контроля версий кода. Работа с репозиториями, ветками, коммитами.",
        "category": "tools",
        "difficulty": "beginner",
        "resources": [
            {
                "name": "Git Official Documentation",
                "url": "https://git-scm.com/doc"
            },
            {
                "name": "Atlassian Git Tutorial",
                "url": "https://www.atlassian.com/git/tutorials"
            },
            {
                "name": "Pro Git Book (free)",
                "url": "https://git-scm.com/book/en/v2"
            }
        ],
        "isComplete": "uncompleted",
        "notes": "",
        "order": 3
    },
];

const useTechnologiesAPI = () => {
    const [technologies, setTechnologies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchFromAPI = async () => {
        setLoading(true);
        try {
            const response = await fetch(GIST_API_URL);

            if (!response.ok) {
                throw new Error(`API error: ${response.status}`);
            }

            const data = await response.json();
            setTechnologies(data.technologies || []);
            setError(null);

        } catch (err) {
            console.warn('Не удалось загрузить из API, используем fallback данные:', err.message);
            setError(err.message);
            setTechnologies(FALLBACK_TECHNOLOGIES);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchFromAPI();
    }, []);

    const refresh = () => {
        fetchFromAPI();
    };

    return {
        technologies,  // Только для чтения!
        loading,
        error,
        refresh
    };
};

export default useTechnologiesAPI;