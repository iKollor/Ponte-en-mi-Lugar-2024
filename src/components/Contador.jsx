import "../components/css/Contador.css";
import Countdown from "react-countdown-simple";

const date = new Date("June 22, 2024 06:30:00");

const start = (days, hours, minutes, seconds) => {
  return days === 0 && hours === 0 && minutes === 0 && seconds === 0 ? true : false;
};

function Contador() {
  return (
    <div className="Contador">
      <div className="title-contador">
        <Countdown targetDate={date} renderer={({ days, hours, minutes, seconds }) => <h1 className="startsoon">{start(days, hours, minutes, seconds) ? "¡La carrera ha empezado!" : "¡La carrera empezará pronto!"}</h1>}></Countdown>
      </div>
      <Countdown
        className=".react-countdown-simple countdown"
        targetDate={date}
        renderer={({ days, hours, minutes, seconds }) => (
          <div className="Contador-container">
            <div className="Contador-item">
              <p className="Contador-item-number">{days < 10 ? "0" + days : days}</p>
              <div className="Contador-item-text">
                <span>Días</span>
              </div>
            </div>
            <div className="Contador-item">
              <p className="Contador-item-number"> {hours < 10 ? "0" + hours : hours} </p>
              <div className="Contador-item-text">
                <span>Horas</span>
              </div>
            </div>
            <div className="Contador-item">
              <p className="Contador-item-number">{minutes < 10 ? "0" + minutes : minutes}</p>
              <div className="Contador-item-text">
                <span>Minutos</span>
              </div>
            </div>
            <div className="Contador-item">
              <p className="Contador-item-number last">{seconds < 10 ? "0" + seconds : seconds}</p>
              <div className="Contador-item-text last">
                <span>Segundos</span>
              </div>
            </div>
          </div>
        )}
      />
    </div>
  );
}

export default Contador;
