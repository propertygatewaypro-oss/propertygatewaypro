import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  Coins,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { BRAND, generateSiteVisitWhatsAppLink } from '../utils/constants';
import SEO from '../components/common/SEO';
import { getBreadcrumbSchema } from '../utils/seoSchemas';

// Luxury Quartic Ease-Out Number Counter
function AnimatedStatCounter({ 
  start = 0, 
  end, 
  duration = 2000, 
  decimals = 0, 
  prefix = '', 
  suffix = '', 
  trigger = true 
}) {
  const [count, setCount] = useState(start);

  useEffect(() => {
    if (!trigger) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setCount(end);
      return;
    }

    let startTimestamp = null;
    let animationFrameId;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;
      const progress = Math.min(elapsed / duration, 1);
      
      const easeOut = 1 - Math.pow(1 - progress, 4);
      const currentVal = start + (end - start) * easeOut;
      setCount(currentVal);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    };

    animationFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrameId);
  }, [start, end, duration, trigger]);

  const formatted = decimals > 0 
    ? count.toFixed(decimals) 
    : Math.floor(count).toLocaleString('en-IN');

  return (
    <span className="tabular-nums font-mono font-bold">
      {prefix}{formatted}{suffix}
    </span>
  );
}

export default function ServicesPage() {
  const [isHeroLoaded, setIsHeroLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsHeroLoaded(true), 50);
    return () => clearTimeout(timer);
  }, []);

  const servicesSchema = getBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' }
  ]);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-800 pb-12">
      <SEO
        title="Real Estate Channel Partner & Hassle-Free Home Loans | Property Gateway Chennai"
        description="Property Gateway: Authorized real estate channel partner connecting buyers with leading developers at 0% brokerage, and institutional home loan partner offering hassle-free loans with minimal documentation."
        canonicalUrl="/services"
        schemaData={servicesSchema}
      />
      
      {/* 1. HERO DIRECTORY HEADER */}
      <section className="relative bg-[#FAF9F6] text-[#1E232F] pt-10 pb-14 sm:pt-14 sm:pb-16 border-b border-[#E7E2D8] overflow-hidden">
        {/* Subtle Architectural Glow & Grid Texture */}
        <div 
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#A88548 1px, transparent 1px), radial-gradient(#A88548 1px, #FAF9F6 1px)`,
            backgroundSize: '40px 40px',
            backgroundPosition: '0 0, 20px 20px'
          }}
        />
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#A88548]/10 rounded-full blur-3xl pointer-events-none animate-pulse duration-1000" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Breadcrumb Navigation */}
          <nav 
            className={`flex items-center gap-2 text-xs sm:text-sm text-slate-500 mb-5 font-medium transition-all duration-700 ease-out ${
              isHeroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
            }`}
          >
            <Link to="/" className="hover:text-[#A88548] transition-colors">Home</Link>
            <span>/</span>
            <span className="text-[#A88548] font-bold">Services</span>
          </nav>

          {/* Hairline Editorial Eyebrow */}
          <div 
            className={`inline-flex items-center gap-3 mb-3.5 transition-all duration-700 ease-out delay-100 ${
              isHeroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
            }`}
          >
            <span className="h-[1px] w-6 sm:w-10 bg-[#A88548]" />
            <span className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[#7D5D2A]">
              END-TO-END REAL ESTATE ADVISORY
            </span>
            <span className="h-[1px] w-6 sm:w-10 bg-[#A88548]" />
          </div>

          <div className="max-w-3xl">
            <h1 
              className={`text-3xl sm:text-5xl lg:text-5xl font-serif font-bold text-[#1E232F] tracking-tight leading-[1.15] transition-all duration-700 ease-out delay-150 ${
                isHeroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              Best Real Estate <span className="text-gold-metallic">Services in Chennai</span>
            </h1>
            
            <p 
              className={`mt-4 text-sm sm:text-base text-slate-600 leading-relaxed font-sans max-w-2xl transition-all duration-700 ease-out delay-200 ${
                isHeroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              A tradition of legal clarity, zero buyer brokerage, and institutional due diligence. Whether you are acquiring a family home, investing from overseas, or liquidating a high-value property, our dedicated advisory desk manages your entire journey.
            </p>

            <div 
              className={`mt-6 flex flex-wrap items-center gap-3.5 transition-all duration-700 ease-out delay-300 ${
                isHeroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <Link
                to="/contact?purpose=site-visit"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gold-metallic text-white font-bold text-sm transition-all shadow-md active:scale-[0.98]"
              >
                <Building2 className="w-4 h-4" />
                <span>Schedule Property Visit</span>
              </Link>
              
              <a
                href={generateSiteVisitWhatsAppLink('General Real Estate Services')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-[#FAF9F6] text-[#1E232F] border border-[#E7E2D8] hover:border-[#A88548] font-bold text-sm transition-all shadow-xs"
              >
                <img src="/icons/whatsapp-icon.webp" alt="WhatsApp" className="w-4 h-4 object-contain" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Key Metrics Strip (With Smooth Deceleration Counter Animation) */}
          <div 
            className={`grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-8 pt-7 border-t border-[#E7E2D8] max-w-4xl transition-all duration-700 ease-out delay-350 ${
              isHeroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <div className="p-3.5 sm:p-4 rounded-2xl bg-white border border-[#E7E2D8] shadow-2xs group hover:border-[#A88548] hover:shadow-xs transition-all duration-300">
              <div className="text-2xl sm:text-3xl font-serif font-bold text-[#7D5D2A]">
                <AnimatedStatCounter 
                  end={4500} 
                  suffix="+" 
                  trigger={isHeroLoaded} 
                  duration={2200} 
                />
              </div>
              <div className="text-xs text-slate-600 mt-1 uppercase tracking-wider font-sans font-semibold">
                Properties Evaluated
              </div>
            </div>

            <div className="p-3.5 sm:p-4 rounded-2xl bg-white border border-[#E7E2D8] shadow-2xs group hover:border-[#A88548] hover:shadow-xs transition-all duration-300">
              <div className="text-2xl sm:text-3xl font-serif font-bold text-[#7D5D2A]">
                <AnimatedStatCounter 
                  end={950} 
                  suffix="+" 
                  trigger={isHeroLoaded} 
                  duration={2000} 
                />
              </div>
              <div className="text-xs text-slate-600 mt-1 uppercase tracking-wider font-sans font-semibold">
                Successful Closures
              </div>
            </div>

            <div className="p-3.5 sm:p-4 rounded-2xl bg-white border border-[#E7E2D8] shadow-2xs group hover:border-[#A88548] hover:shadow-xs transition-all duration-300">
              <div className="text-2xl sm:text-3xl font-serif font-bold text-[#7D5D2A]">
                <AnimatedStatCounter 
                  start={2} 
                  end={0} 
                  suffix="%" 
                  trigger={isHeroLoaded} 
                  duration={1600} 
                />
              </div>
              <div className="text-xs text-slate-600 mt-1 uppercase tracking-wider font-sans font-semibold">
                Buyer Brokerage
              </div>
            </div>

            <div className="p-3.5 sm:p-4 rounded-2xl bg-white border border-[#E7E2D8] shadow-2xs group hover:border-[#A88548] hover:shadow-xs transition-all duration-300">
              <div className="text-2xl sm:text-3xl font-serif font-bold text-[#7D5D2A] flex items-baseline gap-1">
                <AnimatedStatCounter 
                  end={30} 
                  suffix=" Yrs" 
                  trigger={isHeroLoaded} 
                  duration={1800} 
                />
              </div>
              <div className="text-xs text-slate-600 mt-1 uppercase tracking-wider font-sans font-semibold">
                Title Deed Scrutiny
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. CORE SERVICE VERTICALS (FLAGSHIP REAL ESTATE & HOME LOAN DESKS) */}
      <section className="py-12 sm:py-16 bg-[#F5F2EA] border-b border-[#E7E2D8] relative overflow-hidden">
        {/* Subtle Ambient Radial Lighting */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-48 bg-gradient-to-b from-[#A88548]/10 via-transparent to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#8C6239] bg-white px-3.5 py-1.5 rounded-full border border-[#E7E2D8] inline-flex items-center gap-1.5 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-[#A88548]" />
              <span>FLAGSHIP SERVICE PILLARS</span>
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#1E232F] tracking-tight mt-3">
              The Two Pillars of <span className="text-gold-metallic">Property Gateway</span>
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-slate-600 mt-2.5 max-w-2xl mx-auto leading-relaxed">
              We operate as your dedicated Channel Partner with Chennai's leading developers and your trusted institutional Home Loan Partner with top banking lenders.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 max-w-6xl mx-auto">
            
            {/* PILLAR 1: REAL ESTATE */}
            <div className="p-6 sm:p-8 lg:p-9 rounded-3xl bg-white border border-[#E7E2D8] shadow-md hover:border-[#A88548] hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-44 h-44 bg-[#A88548]/10 rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-500" />
              
              <div className="relative z-10">
                <div className="flex items-center justify-between pb-4 border-b border-[#E7E2D8]">
                  <div className="w-12 h-12 rounded-2xl bg-[#A88548]/15 border border-[#A88548]/30 flex items-center justify-center text-[#7D5D2A] group-hover:bg-[#A88548] group-hover:text-white transition-all duration-300">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#8C6239] bg-[#FAF9F6] px-3 py-1 rounded-full border border-[#E7E2D8] font-bold">
                    AUTHORIZED CHANNEL PARTNER
                  </span>
                </div>

                <div className="pt-5">
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#1E232F] group-hover:text-[#A88548] transition-colors">
                    Real Estate
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-[#8C6239] mt-1 tracking-wide">
                    Seamless Property Search, End-to-End Support
                  </p>

                  <p className="text-xs sm:text-[14px] text-slate-600 mt-4 leading-relaxed font-sans">
                    As your channel partner, we connect buyers with leading developers. We utilize our deep market knowledge to identify properties that align with your goals. By simplifying complex negotiations, verifying documentation, and ensuring transparency at every stage, we provide end-to-end support.
                  </p>

                  {/* Highlights */}
                  <div className="mt-6 pt-5 border-t border-[#E7E2D8] space-y-2.5">
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#A88548] shrink-0 mt-0.5" />
                      <span><strong>Direct Developer Access:</strong> Casagrand, TVS Emerald, Shriram, Brigade, Appaswamy</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#A88548] shrink-0 mt-0.5" />
                      <span><strong>Deep Market Knowledge:</strong> Aligning properties with your family lifestyle & financial goals</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#A88548] shrink-0 mt-0.5" />
                      <span><strong>Simplified Negotiations:</strong> 100% pricing transparency with zero buyer brokerage</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#A88548] shrink-0 mt-0.5" />
                      <span><strong>End-to-End Support:</strong> Rigorous 30-year documentation verification at every stage</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-[#E7E2D8] flex flex-wrap items-center justify-between gap-3 relative z-10">
                <Link
                  to="/properties"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold-metallic text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all active:scale-[0.98]"
                >
                  <span>Explore Properties</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/contact?purpose=site-visit"
                  className="text-xs sm:text-sm font-bold text-[#7D5D2A] hover:text-[#A88548] transition-colors"
                >
                  Schedule Guided Site Visit &rarr;
                </Link>
              </div>
            </div>

            {/* PILLAR 2: HOME LOAN */}
            <div className="p-6 sm:p-8 lg:p-9 rounded-3xl bg-white border border-[#E7E2D8] shadow-md hover:border-[#A88548] hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-44 h-44 bg-[#A88548]/10 rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-500" />

              <div className="relative z-10">
                <div className="flex items-center justify-between pb-4 border-b border-[#E7E2D8]">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-800 group-hover:bg-emerald-700 group-hover:text-white transition-all duration-300">
                    <Coins className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 font-bold">
                    INSTITUTIONAL BANKING PARTNER
                  </span>
                </div>

                <div className="pt-5">
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#1E232F] group-hover:text-[#A88548] transition-colors">
                    Home Loan
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-[#8C6239] mt-1 tracking-wide">
                    Hassle-Free Loans, Minimal Documentation.
                  </p>

                  <p className="text-xs sm:text-[14px] text-slate-600 mt-4 leading-relaxed font-sans">
                    As your home loan partner, we leverage our extensive relationships with banking institutions to secure the best financial solutions tailored to your needs. We help you obtain competitive interest rates, flexible repayment tenures, and exclusive offers. Our team manages the entire process from application to disbursement, offering personalized guidance on documentation and legal verification.
                  </p>

                  {/* Highlights */}
                  <div className="mt-6 pt-5 border-t border-[#E7E2D8] space-y-2.5">
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>Extensive Banking Relationships:</strong> Direct desks with SBI, HDFC, ICICI & Axis Bank</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>Best Financial Solutions:</strong> Competitive interest rates & flexible repayment tenures</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>Minimal Documentation:</strong> Hassle-free paperwork with fast 48-72 hour in-principle sanction</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>Disbursement to Handover:</strong> Personalized guidance on legal verification & disbursement</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-[#E7E2D8] flex flex-wrap items-center justify-between gap-3 relative z-10">
                <Link
                  to="/contact?purpose=home-loan"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold-metallic text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all active:scale-[0.98]"
                >
                  <span>Apply for Home Loan</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href={`https://wa.me/${BRAND.phoneRaw}?text=${encodeURIComponent("Hello Property Gateway,\n\nI would like assistance with a Home Loan (competitive rates & minimal documentation). Please connect me with a home loan specialist. Thank you!")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs sm:text-sm font-bold text-emerald-700 hover:text-emerald-800 transition-colors inline-flex items-center gap-1.5"
                >
                  <img src="/icons/whatsapp-icon.webp" alt="WhatsApp" className="w-4 h-4 object-contain" />
                  <span>Chat on WhatsApp &rarr;</span>
                </a>
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
