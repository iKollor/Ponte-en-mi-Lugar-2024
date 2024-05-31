import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import PropType from "prop-types";
import { useState } from "react";
import "./css/InfoCard.css";

function InfoCard({ title, icon, text, id }) {
  const [toggle, setToggle] = useState(false);

  return (
    <>
      <div className={`card ${toggle ? "active" : ""}`} id={`card${id}`}>
        <div className="card-info">
          <div className="imgBx">
            <FontAwesomeIcon icon={icon} className="icon" />
          </div>
          <div className="content">
            <h2> {title} </h2>
          </div>
          <span className="toggle" onClick={() => setToggle(!toggle)}>
            <FontAwesomeIcon icon="fa-solid fa-chevron-down" className="icon-toggle" />
          </span>
          <div className="text">
            <p> {text} </p>
          </div>
        </div>
      </div>
    </>
  );
}

InfoCard.propTypes = {
  title: PropType.string.isRequired,
  icon: PropType.string.isRequired,
  text: PropType.string.isRequired,
  id: PropType.number.isRequired,
};

export default InfoCard;
