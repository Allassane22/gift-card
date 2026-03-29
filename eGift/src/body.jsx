import Product from "./components/product";
import Mybutton from "./components/Mybutton";
export default function Body({ services, handleNavClick, activeNav }) {
  return (
    <div className="second-div">
      <div className="child-second-div">
        {services.map((service) => (
          <Mybutton
            key={service.id}
            text={service.name}
            Button={"nav"}
            className={activeNav === service.id ? "active" : ""}
            onClick={() => handleNavClick(service.id)}
          />
        ))}
      </div>
      <h1 className="second-h">
        {activeNav === "All" ? "CARTES EN VEDETTE" : `CARTES ${activeNav}`}{" "}
      </h1>
      <p className="second-paragraphe">
        Sécurisez vos actifs numériques avec nos cartes-cadeaux les plus
        vendues.
      </p>
      <div>
        <Product  activeNav={activeNav} />
      </div>
    </div>
  );
}
