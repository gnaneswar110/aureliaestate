import { FormEvent, useEffect, useState } from 'react';
import { PROPERTIES, Property } from '../data/properties';
import { ArchitecturalFloorPlan } from './ArchitecturalFloorPlan';
import { ResilientImage } from './ResilientImage';

interface PropertyDetailViewProps {
  property: Property;
  onBackToPortfolio: (sectionId?: string) => void;
  onSelectProperty: (slug: string) => void;
}

export function PropertyDetailView({
  property,
  onBackToPortfolio,
  onSelectProperty,
}: PropertyDetailViewProps) {
  const [selectedGalleryIdx, setSelectedGalleryIdx] = useState(0);
  const [activeFloorTab, setActiveFloorTab] = useState<'ground' | 'first'>('ground');

  // Walkthrough enquiry form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Reset interactive view state when switching between properties
  useEffect(() => {
    setSelectedGalleryIdx(0);
    setActiveFloorTab('ground');
    setSubmitted(false);
  }, [property.slug]);

  const activePhoto = property.gallery[selectedGalleryIdx] ?? property.gallery[0];
  const activeFloorPlan =
    property.floorLevels.find((level) => level.id === activeFloorTab) ?? property.floorLevels[0];

  const similarProperties = property.similarSlugs
    .map((slug) => PROPERTIES.find((p) => p.slug === slug))
    .filter((p): p is Property => Boolean(p));

  const handleDetailSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFullName('');
    setEmail('');
    setPhone('');
    setPreferredDate('');
  };

  const scrollToEnquiry = () => {
    document.getElementById('viewing-enquiry')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="min-h-screen">
      {/* Breadcrumb & Back Link */}
      <div className="bg-light-surface-container-low border-b border-light-outline-variant px-gutter-lg py-gutter-md">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-gutter-md">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-gutter-sm font-body text-body-sm text-light-on-surface-variant"
          >
            <button
              type="button"
              onClick={() => onBackToPortfolio('home')}
              className="hover:text-light-primary transition-colors cursor-pointer"
            >
              Home
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => onBackToPortfolio('properties')}
              className="hover:text-light-primary transition-colors cursor-pointer"
            >
              Properties
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-light-on-surface">{property.name}</span>
          </nav>

          <button
            type="button"
            onClick={() => onBackToPortfolio('properties')}
            className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-light-primary hover:text-light-secondary transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_back
            </span>
            <span>Back to Portfolio</span>
          </button>
        </div>
      </div>

      {/* Property Title & Key Metrics Header */}
      <section className="pt-gutter-2xl pb-gutter-xl px-gutter-lg">
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-lg">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <div className="inline-flex flex-wrap items-center gap-gutter-sm">
                <span className="px-3 py-1 rounded-sm bg-light-surface-container border border-light-outline-variant font-body text-label-sm uppercase tracking-widest text-light-on-surface">
                  {property.typeDisplay}
                </span>
                <span className="font-body text-label-md uppercase tracking-widest text-light-secondary">
                  {property.enclaveAddress}
                </span>
              </div>
              <h1 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                {property.name}
              </h1>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-lg">
              <div className="flex flex-col lg:items-end">
                <span className="font-body text-label-md uppercase tracking-wider text-light-on-surface-variant">
                  Guide Price
                </span>
                <span className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary tabular-nums">
                  {property.priceFormatted}
                </span>
              </div>
              <button
                type="button"
                onClick={scrollToEnquiry}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-sm bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne-gold transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Request Private Viewing</span>
              </button>
            </div>
          </div>

          {/* Key Specification Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-gutter-md p-gutter-lg bg-light-surface-container-low border border-light-outline-variant rounded-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-sm uppercase tracking-wider text-light-on-surface-variant">
                Bedrooms
              </span>
              <span className="font-headline text-title-lg text-light-on-surface tabular-nums">
                {property.bedsLabel}
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-sm uppercase tracking-wider text-light-on-surface-variant">
                Bathrooms
              </span>
              <span className="font-headline text-title-lg text-light-on-surface tabular-nums">
                {property.bathsLabel}
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-sm uppercase tracking-wider text-light-on-surface-variant">
                Built-Up Area
              </span>
              <span className="font-headline text-title-lg text-light-on-surface tabular-nums">
                {property.builtUpArea}
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-sm uppercase tracking-wider text-light-on-surface-variant">
                {property.plotAreaLabel}
              </span>
              <span className="font-headline text-title-lg text-light-on-surface tabular-nums">
                {property.plotAreaValue}
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs col-span-2 sm:col-span-1">
              <span className="font-body text-label-sm uppercase tracking-wider text-light-on-surface-variant">
                Status
              </span>
              <span className="font-headline text-title-lg text-light-primary">{property.status}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Property Photo Gallery */}
      <section aria-label="Residence Gallery" className="px-gutter-lg pb-section">
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-md">
          {/* Main Showcase Image */}
          <div className="relative aspect-[16/9] max-h-[600px] w-full rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container">
            <ResilientImage
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="w-full h-full object-cover transition-opacity duration-surface-enter"
            />
            <div className="absolute bottom-4 left-4 px-gutter-md py-gutter-xs rounded-sm bg-light-surface/95 border border-light-outline-variant">
              <span className="font-body text-body-sm text-light-on-surface">{activePhoto.caption}</span>
            </div>
          </div>

          {/* Thumbnail Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-gutter-md">
            {property.gallery.map((photo, idx) => {
              const isSelected = idx === selectedGalleryIdx;
              const isLastOnMobile = idx === property.gallery.length - 1 ? 'col-span-2 sm:col-span-1' : '';
              return (
                <button
                  key={`${photo.caption}-${idx}`}
                  type="button"
                  onClick={() => setSelectedGalleryIdx(idx)}
                  aria-label={`View ${photo.caption}`}
                  aria-pressed={isSelected}
                  className={`group relative aspect-[4/3] rounded-sm overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-champagne-gold cursor-pointer ${isLastOnMobile} ${
                    isSelected
                      ? 'border-2 border-light-primary'
                      : 'border border-light-outline-variant hover:border-champagne-gold'
                  }`}
                >
                  <ResilientImage src={photo.src} alt={photo.alt} className="w-full h-full object-cover" />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content Split: Architectural Details + Sticky Viewing Card */}
      <section className="px-gutter-lg pb-section lg:pb-section-lg">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-start">
          {/* Left Column: Narrative, Specs, Amenities, Floor Plan, Neighborhood */}
          <div className="lg:col-span-8 flex flex-col gap-gutter-2xl">
            {/* Architectural Narrative */}
            <div className="flex flex-col gap-gutter-md">
              <span className="font-body text-label-md uppercase tracking-widest text-light-secondary">
                Architectural Overview
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-md text-light-on-surface">
                {property.overviewHeading}
              </h2>
              {property.overviewParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={`font-body ${
                    index === 0 ? 'text-body-lg' : 'text-body-md'
                  } text-light-on-surface-variant max-w-prose text-pretty`}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Specifications Grid */}
            <div className="flex flex-col gap-gutter-lg pt-gutter-xl border-t border-light-outline-variant">
              <h2 className="font-headline text-headline-md text-light-on-surface">Specifications &amp; Finishes</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-gutter-2xl gap-y-gutter-md">
                {property.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex justify-between gap-gutter-md py-gutter-sm border-b border-light-outline-variant/60"
                  >
                    <span className="font-body text-body-sm text-light-on-surface-variant">{spec.label}</span>
                    <span
                      className={`${
                        spec.isMono ? 'font-mono text-mono-md' : 'font-body text-body-sm font-medium'
                      } text-light-on-surface ${spec.tabular ? 'tabular-nums' : ''} text-right`}
                    >
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Signature Amenities */}
            <div className="flex flex-col gap-gutter-lg pt-gutter-xl border-t border-light-outline-variant">
              <h2 className="font-headline text-headline-md text-light-on-surface">Signature Amenities</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-gutter-md">
                {property.amenities.map((amenity) => (
                  <div
                    key={amenity.label}
                    className="flex items-center gap-gutter-md p-gutter-md bg-light-surface-container-low border border-light-outline-variant rounded-sm"
                  >
                    <span className="material-symbols-outlined text-title-lg text-light-secondary" aria-hidden="true">
                      {amenity.icon}
                    </span>
                    <span className="font-body text-body-md text-light-on-surface">{amenity.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Architectural Floor Plan */}
            <div className="flex flex-col gap-gutter-lg pt-gutter-xl border-t border-light-outline-variant">
              <div className="flex flex-wrap items-center justify-between gap-gutter-md">
                <div>
                  <h2 className="font-headline text-headline-md text-light-on-surface">Architectural Floor Plan</h2>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Illustrative spatial layout for portfolio demonstration
                  </p>
                </div>
                <div
                  className="inline-flex rounded-sm border border-light-outline-variant bg-light-surface-container-low p-1"
                  role="tablist"
                  aria-label="Floor plan levels"
                >
                  {property.floorLevels.map((level) => {
                    const isSelected = activeFloorTab === level.id;
                    return (
                      <button
                        key={level.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveFloorTab(level.id)}
                        className={`px-gutter-md py-1.5 rounded-sm font-body text-label-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isSelected
                            ? 'bg-light-primary text-light-on-primary'
                            : 'text-light-on-surface-variant hover:text-light-on-surface'
                        }`}
                      >
                        {level.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-lg">
                <ArchitecturalFloorPlan
                  propertyName={property.name}
                  referenceId={
                    property.specifications.find((s) => s.label === 'Reference ID')?.value ?? 'AUR-HYD'
                  }
                  level={activeFloorPlan}
                  builtUpArea={property.builtUpArea}
                />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
                  {activeFloorPlan.zones.map((zone) => (
                    <div key={zone.title}>
                      <p className="font-body text-label-md text-light-secondary">{zone.title}</p>
                      <p className="font-body text-body-sm text-light-on-surface tabular-nums">{zone.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Neighborhood & Connectivity */}
            <div className="flex flex-col gap-gutter-lg pt-gutter-xl border-t border-light-outline-variant">
              <h2 className="font-headline text-headline-md text-light-on-surface">{property.enclaveTitle}</h2>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
                {property.enclaveDescription}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                {property.neighborhood.map((point) => (
                  <div
                    key={point.name}
                    className="flex items-center justify-between p-gutter-md bg-light-surface-container-low border border-light-outline-variant rounded-sm"
                  >
                    <span className="font-body text-body-md text-light-on-surface">{point.name}</span>
                    <span className="font-mono text-mono-md text-light-secondary tabular-nums">{point.distance}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Private Viewing Enquiry Card */}
          <aside
            id="viewing-enquiry"
            className="lg:col-span-4 lg:sticky lg:top-24 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-lg"
          >
            <div className="flex flex-col gap-gutter-xs pb-gutter-md border-b border-light-outline-variant">
              <span className="font-body text-label-md uppercase tracking-widest text-light-secondary">
                Private Advisory
              </span>
              <h2 className="font-headline text-headline-sm text-light-on-surface">Schedule a Walkthrough</h2>
              <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                {property.name} · {property.priceFormatted}
              </p>
            </div>

            <form onSubmit={handleDetailSubmit} className="flex flex-col gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-body text-label-md text-light-on-surface">Full Name</span>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Vikramaditya Rao"
                  className="w-full px-gutter-md py-2.5 rounded-sm bg-light-surface border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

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
                    placeholder="vikram@domain.com"
                    inputMode="email"
                    className="w-full pl-10 pr-gutter-md py-2.5 rounded-sm bg-light-surface border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </div>
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-body text-label-md text-light-on-surface">Phone Number</span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98000 00000"
                  inputMode="tel"
                  className="w-full px-gutter-md py-2.5 rounded-sm bg-light-surface border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-body text-label-md text-light-on-surface">Preferred Date</span>
                <input
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full px-gutter-md py-2.5 rounded-sm bg-light-surface border border-light-outline-variant font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <button
                type="submit"
                className="w-full mt-gutter-xs inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-sm bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne-gold transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Request Private Viewing</span>
              </button>
            </form>

            {submitted && (
              <div className="p-gutter-md rounded-sm bg-light-surface-container-low border border-champagne-gold text-light-on-surface">
                <p className="font-body text-body-sm">
                  <strong className="font-medium text-light-primary">Viewing Request Recorded (Demo):</strong> In a live deployment, an advisor would confirm your appointment for {property.name}.
                </p>
              </div>
            )}

            <div className="pt-gutter-md border-t border-light-outline-variant flex items-center justify-between text-light-on-surface-variant">
              <span className="font-body text-body-sm">Portfolio Demo Form</span>
              <span className="font-mono text-mono-md tabular-nums">+91 40 0000 0190</span>
            </div>
          </aside>
        </div>
      </section>

      {/* Similar Residences */}
      <section className="py-section px-gutter-lg bg-light-surface-container-low border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-end justify-between gap-gutter-md">
            <div>
              <span className="font-body text-label-md uppercase tracking-widest text-light-secondary">
                Continue Exploring
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface">Similar Hyderabad Residences</h2>
            </div>
            <button
              type="button"
              onClick={() => onBackToPortfolio('properties')}
              className="font-body text-label-lg text-light-primary hover:text-light-secondary transition-colors cursor-pointer"
            >
              View All Six Estates →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-stretch">
            {similarProperties.map((sim) => (
              <article
                key={sim.slug}
                className="group flex flex-col h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden transition-transform duration-card-hover ease-card-hover hover:-translate-y-1"
              >
                <button
                  type="button"
                  onClick={() => onSelectProperty(sim.slug)}
                  aria-label={`View ${sim.name}`}
                  className="relative aspect-[4/3] overflow-hidden bg-light-surface-container block w-full cursor-pointer"
                >
                  <ResilientImage
                    src={sim.image}
                    alt={sim.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-card-hover ease-card-hover group-hover:scale-105"
                  />
                </button>
                <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
                  <div>
                    <p className="font-body text-label-md uppercase tracking-widest text-light-secondary">
                      {sim.locationDisplay}
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectProperty(sim.slug)}
                      className="text-left cursor-pointer"
                    >
                      <h3 className="font-headline text-headline-sm text-light-on-surface group-hover:text-light-primary transition-colors">
                        {sim.name}
                      </h3>
                    </button>
                  </div>
                  <div className="flex items-baseline justify-between pt-gutter-sm border-t border-light-outline-variant">
                    <span className="font-headline text-title-lg text-light-primary tabular-nums">
                      {sim.priceFormatted}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                      {sim.beds} Beds · {sim.builtUpArea}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
