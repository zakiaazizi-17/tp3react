import  son from  './audio.mp3/audio.mp3';


function LecteurAudio() {
  return (
    <div className="lecteur-container">
      <h3>Écouter mon morceau préféré</h3>
      <audio controls src={son} className="audio-player"></audio>
    </div>
  );
}
export default LecteurAudio;