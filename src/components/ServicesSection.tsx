import { useState } from 'react';
import { ArrowUpRight, Check, Clock } from 'lucide-react';
import {
  CLINIC_TECH_IMAGE,
  DENTAL_SERVICES,
  type DentalService,
  type ServiceCategory,
} from '../data/clinicData';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  onSelectServiceToBook: (serviceId: string) => void;
}

const CATEGORIES: Array<'All' | ServiceCategory> = [
  'All',
  'Preventive',
  'Cosmetic',
  'Restorative',
  'Orthodontics',
];

export function ServicesSection({ onSelectServiceToBook }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | ServiceCategory>('All');
  const [expandedId, setExpandedId] = useState<string>(DENTAL_SERVICES[0].id);

  const visibleServices =
    activeCategory === 'All'
      ? DENTAL_SERVICES
      : DENTAL_SERVICES.filter((item) => item.category === activeCategory);

  const handleToggle = (service: DentalService) => {
    setExpandedId((prev) => (prev === service.id ? '' : service.id));
  };

  return (
    <section
      id="services"
      className="border-b border-[#D5E3F0] bg-white py-16 lg:py-24 dark:border-[#1E3A5F] dark:bg-[#0A182D]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#2B7CB3] dark:text-[#68B8EA]">
              Clinical Services
            </p>
            <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl dark:text-[#F1F6FB]">
              Comprehensive care under one calm roof.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475D75] dark:text-[#9CB3CC]">
              Filter by treatment focus to compare typical appointment times, transparent starting
              fees, and what is included in each visit.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter dental services"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-[#EAF3FB] p-1 dark:bg-[#112B4F]"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'bg-white text-[#0B1F3A] shadow-sm dark:bg-[#68B8EA] dark:text-[#071324]'
                      : 'text-[#475D75] hover:text-[#0B1F3A] dark:text-[#B0C6DE] dark:hover:text-white'
                  }`}
                >
                  {category === 'All' ? 'All Care' : category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#D5E3F0] bg-[#EAF3FB] dark:border-[#1E3A5F] dark:bg-[#0D1E36]">
              <SafeImage
                src={CLINIC_TECH_IMAGE.url}
                alt={CLINIC_TECH_IMAGE.alt}
                fallbackLabel="Digital Dentistry & Shade Planning"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <div className="mt-6 flex-1 rounded-2xl border border-[#D5E3F0] bg-[#F4F8FC] p-6 dark:border-[#1E3A5F] dark:bg-[#0D1E36]">
              <h3 className="font-display text-lg font-semibold text-[#0B1F3A] dark:text-[#F1F6FB]">
                Digital Comfort Standard
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475D75] dark:text-[#9CB3CC]">
                Every exam room uses optical 3D scanning instead of putty trays, noise-dampening
                overhead acoustics, and warm-water biofilm polishing for sensitive gums.
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-[#0B1F3A] dark:text-[#DCE9F5]">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2B7CB3] dark:text-[#68B8EA]" aria-hidden="true" />
                  <span>Same-day imaging review on chairside displays</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2B7CB3] dark:text-[#68B8EA]" aria-hidden="true" />
                  <span>Written cost estimates provided before any procedure</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2B7CB3] dark:text-[#68B8EA]" aria-hidden="true" />
                  <span>Automated appointment reminders by email, SMS, or browser</span>
                </li>
              </ul>

              <button
                type="button"
                onClick={() => onSelectServiceToBook('preventive-exam')}
                className="mt-6 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-[#0B1F3A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#16345C] dark:bg-[#68B8EA] dark:text-[#071324] dark:hover:bg-[#8ACAF1]"
              >
                Book New Patient Exam
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="divide-y divide-[#D5E3F0] border-y border-[#D5E3F0] lg:col-span-7 dark:divide-[#1E3A5F] dark:border-[#1E3A5F]">
            {visibleServices.map((service) => {
              const isExpanded = expandedId === service.id;
              return (
                <div key={service.id} className="py-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <button
                      type="button"
                      onClick={() => handleToggle(service)}
                      aria-expanded={isExpanded}
                      className="flex-1 text-left"
                    >
                      <div className="flex items-center gap-2 text-xs text-[#475D75] dark:text-[#9CB3CC]">
                        <span className="font-mono font-medium text-[#2B7CB3] tabular-nums dark:text-[#68B8EA]">
                          {service.number}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{service.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          {service.durationMinutes} min
                        </span>
                      </div>
                      <h3 className="mt-1 font-display text-xl font-semibold text-[#0B1F3A] transition-colors hover:text-[#2B7CB3] dark:text-[#F1F6FB] dark:hover:text-[#68B8EA]">
                        {service.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#475D75] dark:text-[#9CB3CC]">
                        {service.shortDescription}
                      </p>
                    </button>

                    <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end sm:gap-2">
                      <p className="text-sm font-semibold text-[#0B1F3A] tabular-nums whitespace-nowrap dark:text-[#F1F6FB]">
                        From ${service.standardPrice.toLocaleString()}
                      </p>
                      <button
                        type="button"
                        onClick={() => onSelectServiceToBook(service.id)}
                        className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[#CBDDEE] bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] whitespace-nowrap shrink-0 transition-colors hover:border-[#2B7CB3] hover:bg-[#EAF3FB] dark:border-[#1E3A5F] dark:bg-[#0D1E36] dark:text-[#CBE7FA] dark:hover:border-[#68B8EA] dark:hover:bg-[#132946]"
                      >
                        Book This
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="mt-4 rounded-xl bg-[#F4F8FC] p-4 dark:bg-[#0D1E36]">
                      <p className="text-sm leading-relaxed text-[#334B65] dark:text-[#B8CDE2]">
                        {service.fullDescription}
                      </p>
                      <ul className="mt-3 grid gap-2 text-xs text-[#0B1F3A] sm:grid-cols-3 dark:text-[#DCE9F5]">
                        {service.highlights.map((highlight) => (
                          <li key={highlight} className="flex items-start gap-1.5">
                            <Check
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2B7CB3] dark:text-[#68B8EA]"
                              aria-hidden="true"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
