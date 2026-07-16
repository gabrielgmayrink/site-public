import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navigation = [
  { label: "Sobre", href: "#sobre", id: "sobre" },
  { label: "Serviços", href: "#servicos", id: "servicos" },
  { label: "Diferenciais", href: "#diferenciais", id: "diferenciais" },
  { label: "Contato", href: "#contato", id: "contato" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const menuButtonRef = useRef(null);
  const drawerRef = useRef(null);

  const closeMenu = () => setOpen(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = navigation
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-28% 0px -58%", threshold: [0.05, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const triggerButton = menuButtonRef.current;
    document.body.style.overflow = open ? "hidden" : "";

    const handleKeyboard = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }

      if (event.key !== "Tab" || !open || !drawerRef.current) return;

      const focusable = drawerRef.current.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    if (open) {
      window.requestAnimationFrame(() => {
        drawerRef.current?.querySelector("button")?.focus();
      });
    }

    window.addEventListener("keydown", handleKeyboard);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyboard);
      if (open) triggerButton?.focus();
    };
  }, [open]);

  return (
    <>
      <header className={`header ${scrolled ? "header-scrolled" : ""}`}>
        <div className="container header-content">
          <a
            href="#topo"
            className="brand"
            aria-label="Public Assessoria em Gestão — ir para o topo"
            onClick={closeMenu}
          >
            <img
              src="/logo1-transparent.png"
              alt="Public Assessoria em Gestão"
              className="brand-logo"
            />
          </a>

          <nav className="nav desktop-nav" aria-label="Navegação principal">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={activeSection === item.id ? "nav-active" : ""}
                aria-current={activeSection === item.id ? "location" : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="https://wa.me/5531991250268?text=Olá%2C%20gostaria%20de%20conhecer%20as%20soluções%20da%20Public."
            target="_blank"
            rel="noreferrer"
            className="header-cta"
          >
            Falar com a Public
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>

          <button
            ref={menuButtonRef}
            className="menu-toggle"
            type="button"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((previous) => !previous)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <Motion.button
              className="mobile-overlay"
              type="button"
              aria-label="Fechar menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
            />

            <Motion.aside
              ref={drawerRef}
              id="mobile-menu"
              className="mobile-drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 34 }}
              aria-label="Menu móvel"
            >
              <div className="mobile-drawer-top">
                <img
                  src="/logo1-transparent.png"
                  alt="Public Assessoria em Gestão"
                  className="mobile-drawer-logo"
                />

                <button
                  className="menu-toggle"
                  type="button"
                  aria-label="Fechar menu"
                  onClick={closeMenu}
                >
                  <X size={22} />
                </button>
              </div>

              <p className="mobile-menu-label">Navegue pelo site</p>
              <nav className="mobile-nav">
                {navigation.map((item, index) => (
                  <Motion.a
                    key={item.id}
                    href={item.href}
                    onClick={closeMenu}
                    className={activeSection === item.id ? "mobile-nav-active" : ""}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + index * 0.045 }}
                  >
                    <span>0{index + 1}</span>
                    {item.label}
                  </Motion.a>
                ))}
              </nav>

              <a
                href="https://wa.me/5531991250268?text=Olá%2C%20gostaria%20de%20conhecer%20as%20soluções%20da%20Public."
                target="_blank"
                rel="noreferrer"
                className="mobile-menu-cta"
                onClick={closeMenu}
              >
                Iniciar uma conversa
                <ArrowUpRight size={18} />
              </a>
            </Motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
