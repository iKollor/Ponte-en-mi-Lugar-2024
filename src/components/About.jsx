import "./css/About.css";
import running from "../assets/Running.svg";
import refugiado from "../assets/Refugiado.svg";
import calendar from "../assets/Calendar.svg";
import travel from "../assets/Travel.svg";
import mundoPosible from "../assets/logos/mundoposible.svg";

function About() {
    return (
        <>
            <div className="about" id="about">
                <div className="center" id="carrera-info">
                    <h1>
                        Detalles de la <br /> Carrera
                    </h1>
                    <div className="info">
                        <div className="info-item">
                            <h1 className="fa-solid fa-calendar"></h1>
                            <p>
                                Sábado, <br /> 22 de junio de 2024
                            </p>
                        </div>
                        <div className="info-item">
                            <h1 className="fa-solid fa-clock"></h1>
                            <p>
                                6:30 <br /> AM
                            </p>
                        </div>
                        <div className="info-item">
                            <h1 className="fa-solid fa-location-dot"></h1>
                            <p>
                                Parque Samanes, Av. Paseo al Parque. <br /> <small>(A la altura del estadio Chucho Benítez.)</small>
                            </p>
                        </div>
                    </div>
                    <div className="sign-in-container">
                        <a href="https://goo.gl/maps/YBEDGhzP6nYNG2wS7" className="sign-in" target="_blank" rel="noreferrer">
                            VER MAPA
                        </a>
                    </div>
                </div>
                <h1 className="TITLE">¿CÓMO SE CONSTRUYE UN MUNDO POSIBLE?</h1>
                <img src={mundoPosible} alt="mundo posible" className="mundoPosible" />
                <div className="left" id="importancia">
                    <div className="img-container">
                        <img src={running} alt="" />
                    </div>
                    <div className="text-container">
                        <h1>INCLUSIÓN</h1>
                        <p>Permitir que las personas refugiadas se sientan parte de nuestras comunidades garantiza que puedan solicitar empleo, matricularse en las escuelas y continuar su educación y tener acceso a servicios, como la vivienda y la atención médica. Las personas refugiadas también necesitan estudiar y avanzar en la escuela, generar ingresos y llevar una vida saludable, como cualquier persona. </p>
                    </div>
                </div>
                <div className="right" id="refugiados-en-ecuador">
                    <div className="text-container">
                        <h1>SOLIDARIDAD</h1>
                        <p>Sentirse apoyado y respaldados ofrece muchos beneficios. En el caso de las personas refugiadas, sentirse bienvenidas les permite apoyar a construir ese mundo posible. Las comunidades de acogida tienen la oportunidad de abrir sus puertas y sus corazones para que las personas refugiadas se sientan valoradas. </p>
                    </div>
                    <div className="img-container">
                        <img src={refugiado} alt="" />
                    </div>
                </div>
                <div className="left" id="dia-mundial-2024">
                    <div className="img-container">
                        <img src={travel} alt="" />
                    </div>
                    <div className="text-container">
                        <h1>SOLUCIONES</h1>
                        <p>Cada año, el número de personas forzadas a huir sigue aumentando. Son millones de vidas que siguen en limbo, sin saber si algún día podrán regresar a casa o ver a su familia. Todos y todas necesitamos paz, entendimiento y soluciones para poder construir un mundo posible.</p>
                    </div>
                </div>
                <div className="right" id="dia-mundial-refugiado">
                    <div className="text-container">
                        <h1>¿Qué es el Día Mundial del Refugiado?</h1>
                        <p>El Día Mundial del Refugiado es un día internacional designado por las Naciones Unidas para honrar a los refugiados de todo el mundo. Se celebra cada año el 20 de junio para destacar la fuerza y el valor de las personas que se han visto obligadas a huir de su país de origen debido a conflictos o persecuciones.</p>
                    </div>
                    <div className="img-container">
                        <img src={calendar} alt="" />
                    </div>
                </div>
                <div className="center center-last">
                    <div className="text-container">
                        <h1>💡Consejos Útiles para el día de la Carrera</h1>
                        <ul className="consejos">
                            <li> ✓ La inscripción para participar en la carrera NO TIENEN NINGÚN COSTO.</li>
                            <li> ✓ Llega al punto de partida a las 06:00 de la mañana para que tengas tiempo de registrarte y retirar tu número y camiseta de carrera en los stands habilitados en punto de partida. (Hasta agotar stock)</li>
                            <li> ✓ El punto de partida es en la Av. Paseo Al Parque a la altura del Estadio Chucho Benítez. La partida será a las 7:00 de la mañana.</li>
                            <li> ✓ No olvides guardar tu número hasta el final de la carrera, con el tendrás acceso a reclamar premios, tu medalla e hidratación.</li>
                            <li> ✓ Las categorías habilitadas son: hombres (15 años en adelante), Mujeres (15 años en adelante ), Infantil-juvenil hombres (hasta 14 años) y Infantil-juvenil mujeres (hasta 14 años).</li>
                            <li> ✓ Luego de registrarte debes hacerte el control de signos vitales en los stands habilitados.</li>
                        </ul>
                    </div>
                </div>
            </div>
        </>
    );
}

export default About;
