import { useState } from 'react';
import ListeTaches from './ListeTaches';
import Logo from './Logo';
import LecteurAudio from './LecteurAudio';
function Accueil() {
  const [count, setCount] = useState(0);
  return (
    <div>
    
      <h2>Page d'accueil</h2>
      <p>Vous avez cliqué {count} fois</p>
      <button onClick={() => setCount(count + 1)}>Cliquez-moi</button>
      
    <ListeTaches />
    <Logo />
     <LecteurAudio />
    </div>
  );
}
export default Accueil;