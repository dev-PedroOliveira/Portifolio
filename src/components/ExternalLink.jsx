import Icon from "./Icon";

// Renders nothing when the link is empty, so a project without a public link just hides it.
export default function ExternalLink({ href, className, arrow = true, children }) {
  if (!href) return null;

  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children}
      {arrow ? <Icon name="arrow-up-right" /> : null}
    </a>
  );
}
