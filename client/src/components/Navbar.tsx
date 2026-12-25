import { useEffect, useState } from 'react';
import { CloseIcon, MenuIcon, TgLogo } from './Icons';

interface NavbarProps {
  logoText: string;
}

const SECTION_IDS = ['about', 'skills', 'portfolio', 'contact'] as const;

export function Navbar({ logoText }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > Math.max(window.innerHeight * 0.72, 460));

      const scrollPos = window.scrollY + 180;
      let current = '';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="navbar__inner">
          <a href="#top" className="navbar__logo" aria-label={`${logoText} Home`} onClick={closeMenu}>
            <TgLogo />
          </a>

          <nav aria-label="Primary navigation">
            <ul className="navbar__links">
              <li>
                <a
                  className={`navbar__link ${activeSection === 'about' ? 'navbar__link--active' : ''}`}
                  href="#about"
                >
                  About me
                </a>
              </li>
              <li>
                <a
                  className={`navbar__link ${activeSection === 'skills' ? 'navbar__link--active' : ''}`}
                  href="#skills"
                >
                  Skills
                </a>
              </li>
              <li>
                <a
                  className={`navbar__link ${activeSection === 'portfolio' ? 'navbar__link--active' : ''}`}
                  href="#portfolio"
                >
                  Portfolio
                </a>
              </li>
              <li>
                <a className="navbar__cta" href="#contact">
                  Contact Me
                </a>
              </li>
            </ul>
          </nav>

          <button
            type="button"
            className="navbar__toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </header>

      <nav
        className={`mobile-menu ${menuOpen ? 'mobile-menu--open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <a className="mobile-menu__link" href="#about" onClick={closeMenu}>
          About me
        </a>
        <a className="mobile-menu__link" href="#skills" onClick={closeMenu}>
          Skills
        </a>
        <a className="mobile-menu__link" href="#portfolio" onClick={closeMenu}>
          Portfolio
        </a>
        <a className="mobile-menu__cta" href="#contact" onClick={closeMenu}>
          CONTACT ME
        </a>
      </nav>
    </>
  );
}
