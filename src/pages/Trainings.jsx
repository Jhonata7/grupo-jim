import { useEffect, useState } from "react";
import {
  Clock,
  ArrowRight,
  BadgeCheck,
  GraduationCap,
  MapPin,
} from "lucide-react";

import Header from "../components/Header";
import Footer from "../components/Footer";

const WHATSAPP_NUMBER = "5515981280465";

function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message
  )}`;
}

const courses = [
  {
    nr: "NR-05",
    title: "CIPA – Comissão Interna de Prevenção de Acidentes",
    description:
      "Capacitação de membros da CIPA e designados para atuar na prevenção de acidentes e doenças relacionadas ao trabalho.",
    hours: "20h",
    modalities: ["Presencial", "EAD"],
    popular: false,
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
    imageAlt:
      "Equipe reunida em treinamento de CIPA da JIM SST",
  },
  {
    nr: "NR-06",
    title: "Equipamentos de Proteção Individual (EPI)",
    description:
      "Treinamento sobre uso correto, guarda e conservação dos EPIs, conforme as obrigações previstas na NR-06.",
    hours: "4h",
    modalities: ["Presencial", "EAD"],
    popular: false,
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
    imageAlt:
      "Trabalhadores utilizando equipamentos de proteção individual",
  },
  {
    nr: "NR-10",
    title: "Segurança em Eletricidade (Curso Básico)",
    description:
      "Curso básico de segurança em instalações e serviços com eletricidade, exigido para quem atua com sistemas elétricos.",
    hours: "40h",
    modalities: ["Presencial"],
    popular: true,
    image:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=80",
    imageAlt:
      "Eletricista com EPIs trabalhando em painel elétrico",
  },
  {
    nr: "NR-11",
    title: "Operação de Empilhadeira",
    description:
      "Capacitação para operação segura de empilhadeiras, com orientações de movimentação, armazenagem e manuseio de materiais.",
    hours: "16h",
    modalities: ["Presencial"],
    popular: false,
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
    imageAlt:
      "Centro logístico com mercadorias para movimentação com empilhadeira",
  },
  {
    nr: "NR-12",
    title: "Segurança em Máquinas e Equipamentos",
    description:
      "Treinamento de segurança na operação de máquinas e equipamentos, com foco na prevenção de acidentes e no uso de proteções.",
    hours: "8h",
    modalities: ["Presencial", "EAD"],
    popular: false,
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80",
    imageAlt:
      "Profissional operando equipamento em ambiente industrial",
  },
  {
    nr: "NR-20",
    title: "Inflamáveis e Combustíveis (Básico)",
    description:
      "Capacitação básica para trabalhos com inflamáveis e combustíveis, com noções de prevenção, controle e resposta a emergências.",
    hours: "8h",
    modalities: ["Presencial"],
    popular: false,
    image:
      "https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=1200&q=80",
    imageAlt:
      "Planta industrial de inflamáveis e combustíveis",
  },
  {
    nr: "NR-33",
    title: "Espaço Confinado (Trabalhador e Vigia)",
    description:
      "Treinamento para trabalhadores autorizados e vigias em espaços confinados, com práticas seguras de entrada, trabalho e resgate.",
    hours: "16h",
    modalities: ["Presencial"],
    popular: false,
    image:
      "https://images.unsplash.com/photo-1496247749665-49cf5b1022e9?auto=format&fit=crop&w=1200&q=80",
    imageAlt:
      "Interior de instalação industrial com espaço confinado",
  },
  {
    nr: "NR-35",
    title: "Trabalho em Altura",
    description:
      "Capacitação para trabalhos em altura, com uso de sistemas de proteção contra quedas e técnicas seguras de acesso.",
    hours: "8h",
    modalities: ["Presencial"],
    popular: true,
    image:
      "https://images.unsplash.com/photo-1508450859948-4e04fabaa4ea?auto=format&fit=crop&w=1200&q=80",
    imageAlt:
      "Estrutura elevada de obra para treinamento de trabalho em altura",
  },
  {
    nr: "NR-23",
    title: "Brigada de Incêndio",
    description:
      "Formação de brigadistas para prevenção e combate a princípios de incêndio, abandono de área e atendimento inicial a emergências.",
    hours: "8h",
    modalities: ["Presencial"],
    popular: false,
    image:
      "https://images.unsplash.com/photo-1523861751938-121b5323b48b?auto=format&fit=crop&w=1200&q=80",
    imageAlt:
      "Chamas de incêndio em treinamento de brigada",
  },
];

const filters = [
  { id: "todos", label: "Todos" },
  { id: "presencial", label: "Presencial" },
  { id: "ead", label: "EAD" },
  { id: "populares", label: "Mais procurados" },
];

export default function Trainings() {
  const [activeFilter, setActiveFilter] = useState("todos");

  useEffect(() => {
    document.title = "Treinamentos SST | JIM SST";
  }, []);

  const visibleCourses = courses.filter((course) => {
    if (activeFilter === "presencial") {
      return course.modalities.includes("Presencial");
    }

    if (activeFilter === "ead") {
      return course.modalities.includes("EAD");
    }

    if (activeFilter === "populares") {
      return course.popular;
    }

    return true;
  });

  return (
    <>
      <Header />

      <main>
        <section className="trainings-hero">
          <div className="container trainings-hero-content">
            <span className="section-label">
              Treinamentos
            </span>

            <h1>
              Treinamentos de Segurança do Trabalho
            </h1>

            <p>
              Capacitação obrigatória das Normas
              Regulamentadoras, com certificado, nas
              modalidades presencial e EAD, para empresas
              da Zona Oeste de São Paulo.
            </p>

            <div className="trainings-hero-features">
              <div>
                <BadgeCheck size={19} />
                Com certificado
              </div>

              <div>
                <GraduationCap size={19} />
                Presencial e EAD
              </div>

              <div>
                <MapPin size={19} />
                Zona Oeste de São Paulo
              </div>
            </div>
          </div>
        </section>

        <section className="section trainings-section">
          <div className="container">
            <div
              className="trainings-filters"
              role="group"
              aria-label="Filtrar treinamentos"
            >
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  className={`trainings-filter ${
                    activeFilter === filter.id
                      ? "trainings-filter-active"
                      : ""
                  }`}
                  onClick={() =>
                    setActiveFilter(filter.id)
                  }
                  aria-pressed={
                    activeFilter === filter.id
                  }
                >
                  {filter.label}
                </button>
              ))}
            </div>

            <div className="trainings-grid">
              {visibleCourses.map((course) => (
                <article
                  className="training-card"
                  key={course.nr}
                >
                  <div className="training-card-image">
                    <img
                      src={course.image}
                      alt={course.imageAlt}
                      loading="lazy"
                    />

                    <span className="training-nr-badge">
                      {course.nr}
                    </span>

                    {course.popular && (
                      <span className="training-popular-badge">
                        Mais procurado
                      </span>
                    )}
                  </div>

                  <div className="training-card-body">
                    <h3>{course.title}</h3>

                    <p>{course.description}</p>

                    <div className="training-meta">
                      <span className="training-hours">
                        <Clock size={16} />
                        {course.hours}
                      </span>

                      <div className="training-modalities">
                        {course.modalities.map(
                          (modality) => (
                            <span
                              className="training-modality"
                              key={modality}
                            >
                              {modality}
                            </span>
                          )
                        )}
                      </div>
                    </div>

                    <a
                      className="training-button"
                      href={whatsappLink(
                        `Olá, Fabio! Gostaria de um orçamento do treinamento ${course.nr} — ${course.title}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Pedir orçamento
                      <ArrowRight size={18} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="trainings-cta">
          <div className="container trainings-cta-content">
            <h2>
              Não achou o treinamento que procura?
            </h2>

            <p>
              A JIM SST também monta turmas e treinamentos
              sob medida para a realidade da sua empresa.
              Fale com a nossa equipe e peça uma proposta.
            </p>

            <a
              className="button-primary"
              href={whatsappLink(
                "Olá, Fabio! Gostaria de saber mais sobre os treinamentos da JIM SST."
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              Falar sobre treinamentos
              <ArrowRight size={19} />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
