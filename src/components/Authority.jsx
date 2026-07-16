import { motion as Motion } from "framer-motion";
import {
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  SearchCheck,
  ShieldCheck,
  Waypoints,
} from "lucide-react";

const motivos = [
  {
    icon: BadgeCheck,
    title: "Atendimento especializado",
    text: "Atuação técnica voltada à realidade da administração pública, com orientação clara e suporte próximo.",
  },
  {
    icon: ShieldCheck,
    title: "Segurança nos processos",
    text: "Apoio para reduzir falhas, fortalecer controles e conduzir rotinas com mais confiança e conformidade.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Visão prática e consultiva",
    text: "Soluções aplicáveis ao dia a dia da gestão para melhorar processos e gerar resultados consistentes.",
  },
];

const etapas = [
  {
    number: "01",
    title: "Entender",
    text: "Diagnóstico do cenário e das necessidades da instituição.",
  },
  {
    number: "02",
    title: "Planejar",
    text: "Definição de prioridades, caminhos e soluções adequadas.",
  },
  {
    number: "03",
    title: "Acompanhar",
    text: "Suporte técnico próximo para transformar plano em resultado.",
  },
];

export default function Authority() {
  return (
    <section id="diferenciais" className="section authority-section">
      <div className="authority-orb" aria-hidden="true" />
      <div className="container authority-container">
        <div className="authority-heading">
          <Motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            <p className="section-eyebrow section-eyebrow-light">
              Por que escolher a Public
            </p>
            <h2 className="section-title section-title-light">
              Técnica, estratégia e proximidade em uma única assessoria.
            </h2>
          </Motion.div>

          <Motion.div
            className="authority-heading-mark"
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Waypoints size={25} aria-hidden="true" />
            <span>
              Soluções conectadas
              <strong>à realidade da instituição</strong>
            </span>
          </Motion.div>
        </div>

        <Motion.div
          className="authority-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
        >
          {motivos.map((item) => {
            const Icon = item.icon;

            return (
              <Motion.article
                key={item.title}
                className="authority-card"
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
                <div className="authority-icon">
                  <Icon size={21} aria-hidden="true" />
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Motion.article>
            );
          })}
        </Motion.div>

        <div className="process-block">
          <Motion.div
            className="process-heading"
            initial={{ opacity: 0, x: -22 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            <div className="process-heading-icon">
              <SearchCheck size={22} aria-hidden="true" />
            </div>
            <div>
              <span>Como atuamos</span>
              <h3>Um caminho claro do desafio à solução.</h3>
            </div>
          </Motion.div>

          <div className="process-steps">
            {etapas.map((etapa, index) => (
              <Motion.div
                key={etapa.title}
                className="process-step"
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <span>{etapa.number}</span>
                <div>
                  <strong>{etapa.title}</strong>
                  <p>{etapa.text}</p>
                </div>
              </Motion.div>
            ))}
          </div>
        </div>

        <Motion.div
          className="authority-cta"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <span>Pronto para fortalecer sua gestão?</span>
            <h3>Converse com a Public e encontre o melhor caminho.</h3>
          </div>
          <a
            href="https://wa.me/5531991250268?text=Olá%2C%20gostaria%20de%20conversar%20sobre%20uma%20necessidade%20da%20minha%20instituição."
            target="_blank"
            rel="noreferrer"
            className="btn btn-white"
          >
            Iniciar conversa
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </Motion.div>
      </div>
    </section>
  );
}
