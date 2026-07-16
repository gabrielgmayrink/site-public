import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <img
            src="/logo1-transparent.png"
            alt="Public Assessoria em Gestão"
          />
          <p>
            Assessoria técnica e estratégica para instituições públicas que
            buscam mais clareza, segurança e eficiência.
          </p>
        </div>

        <div className="footer-column">
          <span className="footer-label">Navegação</span>
          <a href="#sobre">Sobre a Public</a>
          <a href="#servicos">Serviços</a>
          <a href="#diferenciais">Diferenciais</a>
          <a href="#contato">Contato</a>
        </div>

        <div className="footer-column footer-contact">
          <span className="footer-label">Contato</span>
          <a href="tel:+553136693248">
            <Phone size={15} aria-hidden="true" />
            (31) 3669-3248
          </a>
          <a href="mailto:gerencia@publicgestao.com.br">
            <Mail size={15} aria-hidden="true" />
            gerencia@publicgestao.com.br
          </a>
          <span>
            <MapPin size={15} aria-hidden="true" />
            Timóteo, Minas Gerais
          </span>
        </div>

        <a href="#topo" className="back-to-top" aria-label="Voltar ao topo">
          <ArrowUp size={20} aria-hidden="true" />
        </a>
      </div>

      <div className="container footer-bottom">
        <span>© {year} Public Assessoria em Gestão</span>
        <span>CNPJ 40.364.161/0001-89</span>
        <span>Todos os direitos reservados</span>
      </div>
    </footer>
  );
}
