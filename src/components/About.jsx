import './About.css';

export default function About() {
    return (
        <section id="about" className="about">

            <h2>Sobre mí</h2>

            <div className="imagenes-about">

                <div className="caja-about">
                    <h3>Mi formación</h3>
                    <p>
                        Actualmente, curso mis estudios en la
                        Escuela Politécnica Nacional (EPN).
                    </p>
                    <div className="foto-about"></div>
                </div>

                <div className="caja-about">
                    <h3>Mis conocimientos</h3>
                    <p>
                        Actualmente, estoy desarrollando mis conocimientos en programación con Python, bases de datos SQL y NoSQL, desarrollo web con HTML y CSS, y control de versiones mediante GitHub.
                    </p>
                    <div className="foto-about"></div>
                </div>

                <div className="caja-about">
                    <h3>Mis intereses</h3>
                    <p>
                        Me interesa el diseño web, las bases
                        de datos, la innovación y la creación
                        de nuevos proyectos.
                    </p>
                    <div className="foto-about"></div>
                </div>

            </div>

        </section>
    );
}