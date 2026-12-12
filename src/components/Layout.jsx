import { useEffect, useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { useLanguage } from "../i18n";
import { languages } from "../i18n/translations";

export function PageIntro({ eyebrow, title, description }) {
  return (
    <header className="page-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {description ? <p className="page-intro__description">{description}</p> : null}
    </header>
  );
}

export default function Layout() {
  const { language, setLanguage, t, portfolio } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [theme, setTheme] = useState(
    () => localStorage.getItem("portfolio-theme") ?? "dark",
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const toggleTheme = () =>
    setTheme((current) => (current === "dark" ? "light" : "dark"));

  const navigation = [
    { label: t("navHome"), to: "/" },
    { label: t("navExperience"), to: "/experience" },
    { label: t("navProjects"), to: "/projects" },
    { label: t("navAbout"), to: "/about" },
  ];
  const currentLanguage = languages.find((item) => item.code === language);

  return (
    <div className="site-shell">
      <header className="site-header">
        <Link className="brand" to="/" aria-label={t("homeAria")}>
          <span className="brand__mark">PO</span>
          <span className="brand__name">{portfolio.profile.name}</span>
        </Link>

        <button
          className="menu-button"
          type="button"
          aria-label={t("menuOpen")}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <nav className={menuOpen ? "site-nav site-nav--open" : "site-nav"}>
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                isActive ? "nav-link nav-link--active" : "nav-link"
              }
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
          <div className="language-menu">
            <button
              className="language-toggle"
              type="button"
              aria-label={t("languageLabel")}
              aria-expanded={languageOpen}
              onClick={() => setLanguageOpen((open) => !open)}
            >
              <span>{currentLanguage?.name ?? "Português"}</span>
              <span className="language-toggle__chevron" aria-hidden="true">
                ⌄
              </span>
            </button>
            {languageOpen ? (
              <div className="language-popover">
                {languages.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    className={
                      item.code === language
                        ? "language-option language-option--active"
                        : "language-option"
                    }
                    onClick={() => {
                      setLanguage(item.code);
                      setLanguageOpen(false);
                    }}
                  >
                    <span className="language-option__code">{item.label}</span>
                    <span>{item.name}</span>
                    {item.code === language ? (
                      <span className="language-option__check" aria-hidden="true">
                        ✓
                      </span>
                    ) : null}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? t("themeDark") : t("themeLight")
            }
          >
            <span>{theme === "dark" ? "☀" : "☾"}</span>
          </button>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div>
          <p className="eyebrow">{t("footerTitle")}</p>
          <p>{t("footerText")}</p>
        </div>
        <div className="footer-links">
          {portfolio.profile.links.linkedin ? (
            <a
              href={portfolio.profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          ) : null}
          {portfolio.profile.links.github ? (
            <a
              href={portfolio.profile.links.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
          ) : null}
          {portfolio.profile.links.email ? (
            <a href={`mailto:${portfolio.profile.links.email}`}>
              {t("contact")} ↗
            </a>
          ) : null}
        </div>
        <p className="footer-note">
          © {new Date().getFullYear()} {portfolio.profile.name}
        </p>
      </footer>
    </div>
  );
}
