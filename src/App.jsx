import { Element } from "react-scroll";
import Header from "./components/globals/Header";
import AboutMePage from "./components/pages/AboutMePage";
import LandingPage from "./components/pages/LandingPage";
import ResultsPage from "./components/pages/ResultsPage";
import ServicesPage from "./components/pages/ServicesPage";
import ReviewsPage from "./components/pages/ReviewsPage";
import ContactPage from "./components/pages/ContactPage";
import Footer from "./components/globals/Footer";

function App() {
  return (
    <>
      <Header />
      <Element name="landing"><LandingPage /></Element>
      <Element name="sobre"><AboutMePage /></Element>
      <Element name="portifolio"><ResultsPage /></Element>
      <Element name="servicos"><ServicesPage /></Element>
      <Element name="depoimentos"><ReviewsPage /></Element>
      <Element name="contato"><ContactPage /></Element>
      <Footer />
    </>
  );
}

export default App;