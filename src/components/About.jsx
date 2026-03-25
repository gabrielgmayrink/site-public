import { motion } from "framer-motion";

const pontos = [
  "Planejamento estratégico e gestão financeira",
  "Prestação de contas e acompanhamento técnico",
  "Audiências públicas, PPA, LDO e LOA",
  "Treinamentos e modernização de competências profissionais",
];

export default function About() {
  return (
    <section id="sobre" className="section section-about-premium">
      <div className="container about-grid">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-eyebrow">Sobre a empresa</p>
          <h2 className="section-title">
            Especialistas em gestão pública com atuação técnica, estratégica e
            orientada a resultados.
          </h2>
          <p className="section-text">
            A Public oferece apoio especializado para órgãos públicos que buscam
            mais eficiência, organização administrativa, clareza nos processos e
            suporte seguro para decisões estratégicas.
          </p>
        </motion.div>

        <motion.div
          className="info-panel premium-panel"
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="premium-panel-top">
            <img
              src="/logo2.jpg"
              alt="Símbolo Public"
              className="service-logo-mini"
            />
            <div>
              <strong>Como a Public agrega valor</strong>
              <span>Atuação consultiva e suporte especializado</span>
            </div>
          </div>

          {pontos.map((item) => (
            <div key={item} className="info-item">
              <span className="dot" />
              <p>{item}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}