import { motion } from "framer-motion";
import {
  BadgeCheck,
  ShieldCheck,
  BriefcaseBusiness,
  ArrowRight,
} from "lucide-react";

const motivos = [
  {
    icon: BadgeCheck,
    title: "Atendimento especializado",
    text: "Atuação técnica voltada à realidade da administração pública, com foco em clareza, organização e suporte estratégico para decisões mais assertivas.",
  },
  {
    icon: ShieldCheck,
    title: "Mais segurança nos processos",
    text: "Apoio para reduzir falhas, fortalecer controles e conduzir rotinas administrativas com mais confiança, conformidade e eficiência.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Visão prática e consultiva",
    text: "Soluções aplicáveis ao dia a dia da gestão, pensadas para melhorar processos, otimizar recursos e gerar resultados consistentes.",
  },
];

export default function Authority() {
  return (
    <section className="section authority-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="authority-head"
        >
          <p className="section-eyebrow">Por que escolher a Public</p>

          <h2 className="section-title">
            Uma assessoria que une visão estratégica, suporte técnico e
            compromisso com resultados reais.
          </h2>

          <p className="section-text authority-text">
            A Public foi estruturada para atender instituições que buscam mais
            eficiência, organização, segurança nos processos e apoio
            especializado para fortalecer a gestão pública com decisões mais
            claras e bem direcionadas.
          </p>
        </motion.div>

        <div className="authority-grid">
          {motivos.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.title}
                className="authority-card"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <div className="authority-icon-box">
                  <Icon size={22} />
                </div>

                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          className="authority-cta"
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <p className="section-eyebrow light">Atendimento</p>
            <h3>
              Fale com a Public e descubra a melhor solução para a necessidade
              da sua instituição.
            </h3>
          </div>

          <a
            href="https://wa.me/5531991250268"
            target="_blank"
            rel="noreferrer"
            className="btn btn-light"
          >
            Chamar no WhatsApp agora
            <ArrowRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}