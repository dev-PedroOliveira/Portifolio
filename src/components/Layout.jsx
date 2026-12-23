import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { useLanguage } from "../i18n";
import { languages } from "../i18n/translations";
import Footer from "./Footer";
import Icon from "./Icon";

export default function Layout() {
  const { language, setLanguage, ui } = useLanguage();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const other = languages.find((item) => item.code !== language);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const page = {
    "/experience": ui.navExperience,
    "/projects": ui.navProjects,
    "/about": ui.navAbout,
  }[pathname];

  useEffect(() => {
    document.title = `${page ?? "Software Engineer"} | Pedro Oliveira`;
  }, [page]);

  return (
    <>
      <header className={scrolled ? "barra rolou" : "barra"}>
        <nav aria-label={ui.navLabel}>
          <Link className="nome" to="/" aria-label={ui.homeAria}>
            Pedro <span>Oliveira</span>
          </Link>
          <NavLink to="/experience">{ui.navExperience}</NavLink>
          <NavLink to="/projects">{ui.navProjects}</NavLink>
          <NavLink to="/about">{ui.navAbout}</NavLink>
          <Link className="contato" to="#contact">
            {ui.contact}
          </Link>
          {/* Shows the language the visitor will get, written in that language. */}
          <button
            className="idioma"
            type="button"
            lang={other.code}
            aria-label={other.name}
            onClick={() => setLanguage(other.code)}
          >
            <Icon name="globe" size={15} />
            <span className="idioma__nome">{other.name}</span>
            <span className="idioma__sigla">{other.label}</span>
          </button>
        </nav>
      </header>
      <Outlet />
      <Footer />
    </>
  );
}
