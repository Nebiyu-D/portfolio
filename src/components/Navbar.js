import { useEffect, useRef, useState } from 'react';
import './Navbar.css';

const CV_PATH = 'https://drive.google.com/file/d/1iF0_6bVSQUaxYYKggAGVGVqBJAceOPgb/view?usp=sharing';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'certificates', label: 'Certificates', href: '#certificates' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const headerRef = useRef(null);
  const innerRef = useRef(null);
  const navRef = useRef(null);
  const menuRef = useRef(null);

  const [isWide, setIsWide] = useState(true);
  const [activeId, setActiveId] = useState('home');
  const isWideRef = useRef(true);
  const lastHeaderWidthRef = useRef(0);

  useEffect(() => {
    if (
      typeof HTMLElement !== 'undefined' &&
      !Object.hasOwn(HTMLElement.prototype, 'popover')
    ) {
      import('@oddbird/popover-polyfill').catch(() => { });
    }
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const nav = navRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !nav || !menu) return;

    let rafId = 0;

    const syncLayout = () => {
      const wasOpen =
        !isWideRef.current &&
        typeof menu.matches === 'function' &&
        (() => {
          try {
            return menu.matches(':popover-open');
          } catch {
            return menu.classList.contains(':popover-open');
          }
        })();

      header.classList.add('is-measuring');
      header.classList.add('is-wide');
      menu.removeAttribute('popover');

      const fits = inner.scrollWidth <= inner.clientWidth + 1;

      if (!fits) {
        header.classList.remove('is-wide');
        menu.setAttribute('popover', 'auto');
        if (wasOpen && typeof menu.showPopover === 'function') {
          try {
            menu.showPopover();
          } catch {
            // Ignore if popover cannot be reopened during resize
          }
        }
      }

      isWideRef.current = fits;
      setIsWide(fits);

      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        header.classList.remove('is-measuring');
      });
    };

    syncLayout();

    if (typeof ResizeObserver === 'undefined') return undefined;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === header) {
          const nextWidth = entry.contentRect.width;
          if (!isWideRef.current && nextWidth <= lastHeaderWidthRef.current) {
            lastHeaderWidthRef.current = nextWidth;
            return;
          }
          lastHeaderWidthRef.current = nextWidth;
        }
      }
      syncLayout();
    });

    observer.observe(header);
    observer.observe(menu);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  const handleNavClick = (id) => {
    setActiveId(id);
    const menu = menuRef.current;
    if (!isWide && menu && typeof menu.hidePopover === 'function') {
      try {
        menu.hidePopover();
      } catch {
        // Ignore when already closed
      }
    }
  };

  return (
    <header
      ref={headerRef}
      className={`site-header${isWide ? ' is-wide' : ''}`}
    >
      <div ref={innerRef} className="header-inner">
        <span className="header-spacer" aria-hidden="true" />

        <nav ref={navRef} className="site-nav" aria-label="Primary">
          <button
            className="menu-button"
            type="button"
            popoverTarget="site-menu"
            popoverTargetAction="toggle"
            aria-controls="site-menu"
            aria-label="Toggle navigation menu"
          >
            <svg
              className="menu-icon"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </svg>
            <span>Menu</span>
          </button>

          <ul
            ref={menuRef}
            id="site-menu"
            className="site-menu"
            {...(!isWide ? { popover: 'auto' } : {})}
          >
            {NAV_ITEMS.map((item) => {
              const isCurrent = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="nav-link"
                    aria-current={isCurrent ? 'page' : undefined}
                    onClick={() => handleNavClick(item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="header-actions">
          <a
            href={CV_PATH}
            target="_blank"
            rel="noopener noreferrer"
            className="view-cv-btn"
          >
            <span>View CV</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 17L17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </a>
        </div>
      </div>
    </header>
  );
}
