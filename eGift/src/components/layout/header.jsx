import Mybutton from "../Mybutton";

export default function Header() {
  return (
    <div className="firt-div">
      <h1 className="first-h">
        LIBÉREZ LA PUISSANCE <span className="first-span">CINÉTIQUE</span>
      </h1>
      <p className="first-paragraphe">
        Améliorez instantanément votre expérience numérique avec des cartes
        cadeaux et des abonnements premium. Rapide, sécurisé.
      </p>
      <div>
        <Mybutton Button={"isButton"} text="Acheter maintenant" className="first-button" />
      </div>
    </div>
  );
}
