interface FooterProps {
  activeView: 'home' | 'detail';
  onNavigateSection: (sectionId: string) => void;
}

const FOOTER_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'properties', label: 'Properties' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'journal', label: 'Journal' },
  { id: 'contact', label: 'Contact' },
];

export function Footer({ activeView, onNavigateSection }: FooterProps) {
  const handleLinkClick = (sectionId: string) => {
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
    <footer className="bg-light-inverse-surface text-light-inverse-on-surface py-section px-gutter-lg border-t border-champagne-gold/30">
      <div className="max-w-7xl mx-auto flex flex-col gap-gutter-2xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
          {/* Brand Column */}
          <div className="md:col-span-4 flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <svg
                className="w-8 h-8 text-champagne-gold shrink-0"
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="36" height="36" rx="2" stroke="currentColor" strokeWidth="1.5" />
                <path d="M12 30L20 10L28 30" stroke="#F3F0EB" strokeWidth="1.75" strokeLinecap="square" />
                <path d="M15 23H25" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <span className="font-headline text-headline-sm text-light-inverse-on-surface">Aurelia Estates</span>
            </div>
            <p className="font-body text-body-sm text-light-inverse-on-surface/80 max-w-xs text-pretty">
              Fictional luxury real estate advisory showcasing architectural villas, sky residences, and bespoke property services in Hyderabad.
            </p>
            <span className="inline-flex w-fit px-3 py-1 rounded-sm border border-champagne-gold/50 text-champagne-gold-soft font-body text-label-sm uppercase tracking-widest">
              Concept Website – Portfolio Demo
            </span>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 flex flex-col gap-gutter-sm items-start">
            <h3 className="font-body text-label-md uppercase tracking-widest text-champagne-gold-soft mb-gutter-xs">
              Navigation
            </h3>
            {FOOTER_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className="font-body text-body-sm text-light-inverse-on-surface/80 hover:text-champagne-gold-soft transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Contact Details */}
          <div className="md:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-body text-label-md uppercase tracking-widest text-champagne-gold-soft mb-gutter-xs">
              Contact
            </h3>
            <p className="font-body text-body-sm text-light-inverse-on-surface/80">
              Plot 45, Road No. 45
              <br />
              Jubilee Hills, Hyderabad 500033
            </p>
            <p className="font-body text-body-sm text-light-inverse-on-surface/80">
              concierge@aureliaestates.example
            </p>
            <p className="font-body text-body-sm text-light-inverse-on-surface/80 tabular-nums">
              +91 40 0000 0190
            </p>
          </div>

          {/* Social Icons */}
          <div className="md:col-span-2 flex flex-col gap-gutter-sm">
            <h3 className="font-body text-label-md uppercase tracking-widest text-champagne-gold-soft mb-gutter-xs">
              Follow
            </h3>
            <div className="flex items-center gap-gutter-md">
              <button
                type="button"
                aria-label="Instagram"
                onClick={() => handleLinkClick('contact')}
                className="w-10 h-10 rounded-full border border-light-inverse-on-surface/30 flex items-center justify-center text-light-inverse-on-surface hover:border-champagne-gold hover:text-champagne-gold-soft transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="LinkedIn"
                onClick={() => handleLinkClick('contact')}
                className="w-10 h-10 rounded-full border border-light-inverse-on-surface/30 flex items-center justify-center text-light-inverse-on-surface hover:border-champagne-gold hover:text-champagne-gold-soft transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="YouTube"
                onClick={() => handleLinkClick('contact')}
                className="w-10 h-10 rounded-full border border-light-inverse-on-surface/30 flex items-center justify-center text-light-inverse-on-surface hover:border-champagne-gold hover:text-champagne-gold-soft transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                  <rect x="2" y="5" width="20" height="14" rx="4" />
                  <polygon points="10 9 16 12 10 15" fill="currentColor" stroke="none" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="pt-gutter-lg border-t border-light-inverse-on-surface/20 flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
          <p className="font-body text-body-sm text-light-inverse-on-surface/70">
            © 2026 Aurelia Estates. Fictional Portfolio Demonstration Project.
          </p>
          <p className="font-body text-body-sm text-light-inverse-on-surface/70">
            All property listings and figures are illustrative.
          </p>
        </div>
      </div>
    </footer>
  );
}
