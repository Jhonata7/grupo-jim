const items = [
  "NR-05 — CIPA",
  "NR-06 — EPI",
  "NR-10 — Eletricidade",
  "NR-11 — Empilhadeira",
  "NR-12 — Máquinas e Equipamentos",
  "NR-20 — Inflamáveis",
  "NR-33 — Espaço Confinado",
  "NR-35 — Trabalho em Altura",
  "Brigada de Incêndio",
  "PGR",
  "LTCAT",
  "AVCB",
];

export default function Marquee() {
  const row = [...items, ...items];

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row.map((item, index) => (
          <span className="marquee-item" key={index}>
            {item}
            <span className="marquee-dot" />
          </span>
        ))}
      </div>
    </div>
  );
}
