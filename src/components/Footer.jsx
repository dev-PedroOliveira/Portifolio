import { useEffect, useState } from "react";
import { useLanguage } from "../i18n";
import ExternalLink from "./ExternalLink";
import Icon from "./Icon";

export default function Footer() {
  const { ui, portfolio } = useLanguage();
  const { links } = portfolio.profile;
  const [copyStatus, setCopyStatus] = useState("idle");

  useEffect(() => {
    if (copyStatus === "idle") return undefined;
    const timer = setTimeout(() => setCopyStatus("idle"), 2400);
    return () => clearTimeout(timer);
  }, [copyStatus]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  };

  const copyLabel = {
    idle: ui.copyEmail,
    copied: ui.emailCopied,
    failed: links.email,
  }[copyStatus];

  return (
    <footer className="fim area" id="contact">
      <h2>{ui.footerTitle}</h2>
      <div>
        <div className="fim__email">
          <a href={`mailto:${links.email}`}>
            {ui.email} <Icon name="arrow-up-right" />
          </a>
          <button type="button" onClick={copyEmail}>
            <span aria-live="polite">{copyLabel}</span>
          </button>
        </div>
        <ExternalLink href={links.linkedin}>LinkedIn </ExternalLink>
        <ExternalLink href={links.github}>GitHub </ExternalLink>
      </div>
    </footer>
  );
}
