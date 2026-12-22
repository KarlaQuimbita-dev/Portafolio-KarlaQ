import './Experience.css';
import milsec from '../assets/milsec.png';
import esfot from '../assets/esfot.png';

const Experience = () => {
    return (
        <section className="experience" id="experiencia">
            <h2>Experiencia</h2>

            <div className="experience-container">

                <div className="experience-card">
                    <h3>MILSEC</h3>
                    <h4>Prácticas profesionales</h4>
                    <p>
                        Experiencia que me ha permitido adquirir
                        conocimientos prácticos y conocer el entorno laboral.
                    </p>

                    <div className="experience-image">
                        <img src={milsec} alt="MILSEC" />
                    </div>
                </div>

                <div className="experience-card">
                    <h3>ESFOT</h3>
                    <h4>Apoyo en comunicación digital</h4>
                    <p>
                        Colaboración en la publicación de anuncios y contenido
                        informativo en las páginas oficiales de la ESFOT,
                        contribuyendo a la difusión de información institucional.
                    </p>

                    <div className="experience-image">
                        <img src={esfot} alt="ESFOT" />
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Experience;