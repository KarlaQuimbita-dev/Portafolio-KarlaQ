import './Projects.css';

export default function Projects() {
    return (
        <section id="portfolio" className="projects">

            <h2>Proyectos académicos</h2>

            <p>Trabajos realizados durante mi formación universitaria.</p>

            <div className="proyecto">

                <div className="imagen-proyecto">
                    {/* Imagen pendiente */}
                </div>

                <div className="texto-proyecto">
                    <h3>Desarrollo web</h3>
                    <p>
                        Participación en proyectos grupales de creación
                        de páginas web y diseño de interfaces.
                    </p>
                    <h4>HTML · CSS · GitHub</h4>
                </div>

            </div>

            <div className="proyecto">

                <div className="texto-proyecto">
                    <h3>Bases de datos</h3>
                    <p>
                        Trabajos académicos enfocados en la creación,
                        organización y consulta de bases de datos.
                    </p>
                    <h4>SQL · NoSQL</h4>
                </div>

                <div className="imagen-proyecto">
                    {/* Imagen pendiente */}
                </div>

            </div>

            <div className="proyecto">

                <div className="imagen-proyecto">
                    {/* Imagen pendiente */}
                </div>

                <div className="texto-proyecto">
                    <h3>Programación</h3>
                    <p>
                        Desarrollo de soluciones a problemas mediante
                        algoritmos, lógica y ejercicios de programación.
                    </p>
                    <h4>Python</h4>
                </div>

            </div>

        </section>
    );
}