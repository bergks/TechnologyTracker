// src/theme/theme.js
import { createTheme } from '@mui/material/styles';

export const lightTheme = createTheme({
    palette: {
        mode: 'light',
        primary: {
            main: '#1E1E1E', // --color-dark-1
        },
        secondary: {
            main: '#757575', // --color-gray-4
        },
        background: {
            default: '#FFFFFF', // --color-white
            paper: '#F5F5F5', // --color-gray-1
        },
        text: {
            primary: '#000000', // --color-black
            secondary: '#2C2C2C', // --color-dark-2
        },
    },
    typography: {
        fontFamily: "'MyCustomFont', sans-serif",
    },
    shape: {
        borderRadius: 8, // --border-radius
    },
    shadows: [
        'none',
        '0 4px 4px -4px rgba(12, 12, 13, 0.05),' +
        ' 0 16px 32px -4px rgba(12, 12, 13, 0.1)',
    ],
});

export const darkTheme = createTheme({
    palette: {
        mode: 'dark',
        primary: {
            main: '#FFFFFF', // --color-white
        },
        secondary: {
            main: '#B3B3B3', // --color-gray-3
        },
        background: {
            default: '#1E1E1E', // --color-dark-1
            paper: '#2C2C2C', // --color-dark-2
        },
        text: {
            primary: '#FFFFFF',
            secondary: '#D9D9D9', // --color-gray-2
        },
    },
    typography: {

        fontFamily: "'MyCustomFont', sans-serif",
    },
    shape: {
        borderRadius: 8,
    },
    shadows: [
        'none',
        '0 4px 4px -4px rgba(0, 0, 0, 0.3),' +
        ' 0 16px 32px -4px rgba(0, 0, 0, 0.4)',

    ],
});