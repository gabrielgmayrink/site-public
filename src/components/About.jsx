import { motion as Motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Eye,
  Layers3,
} from "lucide-react";

const valores = [
  {
    icon: Eye,
    title: "Clareza para decidir",
    text: "Informações organizadas e orientação técnica para escolhas mais seguras.",
  },
  {
    icon: Layers3,
    title: "Processos que funcionam",
    text: "Rotinas estruturadas para dar fluidez, controle e eficiência à gestão.",
  },
  {
    icon: Compass,
    title: "Direção estratégica",
    text: "Acompanhamento próximo para transformar planejamento em ação.",
  },
];

const pontos = [
  "Planejamento estratégico e gestão financeira",
  "Prestação de contas e acompanhamento técnico",
  "Audiências públicas, PPA, LDO e LOA",
  "Treinamentos e modernização de competências",
];

export default function About() {
  return (
    <section id="sobre" className="section about-section">
      <div className="container">
        <div className="about-heading">
          <Motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65 }}
          >
            <p className="section-eyebrow">Sobre a Public</p>
            <h2 className="section-title">
              Conhecimento técnico que aproxima estratégia e execução.
            </h2>
          </Motion.div>

          <Motion.div
            className="about-heading-copy"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, delay: 0.08 }}
          >
            <p>
              A Public apoia órgãos e instituições que buscam uma gestão mais
              organizada, responsável e preparada para os desafios do setor
              público.
            </p>
            <a href="#servicos" className="text-link">
              Conheça nossa atuação
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </Motion.div>
        </div>

        <div className="about-layout">
          <Motion.div
            className="about-values"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.1 } },
            }}
          >
            {valores.map((item, index) => {
              const Icon = item.icon;

              return (
                <Motion.article
                  key={item.title}
                  className="value-card"
                  variants={{
                    hidden: { opacity: 0, y: 24 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                    },
                  }}
                  whileHover={{ y: -6 }}
                >
                  <span className="value-index">0{index + 1}</span>
                  <div className="value-icon">
                    <Icon size={21} aria-hidden="true" />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </Motion.article>
              );
            })}
          </Motion.div>

          <Motion.aside
            className="about-panel"
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
          >
            <div className="about-panel-brand">
              <img src="/logo2.jpg" alt="" aria-hidden="true" />
              <div>
                <span>Atuação multidisciplinar</span>
                <strong>Soluções conectadas à sua realidade</strong>
              </div>
            </div>

            <div className="about-panel-list">
              {pontos.map((item, index) => (
                <Motion.div
                  key={item}
                  className="about-panel-item"
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.08 + index * 0.07 }}
                >
                  <CheckCircle2 size={19} aria-hidden="true" />
                  <span>{item}</span>
                </Motion.div>
              ))}
            </div>

            <div className="about-panel-note">
              <span />
              Atendimento técnico, próximo e orientado a resultados.
            </div>
          </Motion.aside>
        </div>
      </div>
    </section>
  );
}
