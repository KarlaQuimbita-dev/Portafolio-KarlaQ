import './Header.css';

const Header = () => {
    return (
        <header id="navbar">
            <nav className="navbar__container">
                <p className="navbar__logo">Karla Quimbita</p>

                <ul className="navbar__menu">
                    <li><a href="#navbar">Inicio</a></li>
                    <li><a href="#about">Sobre mí</a></li>
                    <li><a href="#portfolio">Proyectos</a></li>
                    <li><a href="#expert">Experiencia</a></li>
                    <li><a href="#contact">Contactos</a></li>
                </ul>
            </nav>
        </header>
    );
}

export default Header;