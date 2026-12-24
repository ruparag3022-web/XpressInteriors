import {useState} from 'react';
import {Check, ChevronDown, Copy, MessageCircle, Phone} from 'lucide-react';
import {
  buildWhatsAppUrl,
  DEFAULT_WHATSAPP_MESSAGE,
  FAQ_ITEMS,
  STUDIO_INFO,
} from '../data/portfolio';
import {ResilientImage} from '../components/ResilientImage';
import {InquiryForm, InquiryPreset} from '../components/InquiryForm';

interface ContactPageProps {
  preset?: InquiryPreset | null;
}

export function ContactPage({preset}: ContactPageProps) {
  const [phoneCopied, setPhoneCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const primaryWhatsAppHref = buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_INFO.phoneDisplay);
      setPhoneCopied(true);
      window.setTimeout(() => setPhoneCopied(false), 2000);
    } catch {
      // Clipboard may be unavailable in restricted frames; direct links remain active.
    }
  };

  return (
    <div>
      {/* 1. Architectural Twilight Studio Header */}
      <section className="relative bg-[#0E1722] text-[#F6F3EE] overflow-hidden border-b border-[#243242]">
        <div className="absolute inset-0">
          <ResilientImage
            src={STUDIO_INFO.contactHeroImage}
            alt="Twilight entrance veranda of a luxury Bengaluru interior contracting studio with warm lit glass doors and teak louvers"
            title="Contact Xpress Interiors Bengaluru"
            loading="eager"
            fetchPriority="high"
            darkSurface
            className="w-full h-full opacity-60"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0E1722] via-[#0E1722]/72 to-[#0E1722]/55"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-24 pb-14 sm:pb-16">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#E2A26C]">
              Studio & Contact · Page 04
            </p>
            <h1 className="font-editorial text-5xl sm:text-6xl font-medium tracking-tight text-[#F6F3EE] mt-3 leading-[1.04] text-balance">
              Direct Execution, <span className="italic font-normal text-[#E2A26C]">Direct</span> Communication
            </h1>
            <p className="mt-4 text-[15px] sm:text-lg leading-relaxed text-[#E2DDD4] max-w-2xl">
              Message the studio on WhatsApp for site visits, renovation estimates, or new
              house civil construction inquiries across Bengaluru. We rarely check email.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Studio Profile Split with Official Brand Emblem */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20 border-b border-[#DCD4C7]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-4">
              <picture className="shrink-0">
                <source srcSet={STUDIO_INFO.logo} type="image/webp" />
                <img
                  src={STUDIO_INFO.logoFallback}
                  alt="Xpress Interiors official logo"
                  width={80}
                  height={80}
                  loading="eager"
                  decoding="async"
                  className="w-20 h-20 rounded-xl object-cover border border-[#DCD4C7] bg-[#0E1722] shadow-sm"
                />
              </picture>
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#A94F26]">
                  Kengeri, Bengaluru · Est. {STUDIO_INFO.established}
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#0E1722] mt-0.5">
                  Xpress Interiors
                </h2>
              </div>
            </div>

            <p className="text-[15px] leading-relaxed text-[#4B5663]">
              Founded in Kengeri in {STUDIO_INFO.established}, Xpress Interiors has grown
              through word-of-mouth execution rather than flashy showrooms. We focus on
              getting the unglamorous fundamentals right—straight plaster, dry bathrooms,
              safe wiring, durable BWP carpentry, crisp tile lines, and clean finishes.
            </p>
            <p className="text-[15px] leading-relaxed text-[#4B5663]">
              Whether you are renovating an older apartment, building a new independent
              house from scratch, or executing full interiors from saved references, our
              crew works transparently from day one to key handover.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-[#DCD4C7] shadow-[0_20px_40px_-26px_rgba(14,23,34,0.28)]">
              <ResilientImage
                src={STUDIO_INFO.contactMeetingImage}
                alt="Xpress Interiors consultation room featuring a walnut conference table, navy velvet chairs and backlit material sample library"
                title="Studio Consultation Room & Material Library"
                loading="eager"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Primary WhatsApp Contact Hub & Live Message Composer */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-7">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#A94F26]">
                Preferred Channel
              </p>
              <h2 className="font-editorial text-4xl font-medium tracking-tight text-[#0E1722] mt-1.5 text-balance">
                Message the Studio on WhatsApp
              </h2>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#4B5663]">
                WhatsApp gives you the quickest response—send your location pin, photos
                of the existing space, plot dimensions, or saved references directly.
              </p>
            </div>

            <div className="space-y-5 pt-5 border-t border-[#DCD4C7] text-sm">
              <div>
                <p className="text-xs font-medium text-[#4B5663]">
                  WhatsApp (Fastest Response)
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-3">
                  <a
                    href={primaryWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium bg-[#0E1722] text-[#F6F3EE] rounded-lg hover:bg-[#1C2C3F] transition-colors whitespace-nowrap shrink-0 tabular-nums"
                  >
                    <MessageCircle className="w-4 h-4 text-[#E2A26C]" />
                    <span>Chat {STUDIO_INFO.phoneDisplay}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-medium text-[#4B5663] hover:text-[#0E1722] border border-[#DCD4C7] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    {phoneCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#A94F26]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Number</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-[#4B5663]">Direct Phone Call</p>
                <a
                  href={STUDIO_INFO.phoneHref}
                  className="mt-1.5 inline-flex items-center gap-2 text-base font-medium text-[#0E1722] hover:text-[#A94F26] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4" />
                  <span>{STUDIO_INFO.phoneDisplay}</span>
                </a>
              </div>

              <div>
                <p className="text-xs font-medium text-[#4B5663]">Studio Address</p>
                <p className="mt-1.5 text-[#0E1722] leading-relaxed">
                  {STUDIO_INFO.addressLine1}
                  <br />
                  {STUDIO_INFO.addressLine2}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium text-[#4B5663]">Hours</p>
                <p className="mt-1.5 text-[#0E1722]">{STUDIO_INFO.hours}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <InquiryForm preset={preset} />
          </div>
        </div>
      </section>

      {/* 4. Bengaluru Service Areas Directory */}
      <section className="bg-[#ECE6DC] border-y border-[#DCD4C7]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#A94F26]">
                Service Footprint
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#0E1722] mt-1.5">
                Areas We Serve Across Bengaluru
              </h2>
            </div>
            <p className="text-xs text-[#4B5663]">
              On-site visits scheduled directly via WhatsApp
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-4 text-sm text-[#0E1722]">
            {STUDIO_INFO.serviceAreas.map((area) => (
              <div
                key={area}
                className="pt-3 border-t border-[#CFC6B8] font-medium"
              >
                {area}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Frequently Asked Questions Accordion */}
      <section className="max-w-4xl mx-auto px-5 sm:px-8 py-16 sm:py-22">
        <div className="mb-10">
          <p className="text-xs font-semibold tracking-wide text-[#A94F26]">
            Common Questions
          </p>
          <h2 className="font-editorial text-4xl sm:text-5xl font-medium text-[#0E1722] mt-2 text-balance">
            Before You Reach Out
          </h2>
        </div>

        <div className="divide-y divide-[#DCD4C7] border-y border-[#DCD4C7]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-5 flex items-center justify-between gap-6 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E1722]"
                >
                  <span className="text-[15px] sm:text-base font-medium text-[#0E1722]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#A94F26] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="pb-5 pr-8 text-sm sm:text-[15px] leading-relaxed text-[#4B5663]">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
