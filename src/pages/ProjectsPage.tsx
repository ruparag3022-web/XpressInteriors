import {useState} from 'react';
import {ArrowUpRight, MessageCircle} from 'lucide-react';
import {
  buildWhatsAppUrl,
  DEFAULT_WHATSAPP_MESSAGE,
  PageId,
  ProjectCategory,
  RESIDENTIAL_PROJECTS,
  ResidentialProject,
  STUDIO_INFO,
} from '../data/portfolio';
import {ResilientImage} from '../components/ResilientImage';

interface ProjectsPageProps {
  onNavigate: (page: PageId) => void;
  onOpenProject: (project: ResidentialProject, list: ResidentialProject[]) => void;
}

const FILTER_TABS: {id: ProjectCategory; label: string}[] = [
  {id: 'all', label: 'All Work'},
  {id: 'interiors', label: 'Turnkey Interiors'},
  {id: 'civil', label: 'Civil Build'},
  {id: 'renovations', label: 'Renovations'},
  {id: 'craft', label: 'Craft & Details'},
];

const CRAFT_STAGES = [
  {
    step: 'Stage 01',
    title: 'Dismantling, Civil Prep & Waterproofing',
    detail:
      'Safe strip-outs, wall corrections, floor leveling, electrical conduit chasing, concealed plumbing lines, and double-layer wet-area waterproofing.',
    image: STUDIO_INFO.craftStagePrepImage,
  },
  {
    step: 'Stage 02',
    title: 'Carpentry, Ceiling Framing & Tiling',
    detail:
      'Site-measured wardrobes, modular kitchens, walnut paneling, laser-aligned gypsum false ceilings, and large-format porcelain or herringbone tile laying.',
    image: STUDIO_INFO.craftStageJoineryImage,
  },
  {
    step: 'Stage 03',
    title: 'Textures, Lighting & Turnkey Handover',
    detail:
      'Multi-coat wall putty, mineral lime-wash textures, wallpaper, copper/brass sanitary and lighting fixtures, hardware calibration, and deep cleaning.',
    image: STUDIO_INFO.craftStageHandoverImage,
  },
];

export function ProjectsPage({onNavigate, onOpenProject}: ProjectsPageProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const primaryWhatsAppHref = buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE);

  const visibleProjects =
    activeCategory === 'all'
      ? RESIDENTIAL_PROJECTS
      : RESIDENTIAL_PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <div>
      {/* 1. Moody Editorial Portfolio Banner */}
      <section className="relative bg-[#0E1722] text-[#F6F3EE] overflow-hidden border-b border-[#243242]">
        <div className="absolute inset-0">
          <ResilientImage
            src={STUDIO_INFO.projectsHeroImage}
            alt="Cinematic walnut-slatted penthouse gallery hallway opening onto a blue-hour city skyline"
            title="Selected Executed Work"
            loading="eager"
            fetchPriority="high"
            darkSurface
            className="w-full h-full opacity-60"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0E1722] via-[#0E1722]/70 to-[#0E1722]/55"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-24 pb-14 sm:pb-16">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#E2A26C]">
              Portfolio Archive · Page 03
            </p>
            <h1 className="font-editorial text-5xl sm:text-6xl font-medium tracking-tight text-[#F6F3EE] mt-3 leading-[1.04] text-balance">
              12 Executed <span className="italic font-normal text-[#E2A26C]">Residences</span> & Craft Studies
            </h1>
            <p className="mt-4 text-[15px] sm:text-lg leading-relaxed text-[#E2DDD4] max-w-2xl">
              Explore finished living rooms, dark marble kitchens, complete bathroom &
              tiling renovations, full apartment revamps, and newly built independent
              homes across Bengaluru.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Interactive Filter Toolbar & 12-Project Asymmetric Gallery */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-12 sm:py-18">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-[#DCD4C7]">
          <div
            className="inline-flex flex-wrap items-center gap-1.5 p-1 bg-[#ECE6DC] border border-[#DCD4C7] rounded-lg self-start"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#0E1722] text-[#F6F3EE]'
                      : 'text-[#4B5663] hover:text-[#0E1722]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-[#4B5663] tabular-nums">
            Showing {visibleProjects.length} of {RESIDENTIAL_PROJECTS.length} projects · Click any photo to inspect full scope
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
          {visibleProjects.map((project, index) => {
            const isHeroSpan = activeCategory === 'all' && index === 0;
            return (
              <article
                key={project.id}
                className={`group ${isHeroSpan ? 'md:col-span-2 lg:col-span-2' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => onOpenProject(project, visibleProjects)}
                  className="w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E1722] rounded-2xl"
                >
                  <div
                    className={`w-full overflow-hidden rounded-2xl border border-[#DCD4C7] bg-[#E6DFD3] ${
                      isHeroSpan
                        ? 'aspect-[16/9] lg:aspect-[2/1]'
                        : 'aspect-[4/3]'
                    }`}
                  >
                    <ResilientImage
                      src={project.image}
                      alt={`${project.title} in ${project.locality}, Bengaluru — Xpress Interiors`}
                      title={project.title}
                      loading={index < 6 ? 'eager' : 'lazy'}
                      fetchPriority={index < 2 ? 'high' : 'auto'}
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
                        <span className="mx-1.5" aria-hidden="true">
                          ·
                        </span>
                        <span>{project.duration}</span>
                      </p>
                      <h2 className="font-editorial text-2xl font-medium text-[#0E1722] mt-1 group-hover:text-[#A94F26] transition-colors">
                        {project.title}
                      </h2>
                      <p className="mt-1 text-xs text-[#4B5663]">
                        {project.materials.join(' · ')}
                      </p>
                    </div>
                    <span className="text-xs font-medium text-[#0E1722] inline-flex items-center gap-1 whitespace-nowrap shrink-0 opacity-75 group-hover:opacity-100">
                      <span>Inspect</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. Three-Stage Site Execution Craft Strip */}
      <section className="cv-auto bg-[#ECE6DC] border-y border-[#DCD4C7]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-22">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-wide text-[#A94F26]">
              From Shell to Finish
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-medium tracking-tight text-[#0E1722] mt-2 text-balance">
              Quality Happens Beneath the Surface
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {CRAFT_STAGES.map((stage) => (
              <div key={stage.step} className="space-y-4">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#DCD4C7]">
                  <ResilientImage
                    src={stage.image}
                    alt={stage.title}
                    title={stage.title}
                    loading="lazy"
                    className="w-full h-full"
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#A94F26] tabular-nums">
                    {stage.step}
                  </p>
                  <h3 className="text-lg font-medium text-[#0E1722] mt-1">
                    {stage.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4B5663]">
                    {stage.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Dark Navy WhatsApp Conversion Band */}
      <section className="bg-[#0E1722] text-[#F6F3EE]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-18 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-editorial text-3xl sm:text-4xl font-medium tracking-tight text-[#F6F3EE]">
              See a Finish You Like?
            </h2>
            <p className="mt-2 text-sm sm:text-[15px] text-[#C4CFD9]">
              Send a screenshot of any project—or your own saved references—on WhatsApp
              for a site inspection and itemized estimate.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <a
              href={primaryWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#E2A26C] text-[#0E1722] rounded-lg hover:bg-[#EEB687] transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp the Studio</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-5 py-3 text-sm font-medium text-[#F6F3EE] border border-[#F6F3EE]/30 rounded-lg hover:bg-[#F6F3EE]/10 transition-colors whitespace-nowrap shrink-0"
            >
              Prepare Message
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
