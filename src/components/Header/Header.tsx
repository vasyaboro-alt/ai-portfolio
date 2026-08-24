import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navItems, contacts } from '../../data/contacts'
import { scrollToId } from '../../utils'
import './Header.css'

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const handleNav = (href: string) => {
    const id = href.replace('#', '')
    setOpen(false)
    scrollToId(id)
  }

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="container header__inner">
        <a
          href="#home"
          className="header__brand"
          onClick={(e) => {
            e.preventDefault()
            handleNav('#home')
          }}
        >
          <span className="header__mark" aria-hidden />
          <span className="header__name">{contacts.siteName}</span>
        </a>

        <nav className="header__nav" aria-label="Основная навигация">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="header__link"
              onClick={(e) => {
                e.preventDefault()
                handleNav(item.href)
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="header__burger"
          aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`header__mobile ${open ? 'is-open' : ''}`}
        hidden={!open}
      >
        <nav className="header__mobile-nav" aria-label="Мобильная навигация">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="header__mobile-link"
              onClick={(e) => {
                e.preventDefault()
                handleNav(item.href)
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
