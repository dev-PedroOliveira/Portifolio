import { useLanguage } from "../i18n";

export default function PhoneMockup() {
  const { ui } = useLanguage();

  return (
    <div className="palco-celular">
      <div className="celular">
        <div className="tela">
          <img src="/telas/cadastro.webp" alt={ui.altSignup} />
          <img src="/telas/site.webp" alt={ui.altChurchSite} />
        </div>
      </div>
    </div>
  );
}
