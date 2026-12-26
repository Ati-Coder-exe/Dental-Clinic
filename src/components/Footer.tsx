import { Clock, Mail, MapPin, Moon, Phone, Sun } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface FooterProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onBookClick: () => void;
}

export function Footer({ isDark, onToggleTheme, onBookClick }: FooterProps) {
  return (
    <footer className="bg-[#0B1F3A] text-[#DCE9F5] dark:bg-[#040B16]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-xl font-bold tracking-tight text-white">
              {CLINIC_INFO.name}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#9CB3CC]">
              Calm, evidence-based preventive, cosmetic, orthodontic, and restorative dental care
              in downtown Seattle.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#68B8EA] px-4 py-2 text-xs font-semibold text-[#071324] transition-colors hover:bg-[#8ACAF1]"
              >
                Book Appointment
              </button>
              <button
                type="button"
                onClick={onToggleTheme}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#244670] px-3.5 py-2 text-xs font-medium text-[#DCE9F5] transition-colors hover:border-[#68B8EA] hover:text-white"
              >
                {isDark ? (
                  <>
                    <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                    Light Mode
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                    Dark Mode
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="space-y-3 text-sm md:col-span-4">
            <p className="font-display text-sm font-semibold text-white">Visit & Contact</p>
            <p className="flex items-start gap-2.5 text-[#9CB3CC]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#68B8EA]" aria-hidden="true" />
              <span>
                {CLINIC_INFO.address}
                <br />
                {CLINIC_INFO.cityState}
              </span>
            </p>
            <p className="flex items-center gap-2.5 text-[#9CB3CC]">
              <Phone className="h-4 w-4 shrink-0 text-[#68B8EA]" aria-hidden="true" />
              <span className="tabular-nums">{CLINIC_INFO.phone} (Urgent: {CLINIC_INFO.emergencyPhone})</span>
            </p>
            <p className="flex items-center gap-2.5 text-[#9CB3CC]">
              <Mail className="h-4 w-4 shrink-0 text-[#68B8EA]" aria-hidden="true" />
              <span>{CLINIC_INFO.email}</span>
            </p>
            <p className="flex items-start gap-2.5 text-[#9CB3CC]">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#68B8EA]" aria-hidden="true" />
              <span>
                {CLINIC_INFO.hoursSummary}
                <br />
                <span className="text-xs text-[#7D9AB8]">{CLINIC_INFO.parkingNote}</span>
              </span>
            </p>
          </div>

          <div className="space-y-2.5 text-sm md:col-span-3">
            <p className="font-display text-sm font-semibold text-white">Explore</p>
            <ul className="space-y-2 text-[#9CB3CC]">
              <li>
                <a href="#services" className="transition-colors hover:text-white">
                  Dental Services
                </a>
              </li>
              <li>
                <a href="#doctors" className="transition-colors hover:text-white">
                  Doctor Profiles
                </a>
              </li>
              <li>
                <a href="#pricing" className="transition-colors hover:text-white">
                  Packages & Pricing
                </a>
              </li>
              <li>
                <a href="#reviews" className="transition-colors hover:text-white">
                  Patient Reviews
                </a>
              </li>
              <li>
                <a href="#appointments" className="transition-colors hover:text-white">
                  Online Booking & Reminders
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-[#1C385B] pt-6 text-xs text-[#7D9AB8] sm:flex-row">
          <p>© {new Date().getFullYear()} Harborview Dental. All rights reserved.</p>
          <p>Booking confirmations and reminders are stored locally in this browser.</p>
        </div>
      </div>
    </footer>
  );
}
