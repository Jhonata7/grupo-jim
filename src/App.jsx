import Home from "./pages/Home";
import Trainings from "./pages/Trainings";
import { whatsappIcon, capacete } from "./assets/images-inline.js";

export default function App() {
  const isTrainingsPage =
    window.location.pathname.startsWith("/treinamentos");
  const whatsappNumber = "5515981280465";

  const whatsappMessage =
    "Olá, Fabio! Gostaria de saber mais sobre os serviços da JIM SST.";

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <>
      {isTrainingsPage ? <Trainings /> : <Home />}

      <a
        className="whatsapp-floating"
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com a JIM SST pelo WhatsApp"
        title="Fale com a JIM SST pelo WhatsApp"
      >
        <img
          className="whatsapp-photo"
          src={whatsappIcon}
          alt=""
          aria-hidden="true"
        />

        <img
          className="whatsapp-helmet-img"
          src={capacete}
          alt=""
          aria-hidden="true"
        />
      </a>
    </>
  );
}