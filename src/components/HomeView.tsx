import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ABOUT_ATRIUM_IMAGE,
  GALLERY_STUDIES,
  HERO_VILLA_IMAGE,
  JOURNAL_ARTICLES,
  JournalArticle,
  PROPERTIES,
  Property,
  SERVICES,
  WHY_CHOOSE_US,
} from '../data/properties';
import { ResilientImage } from './ResilientImage';

interface HomeViewProps {
  onSelectProperty: (slug: string) => void;
}

export function HomeView({ onSelectProperty }: HomeViewProps) {
  const [locationFilter, setLocationFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [minBudget, setMinBudget] = useState('0');
  const [maxBudget, setMaxBudget] = useState('999');

  // Enquiry form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('General Advisory');
  const [message, setMessage] = useState('');
  const [confirmedProperty, setConfirmedProperty] = useState<string | null>(null);

  // Editorial article reader & gallery lightbox modals
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(null);
  const [activeStudy, setActiveStudy] = useState<(typeof GALLERY_STUDIES)[number] | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveArticle(null);
        setActiveStudy(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredProperties = useMemo(() => {
    const minVal = parseFloat(minBudget) || 0;
    const maxVal = parseFloat(maxBudget) || 999;

    return PROPERTIES.filter((prop) => {
      const matchLoc = locationFilter === 'all' || prop.location === locationFilter;
      const matchType = typeFilter === 'all' || prop.type === typeFilter;
      const matchBudget = prop.priceCrores >= minVal && prop.priceCrores <= maxVal;
      return matchLoc && matchType && matchBudget;
    });
  }, [locationFilter, typeFilter, minBudget, maxBudget]);

  const isFiltered =
    locationFilter !== 'all' ||
    typeFilter !== 'all' ||
    (parseFloat(minBudget) || 0) > 0 ||
    (parseFloat(maxBudget) || 999) < 999;

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' });
  };

  const resetFilters = () => {
    setLocationFilter('all');
    setTypeFilter('all');
    setMinBudget('0');
    setMaxBudget('999');
  };

  const handleEnquireProperty = (property: Property) => {
    setInterest(property.name);
    setConfirmedProperty(null);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleServiceEnquiry = (serviceTitle: string) => {
    setInterest('General Advisory');
    setMessage(`I would like to discuss ${serviceTitle.toLowerCase()} with an Aurelia Estates advisor.`);
    setConfirmedProperty(null);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleEnquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    setConfirmedProperty(interest || 'Aurelia Estates');
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section id="home" className="relative bg-light-primary overflow-hidden">
        <div className="relative min-h-[600px] lg:min-h-[680px] flex items-center">
          <ResilientImage
            src={HERO_VILLA_IMAGE}
            alt="Luxury modern cantilevered villa with infinity pool at golden hour"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          {/* Directional contrast scrim */}
          <div className="absolute inset-0 bg-gradient-to-r from-light-primary/95 via-light-primary/80 to-light-primary/45" />

          <div className="relative z-10 max-w-7xl mx-auto w-full px-gutter-lg py-section lg:py-section-lg">
            <div className="max-w-2xl flex flex-col gap-gutter-lg">
              <div className="inline-flex items-center gap-gutter-sm">
                <span className="w-8 h-px bg-champagne-gold" />
                <span className="font-body text-label-md uppercase tracking-widest text-champagne-gold-soft">
                  Hyderabad · Curated Estates
                </span>
              </div>

              <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance">
                Find a Place Beyond Ordinary.
              </h1>

              <p className="font-body text-body-lg text-light-on-primary-container max-w-xl text-pretty">
                Discover exceptional homes and extraordinary spaces.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
                <button
                  type="button"
                  onClick={() => scrollToSection('properties')}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-sm bg-champagne-gold text-light-primary font-body text-label-lg hover:bg-champagne-gold-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne-gold transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore Properties</span>
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('services')}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-sm border border-light-on-primary/60 bg-light-primary/40 text-light-on-primary font-body text-label-lg hover:bg-light-on-primary hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne-gold transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Our Services</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Property Search Panel */}
      <section aria-label="Property Search" className="relative z-20 px-gutter-lg -mt-12 md:-mt-16">
        <div className="max-w-7xl mx-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg md:p-gutter-xl">
          <form
            onSubmit={handleSearchSubmit}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md items-end"
          >
            {/* Location */}
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-md uppercase tracking-wider text-light-on-surface-variant">
                Location
              </span>
              <select
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="w-full px-gutter-md py-3 rounded-sm bg-light-surface border border-light-outline-variant font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              >
                <option value="all">All Locations</option>
                <option value="Jubilee Hills">Jubilee Hills</option>
                <option value="Banjara Hills">Banjara Hills</option>
                <option value="Financial District">Financial District</option>
              </select>
            </label>

            {/* Property Type */}
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-md uppercase tracking-wider text-light-on-surface-variant">
                Property Type
              </span>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full px-gutter-md py-3 rounded-sm bg-light-surface border border-light-outline-variant font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              >
                <option value="all">All Property Types</option>
                <option value="Villa">Luxury Villa</option>
                <option value="Penthouse">Penthouse</option>
                <option value="Sky Residence">Sky Residence</option>
                <option value="Duplex">Duplex</option>
              </select>
            </label>

            {/* Minimum Budget */}
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-md uppercase tracking-wider text-light-on-surface-variant">
                Minimum Budget
              </span>
              <select
                value={minBudget}
                onChange={(e) => setMinBudget(e.target.value)}
                className="w-full px-gutter-md py-3 rounded-sm bg-light-surface border border-light-outline-variant font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              >
                <option value="0">No Minimum</option>
                <option value="8">₹ 8.00 Cr</option>
                <option value="12">₹ 12.00 Cr</option>
                <option value="18">₹ 18.00 Cr</option>
                <option value="22">₹ 22.00 Cr</option>
              </select>
            </label>

            {/* Maximum Budget */}
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-md uppercase tracking-wider text-light-on-surface-variant">
                Maximum Budget
              </span>
              <select
                value={maxBudget}
                onChange={(e) => setMaxBudget(e.target.value)}
                className="w-full px-gutter-md py-3 rounded-sm bg-light-surface border border-light-outline-variant font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              >
                <option value="999">No Maximum</option>
                <option value="12">₹ 12.00 Cr</option>
                <option value="18">₹ 18.00 Cr</option>
                <option value="25">₹ 25.00 Cr</option>
                <option value="35">₹ 35.00 Cr</option>
              </select>
            </label>

            {/* Search Properties Button */}
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-sm bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne-gold transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                search
              </span>
              <span>Search Properties</span>
            </button>
          </form>
        </div>
      </section>

      {/* Featured Properties Section */}
      <section id="properties" className="py-section lg:py-section-lg px-gutter-lg">
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-2xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg border-b border-light-outline-variant pb-gutter-lg">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className="font-body text-label-md uppercase tracking-widest text-light-secondary">
                Curated Portfolio · Hyderabad
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                Featured Residences
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                A handpicked collection of architectural villas, sky penthouses, and private estates across Hyderabad&apos;s premier residential enclaves.
              </p>
            </div>
            <div className="flex items-center gap-gutter-md">
              <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                Showing {filteredProperties.length} of {PROPERTIES.length} residences
              </span>
              {isFiltered && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="font-body text-label-lg text-light-primary underline underline-offset-4 hover:text-light-secondary transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              )}
            </div>
          </div>

          {filteredProperties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-xl items-stretch">
              {filteredProperties.map((property) => (
                <article
                  key={property.slug}
                  className="group flex flex-col h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden transition-transform duration-card-hover ease-card-hover hover:-translate-y-1"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProperty(property.slug)}
                    aria-label={`View details for ${property.name}`}
                    className="relative aspect-[4/3] overflow-hidden bg-light-surface-container block w-full text-left cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-champagne-gold"
                  >
                    <ResilientImage
                      src={property.image}
                      alt={property.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-card-hover ease-card-hover group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-sm bg-light-surface/95 text-light-on-surface border border-light-outline-variant font-body text-label-sm uppercase tracking-wider">
                      {property.type}
                    </span>
                  </button>

                  <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
                    <div className="flex flex-col gap-gutter-xs">
                      <p className="font-body text-label-md uppercase tracking-widest text-light-secondary">
                        {property.locationDisplay}
                      </p>
                      <button
                        type="button"
                        onClick={() => onSelectProperty(property.slug)}
                        className="text-left cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne-gold rounded-sm"
                      >
                        <h3 className="font-headline text-headline-sm text-light-on-surface group-hover:text-light-primary transition-colors">
                          {property.name}
                        </h3>
                      </button>
                    </div>

                    <div className="flex flex-col gap-gutter-md">
                      <div className="flex items-baseline justify-between gap-gutter-sm">
                        <p className="font-headline text-title-lg text-light-primary tabular-nums">
                          {property.priceFormatted}
                        </p>
                        <div className="flex items-center gap-gutter-md">
                          <button
                            type="button"
                            onClick={() => onSelectProperty(property.slug)}
                            className="font-body text-label-lg text-light-primary hover:text-light-secondary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            View Dossier
                          </button>
                          <button
                            type="button"
                            onClick={() => handleEnquireProperty(property)}
                            className="font-body text-label-lg text-light-secondary hover:text-light-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            Enquire →
                          </button>
                        </div>
                      </div>

                      <div className="pt-gutter-md border-t border-light-outline-variant grid grid-cols-3 gap-gutter-sm text-light-on-surface-variant">
                        <span className="font-body text-body-sm tabular-nums">{property.beds} Beds</span>
                        <span className="font-body text-body-sm tabular-nums text-center">{property.baths} Baths</span>
                        <span className="font-body text-body-sm tabular-nums text-right">{property.builtUpArea}</span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="py-gutter-2xl px-gutter-lg text-center border border-light-outline-variant rounded-md bg-light-surface-container-low">
              <p className="font-headline text-headline-sm text-light-on-surface mb-2">
                No residences match your current filters.
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant mb-4">
                Adjust your budget or enclave selection to view all curated homes.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-gutter-lg py-2.5 rounded-sm bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                View All Properties
              </button>
            </div>
          )}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-section lg:py-section-lg px-gutter-lg bg-light-surface-container-low border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-center">
          <div className="lg:col-span-5">
            <div className="relative aspect-[3/4] rounded-md overflow-hidden border border-light-outline-variant">
              <ResilientImage
                src={ABOUT_ATRIUM_IMAGE}
                alt="Sunlit architectural atrium with travertine staircase"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-sm">
              <span className="w-8 h-px bg-champagne-gold" />
              <span className="font-body text-label-md uppercase tracking-widest text-light-secondary">
                About Aurelia Estates
              </span>
            </div>

            <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-light-on-surface text-balance">
              Architecture, Discretion, and Enduring Value.
            </h2>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Aurelia Estates is a fictional luxury property agency concept dedicated to connecting discerning buyers with homes of genuine architectural merit. Every residence in our portfolio is selected for its spatial proportion, natural light, and lasting craftsmanship.
            </p>

            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
              Whether advising on a quiet courtyard villa in Jubilee Hills or an elevated sky residence overlooking Hyderabad&apos;s skyline, our approach pairs unhurried personal attention with clear, methodical guidance from initial viewing to handover.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-lg pt-gutter-lg border-t border-light-outline-variant">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-md text-light-primary">Private</span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  By-appointment viewings tailored to your schedule
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-md text-light-primary">Curated</span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Focus on design-led villas and penthouses
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-md text-light-primary">Advisory</span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Clear valuation and transaction support
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-section lg:py-section-lg px-gutter-lg">
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-2xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-body text-label-md uppercase tracking-widest text-light-secondary">
              Our Services
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Bespoke Property Advisory
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Comprehensive representation across acquisition, disposition, private leasing, and strategic real estate consultation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {SERVICES.map((service) => (
              <article
                key={service.title}
                className="flex flex-col justify-between h-full p-gutter-xl bg-light-surface-container-low border border-light-outline-variant rounded-md gap-gutter-lg hover:border-champagne-gold transition-colors duration-state-change"
              >
                <div className="flex flex-col gap-gutter-md">
                  <span className="material-symbols-outlined text-headline-md text-light-secondary" aria-hidden="true">
                    {service.icon}
                  </span>
                  <h3 className="font-headline text-headline-sm text-light-on-surface">{service.title}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {service.description}
                  </p>
                </div>
                <footer>
                  <button
                    type="button"
                    onClick={() => handleServiceEnquiry(service.title)}
                    className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-light-primary hover:text-light-secondary transition-colors duration-state-change cursor-pointer"
                  >
                    <span>{service.ctaLabel}</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-section lg:py-section-lg px-gutter-lg bg-light-primary-container text-light-on-primary-container">
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-2xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-body text-label-md uppercase tracking-widest text-champagne-gold-soft">
              The Aurelia Standard
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary text-balance">
              Why Discerning Clients Choose Us
            </h2>
            <p className="font-body text-body-md text-light-on-primary-container text-pretty">
              Every engagement is built around clarity, discretion, and thoughtful stewardship.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
            {WHY_CHOOSE_US.map((pillar) => (
              <div key={pillar.title} className="flex flex-col gap-gutter-md pt-gutter-lg border-t border-champagne-gold/40">
                <span className="material-symbols-outlined text-headline-md text-champagne-gold-soft" aria-hidden="true">
                  {pillar.icon}
                </span>
                <h3 className="font-headline text-headline-sm text-light-on-primary">{pillar.title}</h3>
                <p className="font-body text-body-md text-light-on-primary-container text-pretty">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Property Gallery Section */}
      <section id="gallery" className="py-section lg:py-section-lg px-gutter-lg">
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-2xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className="font-body text-label-md uppercase tracking-widest text-light-secondary">
                Architectural Study
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                Property Gallery
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
              Studies in travertine, teakwood, natural light, and serene landscape architecture across our showcase residences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg">
            {GALLERY_STUDIES.map((study) => (
              <figure
                key={study.title}
                className={`${study.colSpan} group relative overflow-hidden rounded-md border border-light-outline-variant bg-light-surface-container`}
              >
                <button
                  type="button"
                  onClick={() => setActiveStudy(study)}
                  aria-label={`Inspect ${study.title}`}
                  className={`${study.aspectClass} overflow-hidden w-full block cursor-pointer`}
                >
                  <ResilientImage
                    src={study.src}
                    alt={study.alt}
                    className="w-full h-full object-cover transition-transform duration-card-hover ease-card-hover group-hover:scale-105"
                  />
                </button>
                <figcaption className="p-gutter-md bg-light-surface-container-lowest border-t border-light-outline-variant flex items-center justify-between">
                  <span className="font-headline text-title-md text-light-on-surface">{study.title}</span>
                  <span className="font-body text-label-md uppercase tracking-wider text-light-secondary">
                    {study.tag}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Journal Strip */}
      <section id="journal" className="py-section px-gutter-lg bg-light-surface-container-low border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-body text-label-md uppercase tracking-widest text-light-secondary">
              The Aurelia Journal
            </span>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Perspectives on Architecture &amp; Living
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
            {JOURNAL_ARTICLES.map((article) => (
              <article
                key={article.id}
                className="flex flex-col justify-between gap-gutter-md pt-gutter-md border-t border-light-outline-variant"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center gap-gutter-sm font-body text-label-md uppercase tracking-wider text-light-secondary">
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-light-on-surface-variant">{article.readTime}</span>
                  </div>
                  <h3 className="font-headline text-headline-sm text-light-on-surface">{article.title}</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    {article.excerpt}
                  </p>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-light-primary hover:text-light-secondary transition-colors cursor-pointer"
                  >
                    <span>Read Perspective</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry Section */}
      <section id="contact" className="py-section lg:py-section-lg px-gutter-lg border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-sm">
              <span className="w-8 h-px bg-champagne-gold" />
              <span className="font-body text-label-md uppercase tracking-widest text-light-secondary">
                Private Concierge
              </span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Arrange a Private Viewing
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
              Share your requirements with our advisory desk to schedule a private walkthrough or request an architectural dossier.
            </p>

            <div className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
              <div className="flex items-start gap-gutter-md">
                <span className="material-symbols-outlined text-title-lg text-light-secondary mt-0.5" aria-hidden="true">
                  location_on
                </span>
                <div>
                  <p className="font-body text-label-lg text-light-on-surface">Jubilee Hills Studio (Fictional)</p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Plot 45, Road No. 45, Jubilee Hills, Hyderabad 500033
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-gutter-md">
                <span className="material-symbols-outlined text-title-lg text-light-secondary mt-0.5" aria-hidden="true">
                  mail
                </span>
                <div>
                  <p className="font-body text-label-lg text-light-on-surface">Advisory Desk</p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    concierge@aureliaestates.example
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-gutter-md">
                <span className="material-symbols-outlined text-title-lg text-light-secondary mt-0.5" aria-hidden="true">
                  call
                </span>
                <div>
                  <p className="font-body text-label-lg text-light-on-surface">Telephone</p>
                  <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    +91 40 0000 0190
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg md:p-gutter-2xl">
            <form onSubmit={handleEnquirySubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
              {/* Name */}
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-body text-label-md text-light-on-surface">Full Name</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ananya Deshmukh"
                  className="w-full px-gutter-md py-3 rounded-sm bg-light-surface border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary transition-colors duration-state-change"
                />
              </label>

              {/* Email */}
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-body text-label-md text-light-on-surface">Email Address</span>
                <div className="relative flex items-center">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined absolute left-3 text-light-on-surface-variant text-title-md pointer-events-none"
                  >
                    mail
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ananya@domain.com"
                    inputMode="email"
                    className="w-full pl-10 pr-gutter-md py-3 rounded-sm bg-light-surface border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary transition-colors duration-state-change"
                  />
                </div>
              </label>

              {/* Phone Number */}
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-body text-label-md text-light-on-surface">Phone Number</span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98000 00000"
                  inputMode="tel"
                  className="w-full px-gutter-md py-3 rounded-sm bg-light-surface border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary transition-colors duration-state-change"
                />
              </label>

              {/* Property Interest */}
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-body text-label-md text-light-on-surface">Property Interest</span>
                <select
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="w-full px-gutter-md py-3 rounded-sm bg-light-surface border border-light-outline-variant font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary transition-colors duration-state-change"
                >
                  <option value="General Advisory">General Portfolio Advisory</option>
                  {PROPERTIES.map((p) => (
                    <option key={p.slug} value={p.name}>
                      {p.name} ({p.location})
                    </option>
                  ))}
                </select>
              </label>

              {/* Message */}
              <label className="sm:col-span-2 flex flex-col gap-gutter-xs">
                <span className="font-body text-label-md text-light-on-surface">Message</span>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share preferred viewing dates, residence criteria, or consultation questions..."
                  className="w-full px-gutter-md py-3 rounded-sm bg-light-surface border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary transition-colors duration-state-change"
                />
              </label>

              <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-sm">
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Portfolio demo form — no personal data is transmitted.
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-sm bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne-gold transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Send Enquiry</span>
                </button>
              </div>
            </form>

            {confirmedProperty && (
              <div className="mt-gutter-lg p-gutter-md rounded-sm bg-light-surface-container-low border border-champagne-gold text-light-on-surface">
                <p className="font-body text-body-md">
                  <strong className="font-medium text-light-primary">Enquiry Recorded (Demo):</strong> Thank you. In a live deployment, your interest in <span className="font-medium">{confirmedProperty}</span> would be routed to an Aurelia Estates advisor.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Journal Reader Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="journal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-light-primary/70 backdrop-blur-xs"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="max-w-2xl w-full bg-light-surface border border-light-outline-variant rounded-md p-gutter-xl md:p-gutter-2xl flex flex-col gap-gutter-lg max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <div className="flex items-center gap-gutter-sm font-body text-label-md uppercase tracking-wider text-light-secondary">
                  <span>{activeArticle.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeArticle.readTime}</span>
                </div>
                <h3 id="journal-modal-title" className="font-headline text-headline-md text-light-on-surface">
                  {activeArticle.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close article"
                onClick={() => setActiveArticle(null)}
                className="w-10 h-10 rounded-full border border-light-outline-variant flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <div className="flex flex-col gap-gutter-md">
              {activeArticle.paragraphs.map((para, idx) => (
                <p key={idx} className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Gallery Study Lightbox Modal */}
      {activeStudy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeStudy.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-light-primary/80 backdrop-blur-xs"
          onClick={() => setActiveStudy(null)}
        >
          <div
            className="max-w-4xl w-full bg-light-surface border border-light-outline-variant rounded-md overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[16/10] bg-light-surface-container overflow-hidden">
              <ResilientImage src={activeStudy.src} alt={activeStudy.alt} className="w-full h-full object-cover" />
            </div>
            <div className="p-gutter-lg flex items-center justify-between gap-gutter-md bg-light-surface-container-lowest border-t border-light-outline-variant">
              <div>
                <p className="font-body text-label-md uppercase tracking-wider text-light-secondary">
                  {activeStudy.tag}
                </p>
                <p className="font-headline text-headline-sm text-light-on-surface">{activeStudy.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveStudy(null)}
                className="px-gutter-lg py-2 rounded-sm border border-light-outline-variant font-body text-label-lg text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
