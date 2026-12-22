import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import { Main } from './components/Main';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';

function App() {
    return (
        <BrowserRouter>
            <Header />

            <Routes>
                <Route path="/" element={
                    <>
                        <Main />
                        <About />
                        <Projects />
                        <Experience />
                    </>
                } />

                <Route path="/inicio" element={<h1>Inicio</h1>} />
                <Route path="/sobre-mi" element={<h1>Sobre mí</h1>} />
                <Route path="/proyectos" element={<h1>Proyectos</h1>} />
                <Route path="/experiencia" element={<h1>Experiencia</h1>} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;