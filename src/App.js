import { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Accueil from './Accueil';
import Apropos from './Apropos';
import Connexion from './Connexion';
import './App.css';
import Notifications from './Notifications';
import ListeCourses from './ListeCourses';
import Contact from './Contact';

function App() {
   const [connecte, setConnecte] = useState(false);
  return (
   
    <div>
      
      <h1 className="titre-principal">Zakia's Application</h1>
      <nav>
        <Link to="/">Accueil</Link> |{" "}
        <Link to="/apropos">À propos</Link>
          |{" "}
        <Link to="/notif">Notifications</Link>
          |{" "}
           <Link to="/contact">Contact</Link> 
            |{" "}
            <Link to="/ListeCourses">ListeCourses</Link>
      </nav>
      <Connexion />
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/apropos" element={<Apropos />} />
        <Route path="/notif" element={<Notifications />} />
        <Route path="/ListeCourses" element={<ListeCourses />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      
    </div>
  );
}

export default App;