import { Menu, X } from 'lucide-react';

export type NavSectionId =
  | 'home'
  | 'leaderboard'
  | 'compare'
  | 'trends'
  | 'methodology'
  | 'future';

export type LanguageCode = 'en' | 'hi';

export interface SiteHeaderLabels {
  siteName: string;
  nav: Record<NavSectionId, string>;
  langLabel: string;
}

interface SiteHeaderProps {
  labels: SiteHeaderLabels;
  activeNav: NavSectionId;
  onSelectNav: (nav: NavSectionId) => void;
  language: LanguageCode;
  onLanguageChange: (value: string) => void;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
}

const NAV_ITEMS: Array<{ id: NavSectionId; href: string }> = [
  { id: 'home', href: '/' },
  { id: 'leaderboard', href: '/leaderboard/' },
  { id: 'compare', href: '/compare/' },
  { id: 'trends', href: '/trends/' },
  { id: 'methodology', href: '/methodology/' },
  { id: 'future', href: '/future/' },
];

export function SiteHeader({
  labels,
  activeNav,
  onSelectNav,
  language,
  onLanguageChange,
  mobileMenuOpen,
  onToggleMobileMenu,
}: SiteHeaderProps) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a
          href="/"
          className="brand-wordmark"
          onClick={(event) => {
            event.preventDefault();
            onSelectNav('home');
          }}
        >
          {labels.siteName}
        </a>

        <nav className="desktop-nav" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={activeNav === item.id ? 'active' : undefined}
              aria-current={activeNav === item.id ? 'page' : undefined}
              onClick={(event) => {
                event.preventDefault();
                onSelectNav(item.id);
              }}
            >
              {labels.nav[item.id]}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <div className="lang-toggle" role="group" aria-label={labels.langLabel}>
            <button
              type="button"
              className={`lang-btn${language === 'en' ? ' active' : ''}`}
              aria-pressed={language === 'en'}
              onClick={() => onLanguageChange('en')}
            >
              EN
            </button>
            <button
              type="button"
              className={`lang-btn${language === 'hi' ? ' active' : ''}`}
              aria-pressed={language === 'hi'}
              onClick={() => onLanguageChange('hi')}
            >
              हिं
            </button>
          </div>

          <button
            id="mobile-menu-btn"
            className="mobile-menu-btn"
            type="button"
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-drawer"
            onClick={onToggleMobileMenu}
          >
            {mobileMenuOpen ? (
              <X size={20} strokeWidth={2} aria-hidden="true" />
            ) : (
              <Menu size={20} strokeWidth={2} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-drawer"
        className={`mobile-drawer${mobileMenuOpen ? ' open' : ''}`}
      >
        <nav aria-label="Mobile Navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={activeNav === item.id ? 'active' : undefined}
              aria-current={activeNav === item.id ? 'page' : undefined}
              onClick={(event) => {
                event.preventDefault();
                onSelectNav(item.id);
              }}
            >
              {labels.nav[item.id]}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
