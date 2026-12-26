import type { DoctorProfile } from '../data/clinicData';

export type ReminderLeadTime = '24h' | '2h' | '30m';

export interface ReminderChannels {
  email: boolean;
  sms: boolean;
  browser: boolean;
}

export interface AppointmentRecord {
  id: string;
  referenceCode: string;
  serviceId: string;
  serviceTitle: string;
  doctorId: string;
  doctorName: string;
  dateISO: string; // YYYY-MM-DD
  timeSlot: string; // e.g., "10:30 AM"
  durationMinutes: number;
  estimatedPrice: number;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  patientType: 'new' | 'returning';
  notes: string;
  reminderEnabled: boolean;
  reminderLeadTime: ReminderLeadTime;
  reminderChannels: ReminderChannels;
  createdAt: string;
}

const STORAGE_KEY = 'harborview-appointments-v1';

export function loadAppointments(): AppointmentRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveAppointments(items: AppointmentRecord[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore storage quota errors
  }
}

export function generateReferenceCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `HVD-${num}`;
}

export interface CalendarDayOption {
  iso: string;
  weekdayShort: string;
  weekdayNum: number; // 0 = Sun ... 6 = Sat
  dayNum: string;
  monthShort: string;
  labelFull: string;
  available: boolean;
}

export function getUpcomingBookingDays(
  doctor: DoctorProfile | null,
  count = 14
): CalendarDayOption[] {
  const days: CalendarDayOption[] = [];
  const start = new Date();
  start.setHours(12, 0, 0, 0);

  let cursor = new Date(start);
  let checked = 0;

  while (days.length < count && checked < 28) {
    cursor.setDate(cursor.getDate() + 1);
    checked += 1;
    const weekdayNum = cursor.getDay();
    if (weekdayNum === 0) continue; // Closed Sundays

    const year = cursor.getFullYear();
    const month = String(cursor.getMonth() + 1).padStart(2, '0');
    const day = String(cursor.getDate()).padStart(2, '0');
    const iso = `${year}-${month}-${day}`;

    const available = doctor ? doctor.availableWeekdays.includes(weekdayNum) : true;

    days.push({
      iso,
      weekdayShort: cursor.toLocaleDateString('en-US', { weekday: 'short' }),
      weekdayNum,
      dayNum: day,
      monthShort: cursor.toLocaleDateString('en-US', { month: 'short' }),
      labelFull: cursor.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
      }),
      available,
    });
  }

  return days;
}

export const ALL_TIME_SLOTS = [
  { label: '08:30 AM', period: 'morning' as const },
  { label: '09:30 AM', period: 'morning' as const },
  { label: '10:30 AM', period: 'morning' as const },
  { label: '11:30 AM', period: 'morning' as const },
  { label: '01:30 PM', period: 'afternoon' as const },
  { label: '02:30 PM', period: 'afternoon' as const },
  { label: '03:30 PM', period: 'afternoon' as const },
  { label: '04:30 PM', period: 'afternoon' as const },
];

export function formatAppointmentDate(dateISO: string): string {
  const [y, m, d] = dateISO.split('-').map(Number);
  if (!y || !m || !d) return dateISO;
  const date = new Date(y, m - 1, d, 12, 0, 0);
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function getRelativeCountdown(dateISO: string, timeSlot: string): string {
  const dt = parseAppointmentDateTime(dateISO, timeSlot);
  if (!dt) return 'Upcoming';
  const diffMs = dt.getTime() - Date.now();
  const diffHours = Math.round(diffMs / (1000 * 60 * 60));
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  if (diffMs < 0) return 'Completed date';
  if (diffHours < 24) return diffHours <= 1 ? 'Within 1 hour' : `In ${diffHours} hours`;
  if (diffDays === 1) return 'Tomorrow';
  return `In ${diffDays} days`;
}

export function parseAppointmentDateTime(dateISO: string, timeSlot: string): Date | null {
  const [y, m, d] = dateISO.split('-').map(Number);
  const match = timeSlot.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!y || !m || !d || !match) return null;
  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const meridiem = match[3].toUpperCase();
  if (meridiem === 'PM' && hours !== 12) hours += 12;
  if (meridiem === 'AM' && hours === 12) hours = 0;
  return new Date(y, m - 1, d, hours, minutes, 0);
}

export function leadTimeLabel(lead: ReminderLeadTime): string {
  if (lead === '24h') return '24 hours before';
  if (lead === '2h') return '2 hours before';
  return '30 minutes before';
}

function toICSDateUTC(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

export function downloadCalendarInvite(appt: AppointmentRecord): void {
  const start = parseAppointmentDateTime(appt.dateISO, appt.timeSlot);
  if (!start) return;
  const end = new Date(start.getTime() + appt.durationMinutes * 60000);
  const alarmMinutes = appt.reminderLeadTime === '24h' ? 1440 : appt.reminderLeadTime === '2h' ? 120 : 30;

  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Harborview Dental//Appointment Booking//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${appt.referenceCode}@harborviewdental.example`,
    `DTSTAMP:${toICSDateUTC(new Date())}`,
    `DTSTART:${toICSDateUTC(start)}`,
    `DTEND:${toICSDateUTC(end)}`,
    `SUMMARY:Dental Visit: ${appt.serviceTitle} (${appt.doctorName})`,
    `DESCRIPTION:Reference: ${appt.referenceCode}\\nPatient: ${appt.patientName}\\nTreatment: ${appt.serviceTitle}\\nDoctor: ${appt.doctorName}\\nNotes: ${appt.notes || 'None'}`,
    'LOCATION:Harborview Dental, 420 Harbor Boulevard, Suite 210, Seattle, WA 98101',
    ...(appt.reminderEnabled
      ? [
          'BEGIN:VALARM',
          'ACTION:DISPLAY',
          `DESCRIPTION:Reminder: ${appt.serviceTitle} with ${appt.doctorName}`,
          `TRIGGER:-PT${alarmMinutes}M`,
          'END:VALARM',
        ]
      : []),
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([icsLines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `harborview-${appt.referenceCode.toLowerCase()}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export async function triggerBrowserReminder(appt: AppointmentRecord): Promise<'sent' | 'fallback'> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'fallback';
  }
  try {
    let permission = Notification.permission;
    if (permission === 'default') {
      permission = await Notification.requestPermission();
    }
    if (permission === 'granted') {
      new Notification(`Upcoming visit: ${appt.serviceTitle}`, {
        body: `${formatAppointmentDate(appt.dateISO)} at ${appt.timeSlot} with ${appt.doctorName}. Ref ${appt.referenceCode}.`,
      });
      return 'sent';
    }
  } catch {
    return 'fallback';
  }
  return 'fallback';
}
