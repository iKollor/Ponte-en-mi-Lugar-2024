import "./css/Footer.css";
import logoAcnur from "../assets/logos/logo_acnur.svg";
import logoCDH from "../assets/logos/logo_cdh.svg";
import logoTerra from "../assets/logos/logo_terranueva.svg";
import logoCoopi from "../assets/logos/logo_coopi.svg";

function Footer() {
    return (
        <>
            <footer className="footer">
                <div className="footer-container">
                    <section className="social-media">
                        <h1>Organizaciones</h1>
                        <div className="logos">
                            <div className="cdh">
                                <label htmlFor="socialCDH">
                                    <img src={logoCDH} alt="cdh" className="logo" />
                                </label>
                                <input className="checkbox" type="checkbox" name="socialCDH" id="socialCDH" />
                                <div className="social-media-container">
                                    <a href="https://www.facebook.com/CDHGuayaquil" target="_blank" rel="noreferrer">
                                        <i className="fa-brands fa-facebook"></i>
                                    </a>
                                    <a href="https://www.instagram.com/cdh.gye" target="_blank" rel="noreferrer">
                                        <i className="fa-brands fa-instagram"></i>
                                    </a>
                                    <a href="https://twitter.com/CDHGYE" target="_blank" rel="noreferrer">
                                        <i className="fa-brands fa-twitter"></i>
                                    </a>
                                    <a href="https://www.cdh.org.ec/" target="_blank" rel="noreferrer">
                                        <i className="fa-solid fa-globe"></i>
                                    </a>
                                </div>
                            </div>
                            <div className="acnur">
                                <label htmlFor="socialAcnur">
                                    <img src={logoAcnur} alt="acnur" className="logo" />
                                </label>
                                <input className="checkbox" type="checkbox" name="socialAcnur" id="socialAcnur" />
                                <div className="social-media-container">
                                    <a href="https://www.facebook.com/ACNUR" target="_blank" rel="noreferrer">
                                        <i className="fa-brands fa-facebook"></i>
                                    </a>
                                    <a href="https://www.instagram.com/acnur/" target="_blank" rel="noreferrer">
                                        <i className="fa-brands fa-instagram"></i>
                                    </a>
                                    <a href="https://twitter.com/ACNURamericas" target="_blank" rel="noreferrer">
                                        <i className="fa-brands fa-twitter"></i>
                                    </a>
                                    <a href="https://www.acnur.org/" target="_blank" rel="noreferrer">
                                        <i className="fa-solid fa-globe"></i>
                                    </a>
                                </div>
                            </div>
                            <div className="terranueva">
                                <label htmlFor="socialTerra">
                                    <img src={logoTerra} alt="terranueva" className="logo" />
                                </label>
                                <input className="checkbox" type="checkbox" name="socialTerra" id="socialTerra" />
                                <div className="social-media-container">
                                    <a href="https://www.facebook.com/FundacionTerranueva" target="_blank" rel="noreferrer">
                                        <i className="fa-brands fa-facebook"></i>
                                    </a>
                                    <a href="https://www.instagram.com/cdvs.terranueva/" target="_blank" rel="noreferrer">
                                        <i className="fa-brands fa-instagram"></i>
                                    </a>
                                    <a href="https://twitter.com/FunTerranueva" target="_blank" rel="noreferrer">
                                        <i className="fa-brands fa-twitter"></i>
                                    </a>
                                    <a href="https://terranueva.org/" target="_blank" rel="noreferrer">
                                        <i className="fa-solid fa-globe"></i>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </section>
                    <section className="contact" id="contact">
                        <div className="text-container">
                            <h1>Contacto</h1>
                            <p className="parrafo">Para más información o para cualquier consulta sobre la carrera o las actividades del CDH, puedes ponerte en contacto con el Director Ejecutivo del CDH, Lic. Billy Navarrete, a través de los siguientes números de teléfono:</p>
                            <p className="numbers">
                                <ul>
                                    <li>0998297723</li>
                                    <li>0984998342</li>
                                    <li>042293931</li>
                                </ul>
                            </p>
                            <p>o por correo electrónico a:</p>
                            <p className="emails">
                                <ul>
                                    <li>bnavarrete@cdh.org.ec</li>
                                    <li>cdh@cdh.org.ec</li>
                                </ul>
                            </p>
                        </div>
                    </section>
                </div>
                <section className="developedByIsai">
                    <p>© 2024 Ponte en mi Lugar</p>
                    <p>
                        Diseñada por &nbsp;
                        <a href="https://allmylinks.com/definitelynotisai" target="_blank" rel="noreferrer">
                            Isaí Tobar
                        </a>
                    </p>
                </section>
            </footer>
        </>
    );
}

export default Footer;
