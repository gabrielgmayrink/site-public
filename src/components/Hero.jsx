import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Landmark,
  BarChart3,
} from "lucide-react";

const diferenciais = [
  "Experiência aplicada à gestão pública",
  "Apoio à tomada de decisões estratégicas",
  "Atendimento consultivo e personalizado",
  "Organização de processos com mais eficiência",
];

const indicadores = [
  {
    icon: ShieldCheck,
    title: "Atuação técnica",
    text: "Segurança e conformidade para apoiar decisões mais confiáveis.",
  },
  {
    icon: Landmark,
    title: "Gestão pública",
    text: "Soluções pensadas para a realidade institucional do setor público.",
  },
  {
    icon: BarChart3,
    title: "Resultados",
    text: "Mais clareza, eficiência e organização nos processos.",
  },
];

export default function Hero() {
  return (
    <section id="topo" className="hero">
      <div className="hero-bg-orb hero-bg-orb-1" />
      <div className="hero-bg-orb hero-bg-orb-2" />
      <div className="hero-grid-lines" />

      <div className="container hero-grid">
        <motion.div
          className="hero-left"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="hero-mini-brand">
            <img
              src="/logo2.jpg"
              alt="Símbolo Public"
              className="hero-symbol"
            />
            <span>Assessoria especializada para gestão pública</span>
          </div>

          <p className="eyebrow">Consultoria e assessoria para gestão pública</p>

          <h1 className="hero-title-premium">
            Transforme a gestão pública com estratégia, eficiência e segurança
          </h1>

          <p className="hero-description">
            A Public oferece assessoria especializada para instituições que buscam
            organização, redução de custos, mais segurança nos processos e
            decisões mais assertivas.
          </p>

          <div className="hero-actions">
            <a href="#contato" className="btn btn-light">
              Falar com especialista
              <ArrowRight size={18} />
            </a>

            <a href="#servicos" className="btn btn-outline">
              Ver serviços
            </a>
          </div>

          <div className="hero-metrics">
            <div className="metric-card">
              <strong>Atuação consultiva</strong>
              <span>Estratégia, suporte técnico e execução</span>
            </div>

            <div className="metric-card">
              <strong>Foco institucional</strong>
              <span>Soluções voltadas à gestão pública</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="hero-panel"
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className="hero-panel-header">
            <div className="hero-panel-title">
              <div className="panel-badge">
                <img
                  src="/logo2.jpg"
                  alt="Ícone Public"
                  className="panel-logo-small"
                />
                <span>Diferenciais</span>
              </div>

              <h2>Atendimento técnico e estratégico</h2>
            </div>
          </div>

          <div className="hero-list">
            {diferenciais.map((item) => (
              <div key={item} className="hero-list-item">
                <CheckCircle2 size={18} />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="hero-panel-divider" />

          <div className="hero-panel-info-grid">
            {indicadores.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="hero-panel-info-card">
                  <Icon size={20} />
                  <div>
                    <strong>{item.title}</strong>
                    <span>{item.text}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}