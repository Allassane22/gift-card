import giftNetflixN from "../src/assets/Netflix/Service/giftCart1mois.png";
import giftNetflixN2 from "../src/assets/Netflix/Service/giftCart3mois.png";
import giftNetflixN3 from "../src/assets/Netflix/Service/giftCart6mois.png";
import giftNetflixN4 from "../src/assets/Netflix/Service/giftCart1years.png";
import giftNetflix15$ from "../src/assets/Netflix/gift/giftCart15$.png";
import giftNetflix25$ from "../src/assets/Netflix/gift/giftCart25$.png";
import giftNetflix30$ from "../src/assets/Netflix/gift/giftCart30$.png";
import giftPrimeVidoN from "../src/assets/prime video/service/PrimeVideo1Mois.png";
import giftPrimeVidoN2 from "../src/assets/prime video/service/PrimeVideo3Mois.png";
import giftPrimeVidoN3 from "../src/assets/prime video/service/PrimeVideo1Y.png";
import giftPlaystationN from "../src/assets/PS/service/gift1Mois.png";
import giftPlaystationN2 from "../src/assets/PS/service/gift3Mois.png";
import giftPlaystation10E from "../src/assets/PS/gift/giftCard.png"
import giftPlaystation20E from "../src/assets/PS/gift/giftCard20E.png"
import giftPlaystation50E from "../src/assets/PS/gift/giftCard50E.png"
import giftPlaystation100E from "../src/assets/PS/gift/giftCard100E.png"
import giftXboxN from "../src/assets/XBOX/service/Xbox1Mois.png";
import giftXboxN2 from "../src/assets/XBOX/service/Xbox3Mois.png";

export const giftCart = {
  netflix: {
    service: [
      {
        id: 101,
        duree: "1 mois",
        type: "Essentiel",
        name: "Netflix Essentiel 1 mois",
        image: giftNetflixN,
        prix: 2000,
        description: "Offre économique avec accès partagé.",
        disponibilite: "Disponible",
      },
      {
        id: 102,
        duree: "1 mois",
        type: "Royal",
        name: "Netflix Royal 1 mois",
        image: giftNetflixN,
        prix: 10000,
        description: "Offre familiale premium avec profils sécurisés.",
        disponibilite: "Disponible",
      },
      {
        id: 103,
        duree: "3 mois",
        type: "Premium",
        name: "Netflix Premium 3 mois",
        image: giftNetflixN2,
        prix: 10500,
        description: "Compte personnel stable et rapide.",
        disponibilite: "Disponible",
      },
      {
        id: 104,
        duree: "6 mois",
        type: "Premium",
        name: "Netflix Premium 6 mois",
        image: giftNetflixN3,
        prix: 21000,
        description: "Utilisation longue durée sans stress.",
        disponibilite: "Disponible",
      },
      {
        id: 105,
        duree: "1 an",
        type: "Premium",
        name: "Netflix Premium 1 an",
        image: giftNetflixN4,
        prix: 42000,
        description: "Abonnement annuel économique.",
        disponibilite: "Disponible",
      },
    ],

    giftCards: [
      {
        id: 201,
        montant: "15$",
        name: "Carte cadeau Netflix 15$",
        image: giftNetflix15$,
        prix: 15000 + 1500,
        disponibilite: "Disponible",
      },
      {
        id: 202,
        montant: "25$",
        name: "Carte cadeau Netflix 25$",
        image: giftNetflix25$,
        prix: 25000 + 1500,
        disponibilite: "Disponible",
      },
      {
        id: 203,
        montant: "30$",
        name: "Carte cadeau Netflix 30$",
        image: giftNetflix30$,
        prix: 30000 + 1500,
        disponibilite: "Disponible",
      },
    ],
  },

  primeVideo: {
    service: [
      {
        id: 301,
        duree: "1 mois",
        type: "Essentiel",
        name: "Prime Video 1 mois",
        image: giftPrimeVidoN,
        prix: 3000,
        description: "Accès simple et rapide.",
        disponibilite: "Disponible",
      },
      {
        id: 302,
        duree: "3 mois",
        type: "Premium",
        name: "Prime Video 3 mois",
        image: giftPrimeVidoN2,
        prix: 8000,
        description: "Compte stable pour plusieurs mois.",
        disponibilite: "Disponible",
      },
      {
        id: 303,
        duree: "1 an",
        type: "Premium",
        name: "Prime Video 1 an",
        image: giftPrimeVidoN3,
        prix: 25000,
        description: "Abonnement longue durée.",
        disponibilite: "Disponible",
      },
    ],

    giftCards: [],
  },

  playstation: {
    service: [
      {
        id: 401,
        duree: "1 mois",
        type: "Essentiel",
        name: "PlayStation Plus 1 mois",
        image: giftPlaystationN,
        prix: 5000,
        description: "Accès au jeu en ligne.",
        disponibilite: "Disponible",
      },
      {
        id: 402,
        duree: "3 mois",
        type: "Essentiel",
        name: "PlayStation Plus 3 mois",
        image: giftPlaystationN2,
        prix: 12000,
        description: "Abonnement 3 mois.",
        disponibilite: "Disponible",
      },
    ],

    giftCards: [
      {
        id: 403,
        montant: "10€",
        name: "Carte PlayStation 10€",
        image: giftPlaystation10E,
        prix: 10000 + 1500,
        disponibilite: "Disponible",
      },
      {
        id: 404,
        montant: "20€",
        name: "Carte PlayStation 20€",
        image: giftPlaystation20E,
        prix: 20000 + 1500,
        disponibilite: "Disponible",
      },
      {
        id: 405,
        montant: "50€",
        name: "Carte PlayStation 50€",
        image: giftPlaystation50E,
        prix: 50000 + 1500,
        disponibilite: "Disponible",
      },
      {
        id: 406,
        montant: "100€",
        name: "Carte PlayStation 100€",
        image: giftPlaystation100E,
        prix: 100000 + 1500,
        disponibilite: "Disponible",
      },
    ],
  },

  xbox: {
    service: [
      {
        id: 501,
        duree: "1 mois",
        type: "Essentiel",
        name: "Xbox Game Pass 1 mois",
        image: giftXboxN,
        prix: 5000,
        description: "Accès aux jeux Xbox.",
        disponibilite: "Disponible",
      },
      {
        id: 502,
        duree: "3 mois",
        type: "Essentiel",
        name: "Xbox Game Pass 3 mois",
        image: giftXboxN2,
        prix: 12000,
        description: "Abonnement 3 mois.",
        disponibilite: "Disponible",
      },
    ],

    giftCards: [],
  },
};
