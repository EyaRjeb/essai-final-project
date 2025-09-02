import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import Profil from "./components/Profil";
import Register from "./components/Register";
import { userCurrent } from "./JS/userSlice/userSlice";
import Login from "./components/Login";
import Home from "./components/Home";
import Navbarr from "./components/Navbarr";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Rackets from "./components/Rackets";
import Footer from "./components/Footer";
import { getproduct } from "./JS/productSlice";
import Balls from "./components/Balls";
import Bags from "./components/Bags";
import Accessories from "./components/Accessories";
import Shoes from "./components/Shoes";
import Outfits from "./components/Outfits";
import Reservations from "./components/Reservations";
import Commandes from "./components/Commandes";
import { getcommande } from "./JS/commandeSlice";
import Details from "./components/Details";
import About from "./components/About";
import Contact from "./components/Contact";
import { getReservation } from "./JS/reservationSlice";

function App() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(userCurrent());
    dispatch(getproduct());
    dispatch(getcommande());
    dispatch(getReservation());
  }, [dispatch]);
  return (
    <div className="App">
      <Navbarr />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profil" element={<Profil />} />
        <Route path="/rackets" element={<Rackets />} />
        <Route path="/balls" element={<Balls />} />
        <Route path="/bags" element={<Bags />} />
        <Route path="/accessories" element={<Accessories />} />
        <Route path="/shoes" element={<Shoes />} />
        <Route path="/outfits" element={<Outfits />} />
        <Route path="/reservations" element={<Reservations />} />
        <Route path="/panier" element={<Commandes />} />
        <Route path="/details/:id" element={<Details />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      
      <Footer />
    </div>
  );
}

export default App;
