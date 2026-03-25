import { motion } from "framer-motion";
import {
  Landmark,
  BarChart3,
  ClipboardCheck,
  ScanLine,
  Building2,
  GraduationCap,
  ShieldCheck,
  FileText,
} from "lucide-react";

const servicos = [
  {
    icon: Landmark,
    title: "Gestão pública e gerência de cidades",
    text: "Soluções estratégicas para planejamento, eficiência administrativa e apoio à tomada de decisão.",
  },
  {
    icon: BarChart3,
    title: "Contabilidade pública e assessoria contábil",
    text: "Atuação técnica para transparência, legalidade, prestação de contas e conformidade.",
  },
  {
    icon: ClipboardCheck,
    title: "Licitações e contratos",
    text: "Acompanhamento técnico para garantir processos eficientes e alinhados à legislação.",
  },
  {
    icon: ShieldCheck,
    title: "Controle interno",
    text: "Auditorias e recomendações para fortalecer governança e segurança operacional.",
  },
  {
    icon: Building2,
    title: "Levantamento patrimonial",
    text: "Controle, catalogação e organização dos ativos institucionais.",
  },
  {
    icon: GraduationCap,
    title: "Treinamento e capacitação",
    text: "Capacitação de equipes e servidores com foco em melhoria contínua.",
  },
  {
    icon: ScanLine,
    title: "Digitalização de documentos",
    text: "Modernização e organização documental para mais agilidade e controle.",
  },
  {
    icon: FileText,
    title: "Recuperação de créditos",
    text: "Avaliação técnica para identificar oportunidades financeiras e fortalecer a gestão.",
  },
];

export default function Services() {
  return (
    <section id="servicos" className="section section-soft services-premium">
      <div className="container">
        <p className="section-eyebrow">Serviços</p>
        <h2 className="section-title">Atuação completa e especializada</h2>
        <p className="section-text services-text">
          Soluções pensadas para apoiar rotinas administrativas, fortalecer a
          governança e elevar a qualidade da gestão pública com atendimento
          técnico e estratégico.
        </p>

        <div className="cards-grid">
          {servicos.map((servico, index) => {
            const Icon = servico.icon;

            return (
              <motion.article
                key={servico.title}
                className="service-card premium-service-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
              >
                <div className="service-card-top premium-top">
                  <div className="service-brand-badge">
                    <img
                      src="/logo2.jpg"
                      alt="Ícone Public"
                      className="service-logo-mini"
                    />
                  </div>
                  <div className="service-icon-box">
                    <Icon size={22} />
                  </div>
                </div>

                <h3>{servico.title}</h3>
                <p>{servico.text}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}