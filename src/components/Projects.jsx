import './Projects.css';
import desarrollo from '../assets/desarrolo.png';
import bases from '../assets/bases.png';
import programacion from '../assets/programacion.png';

const Projects = () => {
    return (
        <section className="projects" id="proyectos">
            <h2>Proyectos académicos</h2>

            <div className="projects-container">

                <div className="project-card">
                    <div className="foto-project">
                        <img src={desarrollo} alt="Desarrollo web" />
                    </div>

                    <div className="project-info">
                        <h3>Desarrollo web</h3>
                        <p>
                            Desarrollo de páginas web utilizando HTML, CSS
                            y JavaScript, aplicando conocimientos de diseño
                            y creación de interfaces web.
                        </p>
                    </div>
                </div>

                <div className="project-card reverse">
                    <div className="foto-project">
                        <img src={bases} alt="Bases de datos" />
                    </div>

                    <div className="project-info">
                        <h3>Bases de datos</h3>
                        <p>
                            Diseño y creación de bases de datos SQL y NoSQL,
                            aplicando consultas y organización de información
                            para diferentes proyectos académicos.
                        </p>
                    </div>
                </div>

                <div className="project-card">
                    <div className="foto-project">
                        <img src={programacion} alt="Programación" />
                    </div>

                    <div className="project-info">
                        <h3>Programación</h3>
                        <p>
                            Desarrollo de programas y resolución de problemas
                            mediante la aplicación de lógica de programación
                            y conocimientos adquiridos durante mi formación.
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Projects;