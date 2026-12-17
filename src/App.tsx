import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { PropertyDetailView } from './components/PropertyDetailView';
import { PROPERTIES } from './data/properties';

function getSlugFromHash(): string | null {
  const hash = window.location.hash;
  if (hash.startsWith('#property/')) {
    const slug = hash.replace('#property/', '').trim();
    if (PROPERTIES.some((p) => p.slug === slug)) {
      return slug;
    }
  }
  return null;
}

export default function App() {
  const [selectedPropertySlug, setSelectedPropertySlug] = useState<string | null>(() =>
    getSlugFromHash()
  );

  const selectedProperty = selectedPropertySlug
    ? PROPERTIES.find((p) => p.slug === selectedPropertySlug) ?? null
    : null;

  useEffect(() => {
    const handleHashChange = () => {
      setSelectedPropertySlug(getSlugFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (selectedProperty) {
      document.title = `${selectedProperty.name} — Aurelia Estates`;
    } else {
      document.title = 'Aurelia Estates — Luxury Real Estate & Architectural Residences';
    }
  }, [selectedProperty]);

  const handleSelectProperty = useCallback((slug: string) => {
    setSelectedPropertySlug(slug);
    window.location.hash = `#property/${slug}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigateSection = useCallback(
    (sectionId = 'home') => {
      if (selectedPropertySlug !== null) {
        setSelectedPropertySlug(null);
        window.location.hash = `#${sectionId}`;
        requestAnimationFrame(() => {
          setTimeout(() => {
            if (sectionId === 'home') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
              document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
            }
          }, 60);
        });
      } else {
        window.location.hash = `#${sectionId}`;
        if (sectionId === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }
      }
    },
    [selectedPropertySlug]
  );

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header
        activeView={selectedProperty ? 'detail' : 'home'}
        onNavigateSection={handleNavigateSection}
      />

      {selectedProperty ? (
        <PropertyDetailView
          property={selectedProperty}
          onBackToPortfolio={handleNavigateSection}
          onSelectProperty={handleSelectProperty}
        />
      ) : (
        <HomeView onSelectProperty={handleSelectProperty} />
      )}

      <Footer
        activeView={selectedProperty ? 'detail' : 'home'}
        onNavigateSection={handleNavigateSection}
      />
    </div>
  );
}
