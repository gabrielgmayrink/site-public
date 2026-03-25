import { motion } from "framer-motion";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";

export default function Contact() {
  return (
    <section id="contato" className="section contact-section premium-contact">
      <div className="container contact-layout">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="contact-copy"
        >
          <p className="section-eyebrow light">Contato</p>
          <h2 className="section-title light">
            Fale com a Public e apresente a necessidade da sua instituição.
          </h2>
          <p className="contact-description">
            Nossa equipe está pronta para oferecer atendimento especializado,
            entender seu cenário e indicar a melhor solução para sua rotina de
            gestão.
          </p>
        </motion.div>

        <motion.div
          className="contact-box"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="contact-grid">
            <div className="contact-card">
              <Phone size={20} />
              <div className="contact-card-content">
                <span>Telefone fixo</span>
                <strong>(31) 3669-3248</strong>
              </div>
            </div>

            <div className="contact-card">
              <Phone size={20} />
              <div className="contact-card-content">
                <span>WhatsApp</span>
                <strong>(31) 99125-0268</strong>
              </div>
            </div>

            <div className="contact-card contact-card-full contact-email-card">
              <Mail size={20} />
              <div className="contact-card-content">
                <span>E-mail</span>
                <a
                  href="mailto:gerencia@publicgestao.com.br"
                  className="email-text"
                >
                  gerencia<wbr />@publicgestao<wbr />.com<wbr />.br
                </a>
              </div>
            </div>

            <div className="contact-card contact-card-full">
              <MapPin size={20} />
              <div className="contact-card-content">
                <span>Endereço</span>
                <strong>
                  Av. Monsenhor Rafael, 09, Loja 1, Timirim, Timóteo/MG
                </strong>
              </div>
            </div>
          </div>

          <a
            href="https://wa.me/5531991250268"
            target="_blank"
            rel="noreferrer"
            className="btn btn-light contact-main-btn"
          >
            Chamar no WhatsApp agora
            <ArrowRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}