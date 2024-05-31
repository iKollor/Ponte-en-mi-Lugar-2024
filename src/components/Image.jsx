import PropType from "prop-types";
import { useState, useEffect } from "react";
import { Blurhash } from "react-blurhash";

function ImageComponent({ src, hash }) {
  const [ImageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      setImageLoaded(true);
    };
    img.src = src;
  }, [src]);

  return (
    <>
      <div className="imageContainer" style={{ display: ImageLoaded ? "none" : "inline" }}>
        <Blurhash hash={hash} width={350} height={250} resolutionX={32} resolutionY={32} punch={1} />
      </div>

      <img src={src} alt="" loading="lazy" style={{ display: !ImageLoaded ? "none" : "inline" }} />
    </>
  );
}

ImageComponent.propTypes = {
  src: PropType.string.isRequired,
  hash: PropType.string.isRequired,
};

export default ImageComponent;
