import { useState } from 'react';

interface HeaderProps {
  activeView: 'home' | 'detail';
  onNavigateSection: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'properties', label: 'Properties' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'journal', label: 'Journal' },
  { id: 'contact', label: 'Contact' },
];

export function Header({ activeView, onNavigateSection }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    if (activeView === 'detail' && sectionId === 'contact') {
      const detailEnquiry = document.getElementById('viewing-enquiry');
      if (detailEnquiry) {
        detailEnquiry.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    onNavigateSection(sectionId);
  };

  return (
    <>
      {/* Portfolio Demo Top Strip */}
      <div className="bg-light-primary text-light-on-primary py-gutter-xs px-gutter-lg border-b border-champagne-gold/30">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-gutter-sm">
          <span className="font-body text-label-md uppercase tracking-widest text-champagne-gold-soft">
            Concept Website – Portfolio Demo
          </span>
          <span className="font-body text-body-sm text-light-on-primary-container hidden sm:inline">
            Fictional luxury real estate showcase · Hyderabad, India
          </span>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-lg">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="inline-flex items-center gap-gutter-sm group text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne-gold rounded-sm shrink-0 cursor-pointer"
          >
            <svg
              className="w-9 h-9 text-light-primary shrink-0"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <rect x="2" y="2" width="36" height="36" rx="2" stroke="currentColor" strokeWidth="1.5" />
              <path d="M12 30L20 10L28 30" stroke="#C5A467" strokeWidth="1.75" strokeLinecap="square" />
              <path d="M15 23H25" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <div className="flex flex-col">
              <span className="font-headline text-headline-sm text-light-on-surface leading-none tracking-tight whitespace-nowrap">
                Aurelia Estates
              </span>
              <span className="font-body text-label-sm uppercase tracking-widest text-light-secondary whitespace-nowrap">
                Private Residences
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-gutter-xl">
            {NAV_ITEMS.map((item) => {
              const isPropertiesActive = activeView === 'detail' && item.id === 'properties';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`font-body text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne-gold rounded-sm ${
                    isPropertiesActive
                      ? 'text-light-secondary border-b border-champagne-gold pb-0.5'
                      : 'text-light-on-surface hover:text-light-secondary'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Header Actions */}
          <div className="flex items-center gap-gutter-md shrink-0">
            <button
              type="button"
              onClick={() => handleLinkClick('properties')}
              className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded-sm bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne-gold transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore Properties</span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne-gold transition-colors duration-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div id="mobile-menu" className="lg:hidden border-t border-light-outline-variant bg-light-surface px-gutter-lg py-gutter-lg">
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-gutter-md">
              {NAV_ITEMS.map((item) => {
                const isPropertiesActive = activeView === 'detail' && item.id === 'properties';
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleLinkClick(item.id)}
                    className={`text-left font-body text-body-md py-gutter-xs border-b border-light-outline-variant/50 cursor-pointer ${
                      isPropertiesActive ? 'text-light-secondary font-medium' : 'text-light-on-surface'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => handleLinkClick('properties')}
                className="mt-gutter-sm inline-flex items-center justify-center px-gutter-lg py-3 rounded-sm bg-light-primary text-light-on-primary font-body text-label-lg cursor-pointer"
              >
                <span>Explore Properties</span>
              </button>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
