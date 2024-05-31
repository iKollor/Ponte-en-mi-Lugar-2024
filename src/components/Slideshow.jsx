import { useState } from "react";

const SlideshowComponent = () => {
    const [contador, setContador] = useState(0);
    const galeria_imagenes = Array.from({ length: 25 }, (_, i) => `/src/assets/gallery/${i + 1}.jpg`);

    const handleClick = (e) => {
        let tgt = e.target;
        if (tgt.classList.contains("atras")) {
            if (contador > 0) {
                setContador(contador - 1);
            } else {
                setContador(galeria_imagenes.length - 1);
            }
        } else if (tgt.classList.contains("adelante")) {
            if (contador < galeria_imagenes.length - 1) {
                setContador(contador + 1);
            } else {
                setContador(0);
            }
        }
    };

    return (
        <div className="overlay">
            <div className="slideshow" onClick={handleClick}>
                <i className="fa-solid fa-close"></i>
                <div className="botones atras">
                    <i className="fa-solid fa-angle-left"></i>
                </div>
                <img draggable="false" src={galeria_imagenes[contador]} alt="Slideshow" id="img_slideshow" />
                <div className="botones adelante">
                    <i className="fa-solid fa-angle-right"></i>
                </div>
            </div>
        </div>
    );
};

export default SlideshowComponent;
