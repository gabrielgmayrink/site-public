import { useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Building2,
  Check,
  ClipboardCheck,
  FileText,
  GraduationCap,
  Landmark,
  ScanLine,
  ShieldCheck,
} from "lucide-react";

const servicos = [
  {
    icon: Landmark,
    number: "01",
    title: "Gestão pública e gerência de cidades",
    text: "Soluções estratégicas para planejamento, eficiência administrativa e apoio à tomada de decisão.",
    points: ["Planejamento integrado", "Eficiência administrativa", "Decisões bem direcionadas"],
  },
  {
    icon: BarChart3,
    number: "02",
    title: "Contabilidade pública e assessoria contábil",
    text: "Atuação técnica para transparência, legalidade, prestação de contas e conformidade.",
    points: ["Prestação de contas", "Conformidade técnica", "Transparência da gestão"],
  },
  {
    icon: ClipboardCheck,
    number: "03",
    title: "Licitações e contratos",
    text: "Acompanhamento técnico para processos mais eficientes, organizados e alinhados à legislação.",
    points: ["Planejamento das contratações", "Organização documental", "Segurança processual"],
  },
  {
    icon: ShieldCheck,
    number: "04",
    title: "Controle interno",
    text: "Auditorias e recomendações para fortalecer governança, controles e segurança operacional.",
    points: ["Mapeamento de riscos", "Fortalecimento de controles", "Apoio à governança"],
  },
  {
    icon: Building2,
    number: "05",
    title: "Levantamento patrimonial",
    text: "Controle, catalogação e organização dos ativos institucionais com mais precisão.",
    points: ["Inventário patrimonial", "Catalogação de ativos", "Organização das informações"],
  },
  {
    icon: GraduationCap,
    number: "06",
    title: "Treinamento e capacitação",
    text: "Desenvolvimento de equipes e servidores com foco em atualização e melhoria contínua.",
    points: ["Conteúdo aplicado", "Desenvolvimento de equipes", "Atualização profissional"],
  },
  {
    icon: ScanLine,
    number: "07",
    title: "Digitalização de documentos",
    text: "Modernização e organização documental para mais agilidade, acesso e controle.",
    points: ["Organização do acervo", "Acesso mais ágil", "Modernização documental"],
  },
  {
    icon: FileText,
    number: "08",
    title: "Recuperação de créditos",
    text: "Avaliação técnica para identificar oportunidades financeiras e fortalecer a gestão.",
    points: ["Análise especializada", "Identificação de oportunidades", "Fortalecimento financeiro"],
  },
];

export default function Services() {
  const [selected, setSelected] = useState(0);
  const current = servicos[selected];
  const CurrentIcon = current.icon;

  const handleServiceKeyDown = (event, index) => {
    let nextIndex;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % servicos.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + servicos.length) % servicos.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = servicos.length - 1;
    }

    if (nextIndex === undefined) return;

    event.preventDefault();
    setSelected(nextIndex);
    window.requestAnimationFrame(() => {
      document.getElementById(`service-tab-${nextIndex}`)?.focus();
    });
  };

  return (
    <section id="servicos" className="section services-section">
      <div className="container">
        <div className="section-heading-row">
          <Motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            <p className="section-eyebrow">Soluções especializadas</p>
            <h2 className="section-title">
              Uma atuação completa para fortalecer a gestão pública.
            </h2>
          </Motion.div>

          <Motion.p
            className="section-intro"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.08 }}
          >
            Selecione uma solução para conhecer seus principais pontos de
            atuação.
          </Motion.p>
        </div>

        <div className="services-layout">
          <Motion.div
            className="service-selector"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.055 } },
            }}
            role="tablist"
            aria-label="Serviços da Public"
          >
            {servicos.map((servico, index) => {
              const Icon = servico.icon;
              const isActive = selected === index;

              return (
                <Motion.button
                  key={servico.title}
                  id={`service-tab-${index}`}
                  className={`service-tab ${isActive ? "service-tab-active" : ""}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="service-detail"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setSelected(index)}
                  onKeyDown={(event) => handleServiceKeyDown(event, index)}
                  variants={{
                    hidden: { opacity: 0, y: 18 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                    },
                  }}
                  whileHover={{ y: -3 }}
                >
                  <span className="service-tab-icon">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="service-tab-content">
                    <small>{servico.number}</small>
                    <strong>{servico.title}</strong>
                  </span>
                  <ArrowRight size={18} aria-hidden="true" />
                </Motion.button>
              );
            })}
          </Motion.div>

          <div
            id="service-detail"
            className="service-detail"
            role="tabpanel"
            aria-labelledby={`service-tab-${selected}`}
          >
            <AnimatePresence mode="wait">
              <Motion.div
                key={current.title}
                className="service-detail-inner"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="service-detail-top">
                  <span className="service-detail-number">{current.number}</span>
                  <span className="service-detail-icon">
                    <CurrentIcon size={25} aria-hidden="true" />
                  </span>
                </div>

                <div className="service-detail-copy">
                  <span>Solução selecionada</span>
                  <h3>{current.title}</h3>
                  <p>{current.text}</p>
                </div>

                <div className="service-detail-points">
                  {current.points.map((point) => (
                    <span key={point}>
                      <Check size={15} aria-hidden="true" />
                      {point}
                    </span>
                  ))}
                </div>

                <a href="#contato" className="btn btn-dark">
                  Conversar sobre esta solução
                  <ArrowRight size={18} aria-hidden="true" />
                </a>
              </Motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
