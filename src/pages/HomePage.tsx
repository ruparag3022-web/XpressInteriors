import {ArrowRight, ArrowUpRight, MessageCircle} from 'lucide-react';
import {
  buildWhatsAppUrl,
  CLIENT_NOTES,
  DEFAULT_WHATSAPP_MESSAGE,
  MARQUEE_ITEMS,
  PageId,
  RESIDENTIAL_PROJECTS,
  ResidentialProject,
  SERVICE_PILLARS,
  STUDIO_INFO,
  TURNKEY_PROCESS,
} from '../data/portfolio';
import {ResilientImage} from '../components/ResilientImage';

interface HomePageProps {
  onNavigate: (page: PageId, hash?: string) => void;
  onOpenProject: (project: ResidentialProject, list: ResidentialProject[]) => void;
}

export function HomePage({onNavigate, onOpenProject}: HomePageProps) {
  const primaryWhatsAppHref = buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE);
  // Pick 5 executed projects distinct from the Hero and the 3 Service card images above
  const signatureWorks = [
    RESIDENTIAL_PROJECTS[1],
    RESIDENTIAL_PROJECTS[4],
    RESIDENTIAL_PROJECTS[6],
    RESIDENTIAL_PROJECTS[7],
    RESIDENTIAL_PROJECTS[8],
  ];

  return (
    <div>
      {/* 1. Full-Bleed Cinematic Double-Height Hero */}
      <section className="relative min-h-[82vh] flex flex-col justify-end bg-[#0E1722] text-[#F6F3EE] overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={STUDIO_INFO.homeHeroImage}
            alt="Double-height luxury living room execution in Bengaluru featuring smoked walnut paneling and twilight skyline views"
            title="Double-Height Twilight Residence"
            loading="eager"
            fetchPriority="high"
            darkSurface
            className="w-full h-full"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0E1722]/94 via-[#0E1722]/48 to-[#0E1722]/32"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0E1722]/82 via-[#0E1722]/30 to-transparent"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pt-24 pb-12 sm:pb-16">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-[13px] font-medium tracking-wide text-[#E2A26C]">
              Bengaluru · Turnkey Interiors, Civil Construction & Renovations · Est. {STUDIO_INFO.established}
            </p>

            <h1 className="font-editorial text-5xl sm:text-6xl lg:text-[4.6rem] font-medium leading-[1.02] tracking-tight text-[#F6F3EE] mt-3.5 text-balance">
              Built on site. <span className="italic font-normal text-[#E2A26C]">Delivered turnkey.</span>
            </h1>

            <p className="mt-5 text-[15px] sm:text-lg leading-relaxed text-[#E3DED5] max-w-2xl">
              End-to-end execution across complete house interiors, new house civil builds,
              and full apartment renovations. We handle electrical, plumbing, carpentry,
              tiling, painting, texture paints, wallpaper, and furniture under one accountable team.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-5">
              <a
                href={primaryWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#E2A26C] text-[#0E1722] rounded-lg hover:bg-[#EEB687] transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Message the Studio on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-[#F6F3EE] border border-[#F6F3EE]/35 rounded-lg hover:bg-[#F6F3EE]/10 transition-colors whitespace-nowrap shrink-0 backdrop-blur-xs"
              >
                <span>Explore 12 Executed Works</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 4-Column Architectural Fact Strip */}
          <div className="mt-12 pt-6 border-t border-[#F6F3EE]/18 grid grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
            <div>
              <p className="text-xs text-[#C7BFAF]">Established</p>
              <p className="mt-1 font-medium text-[#F6F3EE] tabular-nums">
                2015 · Kengeri, Bengaluru
              </p>
            </div>
            <div>
              <p className="text-xs text-[#C7BFAF]">Delivery Model</p>
              <p className="mt-1 font-medium text-[#F6F3EE]">
                Single-Team Turnkey Execution
              </p>
            </div>
            <div>
              <p className="text-xs text-[#C7BFAF]">WhatsApp Direct</p>
              <a
                href={primaryWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1.5 font-medium text-[#E2A26C] hover:text-[#F6F3EE] transition-colors tabular-nums"
              >
                <span>{STUDIO_INFO.phoneDisplay}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
            <div>
              <p className="text-xs text-[#C7BFAF]">Working Hours</p>
              <p className="mt-1 font-medium text-[#F6F3EE] tabular-nums">
                Daily · 9:00 AM – 9:00 PM
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Subtle Editorial Craft Marquee Divider */}
      <div
        className="overflow-hidden bg-[#1C1613] text-[#E2A26C] border-y border-[#342821] py-3.5 select-none"
        aria-hidden="true"
      >
        <div className="animate-marquee items-center gap-8 font-editorial text-lg italic tracking-wide">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span className="text-[#8B6042]">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* 3. Editorial Positioning Split: Hardcore Execution Over Design Fees */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-wide text-[#A94F26]">
              Our Philosophy
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-medium tracking-tight text-[#0E1722] mt-2.5 leading-[1.06] text-balance">
              Serious about execution, <span className="italic font-normal">honest</span> about design.
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-[#4B5663]">
              Xpress Interiors is not purely a design agency centered on retainer fees. We
              are builders, carpenters, civil supervisors, and finishing specialists who
              turn raw walls and empty plots into finished residences.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-[#4B5663]">
              Already have saved references or architect drawings? Send them on WhatsApp
              and our crew executes them on site. Whenever a project genuinely needs
              custom layouts or 3D styling, we coordinate with trusted freelance
              designers right alongside our execution team.
            </p>

            <div className="mt-8 pt-6 border-t border-[#DCD4C7] flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0E1722] hover:text-[#A94F26] transition-colors whitespace-nowrap shrink-0"
              >
                <span>See Full Capabilities</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="text-sm font-medium text-[#4B5663] hover:text-[#0E1722] underline decoration-[#DCD4C7] hover:decoration-[#A94F26] underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                About the Studio
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="h-full min-h-[320px] sm:min-h-[440px] rounded-2xl overflow-hidden border border-[#DCD4C7] shadow-[0_24px_48px_-28px_rgba(14,23,34,0.3)]">
              <ResilientImage
                src={STUDIO_INFO.studioTableImage}
                alt="Architectural material table with walnut veneer, travertine, Nero Marquina marble, navy velvet, copper handles and floor plan"
                title="Material Curation & Execution Planning"
                loading="lazy"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Rich Midnight Navy Band: 3 Core Service Pillars */}
      <section className="bg-[#0E1722] text-[#F6F3EE] border-y border-[#243242]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#E2A26C]">
                What We Execute
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-medium tracking-tight text-[#F6F3EE] mt-2 text-balance">
                Three Core Divisions, One Accountable Crew
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#E2A26C] hover:text-[#F6F3EE] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <span>View Detailed Services Page</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
            {SERVICE_PILLARS.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col justify-between bg-[#142130] border border-[#243242] rounded-2xl overflow-hidden"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden bg-[#0E1722]">
                    <ResilientImage
                      src={service.image}
                      alt={`${service.title} by Xpress Interiors Bengaluru`}
                      title={service.title}
                      loading="eager"
                      darkSurface
                      className="w-full h-full transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between text-xs text-[#A8B6C5]">
                      <span className="font-semibold text-[#E2A26C] tabular-nums">
                        {service.index}
                      </span>
                      <span>{service.tag}</span>
                    </div>

                    <h3 className="font-editorial text-2xl sm:text-[1.75rem] font-medium text-[#F6F3EE] mt-2 leading-snug">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#C4CFD9]">
                      {service.description}
                    </p>

                    <ul className="mt-5 pt-4 border-t border-[#243242] space-y-1.5 text-sm text-[#ECE6DC]">
                      {service.items.slice(0, 4).map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="text-[#E2A26C]" aria-hidden="true">
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 border-t border-[#243242] flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('services', service.id)}
                    className="text-xs font-medium text-[#F6F3EE] hover:text-[#E2A26C] transition-colors whitespace-nowrap shrink-0"
                  >
                    Read Full Scope
                  </button>
                  <a
                    href={buildWhatsAppUrl(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E2A26C] hover:text-[#F6F3EE] transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Asymmetric Signature Works Bento Spread */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#A94F26]">
              Selected Portfolio
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-medium tracking-tight text-[#0E1722] mt-2 text-balance">
              Spaces Crafted Across Bengaluru
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#0E1722] text-[#F6F3EE] rounded-lg hover:bg-[#1C2C3F] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>Open Full Gallery (12 Projects)</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#E2A26C]" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {signatureWorks.map((project, idx) => {
            const layoutClass =
              idx === 0
                ? 'lg:col-span-7'
                : idx === 1
                  ? 'lg:col-span-5'
                  : 'lg:col-span-4';
            const aspectClass =
              idx === 0
                ? 'aspect-[16/10] lg:aspect-[16/10]'
                : idx === 1
                  ? 'aspect-[4/3] lg:aspect-[4/3.6]'
                  : 'aspect-[4/3]';

            return (
              <article key={project.id} className={`group ${layoutClass}`}>
                <button
                  type="button"
                  onClick={() => onOpenProject(project, signatureWorks)}
                  className="w-full h-full text-left flex flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E1722] rounded-2xl"
                >
                  <div
                    className={`w-full overflow-hidden rounded-2xl border border-[#DCD4C7] bg-[#E6DFD3] ${aspectClass}`}
                  >
                    <ResilientImage
                      src={project.image}
                      alt={`${project.title} in ${project.locality}, Bengaluru — Xpress Interiors`}
                      title={project.title}
                      loading="lazy"
                      className="w-full h-full transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-3.5 flex items-baseline justify-between gap-4">
                    <div>
                      <p className="text-xs text-[#4B5663] tabular-nums">
                        <span className="font-medium text-[#A94F26]">
                          {project.categoryLabel}
                        </span>
                        <span className="mx-1.5" aria-hidden="true">
                          ·
                        </span>
                        <span>{project.locality}</span>
                        <span className="mx-1.5" aria-hidden="true">
                          ·
                        </span>
                        <span>{project.areaSqFt}</span>
                      </p>
                      <h3 className="font-editorial text-2xl font-medium text-[#0E1722] mt-0.5 group-hover:text-[#A94F26] transition-colors">
                        {project.title}
                      </h3>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#4B5663] group-hover:text-[#A94F26] shrink-0 transition-colors" />
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* 6. 4-Step Turnkey Process & Craft Detail Split */}
      <section className="bg-[#ECE6DC] border-y border-[#DCD4C7]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between gap-8">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#A94F26]">
                  How We Deliver
                </p>
                <h2 className="font-editorial text-4xl sm:text-5xl font-medium tracking-tight text-[#0E1722] mt-2 text-balance">
                  Clear Steps From Site Visit to Keys
                </h2>
                <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#4B5663]">
                  Every project follows a disciplined sequence so civil prep, concealed
                  wiring, plumbing pressure checks, and precision finishes never clash.
                </p>
              </div>

              <div className="rounded-2xl overflow-hidden border border-[#DCD4C7] aspect-[4/3]">
                <ResilientImage
                  src={STUDIO_INFO.homeProcessImage}
                  alt="Turnkey execution planning desk with architectural floor plan blueprints, walnut sample, travertine tile and brass calipers"
                  title="Site Planning & Itemized Execution"
                  loading="lazy"
                  className="w-full h-full"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center divide-y divide-[#CFC6B8] border-y border-[#CFC6B8]">
              {TURNKEY_PROCESS.map((step) => (
                <div key={step.index} className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6">
                  <div className="sm:col-span-3 flex sm:flex-col justify-between gap-1">
                    <span className="font-editorial text-3xl font-medium text-[#A94F26] tabular-nums leading-none">
                      {step.index}
                    </span>
                    <span className="text-xs text-[#4B5663] tabular-nums">
                      {step.duration}
                    </span>
                  </div>
                  <div className="sm:col-span-9">
                    <h3 className="text-lg font-medium text-[#0E1722]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4B5663]">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Homeowner Perspectives + Bengaluru Footprint */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold tracking-wide text-[#A94F26]">
            Client Notes
          </p>
          <h2 className="font-editorial text-4xl sm:text-5xl font-medium tracking-tight text-[#0E1722] mt-2 text-balance">
            Built Around Trust & Practical Delivery
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CLIENT_NOTES.map((note) => (
            <blockquote
              key={note.author}
              className="pt-6 border-t border-[#DCD4C7] flex flex-col justify-between gap-6"
            >
              <p className="font-editorial text-xl sm:text-[1.4rem] italic leading-snug text-[#0E1722]">
                “{note.quote}”
              </p>
              <footer className="text-xs text-[#4B5663] space-y-0.5">
                <p className="font-semibold text-[#0E1722]">{note.author}</p>
                <p>{note.scope}</p>
              </footer>
            </blockquote>
          ))}
        </div>

        {/* Service Footprint Strip */}
        <div className="mt-14 pt-8 border-t border-[#DCD4C7] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <p className="text-xs font-semibold text-[#0E1722] shrink-0">
            Active Across Bengaluru
          </p>
          <p className="text-xs sm:text-sm text-[#4B5663] leading-relaxed lg:text-right">
            {STUDIO_INFO.serviceAreas.join(' · ')}
          </p>
        </div>
      </section>

      {/* 8. High-Impact Midnight Walnut CTA Band */}
      <section className="bg-[#1C1613] text-[#F6F3EE] border-t border-[#342821]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#E2A26C]">
              Ready for a Site Visit?
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-medium tracking-tight text-[#F6F3EE] mt-2 text-balance">
              Send Your Floor Plan or Reference Photos on WhatsApp
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#D8CEC2]">
              Whether it is a new house build, full apartment interiors, or a bathroom &
              tiling renovation—message the studio directly. We reply fastest on WhatsApp.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <a
              href={primaryWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#E2A26C] text-[#0E1722] rounded-lg hover:bg-[#EEB687] transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp {STUDIO_INFO.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium text-[#F6F3EE] border border-[#F6F3EE]/30 rounded-lg hover:bg-[#F6F3EE]/10 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Studio Details</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
