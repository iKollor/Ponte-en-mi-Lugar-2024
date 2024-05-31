import "./css/Navbar.css";
import logo from "../assets/logo_white.svg";
import { NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import { HashLink } from "react-router-hash-link";

function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const scrollHandler = () => {
            window.scrollY === 0 ? setIsScrolled(false) : setIsScrolled(true);
        };

        window.addEventListener("scroll", scrollHandler);

        // limpiar el detector de eventos cuando el componente se desmonte
        return () => {
            window.removeEventListener("scroll", scrollHandler);
        };
    }, []);

    const [isChecked, setChecked] = useState(false);

    const handleInputChange = (event) => {
        setChecked(event.target.checked);
    };

    const handleLinkClick = () => {
        setChecked(false);
        body.style.overflowY = "auto";
    };

    const [rotate, setRotate] = useState(false);

    const handleMouseEnter = () => {
        setRotate(true);
    };

    const body = document.querySelector("body");
    const checkbox = document.getElementById("check");

    return (
        <>
            <nav className={` ${isScrolled && !isChecked ? "nav scrolled" : "nav"}`}>
                <div className="nav-container">
                    <NavLink to="/" className="nav-logo" onClick={handleLinkClick}>
                        <img src={logo} alt="logo" style={isScrolled ? { width: "30%" } : {}} />
                    </NavLink>
                    <input
                        type="checkbox"
                        id="check"
                        checked={isChecked}
                        onChange={() => {
                            console.log("✅" + checkbox.isChecked);
                            handleInputChange;
                            setChecked(!isChecked);
                            isChecked ? (body.style.overflowY = "auto") : (body.style.overflowY = "hidden");
                        }}
                    />
                    <label htmlFor="check" className="checkbtn">
                        <i className={`fa-solid ${isChecked ? "fa-close" : "fa-bars"} ${rotate & isChecked ? "rotate" : ""}`} id="btn" onMouseEnter={handleMouseEnter} />
                    </label>
                    <ul className="nav-menu">
                        <li>
                            <NavLink to="/about-us" className="nav-links" onClick={handleLinkClick}>
                                Acerca de
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/galeria" className="nav-links" onClick={handleLinkClick}>
                                Galería
                            </NavLink>
                        </li>
                        <li>
                            <HashLink to="/#contact" className="nav-links" onClick={handleLinkClick}>
                                Sponsors
                            </HashLink>
                        </li>
                        <li className="sign-in-container">
                            <a href="https://forms.gle/rZXAxvqSQKYuzjor9" className="sign-in" target="_blank" rel="noreferrer">
                                Inscribirme
                            </a>
                        </li>
                    </ul>
                </div>
            </nav>
        </>
    );
}

export default Navbar;
