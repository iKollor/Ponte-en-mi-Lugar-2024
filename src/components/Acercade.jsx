import bgImg from "/assets/gallery/2023/22.jpg";
import "./css/Acercade.css";
import InfoCard from "./InfoCard";
import Footer from "./Footer";

const cards = [
    {
        key: 1,
        title: "Inclusion",
        icon: "fa-solid fa-users",
        text: "Hacer que las personas refugiadas se sientan parte de nuestras comunidades garantiza que puedan solicitar empleo, matricularse en las escuelas y tener acceso a servicios, como la vivienda y la atención médica. Las personas refugiadas también necesitan estudiar y avanzar en la escuela, generar ingresos y llevar una vida saludable",
    },
    {
        key: 2,
        title: "Solidaridad",
        icon: "fa-solid fa-hand-holding-heart",
        text: "La conexión humana y el sentido de pertenencia ofrecen muchos beneficios. En el caso de las personas refugiadas que están lejos de casa, sentirse bienvenidas alimenta su esperanza. Las comunidades de acogida tienen la oportunidad de abrir sus puertas y sus corazones para que las personas refugiadas se sientan valoradas.",
    },
    {
        key: 3,
        title: "Soluciones",
        icon: "fa-solid fa-lightbulb",
        text: "El mundo no ha podido encontrar suficientes soluciones a largo plazo en favor de las personas refugiadas, así que millones de ellas están desamparadas. La paz es necesaria para que todas estas personas puedan volver a casa, pero también se necesitan más oportunidades de reasentamiento en nuevos países y más facilidades para establecerse en las comunidades que les dieron acogida.",
    },
];

function Acercade() {
    return (
        <>
            <header className="about-header">
                <div className="text-container">
                    <h1>Acerca de</h1>
                </div>
                <div className="about-img-container">
                    <img src={bgImg} alt="bgImg" className="bgImg" />
                </div>
                <div className="custom-shape-divider-bottom-1686057732">
                    <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                        <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".25" className="shape-fill"></path>
                        <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" opacity=".5" className="shape-fill"></path>
                        <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" className="shape-fill"></path>
                    </svg>
                </div>
            </header>
            <section className="section-container">
                <div className="seccion">
                    <div className="section-title">
                        <h1>UN MUNDO POSIBLE</h1>
                        <h3>¡Junto a ti!</h3>
                    </div>
                    <p>En contexto en el que crecen los conflictos, la violencia, la desigualdad, el rechazo, y el desplazamiento, todos y todas podemos aportar a crear un mundo más abierto, solidario y seguro para la humanidad entera. Las personas forzadas a desplazarse tienen la habilidad de contribuir a sus comunidades de acogida si tienen la oportunidad de encontrar estabilidad y acceder a sus derechos, incluyendo ideas, innovación, cultura, desarrollo.</p>
                </div>
                <div className="seccion">
                    <div className="card-container">
                        <h1>¿Qué llena de esperanza a las personas refugiadas?</h1>
                        {cards.map((card) => (
                            <InfoCard key={card.key} title={card.title} icon={card.icon} text={card.text} id={card.key} />
                        ))}
                    </div>
                </div>
                <div className="seccion">
                    <div className="q&a">
                        <h1>¿A qué nos referimos al hablar de soluciones?</h1>
                        <p>
                            Nadie elige convertirse en persona refugiada. Pero cuando los conflictos, la violencia, el cambio climático, los desastres naturales y la persecución abundan, huir es, a menudo, cuestión de vida o muerte. Y aún tras salvar sus vidas y llegar a otro país o comunidad, las personas forzadas a desplazarse permanecen en limbo durante años, añorando hallar una solución a su situación: integrarse en la comunidad que le abrió las puertas; regresar a su hogar si su vida no corriera peligro; o encontrar otro país que le reciba en condición de refugiado cuando no puede
                            integrarse en el país de acogida. Al final, en cualquiera de los casos, la solidaridad es clave, porque el precio de la inclusión es mucho menor que el de la exclusión.
                        </p>
                    </div>
                    <div className="q&a">
                        <h1>¿A qué nos referimos al hablar de inclusión?</h1>
                        <p>Sin importar cuánto tiempo permanezcan en el exilio, las personas refugiadas desean salir adelante; para ello, necesitan recibir educación, sostener a sus familias y forjar amistades con quienes las rodean. Acciones como estas se traducen en esperanza y habilidades. Las personas refugiadas no quieren subvenciones, sino oportunidades, pues desean ser autosuficientes y aprovechar sus talentos y pasiones para retribuir a las comunidades que les han dado acogida.</p>
                    </div>
                    <div className="q&a">
                        <h1>¿A qué nos referimos cuando hablamos de solidaridad?</h1>
                        <p>
                            Cualquier persona, por circunstancias fuera de su control, puede verse obligada a huir de su hogar para escapar de la violencia, conflictos o la persecución. En estas circunstancias, la empatía y la solidaridad pueden salvar vidas. Además, puede hacer la diferencia para que estas personas puedan iniciar de nuevo rápidamente, integrarse en sus comunidades y aportarle al motor socioeconómico del país. Y es que las personas refugiadas y otras desplazadas por la fuerza no quieren subvenciones o donativos; quieren la oportunidad de empezar de nuevo. Así, cuando las
                            personas refugiadas tienen la oportunidad de sentirse incluidas y ser independientes, contribuyen a crear comunidades más seguras, resilientes y unidas.
                        </p>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
}

export default Acercade;
