import './About.css';
import formacion from '../assets/formacion.png';
import conocimiento from '../assets/conocimiento.png';
import interes from '../assets/interes.png';

const About = () => {
    return (
        <section className="about" id="sobre-mi">
            <h2>Sobre mí</h2>

            <div className="about-container">

                <div className="about-card">
                    <h3>Mi formación</h3>
                    <p>
                        Actualmente, curso mis estudios en la Escuela
                        Politécnica Nacional (EPN).
                    </p>
                    <div className="foto-about">
                        <img src={formacion} alt="Mi formación" />
                    </div>
                </div>

                <div className="about-card">
                    <h3>Mis conocimientos</h3>
                    <p>
                        Actualmente, estoy desarrollando mis conocimientos en
                        programación con Python, bases de datos SQL y NoSQL,
                        desarrollo web con HTML y CSS, y control de versiones
                        mediante GitHub.
                    </p>
                    <div className="foto-about">
                        <img src={conocimiento} alt="Mis conocimientos" />
                    </div>
                </div>

                <div className="about-card">
                    <h3>Mis intereses</h3>
                    <p>
                        Me interesa el diseño web, las bases de datos,
                        la innovación y la creación de nuevos proyectos.
                    </p>
                    <div className="foto-about">
                        <img src={interes} alt="Mis intereses" />
                    </div>
                </div>

            </div>
        </section>
    );
};

export default About;