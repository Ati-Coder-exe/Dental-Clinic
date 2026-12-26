import { CalendarPlus, GraduationCap } from 'lucide-react';
import { DOCTORS } from '../data/clinicData';
import { SafeImage } from './SafeImage';

interface DoctorsSectionProps {
  onBookWithDoctor: (doctorId: string) => void;
}

export function DoctorsSection({ onBookWithDoctor }: DoctorsSectionProps) {
  return (
    <section
      id="doctors"
      className="border-b border-[#D5E3F0] bg-[#F4F8FC] py-16 lg:py-24 dark:border-[#1E3A5F] dark:bg-[#071324]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#2B7CB3] dark:text-[#68B8EA]">
              Clinical Team
            </p>
            <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl dark:text-[#F1F6FB]">
              Meet the specialists caring for your smile.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#475D75] dark:text-[#9CB3CC]">
            Collaborating on every complex case in-house so you never need to juggle referrals
            between separate offices.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {DOCTORS.map((doctor) => (
            <article
              key={doctor.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#D5E3F0] bg-white transition-colors hover:border-[#9CC3E4] dark:border-[#1E3A5F] dark:bg-[#0D1E36] dark:hover:border-[#3A6A9B]"
            >
              <div className="aspect-[3/4] overflow-hidden bg-[#EAF3FB] dark:bg-[#132946]">
                <SafeImage
                  src={doctor.imageUrl}
                  alt={doctor.imageAlt}
                  fallbackLabel={doctor.name}
                  className="h-full w-full object-cover object-top transition-transform duration-300 hover:scale-[1.02]"
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs text-[#2B7CB3] dark:text-[#68B8EA]">
                  {doctor.role}
                  <span className="mx-1.5 text-[#9BB7D0] dark:text-[#355A82]" aria-hidden="true">
                    ·
                  </span>
                  <span className="tabular-nums">{doctor.experienceYears} yrs</span>
                </p>

                <h3 className="mt-1 font-display text-lg font-bold text-[#0B1F3A] dark:text-[#F1F6FB]">
                  {doctor.name}
                  <span className="ml-1.5 text-xs font-normal text-[#5B738C] dark:text-[#9CB3CC]">
                    {doctor.credentials}
                  </span>
                </h3>

                <p className="mt-2.5 text-xs leading-relaxed text-[#475D75] dark:text-[#9CB3CC]">
                  {doctor.bio}
                </p>

                <div className="mt-4 space-y-1.5 border-t border-[#E6EFF7] pt-3 text-xs text-[#475D75] dark:border-[#1A3354] dark:text-[#9CB3CC]">
                  <p className="flex items-start gap-1.5">
                    <GraduationCap
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2B7CB3] dark:text-[#68B8EA]"
                      aria-hidden="true"
                    />
                    <span>{doctor.education}</span>
                  </p>
                  <p>
                    Languages: <span className="text-[#0B1F3A] dark:text-[#DCE9F5]">{doctor.languages.join(', ')}</span>
                  </p>
                  <p>
                    Next open:{' '}
                    <span className="font-medium text-[#0B1F3A] tabular-nums dark:text-[#F1F6FB]">
                      {doctor.nextAvailableLabel}
                    </span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onBookWithDoctor(doctor.id)}
                  className="mt-5 inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#CBDDEE] bg-[#F4F8FC] px-3 py-2 text-xs font-semibold text-[#0B1F3A] whitespace-nowrap transition-colors hover:border-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white dark:border-[#244670] dark:bg-[#112B4F] dark:text-[#DCE9F5] dark:hover:border-[#68B8EA] dark:hover:bg-[#68B8EA] dark:hover:text-[#071324]"
                >
                  <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
                  Book with {doctor.shortName}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
