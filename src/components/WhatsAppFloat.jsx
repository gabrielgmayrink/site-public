import { motion as Motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export default function WhatsAppFloat() {
  return (
    <Motion.a
      href="https://wa.me/5531991250268?text=Olá%2C%20gostaria%20de%20conhecer%20as%20soluções%20da%20Public."
      target="_blank"
      rel="noreferrer"
      className="whatsapp-float"
      aria-label="Falar com a Public pelo WhatsApp"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.1, type: "spring", stiffness: 260, damping: 18 }}
      whileHover={{ y: -4, scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
    >
      <span className="whatsapp-pulse" aria-hidden="true" />
      <span className="whatsapp-label">Fale conosco</span>
      <span className="whatsapp-icon">
        <MessageCircle size={24} aria-hidden="true" />
      </span>
    </Motion.a>
  );
}
