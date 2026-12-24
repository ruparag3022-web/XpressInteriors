import {useEffect} from 'react';
import {ChevronLeft, ChevronRight, MessageCircle, X} from 'lucide-react';
import {buildWhatsAppUrl, ResidentialProject} from '../data/portfolio';
import {ResilientImage} from './ResilientImage';

interface ProjectLightboxProps {
  projects: ResidentialProject[];
  currentIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
  onInquire: (project: ResidentialProject) => void;
}

export function ProjectLightbox({
  projects,
  currentIndex,
  onClose,
  onChangeIndex,
  onInquire,
}: ProjectLightboxProps) {
  const project = currentIndex !== null ? projects[currentIndex] : null;
  const total = projects.length;

  useEffect(() => {
    if (currentIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && total > 1) {
        onChangeIndex((currentIndex + 1) % total);
      } else if (event.key === 'ArrowLeft' && total > 1) {
        onChangeIndex((currentIndex - 1 + total) % total);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [currentIndex, total, onClose, onChangeIndex]);

  if (!project || currentIndex === null) return null;

  const handlePrev = () => onChangeIndex((currentIndex - 1 + total) % total);
  const handleNext = () => onChangeIndex((currentIndex + 1) % total);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1722]/88 backdrop-blur-md p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-project-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl max-h-[92vh] overflow-y-auto bg-[#F6F3EE] text-[#0E1722] rounded-2xl shadow-2xl border border-[#DCD4C7]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Close & Counter */}
        <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
          <span className="px-3 py-1.5 text-xs font-medium bg-[#0E1722]/85 text-[#F6F3EE] rounded-full tabular-nums backdrop-blur-sm">
            {String(currentIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            className="w-10 h-10 flex items-center justify-center rounded-full bg-[#F6F3EE]/95 text-[#0E1722] border border-[#DCD4C7] hover:bg-[#0E1722] hover:text-[#F6F3EE] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E1722]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="relative lg:col-span-7 bg-[#0E1722]">
            <ResilientImage
              src={project.image}
              alt={`${project.title} in ${project.locality}, Bengaluru — Xpress Interiors`}
              title={project.title}
              loading="eager"
              fetchPriority="high"
              darkSurface
              className="w-full h-72 sm:h-[420px] lg:h-full min-h-[340px]"
            />

            {total > 1 && (
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between pointer-events-none">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous project"
                  className="pointer-events-auto w-10 h-10 flex items-center justify-center rounded-full bg-[#0E1722]/80 text-[#F6F3EE] border border-[#F6F3EE]/20 hover:bg-[#E2A26C] hover:text-[#0E1722] transition-colors backdrop-blur-sm"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next project"
                  className="pointer-events-auto w-10 h-10 flex items-center justify-center rounded-full bg-[#0E1722]/80 text-[#F6F3EE] border border-[#F6F3EE]/20 hover:bg-[#E2A26C] hover:text-[#0E1722] transition-colors backdrop-blur-sm"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#4B5663] tabular-nums pr-24">
                <span className="font-medium text-[#A94F26]">
                  {project.categoryLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span>{project.locality}</span>
                <span aria-hidden="true">·</span>
                <span>{project.areaSqFt}</span>
                <span aria-hidden="true">·</span>
                <span>{project.duration}</span>
              </div>

              <h3
                id="lightbox-project-title"
                className="font-editorial text-3xl sm:text-4xl font-medium tracking-tight text-[#0E1722] mt-2.5 text-balance"
              >
                {project.title}
              </h3>

              <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#4B5663]">
                {project.executionDetails}
              </p>

              <div className="mt-6 pt-5 border-t border-[#DCD4C7]">
                <h4 className="text-xs font-semibold text-[#0E1722] mb-2.5">
                  Executed Scope
                </h4>
                <ul className="space-y-2 text-sm text-[#4B5663]">
                  {project.scopeItems.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="text-[#A94F26] select-none" aria-hidden="true">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 pt-5 border-t border-[#DCD4C7]">
                <h4 className="text-xs font-semibold text-[#0E1722] mb-1.5">
                  Materials & Finishes
                </h4>
                <p className="text-sm text-[#4B5663]">
                  {project.materials.join(' · ')}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#DCD4C7] flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={buildWhatsAppUrl(
                  `Hi Xpress Interiors, I saw "${project.title}" (${project.locality}) on your website and would like to discuss similar turnkey execution.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium bg-[#0E1722] text-[#F6F3EE] rounded-lg hover:bg-[#1C2C3F] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E1722]"
              >
                <MessageCircle className="w-4 h-4 text-[#E2A26C]" />
                <span>WhatsApp the Studio</span>
              </a>
              <button
                type="button"
                onClick={() => onInquire(project)}
                className="px-4 py-3 text-xs font-medium text-[#4B5663] hover:text-[#0E1722] border border-[#DCD4C7] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Add Notes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
