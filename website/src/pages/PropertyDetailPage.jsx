import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  ArrowLeft,
  Download,
  Bus,
  TrainFront,
  HeartPulse,
  Landmark,
  GraduationCap,
} from 'lucide-react';
import {
  subscribePropertyBySlug,
  subscribeProperties,
  submitLeadInquiry,
} from '../services/propertyService';
import { BRAND } from '../utils/constants';
import SEO from '../components/common/SEO';
import { getPropertyListingSchema, getBreadcrumbSchema } from '../utils/seoSchemas';
import AmenityIconGrid from '../components/property/AmenityIconGrid';
import PropertyCarouselSection from '../components/property/PropertyCarouselSection';

export default function PropertyDetailPage() {
  const { slug } = useParams();
  const [property, setProperty] = useState(null);
  const [allProperties, setAllProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Sticky sidebar callback form
  const [leadName, setLeadName] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadTrap, setLeadTrap] = useState('');
  const [leadConsent, setLeadConsent] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [inquiryError, setInquiryError] = useState('');

  useEffect(() => {
    setLoading(true);
    setLoadError(false);
    setActiveImageIndex(0);
    setSubmitted(false);

    const unsubscribe = subscribePropertyBySlug(
      slug,
      (liveData) => {
        setProperty(liveData);
        setLoading(false);
      },
      () => {
        setLoadError(true);
        setLoading(false);
      }
    );

    const unsubAll = subscribeProperties(
      (list) => setAllProperties(list || []),
      { pageSize: 30 }
    );

    return () => {
      if (typeof unsubscribe === 'function') unsubscribe();
      if (typeof unsubAll === 'function') unsubAll();
    };
  }, [slug]);

  const { builderProjects, relatedProjects } = useMemo(() => {
    if (!property || !allProperties.length) {
      return { builderProjects: [], relatedProjects: [] };
    }
    const others = allProperties.filter(
      (p) => p.id !== property.id && p.slug !== property.slug
    );
    const sameBuilder = property.builder
      ? others.filter(
          (p) => (p.builder || '').toLowerCase() === property.builder.toLowerCase()
        )
      : [];
    const sameBuilderIds = new Set(sameBuilder.map((p) => p.id));
    const related = others.filter((p) => !sameBuilderIds.has(p.id)).slice(0, 8);
    return { builderProjects: sameBuilder, relatedProjects: related };
  }, [property, allProperties]);

  if (loading) {
    return (
      <div className="bg-[#FAF9F6] min-h-screen">
        <div className="max-w-7xl mx-auto px-4 py-20 animate-pulse space-y-6">
          <div className="h-8 w-64 bg-[#E6E1D6] rounded-lg" />
          <div className="h-96 w-full bg-[#E6E1D6] rounded-2xl" />
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="bg-[#FAF9F6] min-h-screen flex items-center justify-center px-4">
        <div className="max-w-xl mx-auto py-24 text-center space-y-4">
          <h2 className="text-2xl font-serif font-bold text-[#181B22]">
            {loadError ? 'Could Not Load Property' : 'Property Not Found'}
          </h2>
          <p className="text-slate-600 text-sm">
            {loadError
              ? 'The listing is temporarily unavailable. Please try again shortly.'
              : 'The property you are looking for may have been sold or removed from the catalog.'}
          </p>
          <Link
            to="/properties"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gold-metallic text-white text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Browse Active Listings</span>
          </Link>
        </div>
      </div>
    );
  }

  const images =
    property.images && property.images.length > 0
      ? property.images
      : [property.mainImage].filter(Boolean);
  const propType = property.propertyType || property.type || 'Apartments';
  const status = property.status || property.possessionStatus || 'New Launches';
  const projectCategory = property.projectCategory || 'Residential';
  const unitSize =
    property.unitSizeDisplay ||
    (property.builtUpArea ? `${property.builtUpArea} Sq.ft` : 'On Request');
  const overviewText = property.overview || property.description || '';
  const rawPrice = (property.priceDisplay || '').replace(/^₹\s*/, '');
  const overviewHeading =
    property.overviewTitle ||
    `${property.title}, ${property.location} | ${property.bhk || ''} ${propType}`.trim();

  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    setInquiryError('');

    if (leadPhone.replace(/\D/g, '').length < 10) {
      setInquiryError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!leadConsent) {
      setInquiryError('Please consent to being contacted about this property.');
      return;
    }

    setSubmitting(true);
    try {
      await submitLeadInquiry({
        name: leadName,
        email: leadEmail,
        phone: leadPhone,
        propertyTitle: property.title,
        propertyId: property.id,
        preferredLocation: property.location,
        leadType: 'Property Callback',
        source: 'Property Detail Sidebar Form',
        consent: leadConsent,
        website_trap_field: leadTrap,
      });
      setSubmitted(true);
    } catch (err) {
      setInquiryError(err.message || 'Failed to submit inquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  const detailSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      getPropertyListingSchema(property),
      getBreadcrumbSchema([
        { name: 'Home', url: '/' },
        { name: 'Properties', url: '/properties' },
        { name: property.title, url: `/property/${property.slug}` },
      ]),
    ],
  };

  const specItems = [
    { label: 'BUILDER', value: property.builder },
    { label: 'PROJECT TYPE', value: projectCategory },
    { label: 'SUB TYPE', value: propType },
    { label: 'PROJECT SIZE', value: property.projectSize },
    { label: 'UNIT SIZE', value: unitSize },
    { label: 'PROJECT PLAN', value: property.bhk },
    { label: 'PRICE', value: rawPrice },
    { label: 'PRICE PER SQ. FEET', value: property.pricePerSqft },
    { label: 'STATUS', value: status },
    { label: 'TOTAL FLOORS', value: property.totalFloors || property.floor },
    { label: 'NO OF TOWER', value: property.towers },
    { label: 'TOWER NAME', value: property.towerName },
    { label: 'DOOR FACING', value: property.doorFacing },
    { label: 'RERA NO', value: property.reraId },
  ].filter((item) => item.value);

  const getDistanceIcon = (label) => {
    const l = (label || '').toLowerCase();
    if (l.includes('bus')) return Bus;
    if (l.includes('rail') || l.includes('train') || l.includes('metro')) return TrainFront;
    if (l.includes('hospital') || l.includes('clinic') || l.includes('health')) return HeartPulse;
    if (l.includes('atm') || l.includes('bank')) return Landmark;
    if (l.includes('school') || l.includes('college')) return GraduationCap;
    return MapPin;
  };

  return (
    <div className="bg-[#FAF9F6] min-h-screen pb-24">
      <SEO
        title={`${property.title} in ${property.location} | ${property.priceDisplay}`}
        description={`${property.title} - ${property.bhk} ${propType} for sale in ${property.location}. Price: ${property.priceDisplay}. TNRERA ID: ${property.reraId || 'Verified'}.`}
        canonicalUrl={`/property/${property.slug}`}
        ogImage={images[0] || '/images/hero/hero-architectural-travertine.jpg'}
        ogType="article"
        schemaData={detailSchema}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Two-Column Layout (Main Content 8 cols + Sticky Sidebar 4 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Left Main Content (8 cols) */}
          <div className="lg:col-span-8 space-y-7">

            {/* Header + Hero Banner Card */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E6E1D6] shadow-subtle space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-[#F0EBE1]">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#181B22] tracking-tight">
                    {property.title}
                  </h1>
                  <p className="flex items-center gap-1.5 text-sm text-slate-600 mt-2">
                    <span className="w-6 h-6 rounded-full bg-[#FAF9F6] border border-[#E6E1D6] flex items-center justify-center shrink-0">
                      <MapPin className="w-3.5 h-3.5 text-[#A88548]" />
                    </span>
                    <span>
                      {property.location}
                      {property.city && !property.location?.toLowerCase().includes(property.city.toLowerCase())
                        ? `, ${property.city}`
                        : ''}
                    </span>
                  </p>
                </div>

                <div className="flex flex-col sm:items-end shrink-0">
                  <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-gold-metallic text-white text-xs sm:text-[13px] font-bold shadow-xs">
                    Price: {rawPrice}
                  </span>
                </div>
              </div>

              {/* Hero Banner Image Showcase */}
              <div className="space-y-3">
                <div className="relative rounded-xl overflow-hidden bg-[#F5F2EA] border border-[#E6E1D6]">
                  <img
                    src={images[activeImageIndex]}
                    alt={property.title}
                    className="w-full h-auto block object-cover"
                  />

                  {/* Builder Logo Overlay (Right Box, matching reference screenshot) */}
                  {property.builderLogo && (
                    <div className="absolute top-3 right-3 sm:top-5 sm:right-5 bg-white p-2 sm:p-3 rounded-md border-2 border-[#E6E1D6] shadow-md max-w-[130px] sm:max-w-[165px]">
                      <img
                        src={property.builderLogo}
                        alt={property.builder || 'Builder Logo'}
                        className="h-8 sm:h-11 w-auto object-contain"
                      />
                    </div>
                  )}
                </div>

                {/* Thumbnails Row (if multiple gallery images) */}
                {images.length > 1 && (
                  <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1">
                    {images.map((img, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveImageIndex(idx)}
                        className={`relative w-20 h-14 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                          activeImageIndex === idx
                            ? 'border-[#A88548] scale-105'
                            : 'border-transparent opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* 1. Project Details 3-Column Spec Grid (Directly below banner, matching layout) */}
              <div id="project-details" className="pt-4 border-t border-[#F0EBE1]">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-5">
                  {specItems.map((item) => (
                    <div key={item.label} className="space-y-1">
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        {item.label}:
                      </span>
                      <span className="block text-xs sm:text-[13px] font-bold uppercase text-[#181B22] leading-snug">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 2. Overview Section */}
            {overviewText && (
              <section id="overview" className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E6E1D6] shadow-subtle space-y-4">
                <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#181B22] tracking-tight pb-3 border-b border-[#F0EBE1]">
                  {overviewHeading}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                  {overviewText}
                </p>
              </section>
            )}

            {/* 3. Amenities Icon Grid */}
            <AmenityIconGrid title={property.title} amenities={property.amenities} />

            {/* 3B. Quick Distance Strip (e.g. Distance From Radiance Majestic) */}
            {property.quickDistances && property.quickDistances.length > 0 && (
              <section className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E6E1D6] shadow-subtle space-y-6">
                <div className="pb-3 border-b border-[#F0EBE1]">
                  <h2 className="text-xl font-serif font-bold text-[#181B22] tracking-tight">
                    Distance From {property.title}
                  </h2>
                </div>
                <div className={`grid gap-4 ${
                  property.quickDistances.length === 4
                    ? 'grid-cols-2 sm:grid-cols-4'
                    : 'grid-cols-2 sm:grid-cols-3 md:grid-cols-5'
                }`}>
                  {property.quickDistances.map((d, idx) => {
                    const DistIcon = getDistanceIcon(d.label);
                    return (
                      <div
                        key={idx}
                        className="flex flex-col items-center text-center gap-2.5 p-3.5 rounded-xl bg-[#FAF9F6] border border-[#E6E1D6]/80"
                      >
                        <div className="w-10 h-10 rounded-xl bg-[#A88548]/10 text-[#7D5D2A] flex items-center justify-center">
                          <DistIcon className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-medium text-[#181B22] leading-snug">
                          {d.label} : {d.distance}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* 4. Features Bullet List */}
            {property.features && property.features.length > 0 && (
              <section id="features" className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E6E1D6] shadow-subtle space-y-4">
                <div className="pb-3 border-b border-[#F0EBE1]">
                  <h2 className="text-xl font-serif font-bold text-[#181B22] tracking-tight">
                    {property.title} Features:
                  </h2>
                </div>
                {property.featuresIntro && (
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {property.featuresIntro}
                  </p>
                )}
                <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-slate-700 marker:text-[#A88548]">
                  {property.features.map((feat, idx) => {
                    const str = typeof feat === 'string' ? feat : '';
                    const dashIdx = str.indexOf(' – ');
                    const colonIdx = str.indexOf(': ');
                    const splitIdx =
                      colonIdx > 0 && colonIdx < 45 && (dashIdx === -1 || colonIdx < dashIdx)
                        ? colonIdx + 1
                        : dashIdx > 0 && dashIdx < 50
                        ? dashIdx
                        : -1;
                    return (
                      <li key={idx} className="leading-relaxed">
                        {splitIdx > 0 ? (
                          <>
                            <strong className="font-bold text-[#181B22]">{str.slice(0, splitIdx)}</strong>
                            {str.slice(splitIdx)}
                          </>
                        ) : (
                          str
                        )}
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}

            {/* 5. Location Advantage Bullet List (Supports Optional Category Groupings & Nested Sub-Items) */}
            {property.proximity && property.proximity.length > 0 && (
              <section id="location-advantage" className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E6E1D6] shadow-subtle space-y-4">
                <div className="pb-3 border-b border-[#F0EBE1]">
                  <h2 className="text-xl font-serif font-bold text-[#181B22] tracking-tight">
                    {property.title} Location Advantage:
                  </h2>
                </div>
                {property.proximity.some((p) => p.category) ? (
                  <div className="space-y-5">
                    {Array.from(
                      property.proximity.reduce((map, item) => {
                        const key = item.category || 'Nearby Landmarks';
                        if (!map.has(key)) map.set(key, []);
                        map.get(key).push(item);
                        return map;
                      }, new Map())
                    ).map(([catName, items]) => (
                      <div key={catName} className="space-y-2">
                        <h3 className="text-xs sm:text-sm font-bold text-[#181B22]">
                          {catName}
                        </h3>
                        {items.some((it) => it.landmark) && (
                        <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700 marker:text-[#A88548]">
                          {items.filter((it) => it.landmark).map((item, idx) => (
                            <li key={idx} className="leading-relaxed">
                              <span>
                                {item.landmark}
                                {item.distance ? ` – ${item.distance}` : ''}
                              </span>
                              {item.subItems && item.subItems.length > 0 && (
                                <ul className="list-[circle] pl-5 mt-1.5 space-y-1 text-slate-600">
                                  {item.subItems.map((sub, sIdx) => (
                                    <li key={sIdx}>{sub}</li>
                                  ))}
                                </ul>
                              )}
                            </li>
                          ))}
                        </ul>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-slate-700 marker:text-[#A88548]">
                    {property.proximity.map((item, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {item.landmark} {item.distance ? `– ${item.distance}` : ''}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            )}

            {/* 5B. Floor Plans / Plot Sizes Table */}
            {property.floorPlans && property.floorPlans.length > 0 && (() => {
              const isPlot = (propType || '').toLowerCase().includes('plot');
              return (
              <section id="floor-plans" className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E6E1D6] shadow-subtle space-y-4">
                <div className="pb-3 border-b border-[#F0EBE1]">
                  <h2 className="text-xl font-serif font-bold text-[#181B22] tracking-tight">
                    {property.title} {isPlot ? 'Plot Sizes & Pricing' : 'Floor Plans'}
                  </h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-[#FAF9F6] border-b border-[#E6E1D6] text-[#181B22] font-bold">
                        <th className="py-3 px-4">{isPlot ? 'Plot Type' : 'Unit Type'}</th>
                        <th className="py-3 px-4">{isPlot ? 'Plot Size' : 'Saleable Area'}</th>
                        <th className="py-3 px-4">{isPlot ? 'Category' : 'RERA Carpet Area'}</th>
                        <th className="py-3 px-4">{isPlot ? 'Starting Price' : 'Price'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F0EBE1] text-slate-700">
                      {property.floorPlans.map((fp, idx) => (
                        <tr key={idx} className={idx % 2 === 1 ? 'bg-[#FAF9F6]/60' : 'bg-white'}>
                          <td className="py-3 px-4 font-semibold text-[#181B22]">{fp.unitType}</td>
                          <td className="py-3 px-4">{fp.saleableArea}</td>
                          <td className="py-3 px-4">{fp.carpetArea}</td>
                          <td className="py-3 px-4 font-bold text-[#7D5D2A]">{fp.price}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
              );
            })()}

            {/* 5C. Downloads Card (Brochure PDF) */}
            {property.brochureUrl && (
              <section id="downloads" className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E6E1D6] shadow-subtle space-y-4">
                <div className="pb-3 border-b border-[#F0EBE1]">
                  <h2 className="text-xl font-serif font-bold text-[#181B22] tracking-tight">
                    Downloads
                  </h2>
                </div>
                <div>
                  <a
                    href={property.brochureUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl border border-[#E6E1D6] bg-[#FAF9F6] hover:border-[#A88548] hover:bg-[#F6F1E7] text-xs sm:text-sm font-semibold text-[#5C431C] transition-colors shadow-2xs"
                  >
                    <Download className="w-4 h-4 text-[#A88548]" />
                    <span>{property.title} Brochure</span>
                  </a>
                </div>
              </section>
            )}

            {/* 6. Builder Profile */}
            {(property.builderDescription || property.builderLogo) && (
              <section id="builder" className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E6E1D6] shadow-subtle space-y-4">
                <div className="pb-3 border-b border-[#F0EBE1]">
                  <h2 className="text-xl font-serif font-bold text-[#181B22] tracking-tight">
                    {property.title} Builder:
                  </h2>
                </div>
                <div className="clearfix text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {property.builderLogo && (
                    <div className="sm:float-right sm:ml-6 mb-4 p-3 rounded-xl bg-[#FAF9F6] border border-[#E6E1D6] inline-block">
                      <img
                        src={property.builderLogo}
                        alt={property.builder || 'Builder'}
                        className="h-12 sm:h-14 w-auto object-contain"
                      />
                    </div>
                  )}
                  {property.builderDescription && (
                    <p className="whitespace-pre-line">{property.builderDescription}</p>
                  )}
                </div>
              </section>
            )}

            {/* 8. Other Projects By Builder */}
            {builderProjects.length > 0 && (
              <PropertyCarouselSection
                heading={`Other Projects By ${property.builder}`}
                properties={builderProjects}
              />
            )}

            {/* 9. Related Projects */}
            {relatedProjects.length > 0 && (
              <PropertyCarouselSection
                heading={`${property.title} Related Projects`}
                properties={relatedProjects}
              />
            )}

            {/* 10. Custom Admin Sections (Extra Paragraphs) */}
            {property.customSections && property.customSections.length > 0 && (
              <>
                {property.customSections.map((sec, idx) => (
                  <section key={idx} className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E6E1D6] shadow-subtle space-y-3">
                    <div className="pb-3 border-b border-[#F0EBE1]">
                      <h2 className="text-xl font-serif font-bold text-[#181B22] tracking-tight">
                        {sec.title}
                      </h2>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                      {sec.content}
                    </p>
                  </section>
                ))}
              </>
            )}

            {/* 11. Project FAQs */}
            {property.faqs && property.faqs.length > 0 && (
              <section id="faqs" className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E6E1D6] shadow-subtle space-y-5">
                <div className="pb-3 border-b border-[#F0EBE1]">
                  <h2 className="text-xl font-serif font-bold text-[#181B22] tracking-tight">
                    {property.title} FAQs
                  </h2>
                </div>
                <div className="space-y-5">
                  {property.faqs.map((faq, idx) => (
                    <div key={idx} className="space-y-1.5">
                      <h3 className="text-xs sm:text-sm font-bold text-[#181B22]">
                        Q. {idx + 1}. {faq.question}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                        Ans. {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

          </div>

          {/* Right Sticky Conversion Sidebar (4 cols) — Our Platform Contact & Theme */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24 space-y-5">

              {/* Callback Inquiry Card */}
              <div className="bg-white rounded-2xl border border-[#E6E1D6] shadow-subtle overflow-hidden">
                <div className="bg-[#F6F1E7] border-b border-[#E6E1D6] px-6 py-4 text-center">
                  <h3 className="text-sm sm:text-[15px] font-serif font-bold text-[#5C431C] tracking-tight">
                    Interested In {property.title} ?
                  </h3>
                </div>

                <div className="p-6 space-y-4">
                  {submitted ? (
                    <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs text-center space-y-1.5">
                      <p className="font-bold">Thank you, {leadName}!</p>
                      <p>Our Property Gateway specialist will call you shortly with complete details.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleInquirySubmit} className="space-y-3.5">
                      {inquiryError && (
                        <p className="text-xs text-red-600 bg-red-50 p-2 rounded">{inquiryError}</p>
                      )}

                      <input
                        type="text"
                        name="website_trap"
                        value={leadTrap}
                        onChange={(e) => setLeadTrap(e.target.value)}
                        className="hidden"
                        tabIndex={-1}
                      />

                      <input
                        type="text"
                        required
                        aria-label="Name"
                        placeholder="Name *"
                        value={leadName}
                        onChange={(e) => setLeadName(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#E6E1D6] bg-[#FAF9F6] text-xs text-[#181B22] outline-none focus:border-[#A88548]"
                      />

                      <input
                        type="email"
                        required
                        aria-label="Email"
                        placeholder="Email *"
                        value={leadEmail}
                        onChange={(e) => setLeadEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#E6E1D6] bg-[#FAF9F6] text-xs text-[#181B22] outline-none focus:border-[#A88548]"
                      />

                      <div className="flex rounded-lg border border-[#E6E1D6] bg-[#FAF9F6] overflow-hidden focus-within:border-[#A88548]">
                        <span className="inline-flex items-center gap-1 px-3 py-2.5 bg-[#F0EBE1]/70 text-xs font-semibold text-[#181B22] border-r border-[#E6E1D6] shrink-0">
                          <span>🇮🇳</span>
                          <span>+91</span>
                        </span>
                        <input
                          type="tel"
                          required
                          aria-label="Mobile number"
                          placeholder="Mobile *"
                          value={leadPhone}
                          onChange={(e) => setLeadPhone(e.target.value)}
                          className="w-full px-3 py-2.5 bg-transparent text-xs text-[#181B22] outline-none"
                        />
                      </div>

                      <label className="flex items-start gap-2 text-[11px] text-slate-600 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={leadConsent}
                          onChange={(e) => setLeadConsent(e.target.checked)}
                          className="mt-0.5 rounded border-[#E6E1D6] text-[#A88548]"
                        />
                        <span>
                          I authorize {BRAND.siteName || 'Property Gateway'} to contact me.{' '}
                          <Link to="/privacy-policy" className="underline text-[#7D5D2A]">Privacy Policy</Link>
                        </span>
                      </label>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full py-3 px-4 rounded-lg bg-gold-metallic text-white font-bold text-xs shadow-sm transition-transform active:scale-95 disabled:opacity-50"
                      >
                        {submitting ? 'Submitting...' : 'Get a Callback'}
                      </button>
                    </form>
                  )}
                </div>
              </div>

              {/* Our Platform Contact Banner (Light Warm Travertine & Gold) */}
              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#F6F1E7] border border-[#A88548]/35 shadow-subtle hover:border-[#A88548] hover:bg-[#F2EAD9] transition-colors"
              >
                <div className="w-11 h-11 rounded-full bg-gold-metallic text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-base sm:text-lg font-extrabold text-[#5C431C] tracking-tight">
                    {BRAND.phoneDisplay}
                  </span>
                  <span className="block text-xs font-semibold text-[#8C6A32]">
                    Call for the best deal
                  </span>
                </div>
              </a>

            </div>
          </aside>

        </div>
      </div>
    </div>
  );
}
