import { useState } from "react";
import {
  Menu,
  X,
} from "lucide-react";

import logo from "../assets/grupo-jim-logo-preto.png";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const isTrainingsPage =
    window.location.pathname.startsWith("/treinamentos");

  const base = isTrainingsPage ? "/" : "";

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="header">
      <div className="container header-container">
        <a
          href={`${base}#inicio`}
          className="logo-link"
          onClick={closeMenu}
          aria-label="Ir para o início"
        >
          <img
            src={logo}
            alt="JIM SST - Saúde e Segurança do Trabalho"
            className="logo"
          />
        </a>

        <nav
          id="menu-principal"
          className={`nav ${
            menuOpen ? "nav-open" : ""
          }`}
          aria-label="Navegação principal"
        >
          <a href={`${base}#inicio`} onClick={closeMenu}>
            Início
          </a>

          <a href={`${base}#empresa`} onClick={closeMenu}>
            Quem Somos
          </a>

          <a href={`${base}#servicos`} onClick={closeMenu}>
            Serviços
          </a>

          <a
            href="/treinamentos"
            onClick={closeMenu}
            className={
              isTrainingsPage ? "nav-link-active" : undefined
            }
            aria-current={isTrainingsPage ? "page" : undefined}
          >
            Treinamentos
          </a>

          <a href={`${base}#galeria`} onClick={closeMenu}>
            Atuação
          </a>

          <a href={`${base}#contato`} onClick={closeMenu}>
            Contato
          </a>

        </nav>

        <button
          type="button"
          className="mobile-menu-button"
          onClick={() =>
            setMenuOpen((current) => !current)
          }
          aria-label={
            menuOpen
              ? "Fechar menu"
              : "Abrir menu"
          }
          aria-expanded={menuOpen}
          aria-controls="menu-principal"
        >
          {menuOpen ? (
            <X size={27} />
          ) : (
            <Menu size={27} />
          )}
        </button>
      </div>
    </header>
  );
}
