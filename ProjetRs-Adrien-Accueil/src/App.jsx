import { useState } from "react";
import Accueil from "./components/Accueil";
import Profil from "./components/profil";

function App() {
  const [currentPage, setCurrentPage] = useState("accueil");

  const handleNavigate = (page) => {
    console.log("Navigating to:", page); // Pour le débogage
    setCurrentPage(page);
  };

  return (
    <div>
      {currentPage === "accueil" ? (
        <Accueil onNavigate={handleNavigate} currentPage={currentPage} />
      ) : currentPage === "profil" ? (
        <Profil onNavigate={handleNavigate} currentPage={currentPage} />
      ) : null}
    </div>
  );
}

export default App;
