import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import Hero from "../components/Hero/Hero";
import Products from "../components/Products/Products";
import Benefits from "../components/Benefits/Benefits";

function Home() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash === "#drops") {
      const section = document.getElementById("drops");

      if (section) {
        section.scrollIntoView({
          behavior: "smooth",
        });
      }
    }
  }, [location]);

  return (
    <>
      <Hero />

      <Products title="LIMITED DROP" category="drops" /> 

      <Benefits />
    </>
  );
}

export default Home;