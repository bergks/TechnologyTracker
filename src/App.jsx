import RoadMap from "./components/RoadMap.jsx";
import {BrowserRouter as Router, Routes, Route, Link} from 'react-router-dom';
import Technologies from "./pages/Technologies.jsx";
import Home from "./pages/Home.jsx";
import useTheme from './hooks/useTheme';
import TechnologyDetail from "./pages/TechnologyDetail.jsx";
import Navigation from "./components/Navigation.jsx";
import Statistics from "./pages/Statistics.jsx";
import Settings from "./pages/Settings.jsx";
import { ThemeProvider, CssBaseline } from '@mui/material';
import { lightTheme, darkTheme } from './theme/theme';


function App() {

    const { themeMode } = useTheme();
  return (
    <>

        <ThemeProvider theme={themeMode === 'dark' ? darkTheme : lightTheme}>
            <style>
                {`
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }
          
          body {
            background-color: var(--color-white);
            color: var(--color-black);
            transition: background-color 0.3s, color 0.3s;
          }
        `}
            </style>
            <Router basename="/TechnologyTracker">
                <Routes>
                    <Route path="/" element={<Navigation />}>
                        <Route path="/home" element={<Home />} />
                        <Route path="/technology" element={<Technologies />} />
                        <Route path="/technology/:id" element={<TechnologyDetail />} />
                        <Route path="/statictics" element={<Statistics />} />
                        <Route path="/settings" element={<Settings />} />
                    </Route>
                </Routes>
            </Router>
        </ThemeProvider>
    </>
  )
}

export default App
