import { Mail, Send } from 'lucide-react'
import { contacts } from '../../data/contacts'
import { useReveal } from '../../hooks/useReveal'
import { Button } from '../ui/Button'
import './Contacts.css'

function VkIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12.8 17.4h1.3c.3 0 .4-.1.5-.4.2-.6.8-1.8 1.6-2.7.1-.1.1-.1.3 0l1.9 2.8c.2.3.4.4.7.4h2c.5 0 .7-.2.5-.6l-2.7-3.7c-.1-.1-.1-.2 0-.3 1-.1.1 1.4 2.5 3.6.3.3.5.4.9.4h1.5c.5 0 .7-.3.5-.7-1.1-1.8-2.4-3.5-2.4-3.5-.1-.1-.1-.2 0-.3 1.2-1.5 2.4-3.4 2.8-4.2.1-.3 0-.5-.4-.5h-1.8c-.3 0-.5.1-.6.4-.6 1.5-1.6 3.1-2 3.7-.1.1-.2.2-.3 0-.1-.2-.2-.8-.2-1.9 0-.6-.1-1-.4-1.2-.2-.2-.6-.3-1.1-.3l-2.5.1c-.4 0-.6.2-.5.5.1.4.4.4.7.6.4.2.4.4.4.8v3.1c0 .1 0 .3-.2.3-.2 0-.6-.5-1.4-1.8-.6-1-1.1-2.1-1.3-2.6-.1-.3-.2-.4-.6-.4H6.3c-.4 0-.6.2-.6.5 0 .3.3 1.2 1.4 2.9 1.6 2.5 3.4 3.9 5.2 3.9z"
      />
    </svg>
  )
}

export function Contacts() {
  const { ref, visible } = useReveal<HTMLElement>()
  const hasTelegram = Boolean(contacts.telegramUrl)
  const hasVk = Boolean(contacts.vkUrl)
  const hasEmail = Boolean(contacts.email)

  return (
    <section
      id="contacts"
      className={`section contacts reveal ${visible ? 'is-visible' : ''}`}
      ref={ref}
    >
      <div className="container">
        <div className="contacts__card glass">
          <p className="section__eyebrow">Контакты</p>
          <h2 className="section__title">Есть идея? Давайте обсудим</h2>
          <p className="section__subtitle">
            Расскажите о своей задаче — обсудим, как её можно реализовать.
          </p>

          <div className="contacts__actions">
            {hasTelegram ? (
              <Button asLink href={contacts.telegramUrl} external>
                <Send size={18} aria-hidden />
                Telegram
              </Button>
            ) : (
              <Button className="is-disabled" disabled aria-disabled>
                <Send size={18} aria-hidden />
                Telegram — ссылка скоро
              </Button>
            )}

            {hasVk ? (
              <Button variant="secondary" asLink href={contacts.vkUrl} external>
                <VkIcon />
                VK
              </Button>
            ) : (
              <Button
                variant="secondary"
                className="is-disabled"
                disabled
                aria-disabled
              >
                <VkIcon />
                VK — ссылка скоро
              </Button>
            )}

            {hasEmail ? (
              <Button
                variant="ghost"
                asLink
                href={`mailto:${contacts.email}`}
              >
                <Mail size={18} aria-hidden />
                Email
              </Button>
            ) : null}
          </div>

          {!hasTelegram && !hasVk && !hasEmail ? (
            <p className="contacts__hint">
              Контакты можно указать в файле <code>src/data/contacts.ts</code>.
            </p>
          ) : null}
        </div>
      </div>
    </section>
  )
}
