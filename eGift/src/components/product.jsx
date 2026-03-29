import { giftCart } from "../../data/data";
import Mybutton from "./Mybutton";

export default function Product({ services, activeNav }) {
  const { netflix, primeVideo, playstation, xbox } = giftCart;

  const product = [];
  const Netflix = [...netflix.service, ...netflix.giftCards];
  const PrimeVideo = [...primeVideo.service];
  const Playstation = [...playstation.service, ...playstation.giftCards];
  const Xbox = [...xbox.service];

  const firstServiceNetflix = netflix.service[0];
  const firstGiftNetflix = netflix.giftCards[0];
  const firstServicePrimeVideo = primeVideo.service[0];
  const firstServicePlaystation = playstation.service[0];
  const firstGiftPlaystation = playstation.giftCards[0];
  const firstServiceXbox = xbox.service[0];

  product.push(
    firstServiceNetflix,
    firstGiftNetflix,
    firstServicePrimeVideo,
    firstServicePlaystation,
    firstGiftPlaystation,
    firstServiceXbox,
  );

  let display = [];
  if (activeNav === "All") {
    display = product;
  } else if (activeNav === "Netflix") {
    display = Netflix;
  } else if (activeNav === "Prime Video") {
    display = PrimeVideo;
  } else if (activeNav === "Playstation") {
    display = Playstation;
  } else if (activeNav === "XBOX") {
    display = Xbox;
  }

  return (
    <>
      {
        <div className="grid-container">
          {display.map((product) => (
            <div key={product.id} className="produit">
              <div className="child-produit">
                <img src={product.image} alt={product.name} className="img" />
              </div>
              <p className="produit-paragraphe"> {product.name} </p>
              <p className="produit-second-paragraphe">Livraison par e-mail</p>
              <span className="produit-span-prix">
                {`${product.prix} XOF `}
              </span>
              <Mybutton
                text={"Acheter now"}
                Button={"buy-button"}
                onClick={() => {
                  const message = `Bonjour, je veux ${product.name} à ${product.prix} FCFA`;
                  window.open(
                    `https://wa.me/223744481?text=${encodeURIComponent(message)}`,
                  );
                }}
              />
            </div>
          ))}
        </div>
      }
    </>
  );
}
