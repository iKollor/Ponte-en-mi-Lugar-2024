import "./css/Galeria.css";
import "./css/Slideshow.css";
import { useState } from "react";
import PropTypes from "prop-types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";

import video from "/assets/example2.mp4";
import bgImg from "/assets/gallery/2023/5.jpg";
import Footer from "./Footer";

const ImageWithLoading = ({ src, role, onClick }) => {
    const [loading, setLoading] = useState(true);
    return (
        <>
            {loading && (
                <div className="img-loading-container">
                    <FontAwesomeIcon icon={faSpinner} spin />
                </div>
            )}
            <img draggable="false" src={src} role={role} onClick={onClick} style={loading ? { display: "none" } : {}} onLoad={() => setLoading(false)} />
        </>
    );
};

const Galeria = () => {
    const [contador, setContador] = useState(0);
    const [overlayVisible, setOverlayVisible] = useState(false);
    const galeria_2023 = Array.from({ length: 31 }, (_, i) => `/assets/gallery/2023/${i + 1}.jpg`);
    const galeria_2022 = Array.from({ length: 25 }, (_, i) => `/assets/gallery/2022/${i + 1}.jpg`);

    const [galeria_imagenes, setGaleria_imagenes] = useState(galeria_2023);
    const [selectedTab, setSelectedTab] = useState(2023);

    const handleArrowClick = (direction) => {
        if (direction === "atras") {
            if (contador > 0) {
                setContador(contador - 1);
            } else {
                setContador(galeria_imagenes.length - 1);
            }
        } else if (direction === "adelante") {
            if (contador < galeria_imagenes.length - 1) {
                setContador(contador + 1);
            } else {
                setContador(0);
            }
        }
    };

    const handleImageClick = (index) => {
        setContador(index);
        setOverlayVisible(true);
        console.log(overlayVisible);
    };

    const handleOverlayClose = () => {
        setOverlayVisible(false);
    };

    return (
        <>
            <header className="Titulo">
                <h1>Galería</h1>
                <div className="bg-img-container">
                    <ImageWithLoading src={bgImg} className="bg-img" />
                </div>
            </header>

            <div className="custom-shape-divider-bottom-1686057732">
                <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".25" className="shape-fill"></path>
                    <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" opacity=".5" className="shape-fill"></path>
                    <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" className="shape-fill"></path>
                </svg>
            </div>

            <div className="galeria-container">
                <div className="video-container">
                    <div className="video-info-overlay">
                        <h1>Ponte en mi Lugar 2022</h1>
                        <p>Este video contiene un resumen de la carrera del 2022</p>
                    </div>
                    <video src={video} controls className="videoGaleria"></video>
                </div>
                <div className="tabs">
                    <div
                        className={`tab ${selectedTab === 2022 ? "selected" : ""}`}
                        onClick={() => {
                            setGaleria_imagenes(galeria_2022);
                            setSelectedTab(2022);
                        }}
                    >
                        2022
                    </div>
                    <div
                        className={`tab ${selectedTab === 2023 ? "selected" : ""}`}
                        onClick={() => {
                            setGaleria_imagenes(galeria_2023);
                            setSelectedTab(2023);
                        }}
                    >
                        2023
                    </div>
                </div>

                <div className="Galeria">
                    {galeria_imagenes.map((src, index) => (
                        <div
                            className={`img_container element${index + 1}`}
                            style={{
                                animationDelay: `${index * 100}ms`,
                            }}
                            key={index}
                        >
                            <ImageWithLoading src={src} role="gallery" onClick={() => handleImageClick(index)} key={index} />
                        </div>
                    ))}
                </div>
            </div>

            {overlayVisible && (
                <div className="overlay">
                    <div className="bg-overlay"></div>
                    <div className="slideshow">
                        <i className="fa-solid fa-close" onClick={handleOverlayClose}></i>
                        <div className="botones atras" onClick={() => handleArrowClick("atras")}>
                            <i className="fa-solid fa-angle-left"></i>
                        </div>
                        <img src={galeria_imagenes[contador]} alt="Slideshow" id="img_slideshow" />
                        <div className="botones adelante" onClick={() => handleArrowClick("adelante")}>
                            <i className="fa-solid fa-angle-right"></i>
                        </div>
                    </div>
                </div>
            )}
            <Footer></Footer>
        </>
    );
};

ImageWithLoading.propTypes = {
    src: PropTypes.string.isRequired,
    role: PropTypes.string,
    onClick: PropTypes.func,
};

export default Galeria;
