import {ArrowRight, ArrowUpRight, MessageCircle} from 'lucide-react';
import {
  buildWhatsAppUrl,
  DEFAULT_WHATSAPP_MESSAGE,
  MATERIAL_STANDARDS,
  PageId,
  SERVICE_PILLARS,
  STUDIO_INFO,
} from '../data/portfolio';
import {ResilientImage} from '../components/ResilientImage';

interface ServicesPageProps {
  onNavigate: (page: PageId) => void;
}

export function ServicesPage({onNavigate}: ServicesPageProps) {
  const primaryWhatsAppHref = buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE);

  return (
    <div>
      {/* 1. Full-Bleed Page 2 Hero Featuring the User's Attached Reference Photo */}
      <section className="relative min-h-[72vh] flex flex-col justify-end bg-[#0E1722] text-[#F6F3EE] overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={STUDIO_INFO.servicesBackdropFallback}
            webpSrc={STUDIO_INFO.servicesBackdrop}
            alt="Double-height luxury residential interior backdrop showcasing walnut paneling, midnight navy seating, and warm burnished copper tones"
            title="Execution & Turnkey Contracting"
            loading="eager"
            fetchPriority="high"
            darkSurface
            className="w-full h-full"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0E1722]/96 via-[#0E1722]/64 to-[#0E1722]/45"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0E1722]/85 via-[#0E1722]/42 to-[#0E1722]/25"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pt-24 pb-14 sm:pb-18">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#E2A26C]">
              Execution & Turnkey Contracting · Page 02
            </p>
            <h1 className="font-editorial text-5xl sm:text-6xl lg:text-[4.3rem] font-medium leading-[1.03] tracking-tight text-[#F6F3EE] mt-3 text-balance">
              Complete Interior, Civil & <span className="italic font-normal text-[#E2A26C]">Renovation</span> Execution
            </h1>
            <p className="mt-5 text-[15px] sm:text-lg leading-relaxed text-[#E7E2D9] max-w-2xl">
              Built for homeowners who want serious site craftsmanship without agency
              overhead. Every trade—electrical, plumbing, carpentry, tiling, painting,
              texture paints, wallpaper, furniture, and civil construction—delivered under
              one accountable roof.
            </p>

            {/* Quick Section Jump Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {SERVICE_PILLARS.map((service) => (
                <a
                  key={service.id}
                  href={`#${service.id}`}
                  className="px-4 py-2.5 text-xs font-medium bg-[#0E1722]/75 text-[#F6F3EE] border border-[#F6F3EE]/30 rounded-lg hover:bg-[#E2A26C] hover:text-[#0E1722] hover:border-[#E2A26C] transition-colors backdrop-blur-sm whitespace-nowrap shrink-0"
                >
                  {service.index}. {service.title}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Deep Trade-by-Trade Editorial Breakdowns */}
      <div className="divide-y divide-[#DCD4C7]">
        {SERVICE_PILLARS.map((service, idx) => {
          const reverseLayout = idx % 2 === 1;
          return (
            <section
              key={service.id}
              id={service.id}
              className={`scroll-mt-20 ${idx > 0 ? 'cv-auto ' : ''}${
                idx === 1 ? 'bg-[#ECE6DC]' : 'bg-[#F6F3EE]'
              }`}
            >
              <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                  {/* Text & Detailed Trade Matrix */}
                  <div
                    className={`lg:col-span-6 space-y-6 ${
                      reverseLayout ? 'lg:order-2' : ''
                    }`}
                  >
                    <div>
                      <p className="text-xs font-semibold tracking-wide text-[#A94F26] tabular-nums">
                        Division {service.index} · {service.tag}
                      </p>
                      <h2 className="font-editorial text-4xl sm:text-5xl font-medium tracking-tight text-[#0E1722] mt-2 leading-[1.06] text-balance">
                        {service.title}
                      </h2>
                      <p className="mt-3 text-base font-medium text-[#1C2C3F]">
                        {service.tagline}
                      </p>
                      <p className="mt-3 text-[15px] leading-relaxed text-[#4B5663]">
                        {service.description}
                      </p>
                    </div>

                    <div className="pt-6 border-t border-[#D3CABB] grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {service.trades.map((trade) => (
                        <div key={trade.heading}>
                          <h3 className="text-sm font-semibold text-[#0E1722]">
                            {trade.heading}
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#4B5663]">
                            {trade.detail}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="pt-5 flex flex-wrap items-center gap-4">
                      <a
                        href={buildWhatsAppUrl(service.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium bg-[#0E1722] text-[#F6F3EE] rounded-lg hover:bg-[#1C2C3F] transition-colors whitespace-nowrap shrink-0"
                      >
                        <MessageCircle className="w-4 h-4 text-[#E2A26C]" />
                        <span>{service.whatsappLabel}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                      <button
                        type="button"
                        onClick={() => onNavigate('projects')}
                        className="text-sm font-medium text-[#4B5663] hover:text-[#0E1722] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                      >
                        See Related Photos
                      </button>
                    </div>
                  </div>

                  {/* Paired Editorial Imagery */}
                  <div
                    className={`lg:col-span-6 space-y-5 ${
                      reverseLayout ? 'lg:order-1' : ''
                    }`}
                  >
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#DCD4C7] shadow-sm">
                      <ResilientImage
                        src={service.image}
                        alt={`${service.title} finished project by Xpress Interiors`}
                        title={service.title}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        className="w-full h-full"
                      />
                    </div>
                    {service.secondaryImage && (
                      <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-[#DCD4C7]">
                        <ResilientImage
                          src={service.secondaryImage}
                          alt={`${service.title} secondary view showing material quality`}
                          title={service.title}
                          loading={idx === 0 ? 'eager' : 'lazy'}
                          className="w-full h-full"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* 3. Design Flexibility Note (Not a Design-Fee Agency) */}
      <section className="cv-auto bg-[#1C1613] text-[#F6F3EE] border-y border-[#342821]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#342821]">
                <ResilientImage
                  src={STUDIO_INFO.servicesMoodBoardImage}
                  alt="Walnut mood-board wall displaying pinned interior reference photographs, veneer swatches, navy velvet, terracotta tile and brass pull"
                  title="Working From Your Reference Photos"
                  loading="lazy"
                  darkSurface
                  className="w-full h-full"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold tracking-wide text-[#E2A26C]">
                Flexible Collaboration
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-medium tracking-tight text-[#F6F3EE] leading-[1.06] text-balance">
                Not purely a design studio—your ideas lead the build.
              </h2>
              <p className="text-[15px] leading-relaxed text-[#D8CEC2]">
                We don&apos;t force clients into expensive design packages when they already
                know the look they want. Send us saved references or photos of spaces you
                love on WhatsApp and our carpenters, painters, and site supervisors
                translate them faithfully into real measurements.
              </p>
              <p className="text-[15px] leading-relaxed text-[#D8CEC2]">
                When a project requires formal CAD layouts, structural elevations, or 3D
                styling concepts, we coordinate seamlessly with specialized freelance
                designers so your execution stays sharp, transparent, and cost-effective.
              </p>

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <a
                  href={buildWhatsAppUrl(
                    'Hi Xpress Interiors, I have references I would like the studio to execute. Can I share them here?'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#E2A26C] text-[#0E1722] rounded-lg hover:bg-[#EEB687] transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send Reference Photos on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Material & Build Standards Matrix */}
      <section className="cv-auto bg-[#0E1722] text-[#F6F3EE]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-22">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#E2A26C]">
                Specification Discipline
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-medium tracking-tight text-[#F6F3EE] mt-2 text-balance">
                Materials & Standards Built to Endure
              </h2>
            </div>
            <p className="text-sm text-[#B9C5D1] max-w-md">
              Every quotation clearly itemizes material grades so there are zero hidden
              substitutions once site work starts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {MATERIAL_STANDARDS.map((item) => (
              <div key={item.category} className="pt-5 border-t border-[#283646]">
                <p className="text-xs font-medium text-[#E2A26C]">
                  {item.category}
                </p>
                <h3 className="mt-2 text-base sm:text-lg font-medium text-[#F6F3EE]">
                  {item.specification}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B9C5D1]">
                  {item.note}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 pt-10 border-t border-[#283646] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <p className="font-editorial text-2xl sm:text-3xl text-[#F6F3EE]">
              Need an estimate for your home or plot in Bengaluru?
            </p>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <a
                href={primaryWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#E2A26C] text-[#0E1722] rounded-lg hover:bg-[#EEB687] transition-colors whitespace-nowrap shrink-0 tabular-nums"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp {STUDIO_INFO.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F6F3EE] hover:text-[#E2A26C] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Open Inquiry Composer</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
