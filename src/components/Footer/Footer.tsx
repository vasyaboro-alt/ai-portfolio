import { contacts } from '../../data/contacts'
import './Footer.css'

function VkIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12.8 17.4h1.3c.3 0 .4-.1.5-.4.2-.6.8-1.8 1.6-2.7.1-.1.1-.1.3 0l1.9 2.8c.2.3.4.4.7.4h2c.5 0 .7-.2.5-.6l-2.7-3.7c-.1-.1-.1-.2 0-.3 1-.1.1 1.4 2.5 3.6.3.3.5.4.9.4h1.5c.5 0 .7-.3.5-.7-1.1-1.8-2.4-3.5-2.4-3.5-.1-.1-.1-.2 0-.3 1.2-1.5 2.4-3.4 2.8-4.2.1-.3 0-.5-.4-.5h-1.8c-.3 0-.5.1-.6.4-.6 1.5-1.6 3.1-2 3.7-.1.1-.2.2-.3 0-.1-.2-.2-.8-.2-1.9 0-.6-.1-1-.4-1.2-.2-.2-.6-.3-1.1-.3l-2.5.1c-.4 0-.6.2-.5.5.1.4.4.4.7.6.4.2.4.4.4.8v3.1c0 .1 0 .3-.2.3-.2 0-.6-.5-1.4-1.8-.6-1-1.1-2.1-1.3-2.6-.1-.3-.2-.4-.6-.4H6.3c-.4 0-.6.2-.6.5 0 .3.3 1.2 1.4 2.9 1.6 2.5 3.4 3.9 5.2 3.9z"
      />
    </svg>
  )
}

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <strong>{contacts.siteName}</strong>
          <p>{contacts.tagline}</p>
        </div>

        <div className="footer__links">
          {contacts.telegramUrl ? (
            <a
              href={contacts.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Telegram
            </a>
          ) : null}
          {contacts.telegramChannelUrl ? (
            <a
              href={contacts.telegramChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {contacts.telegramChannelLabel}
            </a>
          ) : null}
          {contacts.vkUrl ? (
            <a href={contacts.vkUrl} target="_blank" rel="noopener noreferrer">
              <VkIcon />
              VK
            </a>
          ) : null}
          {contacts.email ? (
            <a href={`mailto:${contacts.email}`}>Email</a>
          ) : null}
        </div>

        <div className="footer__meta">
          <p>Создано с помощью современных технологий и AI.</p>
          <p>© {year}</p>
        </div>
      </div>
    </footer>
  )
}
