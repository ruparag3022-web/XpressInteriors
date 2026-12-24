import {useEffect, useState} from 'react';
import {Menu, MessageCircle, Phone, X} from 'lucide-react';
import {
  buildWhatsAppUrl,
  DEFAULT_WHATSAPP_MESSAGE,
  PageId,
  RESIDENTIAL_PROJECTS,
  ResidentialProject,
  STUDIO_INFO,
} from './data/portfolio';
import {HomePage} from './pages/HomePage';
import {ServicesPage} from './pages/ServicesPage';
import {ProjectsPage} from './pages/ProjectsPage';
import {ContactPage} from './pages/ContactPage';
import {ProjectLightbox} from './components/ProjectLightbox';
import {InquiryPreset} from './components/InquiryForm';

const NAV_PAGES: {id: PageId; label: string}[] = [
  {id: 'home', label: 'Home'},
  {id: 'services', label: 'Services'},
  {id: 'projects', label: 'Projects'},
  {id: 'contact', label: 'Contact'},
];

const PAGE_TITLES: Record<PageId, string> = {
  home: 'Xpress Interiors – Turnkey Interiors & Civil Work, Bengaluru',
  services: 'Services – Complete Interiors, Civil Construction & Renovations | Xpress Interiors',
  projects: 'Projects – 12 Executed Residences & Craft Archive | Xpress Interiors',
  contact: 'Contact & Studio – WhatsApp Xpress Interiors Bengaluru',
};

