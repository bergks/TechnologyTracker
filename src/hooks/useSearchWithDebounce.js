import { useState, useEffect, useRef } from 'react';

function useSearchWithDebounce(items, searchFields = ['title', 'description', 'category'], delay = 300) {
    const [searchQuery, setSearchQuery] = useState('');
    const [debouncedQuery, setDebouncedQuery] = useState('');
    const timeoutRef = useRef(null);

    // Debounce для поискового запроса
    useEffect(() => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        timeoutRef.current = setTimeout(() => {
            setDebouncedQuery(searchQuery);
        }, delay);

        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, [searchQuery, delay]);

    // Фильтруем элементы (вычисляемое значение)
    const filteredItems = debouncedQuery.trim() === ''
        ? items
        : items.filter(item => {
            const query = debouncedQuery.toLowerCase();
            return searchFields.some(field => {
                const value = item[field];
                return typeof value === 'string' && value.toLowerCase().includes(query);
            });
        });

    const resetSearch = () => {
        setSearchQuery('');
        setDebouncedQuery('');
    };

    return {
        searchQuery,
        setSearchQuery,
        debouncedQuery,
        filteredItems,
        totalCount: items.length,
        filteredCount: filteredItems.length,
        resetSearch
    };
}

export default useSearchWithDebounce;