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
                        <h1>ESPERANZA LEJOS DEL HOGAR</h1>
                        <h3>Por un mundo inclusivo con las personas refugiadas</h3>
                    </div>
                    <p>
                        Podemos hacer mucho más para reavivar la esperanza de las personas refugiadas y para ofrecerles más oportunidades mientras estén lejos de su hogar. Incluirlas en las comunidades que les dieron acogida tras huir de conflictos y persecuciones es una vía eficaz para brindarles apoyo en la reconstrucción de sus vidas y para facilitarles que retribuyan a los países que les dieron la bienvenida. Asimismo, es la mejor forma de prepararlas para volver a casa y reconstruir sus países cuando las condiciones les permitan hacerlo de manera voluntaria y segura, o bien para que
                        prosperen en otro país en caso de ser reasentadas. Asumamos el compromiso de incluir a las personas refugiadas en nuestras escuelas, lugares de trabajo, sistemas de salud y otros espacios.
                    </p>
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
                        <p>Tras haber llegado a un lugar seguro en otro país, gran parte de las personas refugiadas quedan en un limbo. Para que puedan volver a casa en condiciones seguras es necesario que reine la paz y que no haya guerras. También requieren más oportunidades de reasentamiento en un tercer país, así como libertad y espacios para prosperar en las comunidades que les han dado acogida. La inclusión es clave, desde el inicio, en todas estas soluciones.</p>
                    </div>
                    <div className="q&a">
                        <h1>¿A qué nos referimos al hablar de inclusión?</h1>
                        <p>Sin importar cuánto tiempo permanezcan en el exilio, las personas refugiadas desean salir adelante; para ello, necesitan recibir educación, sostener a sus familias y forjar amistades con quienes las rodean. Acciones como estas se traducen en esperanza y habilidades. Las personas refugiadas no quieren subvenciones, sino oportunidades, pues desean ser autosuficientes y aprovechar sus talentos y pasiones para retribuir a las comunidades que les han dado acogida.</p>
                    </div>
                    <div className="q&a">
                        <h1>¿A qué nos referimos al hablar de esperanza?</h1>
                        <p>Añorar la esperanza no es un deseo ocioso, sino que habla de un sentido de transformación que depende de la acción. Las personas refugiadas se llenan de esperanza cuando sienten que tienen el poder de tomar las riendas de sus vidas.</p>
                    </div>
                </div>
                <div className="seccion">
                    <h1>¿Qué obstáculos debemos superar?</h1>
                    <p>
                        Las personas refugiadas se topan con barreras que les impiden participar en espacios sociales, económicos y políticos de las comunidades que les han dado acogida, sobre todo cuando varían su cultura, su religión o su origen étnico. Estos obstáculos pueden materializarse en forma de racismo, xenofobia o competencia por empleos o recursos naturales. Los países y las comunidades de acogida necesitan contar con más apoyos e inversiones para aliviar las tensiones y garantizar la inclusión de las personas refugiadas. Además, hace falta la voluntad política para reinstaurar la
                        paz y encontrar más soluciones en favor de todas ellas; esto impide que un gran número de personas refugiadas pueda volver a casa.
                    </p>
                </div>
                <div className="seccion">
                    <h1>¿A dónde queremos llegar?</h1>
                    <p>La exclusión es mucho más costosa que la inclusión. Las personas refugiadas no quieren subvenciones, sino oportunidades. También quieren impulsar la economía y hacer contribuciones positivas. De hecho, muchas de ellas no solo tienen ideas creativas, sino también la energía y el deseo de convertirse en agentes económicos activos, capaces de sostenerse por cuenta propia, al tiempo que alimentan la economía del país que les ha dado acogida. Solo hace falta darles la oportunidad.</p>
                </div>
            </section>
            <Footer />
        </>
    );
}

export default Acercade;
