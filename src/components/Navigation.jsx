import { Link, useLocation, Outlet } from 'react-router-dom';
import "../styles/Navigation.css"


const Navigation = () => {

    const location = useLocation();
    const isActive = (path) => location.pathname === path;

    return (
        <>
            <nav className="navigation">
                <div className="nav-container">
                    <Link to="/home" className="nav-brand">
                        <h1 className="brand-text">TechTracker</h1>
                    </Link>

                    <ul className="nav-links">
                        <li>
                            <Link
                                to="/home"
                                className={`nav-link ${isActive('/home') ? 'active' : ''}`}
                            >
                                Главная
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/technology"
                                className={`nav-link ${isActive('/technology') ? 'active' : ''}`}
                            >
                                Технологии
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/statictics"
                                className={`nav-link ${isActive('/statistics') ? 'active' : ''}`}
                            >
                                Статистика
                            </Link>
                        </li>

                        <li>
                            <Link
                                to="/settings"
                                className={`nav-link ${isActive('/settings') ? 'active' : ''}`}
                            >
                                Настройки
                            </Link>
                        </li>
                    </ul>
                </div>
            </nav>
            <Outlet />
        </>
    );
}
export default Navigation;