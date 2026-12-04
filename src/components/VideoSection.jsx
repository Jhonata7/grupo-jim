import {
  PlayCircle,
  ShieldCheck,
} from "lucide-react";

import logoBranco from "../assets/grupo-jim-logo-branco.png";

export default function VideoSection() {
  return (
    <section
      id="video"
      className="section video-section"
    >
      <div className="container">
        <div className="section-heading video-heading">
          <span className="section-label">
            Conheça a JIM SST
          </span>

          <h2>
            Segurança do Trabalho com experiência e responsabilidade.
          </h2>

          <p>
            Conheça um pouco mais sobre a atuação da
            JIM SST e o compromisso com a proteção de
            pessoas, empresas e operações.
          </p>
        </div>

        <div className="video-wrapper">
          <div className="video-information">
            <div className="video-information-icon">
              <ShieldCheck size={30} />
            </div>

            <div>
              <span>Responsabilidade técnica</span>

              <strong>
                Experiência e prevenção
              </strong>

              <small>
                Segurança aplicada a cada operação
              </small>
            </div>
          </div>

          <div className="video-frame">
            <video
              src="/video-apresentacao.mp4"
              controls
              playsInline
              preload="metadata"
              aria-label="Apresentação da JIM SST"
            />

            <div
              className="video-logo-overlay"
              aria-hidden="true"
            >
              <img src={logoBranco} alt="" />
            </div>
          </div>

          <div className="video-caption">
            <PlayCircle size={22} />

            <span>
              Assista ao vídeo e conheça nossa atuação.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
