import './Header.css';
import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <header id="navbar">
            <nav className="navbar__container">
                <p className="navbar__logo">Karla Quimbita</p>

                <ul className="navbar__menu">
                    <Link to="/inicio">Inicio</Link>
                    <Link to="/sobre-mi">Sobre mí</Link>
                    <Link to="/proyectos">Proyectos</Link>
                    <Link to="/experiencia">Experiencia</Link>
                  

                </ul>
            </nav>
        </header>
    );
}

export default Header;