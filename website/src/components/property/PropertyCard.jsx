import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Building2, Maximize2, ArrowUpRight } from 'lucide-react';
import { generateWhatsAppLink } from '../../utils/constants';

export default function PropertyCard({ property }) {
  const whatsappUrl = generateWhatsAppLink(property);
  const status = property.status || property.possessionStatus || 'Ready to Move';
  const displayImage =
    property.cardImage ||
    property.mainImage ||
    property.images?.[0] ||
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80';
  const propType = property.propertyType || property.type || 'Apartments';
  const bhkDisplay =
    typeof property.bhk === 'string'
      ? property.bhk
      : property.bhk
      ? `${property.bhk} BHK`
      : null;
  const areaDisplay =
    property.unitSizeDisplay ||
    (property.builtUpArea
      ? typeof property.builtUpArea === 'number'
        ? `${property.builtUpArea} Sq.ft`
        : property.builtUpArea
      : null);

  const rawPrice = (property.priceDisplay || '').replace(/^₹\s*/, '');

  return (
    <article className="group bg-white rounded-2xl border border-[#E6E1D6] hover:border-[#A88548]/70 overflow-hidden card-lift-transition shadow-subtle hover:shadow-card-hover flex flex-col justify-between transition-all duration-300">
      <div>
        {/* Image Container */}
        <Link
          to={`/property/${property.slug}`}
          className="block relative aspect-[16/11] overflow-hidden bg-slate-100"
        >
          <img
            src={displayImage}
            alt={property.title}
            loading="lazy"
            className="w-full h-full object-cover photo-zoom-transition"
          />

          {/* Bottom gradient for crisp location readability */}
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/55 via-black/20 to-transparent pointer-events-none" />

          {/* Top-Left: Property Type Pill (Our Gold Theme) */}
          <div className="absolute top-3 left-3 z-10">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold bg-gold-metallic text-white shadow-sm">
              <Building2 className="w-3.5 h-3.5 shrink-0" />
              <span>{propType}</span>
            </span>
          </div>

          {/* Top-Right: Possession Status Pill (Light Warm Theme) */}
          <div className="absolute top-3 right-3 z-10">
            <span className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-white/95 text-[#7D5D2A] border border-[#E6E1D6] shadow-sm backdrop-blur-xs">
              {status}
            </span>
          </div>

          {/* Bottom-Left: Location */}
          <div className="absolute bottom-3 left-3.5 right-3.5 z-10">
            <span className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-medium text-white drop-shadow-xs truncate">
              <MapPin className="w-3.5 h-3.5 text-[#E8D5B0] shrink-0" />
              <span className="truncate">{property.location}</span>
            </span>
          </div>
        </Link>

        {/* Content Body */}
        <div className="p-5 pb-4 space-y-3">
          {/* Property Title & Builder */}
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-[#181B22] tracking-tight leading-snug group-hover:text-[#A88548] transition-colors line-clamp-1">
              <Link to={`/property/${property.slug}`}>{property.title}</Link>
            </h3>
            <p className="text-xs sm:text-[13px] font-bold text-[#A88548] mt-1">
              By: {property.builder || 'Verified Developer'}
            </p>
          </div>

          {/* 2-Column Spec Row: Area & Configuration */}
          <div className="grid grid-cols-2 gap-3 pt-1">
            <div>
              <span className="block text-[11px] text-slate-400 font-medium">
                Area:
              </span>
              <div className="flex items-center gap-1.5 text-xs sm:text-[13px] font-medium text-[#181B22] mt-1">
                <Maximize2 className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <span className="truncate">{areaDisplay || 'On Request'}</span>
              </div>
            </div>

            <div>
              <span className="block text-[11px] text-slate-400 font-medium">
                Configuration:
              </span>
              <div className="flex items-center gap-1.5 text-xs sm:text-[13px] font-medium text-[#181B22] mt-1">
                <Building2 className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <span className="truncate">{bhkDisplay || propType}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Price, WhatsApp & View Details Button */}
      <div className="mx-5 pb-4 pt-3 border-t border-[#F0EBE1] flex items-center justify-between gap-2">
        <Link to={`/property/${property.slug}`} className="min-w-0">
          <span className="text-base sm:text-[17px] font-extrabold text-[#7D5D2A] tabular-nums flex items-center gap-1 truncate">
            <span>₹</span>
            <span className="truncate">{rawPrice || 'Price on Request'}</span>
          </span>
        </Link>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center transition-transform hover:scale-110 active:scale-95 shrink-0 select-none cursor-pointer"
            title="Inquire details on WhatsApp"
            aria-label={`Inquire about ${property.title} on WhatsApp`}
          >
            <img
              src="/icons/whatsapp-icon.webp"
              alt="WhatsApp"
              className="w-7 h-7 object-contain drop-shadow-xs select-none"
              loading="lazy"
            />
          </a>

          <Link
            to={`/property/${property.slug}`}
            className="inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg bg-gold-metallic text-white text-xs font-bold shadow-xs hover:shadow-sm transition-all active:scale-95"
          >
            <span>View Details</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
