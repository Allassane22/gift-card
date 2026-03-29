import foudre from "../../assets/Icon/Icon.png";
import bouclier from "../../assets/Icon/Icon (1).png";
import assistant from "../../assets/Icon/Icon (2).png";
import snap from "../../assets/svg/snapchat.svg";
import insta from "../../assets/svg/instagram.svg";
import tikTok from "../../assets/svg/tiktok.svg";
export default function Footer({}) {
  const informations = [
    {
      title: "LIVRAISON INSTANTANÉE",
      image: foudre,
      p: "Codes livrés dans votre boîte mail en quelques secondes.",
    },
    {
      title: "Compte SÉCURISÉ",
      image: bouclier,
      p: "Cryptage de niveau militaire pour tous vos comptes.",
    },
    {
      title: "Contacté 24/7",
      image: assistant,
      p: "Assistance d’experts chaque fois que vous avez besoin d’un coup de pouce.",
    },
  ];
  return (
    <>
      <div className="third-div">
        {informations.map((i) => (
          <div key={i.title} className="child-third-div">
            <img src={i.image} alt={i.title} className="second-img" />
            <div className="second-child">
              <h1 className="third-h">{i.title}</h1>
              <p className="third-p"> {i.p} </p>
            </div>
          </div>
        ))}
      </div>
      <div className="footer">
        <div className="logo">
          <span className="span-logo">Gift8</span>
          <p className="p-logo">
            La destination ultime pour les actifs de divertissement numérique.
            Livraison sécurisée, rapide et à haute énergie pour les joueurs et
            les streamers du monde entier.
          </p>
        </div>
        <div className="MarketPlace">
          <span className="titel">MarketPlace</span>
          <ul>
            <li>carte de jeu vidéo</li>
            <li> abonnements straming</li>
          </ul>
        </div>
        <div className="reseau-sociaux">
          <span className="titel">Réseau sociau</span>
          <div className="child-RS">
            <a href="#">
              <img src={snap} alt="" className="reseau-sociaux-svg" />
            </a>
            <a href="#">
              <img src={insta} alt="" className="reseau-sociaux-svg" />
            </a>
            <a href="#">
              <img src={tikTok} alt="" className="reseau-sociaux-svg" />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
