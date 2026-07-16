import { useEffect, useRef, useState } from "react";
import { motion as Motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Clock3,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

const email = "gerencia@publicgestao.com.br";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const feedbackTimeout = useRef(null);

  useEffect(
    () => () => {
      window.clearTimeout(feedbackTimeout.current);
    },
    [],
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.clearTimeout(feedbackTimeout.current);
      feedbackTimeout.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <section id="contato" className="section contact-section">
      <div className="container contact-layout">
        <Motion.div
          className="contact-copy"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65 }}
        >
          <p className="section-eyebrow">Vamos conversar</p>
          <h2 className="section-title">
            Sua instituição tem um desafio. A Public ajuda a encontrar o
            caminho.
          </h2>
          <p className="contact-description">
            Apresente sua necessidade e receba um atendimento próximo,
            especializado e direcionado ao seu cenário.
          </p>

          <div className="contact-quick-info">
            <div>
              <Clock3 size={18} aria-hidden="true" />
              <span>
                Atendimento
                <strong>Consultivo e personalizado</strong>
              </span>
            </div>
            <div>
              <MapPin size={18} aria-hidden="true" />
              <span>
                Localização
                <strong>Timóteo, Minas Gerais</strong>
              </span>
            </div>
          </div>
        </Motion.div>

        <Motion.div
          className="contact-card-main"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.08 }}
        >
          <div className="contact-card-header">
            <div>
              <span>Escolha o melhor canal</span>
              <h3>Fale diretamente com nossa equipe</h3>
            </div>
            <div className="contact-online">
              <span />
              Canais disponíveis
            </div>
          </div>

          <div className="contact-methods">
            <a
              href="https://wa.me/5531991250268?text=Olá%2C%20gostaria%20de%20conhecer%20as%20soluções%20da%20Public."
              target="_blank"
              rel="noreferrer"
              className="contact-method contact-method-featured"
            >
              <span className="contact-method-icon">
                <MessageCircle size={21} aria-hidden="true" />
              </span>
              <span className="contact-method-content">
                <small>WhatsApp</small>
                <strong>(31) 99125-0268</strong>
              </span>
              <ArrowUpRight size={19} aria-hidden="true" />
            </a>

            <a href="tel:+553136693248" className="contact-method">
              <span className="contact-method-icon">
                <Phone size={21} aria-hidden="true" />
              </span>
              <span className="contact-method-content">
                <small>Telefone</small>
                <strong>(31) 3669-3248</strong>
              </span>
              <ArrowUpRight size={19} aria-hidden="true" />
            </a>

            <div className="contact-method contact-method-email">
              <span className="contact-method-icon">
                <Mail size={21} aria-hidden="true" />
              </span>
              <a href={`mailto:${email}`} className="contact-method-content">
                <small>E-mail</small>
                <strong>{email}</strong>
              </a>
              <button
                type="button"
                className="copy-button"
                onClick={copyEmail}
                aria-label={copied ? "E-mail copiado" : "Copiar e-mail"}
                title={copied ? "E-mail copiado" : "Copiar e-mail"}
              >
                {copied ? <Check size={18} /> : <Copy size={18} />}
              </button>
              <span className={`copy-feedback ${copied ? "copy-feedback-show" : ""}`}>
                Copiado
              </span>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Av.%20Monsenhor%20Rafael%2C%2009%2C%20Loja%201%2C%20Timirim%2C%20Timóteo%2FMG"
              target="_blank"
              rel="noreferrer"
              className="contact-method contact-method-address"
            >
              <span className="contact-method-icon">
                <MapPin size={21} aria-hidden="true" />
              </span>
              <span className="contact-method-content">
                <small>Endereço</small>
                <strong>Av. Monsenhor Rafael, 09, Loja 1, Timirim</strong>
              </span>
              <ArrowUpRight size={19} aria-hidden="true" />
            </a>
          </div>
        </Motion.div>
      </div>
    </section>
  );
}
