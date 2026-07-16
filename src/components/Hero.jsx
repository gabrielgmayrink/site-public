import { motion as Motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  FileCheck2,
  Landmark,
  LineChart,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const pillars = [
  {
    icon: Landmark,
    title: "Gestão",
    text: "Planejamento conectado à realidade institucional.",
    color: "teal",
  },
  {
    icon: ShieldCheck,
    title: "Segurança",
    text: "Processos mais claros, organizados e confiáveis.",
    color: "blue",
  },
  {
    icon: LineChart,
    title: "Eficiência",
    text: "Decisões orientadas a melhores resultados.",
    color: "violet",
  },
];

const highlights = [
  "Atendimento consultivo e personalizado",
  "Visão técnica aplicada ao dia a dia",
  "Soluções integradas para o setor público",
];

const entrance = {
  hidden: { opacity: 0, y: 26 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  return (
    <section id="topo" className="hero">
      <div className="hero-grid-lines" aria-hidden="true" />
      <Motion.div
        className="hero-orb hero-orb-one"
        animate={{ x: [0, 32, 0], y: [0, -18, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />
      <Motion.div
        className="hero-orb hero-orb-two"
        animate={{ x: [0, -26, 0], y: [0, 28, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />

      <div className="container hero-layout">
        <div className="hero-copy">
          <Motion.div
            className="hero-kicker"
            variants={entrance}
            initial="hidden"
            animate="visible"
            custom={0.05}
          >
            <span className="hero-kicker-icon">
              <Sparkles size={14} aria-hidden="true" />
            </span>
            Assessoria especializada em gestão pública
          </Motion.div>

          <Motion.h1
            className="hero-title"
            variants={entrance}
            initial="hidden"
            animate="visible"
            custom={0.12}
          >
            Gestão pública mais{" "}
            <span>estratégica, segura e eficiente.</span>
          </Motion.h1>

          <Motion.p
            className="hero-description"
            variants={entrance}
            initial="hidden"
            animate="visible"
            custom={0.2}
          >
            Transformamos desafios administrativos em processos claros e
            decisões bem direcionadas, com suporte técnico próximo e soluções
            pensadas para cada instituição.
          </Motion.p>

          <Motion.div
            className="hero-actions"
            variants={entrance}
            initial="hidden"
            animate="visible"
            custom={0.28}
          >
            <a href="#contato" className="btn btn-primary">
              Falar com um especialista
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>

            <a href="#servicos" className="btn btn-ghost-light">
              Conhecer soluções
              <ArrowDown size={17} aria-hidden="true" />
            </a>
          </Motion.div>

          <Motion.div
            className="hero-highlights"
            variants={entrance}
            initial="hidden"
            animate="visible"
            custom={0.36}
            aria-label="Diferenciais da Public"
          >
            {highlights.map((item) => (
              <span key={item}>
                <Check size={15} aria-hidden="true" />
                {item}
              </span>
            ))}
          </Motion.div>
        </div>

        <Motion.div
          className="hero-visual"
          initial={{ opacity: 0, x: 36, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-visual-glow" aria-hidden="true" />

          <div className="strategy-card">
            <div className="strategy-card-header">
              <div className="strategy-brand">
                <img src="/logo2.jpg" alt="" aria-hidden="true" />
                <div>
                  <span>Visão integrada</span>
                  <strong>Estratégia para a gestão</strong>
                </div>
              </div>
              <div className="status-pill">
                <span />
                Atendimento ativo
              </div>
            </div>

            <div className="strategy-line" aria-hidden="true">
              <Motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.1, delay: 0.65 }}
              />
            </div>

            <div className="pillar-grid">
              {pillars.map((pillar, index) => {
                const Icon = pillar.icon;

                return (
                  <Motion.article
                    key={pillar.title}
                    className="pillar-card"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.58 + index * 0.09 }}
                    whileHover={{ y: -5 }}
                  >
                    <div className={`pillar-icon pillar-icon-${pillar.color}`}>
                      <Icon size={19} aria-hidden="true" />
                    </div>
                    <strong>{pillar.title}</strong>
                    <p>{pillar.text}</p>
                  </Motion.article>
                );
              })}
            </div>

            <div className="strategy-footer">
              <div className="strategy-footer-icon">
                <FileCheck2 size={20} aria-hidden="true" />
              </div>
              <div>
                <span>Do diagnóstico ao acompanhamento</span>
                <strong>Suporte em cada etapa da gestão</strong>
              </div>
              <Check size={19} aria-hidden="true" />
            </div>
          </div>

          <Motion.div
            className="floating-note floating-note-top"
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0, y: [0, -7, 0] }}
            transition={{
              opacity: { delay: 0.9, duration: 0.4 },
              x: { delay: 0.9, duration: 0.4 },
              y: { delay: 1.3, duration: 4, repeat: Infinity, ease: "easeInOut" },
            }}
          >
            <ShieldCheck size={18} aria-hidden="true" />
            <div>
              <span>Processos</span>
              <strong>Mais segurança</strong>
            </div>
          </Motion.div>

          <Motion.div
            className="floating-note floating-note-bottom"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0, y: [0, 7, 0] }}
            transition={{
              opacity: { delay: 1.02, duration: 0.4 },
              x: { delay: 1.02, duration: 0.4 },
              y: { delay: 1.45, duration: 4.5, repeat: Infinity, ease: "easeInOut" },
            }}
          >
            <LineChart size={18} aria-hidden="true" />
            <div>
              <span>Decisões</span>
              <strong>Mais clareza</strong>
            </div>
          </Motion.div>
        </Motion.div>
      </div>

      <div className="container hero-bottom-line">
        <span>Gestão pública orientada por estratégia</span>
        <span className="hero-bottom-rule" />
        <span>Timóteo · Minas Gerais</span>
      </div>
    </section>
  );
}
