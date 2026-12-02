import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import {
  content,
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from '../data/content';
import { useT } from '../i18n/useT';
import { GithubIcon, LinkedinIcon, MailIcon, WhatsappIcon } from './icons';

/** Se a Clipboard API não existir, o botão simplesmente não é renderizado. */
function clipboardAvailable() {
  return typeof navigator !== 'undefined' && typeof navigator.clipboard?.writeText === 'function';
}

type ContactProps = {
  /** Título da seção. Sem ele, o de contato da página principal. */
  heading?: string;
  /** Parágrafo entre o título e os canais. Sem ele, o texto padrão. */
  intro?: ReactNode;
};

type ChannelProps = {
  href: string;
  icon: ReactNode;
  label: string;
  value: ReactNode;
  hint: string;
  external?: boolean;
  primary?: boolean;
  /** Fica por cima do link que cobre o cartão, então continua clicável sozinho. */
  action?: ReactNode;
};

function Channel({ href, icon, label, value, hint, external, primary, action }: ChannelProps) {
  return (
    <li className={primary ? 'contact__card contact__card--primary' : 'contact__card'}>
      <span className="contact__icon">{icon}</span>
      <span className="contact__body">
        <span className="contact__label">{label}</span>
        <a
          className="contact__value"
          href={href}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {value}
        </a>
        <span className="contact__hint">{hint}</span>
      </span>
      {action}
    </li>
  );
}

export function Contact({ heading, intro }: ContactProps) {
  const t = useT();
  const [canCopy, setCanCopy] = useState(false);
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | undefined>(undefined);

  // Só depois da montagem: mantém o markup estável e evita tocar em navigator na avaliação do módulo.
  useEffect(() => {
    setCanCopy(clipboardAvailable());
    return () => window.clearTimeout(timeoutRef.current);
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      // Falha pontual (permissão negada, documento sem foco). Não mostrar "copiado",
      // mas manter o botão: esconder de vez impediria a segunda tentativa, que
      // costuma funcionar. O e-mail ao lado continua selecionável de qualquer forma.
      return;
    }
    setCopied(true);
    window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section className="section" id="contact" aria-labelledby="contact-heading">
      <h2 id="contact-heading">{heading ?? t(content.contact.heading)}</h2>
      <p className="contact__lead">{intro ?? t(content.contact.lead)}</p>
      <ul className="contact__grid">
        <Channel
          primary
          external
          href={WHATSAPP_URL}
          icon={<WhatsappIcon size={22} />}
          label={t(content.contact.whatsapp)}
          value={WHATSAPP_DISPLAY}
          hint={t(content.contact.whatsappHint)}
        />
        <Channel
          href={`mailto:${EMAIL}`}
          icon={<MailIcon size={22} />}
          label={t(content.contact.email)}
          value={
            <>
              {EMAIL.split('@')[0]}@<wbr />
              {EMAIL.split('@')[1]}
            </>
          }
          hint={t(content.contact.emailHint)}
          action={
            canCopy && (
              <button
                type="button"
                className="contact__copy"
                onClick={handleCopy}
                aria-label={t(content.contact.copyLabel)}
              >
                {copied ? t(content.contact.copied) : t(content.contact.copy)}
              </button>
            )
          }
        />
        <Channel
          external
          href={LINKEDIN_URL}
          icon={<LinkedinIcon size={22} />}
          label={t(content.contact.linkedin)}
          value="Gabriel Moreno Serignolli"
          hint={t(content.contact.linkedinHint)}
        />
        <Channel
          external
          href={GITHUB_URL}
          icon={<GithubIcon size={22} />}
          label={t(content.contact.github)}
          value="@Serignolli"
          hint={t(content.contact.githubHint)}
        />
      </ul>
    </section>
  );
}
