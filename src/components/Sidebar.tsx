import { content, EMAIL, GITHUB_URL, LINKEDIN_URL } from '../data/content';
import type { Localized } from '../data/projects';
import { useT } from '../i18n/useT';
import { GithubIcon, LinkedinIcon, MailIcon } from './icons';

/** `href` é âncora (`#tools`) para seção da mesma página ou caminho (`/curriculo`) para outra. */
export type NavItem = { href: string; label: Localized };

type SidebarProps = {
  items: NavItem[];
  /** Destino das iniciais: o topo da página atual, ou a principal quando estiver em outra. */
  markHref?: string;
};

/**
 * Trilho lateral: só existe no desktop (display: none no mobile), porque barra fixa
 * em tela pequena come área útil.
 */
export function Sidebar({ items, markHref = '#top' }: SidebarProps) {
  const t = useT();
  const { first, last } = content.header.nameParts;

  return (
    <div className="rail">
      <a className="rail__mark" href={markHref}>
        <span className="rail__initials">
          {first[0]}
          <span className="rail__initials-accent">{last[0]}</span>
        </span>
        <span className="rail__role">{t(content.header.role)}</span>
      </a>

      <nav className="rail__nav" aria-label={t(content.nav.label)}>
        {items.map((item) => (
          <a key={item.href} className="rail__link" href={item.href}>
            {t(item.label)}
          </a>
        ))}
      </nav>

      <div className="rail__social">
        <a
          className="rail__icon"
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <LinkedinIcon size={18} />
        </a>
        <a
          className="rail__icon"
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <GithubIcon size={18} />
        </a>
        <a className="rail__icon" href={`mailto:${EMAIL}`} aria-label={t(content.contact.heading)}>
          <MailIcon size={18} />
        </a>
      </div>
    </div>
  );
}
