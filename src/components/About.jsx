import "./css/About.css";
import running from "../assets/Running.svg";
import refugiado from "../assets/Refugiado.svg";
import calendar from "../assets/Calendar.svg";
import travel from "../assets/Travel.svg";
import world from "../assets/World.svg";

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
                <div className="left" id="importancia">
                    <div className="img-container">
                        <img src={running} alt="" />
                    </div>
                    <div className="text-container">
                        <h1>Importancia de la Carrera</h1>
                        <p>La Carrera 5K &quot;Ponte en mi Lugar, Corre por los Refugiados&quot; es un evento diseñado para destacar los derechos, necesidades y sueños de los refugiados. Al participar en esta carrera, estás contribuyendo a movilizar la voluntad política y los recursos necesarios para que los refugiados no sólo sobrevivan, sino que prosperen.</p>
                    </div>
                </div>
                <div className="right" id="refugiados-en-ecuador">
                    <div className="text-container">
                        <h1>¿A dónde queremos llegar?</h1>
                        <p>La exclusión es mucho más costosa que la inclusión. Las personas refugiadas no quieren subvenciones, sino oportunidades. También quieren impulsar la economía y hacer contribuciones positivas. De hecho, muchas de ellas no solo tienen ideas creativas, sino también la energía y el deseo de convertirse en agentes económicos activos, capaces de sostenerse por cuenta propia, al tiempo que alimentan la economía del país que les ha dado acogida. Solo hace falta darles la oportunidad.</p>
                    </div>
                    <div className="img-container">
                        <img src={refugiado} alt="" />
                    </div>
                </div>
                <div className="left" id="dia-mundial-refugiado">
                    <div className="img-container">
                        <img src={calendar} alt="" />
                    </div>
                    <div className="text-container">
                        <h1>¿Qué es el Día Mundial del Refugiado?</h1>
                        <p>El Día Mundial del Refugiado es un día internacional designado por las Naciones Unidas para honrar a los refugiados de todo el mundo. Se celebra cada año el 20 de junio para destacar la fuerza y el valor de las personas que se han visto obligadas a huir de su país de origen debido a conflictos o persecuciones.</p>
                    </div>
                </div>
                <div className="right" id="dia-mundial-2024">
                    <div className="text-container">
                        <h1>Día Mundial del Refugiado 2024</h1>
                        <p>
                            <u>
                                <b>&quot;ESPERANZA LEJOS DEL HOGAR.</b>
                                <br />
                                Por un mundo inclusivo con las personas refugiadas&quot;.
                            </u>
                            <br />
                            El Día Mundial del Refugiado de 2024 se centra en el poder de la inclusión y en las soluciones en favor de las personas refugiadas. Podemos hacer mucho más para reavivar la esperanza de las personas refugiadas y para ofrecerles más oportunidades mientras estén lejos de su hogar.
                        </p>
                    </div>
                    <div className="img-container">
                        <img src={travel} alt="" />
                    </div>
                </div>
                <div className="left" id="dia-historia">
                    <div className="img-container">
                        <img src={world} alt="" />
                    </div>
                    <div className="text-container">
                        <h1>Historia del Día Mundial del Refugiado</h1>
                        <p>El Día Mundial del Refugiado se celebra cada año el 20 de junio, un día dedicado a los refugiados de todo el mundo. La primera vez que se celebró a nivel mundial fue el 20 de junio de 2001, conmemorando el 50º aniversario de la Convención sobre el Estatuto de los Refugiados de 1951.</p>
                    </div>
                </div>
                <div className="center center-last">
                    <h1>Mas Info!</h1>
                    <div className="text-container">
                        <p>¡Únete al circuito deportivo familiar! Si vas a asistir con toda tu familia, no te pierdas esta divertida actividad. Tendremos una serie de estaciones o etapas donde cada integrante de la familia debe completar desafíos físicos y recreativos adecuados para todas las edades. Al inicio de la carrera podrás inscribir a tu familia. ¡La familia que termine primero, recibirá un divertido premio!</p>
                        <br />
                        <br />
                        <p>No olvides visitar la feria de emprendimientos. A lo largo de toda la carrera se tendrá una feria que tiene como objetivo promover y destacar los emprendimientos creados por personas refugiadas y migrantes, brindándoles un espacio para mostrar sus talentos, generar ingresos y establecer conexiones con la comunidad local. Se tendrá la venta de alimentos, bebidas, ropa, bloqueador solar, entre otras sorpresas</p>
                    </div>
                </div>
            </div>
        </>
    );
}

export default About;
