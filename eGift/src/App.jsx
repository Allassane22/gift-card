import { useState } from "react";
import "./CSS/App.css";
import Header from "./components/layout/header";
import Body from "./body";
import Footer from "./components/layout/footer";
function App() {
  const [activeNav, setActiveNav] = useState("All");
  const services = [
    { name: "All", id: "All" },
    { name: "Netflix", id: "Netflix" },
    { name: "Prime Video", id: "Prime Video" },
    { name: "Playstation", id: "Playstation" },
    { name: "XBOX", id: "XBOX" },
  ];
  const handleNavClick = (id) => {
    setActiveNav(id === activeNav ? null : id);
  };

  return (
    <>
      <Header />
      <Body
        services={services}
        handleNavClick={handleNavClick}
        activeNav={activeNav}
      />
      <Footer />
    </>
  );
}

export default App;
