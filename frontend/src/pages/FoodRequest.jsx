import "../styles/fr.css";

export default function FoodRequest() {
  return (
    <div className="fr-main">
      <div className="fr-content">
        <video
          autoPlay
          muted
          playsInline
          loop
          className="fr-video"
          src="/paperblast.mp4"
        />

        <div className="fr-congrats">
          <h1>
            Thank you! <br />
            You have successfully <br />
            registered food
          </h1>
        </div>
      </div>
    </div>
  );
}
