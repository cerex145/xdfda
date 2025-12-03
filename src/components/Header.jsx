import { NavLink, Link } from 'react-router';


const Header = () => {
    return (
        <header className="navbar navbar-expand-lg navbar-dark bg-dark py-3">
            <div className="container">
                <Link className="navbar-brand fw-bold" to="/">
                    🚀 Examen Final
                </Link>
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">
                            <NavLink className={({ isActive }) => `nav-link ${isActive ? 'active fw-bold text-warning' : ''}`} to="/" end>
                                Home
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className={({ isActive }) => `nav-link ${isActive ? 'active fw-bold text-warning' : ''}`} to="/entities">
                                Entidades
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className={({ isActive }) => `nav-link ${isActive ? 'active fw-bold text-warning' : ''}`} to="/contact">
                                Contacto
                            </NavLink>
                        </li>
                    </ul>
                </div>
            </div>
        </header>
    );
};


export default Header;
