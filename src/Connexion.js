import { useState } from 'react';

function Connexion() {
  const [utilisateurConnecte, setUtilisateurConnecte] = useState(false);

  return (
    <div>
      {utilisateurConnecte ? (
        <h3>Bienvenue, vous êtes connecté !</h3>
      ) : (
        <h3>Vous n'êtes pas connecté.</h3>
      )}
      <button onClick={() => setUtilisateurConnecte(!utilisateurConnecte)}>
        {utilisateurConnecte ? 'Se déconnecter' : 'Se connecter'}
      </button>
    </div>
  );
}
export default Connexion;