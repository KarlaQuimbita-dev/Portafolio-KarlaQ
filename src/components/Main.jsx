import './Main.css';
import hola from '../assets/hola.png';

export const Main = () => {
    return (
        <main id="inicio" className="principal">

            <div className="texto-inicio">
                <p>¡Hola! Soy</p>

                <h1 className="principal__title">
                    Karla Quimbita
                </h1>

                <h2>Estudiante de Desarrollo de Software</h2>

                <p className="principal__description">
                    Apasionada por la tecnología, la programación
                    y la creación de soluciones digitales.
                    En constante aprendizaje y crecimiento profesional.
                </p>

                <a href="#portfolio" className="btn">
                    Ver proyectos
                </a>

                <a href="#cv" className="btn">
                    Hoja de vida
                </a>
            </div>

            <div className="imagen-inicio">
                <img src={hola} alt="Presentación personal" />
            </div>

        </main>
    );
}