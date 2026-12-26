import { CalendarCheck, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface EmergencyCtaBannerProps {
  onBookUrgent: () => void;
}

export function EmergencyCtaBanner({ onBookUrgent }: EmergencyCtaBannerProps) {
  return (
    <section className="bg-[#0B1F3A] text-white dark:bg-[#0D1E36] dark:border-y dark:border-[#1E3A5F]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div className="max-w-xl">
          <p className="text-xs font-medium text-[#8ACAF1]">
            Urgent Dental Care · Reserved Daily Openings
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white">
            Experiencing tooth pain or a chipped crown?
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[#B8CDE2]">
            We hold two same-day relief appointments every morning so you can be examined and
            stabilized without waiting days.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookUrgent}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#68B8EA] px-5 py-2.5 text-sm font-semibold text-[#071324] whitespace-nowrap transition-colors hover:bg-[#8ACAF1]"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            Reserve Same-Day Slot
          </button>

          <a
            href={`tel:${CLINIC_INFO.emergencyPhone.replace(/[^\d+]/g, '')}`}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#325782] px-4 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors hover:border-[#68B8EA] hover:bg-[#16345C]"
          >
            <Phone className="h-4 w-4 text-[#8ACAF1]" aria-hidden="true" />
            <span className="tabular-nums">{CLINIC_INFO.emergencyPhone}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
