import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="header">
        <div className="container header-content">
          <a
            href="#topo"
            className="brand"
            aria-label="Ir para o topo"
            onClick={closeMenu}
          >
            <img
              src="/logo1.jpg"
              alt="Public Assessoria em Gestão"
              className="brand-logo"
            />
          </a>

          <nav className="nav desktop-nav">
            <a href="#sobre">Sobre</a>
            <a href="#servicos">Serviços</a>
            <a href="#contato">Contato</a>
          </nav>

          <button
            className="menu-toggle"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <div
        className={`mobile-overlay ${open ? "mobile-overlay-show" : ""}`}
        onClick={closeMenu}
      />

      <aside className={`mobile-drawer ${open ? "mobile-drawer-open" : ""}`}>
        <div className="mobile-drawer-top">
          <img
            src="/logo1.jpg"
            alt="Public Assessoria em Gestão"
            className="mobile-drawer-logo"
          />

          <button
            className="menu-toggle"
            aria-label="Fechar menu"
            onClick={closeMenu}
          >
            <X size={22} />
          </button>
        </div>

        <nav className="mobile-nav">
          <a href="#sobre" onClick={closeMenu}>
            Sobre
          </a>
          <a href="#servicos" onClick={closeMenu}>
            Serviços
          </a>
          <a href="#contato" onClick={closeMenu}>
            Contato
          </a>
        </nav>

        <a
          href="https://wa.me/5531991250268"
          target="_blank"
          rel="noreferrer"
          className="mobile-menu-cta"
          onClick={closeMenu}
        >
          Falar no WhatsApp
        </a>
      </aside>
    </>
  );
}