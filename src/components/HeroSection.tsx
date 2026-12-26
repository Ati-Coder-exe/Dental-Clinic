import { ArrowRight, CalendarDays, Clock, Phone } from 'lucide-react';
import { CLINIC_INFO, CLINIC_STATS, HERO_IMAGE } from '../data/clinicData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onBookClick: () => void;
  onExploreServices: () => void;
}

export function HeroSection({ onBookClick, onExploreServices }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="border-b border-[#D5E3F0] bg-[#F4F8FC] dark:border-[#1E3A5F] dark:bg-[#071324]"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-[#2B7CB3] dark:text-[#68B8EA]">
              Seattle, Washington
              <span className="mx-2 text-[#9BB7D0] dark:text-[#355A82]" aria-hidden="true">
                ·
              </span>
              Accepting New Patients
            </p>

            <h1 className="mt-4 max-w-xl text-balance font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[#0B1F3A] dark:text-[#F1F6FB]">
              Gentle precision dentistry built around your comfort.
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#475D75] dark:text-[#9CB3CC]">
              From routine preventive checkups and clear aligners to same-day ceramic crowns, every
              visit combines digital 3D imaging with unhurried, transparent care.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0B1F3A] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#16345C] dark:bg-[#68B8EA] dark:text-[#071324] dark:hover:bg-[#8ACAF1]"
              >
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                Book an Appointment
              </button>

              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex min-h-[44px] items-center gap-1.5 px-2 py-2 text-sm font-semibold text-[#0B1F3A] whitespace-nowrap shrink-0 transition-colors hover:text-[#2B7CB3] dark:text-[#CBE7FA] dark:hover:text-white"
              >
                Explore Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#D5E3F0] pt-5 text-xs text-[#475D75] dark:border-[#1E3A5F] dark:text-[#9CB3CC]">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#2B7CB3] dark:text-[#68B8EA]" aria-hidden="true" />
                Mon–Fri 8–6 · Sat 9–3
              </span>
              <a
                href={`tel:${CLINIC_INFO.phone.replace(/[^\d+]/g, '')}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#0B1F3A] dark:hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 text-[#2B7CB3] dark:text-[#68B8EA]" aria-hidden="true" />
                <span className="tabular-nums">{CLINIC_INFO.phone}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full overflow-hidden rounded-2xl border border-[#D5E3F0] bg-[#EAF3FB] dark:border-[#1E3A5F] dark:bg-[#0D1E36]">
              <SafeImage
                src={HERO_IMAGE.url}
                alt={HERO_IMAGE.alt}
                fallbackLabel="Harborview Dental Treatment Suite"
                className="aspect-[16/10] w-full object-cover lg:aspect-auto lg:h-full"
              />
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#D5E3F0] pt-8 sm:grid-cols-4 dark:border-[#1E3A5F]">
          {CLINIC_STATS.map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-2xl font-bold tracking-tight text-[#0B1F3A] tabular-nums dark:text-[#F1F6FB]">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-[#2B7CB3] dark:text-[#68B8EA]">
                {stat.label}
              </p>
              <p className="mt-0.5 text-xs text-[#475D75] dark:text-[#9CB3CC]">{stat.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
