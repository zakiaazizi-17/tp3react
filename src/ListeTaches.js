function MaListe() {
  const elements = [
    { id: 1, texte: "Lire un chapitre de React" },
    { id: 2, texte: "Faire les exercices pratiques" },
    { id: 3, texte: "Préparer le projet final" },
  ];

  return (
    <div>
      <h2>Mes objectifs du jour</h2>
      <ul>
        {elements.map((el) => (
          <li key={el.id}>{el.texte}</li>
        ))}
      </ul>
    </div>
  );
}
export default MaListe;