function parseHashToPage(hash: string): PageId {
  const cleaned = hash.replace(/^#/, '').toLowerCase();
  if (cleaned === 'services' || cleaned === 'complete-interiors' || cleaned === 'civil-construction' || cleaned === 'renovation-projects') {
    return 'services';
  }
  if (cleaned === 'projects' || cleaned === 'work') {
    return 'projects';
  }
  if (cleaned === 'contact' || cleaned === 'studio') {
    return 'contact';
  }
  return 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() =>
    typeof window !== 'undefined' ? parseHashToPage(window.location.hash) : 'home'
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [inquiryPreset, setInquiryPreset] = useState<InquiryPreset | null>(null);
  const [lightboxState, setLightboxState] = useState<{
    list: ResidentialProject[];
    index: number;
  } | null>(null);

  const primaryWhatsAppHref = buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE);

  useEffect(() => {
    document.title = PAGE_TITLES[activePage];
  }, [activePage]);

  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(parseHashToPage(window.location.hash));
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Warm browser cache in priority tiers for instant Page 2 (Services) and Page 3 (Projects) transitions
  useEffect(() => {
    const toWebp = (src: string) => src.replace(/\.jpe?g$/i, '.webp');

    const tier1 = [
      STUDIO_INFO.servicesBackdrop,
      toWebp(STUDIO_INFO.projectsHeroImage),
      toWebp(STUDIO_INFO.contactHeroImage),
      ...RESIDENTIAL_PROJECTS.slice(0, 6).map((p) => toWebp(p.image)),
    ];

    const tier2 = [
      toWebp(STUDIO_INFO.studioTableImage),
      toWebp(STUDIO_INFO.homeProcessImage),
      toWebp(STUDIO_INFO.servicesMoodBoardImage),
      toWebp(STUDIO_INFO.contactMeetingImage),
      toWebp(STUDIO_INFO.craftStagePrepImage),
      toWebp(STUDIO_INFO.craftStageJoineryImage),
      toWebp(STUDIO_INFO.craftStageHandoverImage),
      ...RESIDENTIAL_PROJECTS.slice(6).map((p) => toWebp(p.image)),
    ];

    const warmUrls = (urls: string[]) => {
      urls.forEach((href) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = href;
      });
    };

    const t1 = window.setTimeout(() => warmUrls(tier1), 150);
    const t2 = window.setTimeout(() => warmUrls(tier2), 650);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  const navigateTo = (page: PageId, anchorId?: string) => {
    setActivePage(page);
    setMobileMenuOpen(false);

    if (typeof window !== 'undefined') {
      const nextHash = anchorId ? `#${anchorId}` : `#${page}`;
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }

      if (anchorId) {
        window.setTimeout(() => {
          const el = document.getElementById(anchorId);
          if (el) {
            el.scrollIntoView({behavior: 'auto'});
          } else {
            window.scrollTo(0, 0);
          }
        }, 40);
      } else {
        window.scrollTo(0, 0);
      }
    }
  };

  const handleOpenProject = (project: ResidentialProject, list: ResidentialProject[]) => {
    const index = Math.max(
      0,
      list.findIndex((item) => item.id === project.id)
    );
    setLightboxState({list, index});
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F3EE] text-[#0E1722]">
      {/* Persistent Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 bg-[#0E1722] text-[#F6F3EE] border-b border-[#243242]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Official Logo + Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E2A26C] rounded-lg"
          >
            <picture>
              <source srcSet={STUDIO_INFO.logo} type="image/webp" />
              <img
                src={STUDIO_INFO.logoFallback}
                alt="Xpress Interiors logo"
                width={40}
                height={40}
                loading="eager"
                decoding="sync"
                className="w-10 h-10 rounded-lg object-cover border border-[#344659] bg-[#0E1722]"
              />
            </picture>
            <span className="font-editorial text-2xl font-medium tracking-tight text-[#F6F3EE]">
              Xpress Interiors
            </span>
          </button>

          {/* Zone 2: Exactly 4 single-line page navigation links */}
          <nav
            aria-label="Primary pages"
            className="hidden md:flex items-center gap-8 text-sm"
          >
            {NAV_PAGES.map((page) => {
              const isActive = activePage === page.id;
              return (
                <button
                  key={page.id}
                  type="button"
                  onClick={() => navigateTo(page.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#E2A26C] font-medium'
                      : 'text-[#C4CFD9] hover:text-[#F6F3EE]'
                  }`}
                >
                  <span>{page.label}</span>
                  {isActive && (
                    <span
                      className="absolute inset-x-0 -bottom-0.5 h-px bg-[#E2A26C]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action (WhatsApp-first) */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={primaryWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#E2A26C] text-[#0E1722] rounded-lg hover:bg-[#EEB687] transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp {STUDIO_INFO.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#344659] text-[#F6F3EE]"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#243242] bg-[#0E1722] px-5 py-4 space-y-3">
            <div className="flex flex-col gap-1 text-sm">
              {NAV_PAGES.map((page) => {
                const isActive = activePage === page.id;
                return (
                  <button
                    key={page.id}
                    type="button"
                    onClick={() => navigateTo(page.id)}
                    className={`py-2 text-left ${
                      isActive ? 'text-[#E2A26C] font-medium' : 'text-[#F6F3EE]'
                    }`}
                  >
                    {page.label}
                  </button>
                );
              })}
            </div>
            <a
              href={primaryWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 text-sm font-semibold bg-[#E2A26C] text-[#0E1722] rounded-lg tabular-nums"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp {STUDIO_INFO.phoneDisplay}</span>
            </a>
          </div>
        )}
      </header>

      {/* Active Page Content */}
      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage onNavigate={navigateTo} onOpenProject={handleOpenProject} />
        )}
        {activePage === 'services' && <ServicesPage onNavigate={navigateTo} />}
        {activePage === 'projects' && (
          <ProjectsPage onNavigate={navigateTo} onOpenProject={handleOpenProject} />
        )}
        {activePage === 'contact' && <ContactPage preset={inquiryPreset} />}
      </main>

      {/* Rich Multi-Column Architectural Footer */}
      <footer className="bg-[#0E1722] text-[#B9C5D1] border-t border-[#243242]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 text-sm">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <picture>
                <source srcSet={STUDIO_INFO.logo} type="image/webp" />
                <img
                  src={STUDIO_INFO.logoFallback}
                  alt="Xpress Interiors"
                  width={48}
                  height={48}
                  loading="lazy"
                  decoding="async"
                  className="w-12 h-12 rounded-lg object-cover border border-[#344659]"
                />
              </picture>
              <div>
                <p className="font-editorial text-2xl font-medium text-[#F6F3EE] leading-none">
                  Xpress Interiors
                </p>
                <p className="text-xs text-[#E2A26C] mt-1">
                  Turnkey Interiors, Civil Construction & Renovations
                </p>
              </div>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-[#A8B6C5] max-w-sm">
              Kengeri, Bengaluru (Est. {STUDIO_INFO.established}). Complete residential
              interior execution, new house civil builds, and full apartment renovations
              delivered under one accountable team.
            </p>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <p className="text-xs font-semibold text-[#F6F3EE]">Pages</p>
            <ul className="space-y-2 text-xs sm:text-sm">
              {NAV_PAGES.map((page) => (
                <li key={page.id}>
                  <button
                    type="button"
                    onClick={() => navigateTo(page.id)}
                    className="hover:text-[#E2A26C] transition-colors"
                  >
                    {page.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <p className="text-xs font-semibold text-[#F6F3EE]">Execution</p>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('services', 'complete-interiors')}
                  className="hover:text-[#E2A26C] transition-colors text-left"
                >
                  Complete Interiors
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('services', 'civil-construction')}
                  className="hover:text-[#E2A26C] transition-colors text-left"
                >
                  Civil Construction
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('services', 'renovation-projects')}
                  className="hover:text-[#E2A26C] transition-colors text-left"
                >
                  Renovations & Tiling
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <p className="text-xs font-semibold text-[#F6F3EE]">Studio Contact</p>
            <p className="text-xs leading-relaxed">
              {STUDIO_INFO.addressLine1}
              <br />
              {STUDIO_INFO.addressLine2}
            </p>
            <div className="pt-1 space-y-2">
              <a
                href={primaryWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium text-[#E2A26C] hover:text-[#F6F3EE] transition-colors tabular-nums"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp {STUDIO_INFO.phoneDisplay}</span>
              </a>
              <br />
              <a
                href={STUDIO_INFO.phoneHref}
                className="inline-flex items-center gap-2 text-xs text-[#C4CFD9] hover:text-[#F6F3EE] transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call {STUDIO_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-[#1D2A3A]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#8C9CAD]">
            <p>© {new Date().getFullYear()} Xpress Interiors, Bengaluru. All rights reserved.</p>
            <p>{STUDIO_INFO.hours}</p>
          </div>
        </div>
      </footer>

      <ProjectLightbox
        projects={lightboxState?.list ?? []}
        currentIndex={lightboxState?.index ?? null}
        onClose={() => setLightboxState(null)}
        onChangeIndex={(index) =>
          setLightboxState((prev) => (prev ? {...prev, index} : null))
        }
        onInquire={(project) => {
          setLightboxState(null);
          const mappedScope =
            project.category === 'civil'
              ? 'Civil Construction (New House)'
              : project.category === 'renovations'
                ? 'Renovation (Old Apartment / Tiling / Bathroom)'
                : 'Complete Interior House Work';
          setInquiryPreset({
            scope: mappedScope,
            referenceProject: `${project.title} (${project.locality})`,
          });
          navigateTo('contact');
        }}
      />
    </div>
  );
}
