import Home from "./components/Home";
import Galeria from "./components/Galeria";
import Navbar from "./components/Navbar";
import Acercade from "./components/Acercade";
import { library } from "@fortawesome/fontawesome-svg-core";
import { faHandHoldingHeart } from "@fortawesome/free-solid-svg-icons";
import { faUsers } from "@fortawesome/free-solid-svg-icons";
import { faLightbulb } from "@fortawesome/free-solid-svg-icons";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { faChevronUp } from "@fortawesome/free-solid-svg-icons";

import { Route, BrowserRouter, Routes, Navigate } from "react-router-dom";

library.add(faHandHoldingHeart, faUsers, faLightbulb, faChevronDown, faChevronUp);

function App() {
    return (
        <>
            <BrowserRouter>
                <Navbar />
                <Routes>
                    <Route index element={<Home />} />
                    <Route path="/" element={<Home />} />
                    <Route path="/galeria" element={<Galeria />} />
                    <Route path="/about-us" element={<Acercade />} />
                    <Route path="*" element={<Navigate replace to="/" />}></Route>
                </Routes>
            </BrowserRouter>
        </>
    );
}

export default App;
