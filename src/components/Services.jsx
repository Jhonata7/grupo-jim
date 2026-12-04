import {
  GraduationCap,
  Settings,
  ShieldCheck,
  FileSearch,
  TriangleAlert,
  Accessibility,
  Flame,
  BadgeCheck,
  ClipboardList,
  ArrowRight,
  HardHat,
} from "lucide-react";

const services = [
  {
    icon: GraduationCap,
    title: "Treinamentos SST",
    description:
      "Treinamentos de Saúde e Segurança do Trabalho nas modalidades EAD e presencial para empresas na Zona Oeste de São Paulo.",
    link: "/treinamentos",
    linkText: "Ver treinamentos",
  },
  {
    icon: Settings,
    title: "Gestão WeHandle",
    description:
      "Apoio na organização de documentos, processos e informações de SST relacionados à gestão de terceiros na plataforma WeHandle.",
  },
  {
    icon: ShieldCheck,
    title: "PGR",
    description:
      "Programa de Gerenciamento de Riscos para identificação, avaliação e controle dos riscos ocupacionais.",
  },
  {
    icon: FileSearch,
    title: "LTCAT",
    description:
      "Laudo Técnico das Condições Ambientais do Trabalho para avaliação da exposição dos colaboradores.",
  },
  {
    icon: TriangleAlert,
    title: "Laudos de Insalubridade e Periculosidade",
    description:
      "Avaliação técnica das condições de trabalho e dos agentes que podem caracterizar insalubridade ou periculosidade.",
  },
  {
    icon: Accessibility,
    title: "Análise Ergonômica do Trabalho",
    description:
      "Avaliação das condições ergonômicas para promover segurança, conforto e eficiência nas atividades profissionais.",
  },
  {
    icon: Flame,
    title: "AVCB",
    description:
      "Assessoria para obtenção do Auto de Vistoria do Corpo de Bombeiros e adequação das medidas de segurança.",
  },
  {
    icon: BadgeCheck,
    title: "ART",
    description:
      "Anotação de Responsabilidade Técnica para formalização e comprovação dos serviços profissionais realizados.",
  },
  {
    icon: ClipboardList,
    title: "APR",
    description:
      "Análise Preliminar de Risco para identificação de perigos e definição de medidas preventivas antes das atividades.",
  },
];

export default function Services() {
  return (
    <section
      id="servicos"
      className="section services"
    >
      <div className="container">
        <div className="section-heading">
          <span className="section-label">
            Serviços da JIM SST
          </span>

          <h2>
            <span className="heading-highlight">Treinamentos</span> e soluções completas em Saúde e Segurança do Trabalho.
          </h2>

          <p>
            Serviços técnicos para prevenção de riscos, conformidade,
            proteção dos colaboradores e segurança das operações.
          </p>
        </div>

        <a className="trainings-banner" href="/treinamentos">
          <span className="trainings-banner-icon">
            <HardHat size={24} />
          </span>

          <span className="trainings-banner-text">
            <strong>Treinamentos NR com certificado</strong>
            <small>Presencial e EAD · Zona Oeste de São Paulo</small>
          </span>

          <span className="trainings-banner-cta">
            <HardHat size={18} />
            Ver treinamentos
            <ArrowRight size={18} />
          </span>
        </a>

        <div className="services-grid">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                className="service-card"
                key={service.title}
              >
                <div className="service-icon">
                  <Icon size={28} />
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                {service.link && (
                  <a href={service.link} className="service-card-cta">
                    {service.linkText}
                    <ArrowRight size={17} />
                  </a>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
