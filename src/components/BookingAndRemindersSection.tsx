import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  Bell,
  BellOff,
  Calendar,
  CalendarPlus,
  Check,
  CheckCircle2,
  Clock,
  Download,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import { DENTAL_SERVICES, DOCTORS } from '../data/clinicData';
import {
  ALL_TIME_SLOTS,
  downloadCalendarInvite,
  formatAppointmentDate,
  generateReferenceCode,
  getRelativeCountdown,
  getUpcomingBookingDays,
  leadTimeLabel,
  triggerBrowserReminder,
  type AppointmentRecord,
  type ReminderChannels,
  type ReminderLeadTime,
} from '../utils/appointmentStore';

interface BookingAndRemindersSectionProps {
  preselectedServiceId: string;
  preselectedDoctorId: string;
  preselectedNote: string;
  selectionVersion: number;
  appointments: AppointmentRecord[];
  onSaveAppointment: (appointment: AppointmentRecord) => void;
  onUpdateAppointment: (id: string, patch: Partial<AppointmentRecord>) => void;
  onDeleteAppointment: (id: string) => void;
  onNotify: (title: string, description: string, variant?: 'success' | 'reminder' | 'info') => void;
}

interface FormErrors {
  patientName?: string;
  patientEmail?: string;
  patientPhone?: string;
  timeSlot?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function BookingAndRemindersSection({
  preselectedServiceId,
  preselectedDoctorId,
  preselectedNote,
  selectionVersion,
  appointments,
  onSaveAppointment,
  onUpdateAppointment,
  onDeleteAppointment,
  onNotify,
}: BookingAndRemindersSectionProps) {
  const [serviceId, setServiceId] = useState<string>(preselectedServiceId || DENTAL_SERVICES[0].id);
  const [doctorId, setDoctorId] = useState<string>(
    preselectedDoctorId || DENTAL_SERVICES[0].recommendedDoctorId
  );
  const [dateISO, setDateISO] = useState<string>('');
  const [timeSlot, setTimeSlot] = useState<string>('');
  const [patientName, setPatientName] = useState('');
  const [patientEmail, setPatientEmail] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [patientType, setPatientType] = useState<'new' | 'returning'>('new');
  const [notes, setNotes] = useState('');
  const [reminderEnabled, setReminderEnabled] = useState(true);
  const [reminderLeadTime, setReminderLeadTime] = useState<ReminderLeadTime>('24h');
  const [reminderChannels, setReminderChannels] = useState<ReminderChannels>({
    email: true,
    sms: true,
    browser: true,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmedAppt, setConfirmedAppt] = useState<AppointmentRecord | null>(null);
  const [reschedulingId, setReschedulingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const selectedService = useMemo(
    () => DENTAL_SERVICES.find((s) => s.id === serviceId) ?? DENTAL_SERVICES[0],
    [serviceId]
  );

  const selectedDoctor = useMemo(
    () => DOCTORS.find((d) => d.id === doctorId) ?? DOCTORS[0],
    [doctorId]
  );

  const calendarDays = useMemo(() => getUpcomingBookingDays(selectedDoctor, 12), [selectedDoctor]);

  // Sync external preselections when user clicks "Book" on a service, doctor, or package card
  useEffect(() => {
    if (selectionVersion === 0) return;
    if (preselectedServiceId) {
      setServiceId(preselectedServiceId);
      const matched = DENTAL_SERVICES.find((s) => s.id === preselectedServiceId);
      if (!preselectedDoctorId && matched) {
        setDoctorId(matched.recommendedDoctorId);
      }
    }
    if (preselectedDoctorId) {
      setDoctorId(preselectedDoctorId);
    }
    if (preselectedNote) {
      setNotes(preselectedNote);
    }
    setConfirmedAppt(null);
    setReschedulingId(null);
  }, [preselectedServiceId, preselectedDoctorId, preselectedNote, selectionVersion]);

  // Ensure selected date is always an available day for the active doctor
  useEffect(() => {
    const validDay = calendarDays.find((d) => d.iso === dateISO && d.available);
    if (!validDay) {
      const firstOpen = calendarDays.find((d) => d.available);
      if (firstOpen) {
        setDateISO(firstOpen.iso);
      }
    }
  }, [calendarDays, dateISO]);

  // Track slots already booked for the selected doctor and date
  const bookedSlots = useMemo(() => {
    return new Set(
      appointments
        .filter(
          (appt) =>
            appt.doctorId === doctorId &&
            appt.dateISO === dateISO &&
            appt.id !== reschedulingId
        )
        .map((appt) => appt.timeSlot)
    );
  }, [appointments, doctorId, dateISO, reschedulingId]);

  useEffect(() => {
    if (!timeSlot || bookedSlots.has(timeSlot)) {
      const firstAvailableSlot = ALL_TIME_SLOTS.find((slot) => !bookedSlots.has(slot.label));
      setTimeSlot(firstAvailableSlot ? firstAvailableSlot.label : '');
    }
  }, [bookedSlots, timeSlot]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (patientName.trim().length < 2) {
      next.patientName = 'Please enter your full name.';
    }
    if (!EMAIL_REGEX.test(patientEmail.trim())) {
      next.patientEmail = 'Enter a valid email address for confirmation.';
    }
    const digits = patientPhone.replace(/\D/g, '');
    if (digits.length < 7) {
      next.patientPhone = 'Enter a valid phone number for reminders.';
    }
    if (!timeSlot || bookedSlots.has(timeSlot)) {
      next.timeSlot = 'Choose an available time slot.';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const record: AppointmentRecord = {
      id: reschedulingId ?? `appt-${Date.now()}`,
      referenceCode:
        (reschedulingId && appointments.find((a) => a.id === reschedulingId)?.referenceCode) ||
        generateReferenceCode(),
      serviceId: selectedService.id,
      serviceTitle: selectedService.title,
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      dateISO,
      timeSlot,
      durationMinutes: selectedService.durationMinutes,
      estimatedPrice: selectedService.standardPrice,
      patientName: patientName.trim(),
      patientEmail: patientEmail.trim(),
      patientPhone: patientPhone.trim(),
      patientType,
      notes: notes.trim(),
      reminderEnabled,
      reminderLeadTime,
      reminderChannels,
      createdAt: new Date().toISOString(),
    };

    onSaveAppointment(record);
    setConfirmedAppt(record);
    setReschedulingId(null);
    onNotify(
      reschedulingId ? 'Appointment rescheduled' : 'Appointment confirmed',
      `${record.serviceTitle} with ${record.doctorName} on ${formatAppointmentDate(record.dateISO)} at ${record.timeSlot}.`,
      'success'
    );
  };

  const handleStartReschedule = (appt: AppointmentRecord) => {
    setServiceId(appt.serviceId);
    setDoctorId(appt.doctorId);
    setDateISO(appt.dateISO);
    setTimeSlot(appt.timeSlot);
    setPatientName(appt.patientName);
    setPatientEmail(appt.patientEmail);
    setPatientPhone(appt.patientPhone);
    setPatientType(appt.patientType);
    setNotes(appt.notes);
    setReminderEnabled(appt.reminderEnabled);
    setReminderLeadTime(appt.reminderLeadTime);
    setReminderChannels(appt.reminderChannels);
    setReschedulingId(appt.id);
    setConfirmedAppt(null);
    document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleTestReminder = async (appt: AppointmentRecord) => {
    const result = await triggerBrowserReminder(appt);
    const channelList = [
      appt.reminderChannels.email && 'email',
      appt.reminderChannels.sms && 'SMS',
      appt.reminderChannels.browser && 'browser alert',
    ]
      .filter(Boolean)
      .join(', ');

    if (result === 'sent') {
      onNotify(
        'Reminder notification sent',
        `Scheduled ${leadTimeLabel(appt.reminderLeadTime)} via ${channelList || 'in-app alert'}.`,
        'reminder'
      );
    } else {
      onNotify(
        `Reminder: ${appt.serviceTitle}`,
        `${formatAppointmentDate(appt.dateISO)} at ${appt.timeSlot} with ${appt.doctorName} (${appt.referenceCode}).`,
        'reminder'
      );
    }
  };

  const handleResetForm = () => {
    setConfirmedAppt(null);
    setNotes('');
    setErrors({});
    setReschedulingId(null);
  };

  const sortedAppointments = useMemo(
    () =>
      [...appointments].sort((a, b) =>
        `${a.dateISO} ${a.timeSlot}`.localeCompare(`${b.dateISO} ${b.timeSlot}`)
      ),
    [appointments]
  );

  const selectedDayObj = calendarDays.find((d) => d.iso === dateISO);

  return (
    <section
      id="appointments"
      className="border-b border-[#D5E3F0] bg-white py-16 lg:py-24 dark:border-[#1E3A5F] dark:bg-[#0A182D]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#2B7CB3] dark:text-[#68B8EA]">
            Interactive Online Booking & Reminders
          </p>
          <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl dark:text-[#F1F6FB]">
            Book your visit in under two minutes.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#475D75] dark:text-[#9CB3CC]">
            Pick a treatment, specialist, and live available slot. Configure automated reminder lead
            times and download a calendar invite right after confirming.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          {/* Booking Flow */}
          <div
            id="booking-form"
            className="rounded-2xl border border-[#D5E3F0] bg-[#F4F8FC] p-6 sm:p-8 lg:col-span-7 dark:border-[#1E3A5F] dark:bg-[#0D1E36]"
          >
            {confirmedAppt ? (
              <div className="space-y-6">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF3FB] text-[#2B7CB3] dark:bg-[#132946] dark:text-[#68B8EA]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#2B7CB3] dark:text-[#68B8EA]">
                      Reference {confirmedAppt.referenceCode}
                    </p>
                    <h3 className="mt-0.5 font-display text-2xl font-bold text-[#0B1F3A] dark:text-[#F1F6FB]">
                      Your visit is confirmed.
                    </h3>
                    <p className="mt-1 text-sm text-[#475D75] dark:text-[#9CB3CC]">
                      We saved this appointment to your browser and queued your reminder preferences.
                    </p>
                  </div>
                </div>

                <dl className="grid gap-4 border-y border-[#D5E3F0] py-5 text-sm sm:grid-cols-2 dark:border-[#1E3A5F]">
                  <div>
                    <dt className="text-xs text-[#5B738C] dark:text-[#8CA6C2]">Treatment</dt>
                    <dd className="mt-0.5 font-semibold text-[#0B1F3A] dark:text-[#F1F6FB]">
                      {confirmedAppt.serviceTitle}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5B738C] dark:text-[#8CA6C2]">Doctor</dt>
                    <dd className="mt-0.5 font-semibold text-[#0B1F3A] dark:text-[#F1F6FB]">
                      {confirmedAppt.doctorName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5B738C] dark:text-[#8CA6C2]">Date & Time</dt>
                    <dd className="mt-0.5 font-semibold text-[#0B1F3A] tabular-nums dark:text-[#F1F6FB]">
                      {formatAppointmentDate(confirmedAppt.dateISO)} · {confirmedAppt.timeSlot}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5B738C] dark:text-[#8CA6C2]">Reminder Schedule</dt>
                    <dd className="mt-0.5 font-semibold text-[#0B1F3A] dark:text-[#F1F6FB]">
                      {confirmedAppt.reminderEnabled
                        ? leadTimeLabel(confirmedAppt.reminderLeadTime)
                        : 'Reminders disabled'}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      downloadCalendarInvite(confirmedAppt);
                      onNotify(
                        'Calendar invite downloaded',
                        `Saved harborview-${confirmedAppt.referenceCode.toLowerCase()}.ics with reminder alarm.`,
                        'info'
                      );
                    }}
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#0B1F3A] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#16345C] dark:bg-[#68B8EA] dark:text-[#071324] dark:hover:bg-[#8ACAF1]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Add to Calendar (.ics)
                  </button>

                  <button
                    type="button"
                    onClick={() => handleTestReminder(confirmedAppt)}
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-[#CBDDEE] bg-white px-4 py-2 text-sm font-semibold text-[#0B1F3A] transition-colors hover:bg-[#EAF3FB] dark:border-[#244670] dark:bg-[#112B4F] dark:text-[#DCE9F5] dark:hover:bg-[#1A3B68]"
                  >
                    <Bell className="h-4 w-4 text-[#2B7CB3] dark:text-[#68B8EA]" aria-hidden="true" />
                    Preview Reminder Alert
                  </button>

                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 px-3 py-2 text-sm font-semibold text-[#2B7CB3] transition-colors hover:text-[#0B1F3A] dark:text-[#68B8EA] dark:hover:text-white"
                  >
                    <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                    Book Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {reschedulingId && (
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-[#A6CBE8] bg-[#EAF3FB] px-4 py-3 text-xs text-[#0B1F3A] dark:border-[#2A5380] dark:bg-[#132946] dark:text-[#DCE9F5]">
                    <span>Rescheduling existing appointment. Choose your updated date or time below.</span>
                    <button
                      type="button"
                      onClick={() => setReschedulingId(null)}
                      className="font-semibold underline underline-offset-2 whitespace-nowrap"
                    >
                      Cancel Edit
                    </button>
                  </div>
                )}

                {/* Step 1: Service */}
                <div>
                  <label
                    htmlFor="booking-service"
                    className="block font-display text-sm font-semibold text-[#0B1F3A] dark:text-[#F1F6FB]"
                  >
                    1. Choose treatment or consultation
                  </label>
                  <select
                    id="booking-service"
                    value={serviceId}
                    onChange={(e) => {
                      const nextId = e.target.value;
                      setServiceId(nextId);
                      const found = DENTAL_SERVICES.find((s) => s.id === nextId);
                      if (found) setDoctorId(found.recommendedDoctorId);
                    }}
                    className="mt-2 block min-h-[44px] w-full rounded-lg border border-[#C6D9EB] bg-white px-3.5 py-2.5 text-sm text-[#0B1F3A] transition-colors focus:border-[#2B7CB3] dark:border-[#244670] dark:bg-[#071324] dark:text-[#F1F6FB] dark:focus:border-[#68B8EA]"
                  >
                    {DENTAL_SERVICES.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.title} — {service.durationMinutes} min (from $
                        {service.standardPrice.toLocaleString()})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Step 2: Doctor */}
                <div>
                  <span className="block font-display text-sm font-semibold text-[#0B1F3A] dark:text-[#F1F6FB]">
                    2. Select specialist
                  </span>
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    {DOCTORS.map((doc) => {
                      const active = doc.id === doctorId;
                      const isRecommended = selectedService.recommendedDoctorId === doc.id;
                      return (
                        <button
                          key={doc.id}
                          type="button"
                          onClick={() => setDoctorId(doc.id)}
                          className={`flex items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-left transition-colors ${
                            active
                              ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white dark:border-[#68B8EA] dark:bg-[#68B8EA] dark:text-[#071324]'
                              : 'border-[#C6D9EB] bg-white text-[#0B1F3A] hover:border-[#2B7CB3] dark:border-[#244670] dark:bg-[#071324] dark:text-[#DCE9F5] dark:hover:border-[#68B8EA]'
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold">{doc.name}</p>
                            <p
                              className={`truncate text-xs ${
                                active ? 'text-[#CBE7FA] dark:text-[#102944]' : 'text-[#5B738C] dark:text-[#8CA6C2]'
                              }`}
                            >
                              {isRecommended ? 'Recommended · ' : ''}
                              {doc.specialty}
                            </p>
                          </div>
                          {active && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 3: Date & Time */}
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-semibold text-[#0B1F3A] dark:text-[#F1F6FB]">
                        3. Pick date & time
                      </span>
                      {selectedDayObj && (
                        <span className="text-xs text-[#475D75] tabular-nums dark:text-[#9CB3CC]">
                          {selectedDayObj.labelFull}
                        </span>
                      )}
                    </div>

                    <div className="mt-2 grid grid-cols-4 gap-2 sm:grid-cols-6">
                      {calendarDays.map((day) => {
                        const isSelected = day.iso === dateISO;
                        return (
                          <button
                            key={day.iso}
                            type="button"
                            disabled={!day.available}
                            onClick={() => setDateISO(day.iso)}
                            className={`flex min-h-[60px] flex-col items-center justify-center rounded-lg border px-1 py-1.5 text-center transition-colors tabular-nums ${
                              !day.available
                                ? 'cursor-not-allowed border-[#E2ECF5] bg-[#EDF2F7] text-[#9EB1C4] dark:border-[#162C47] dark:bg-[#09172A] dark:text-[#3E5875]'
                                : isSelected
                                ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white dark:border-[#68B8EA] dark:bg-[#68B8EA] dark:text-[#071324]'
                                : 'border-[#C6D9EB] bg-white text-[#0B1F3A] hover:border-[#2B7CB3] dark:border-[#244670] dark:bg-[#071324] dark:text-[#DCE9F5] dark:hover:border-[#68B8EA]'
                            }`}
                          >
                            <span className="text-[11px]">{day.weekdayShort}</span>
                            <span className="text-sm font-bold leading-tight">{day.dayNum}</span>
                            <span className="text-[10px] opacity-80">{day.monthShort}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {ALL_TIME_SLOTS.map((slot) => {
                        const isBooked = bookedSlots.has(slot.label);
                        const active = timeSlot === slot.label && !isBooked;
                        return (
                          <button
                            key={slot.label}
                            type="button"
                            disabled={isBooked}
                            onClick={() => {
                              setTimeSlot(slot.label);
                              setErrors((prev) => ({ ...prev, timeSlot: undefined }));
                            }}
                            className={`min-h-[40px] rounded-lg border px-2 py-2 text-xs font-semibold tabular-nums whitespace-nowrap transition-colors ${
                              isBooked
                                ? 'cursor-not-allowed border-[#E2ECF5] bg-[#EDF2F7] text-[#9EB1C4] line-through dark:border-[#162C47] dark:bg-[#09172A] dark:text-[#445E7B]'
                                : active
                                ? 'border-[#2B7CB3] bg-[#EAF3FB] text-[#0B1F3A] dark:border-[#68B8EA] dark:bg-[#16385E] dark:text-white'
                                : 'border-[#C6D9EB] bg-white text-[#0B1F3A] hover:border-[#2B7CB3] dark:border-[#244670] dark:bg-[#071324] dark:text-[#DCE9F5] dark:hover:border-[#68B8EA]'
                            }`}
                          >
                            {slot.label}
                          </button>
                        );
                      })}
                    </div>
                    {errors.timeSlot && (
                      <p className="mt-1.5 text-xs font-medium text-red-700 dark:text-red-400">
                        {errors.timeSlot}
                      </p>
                    )}
                  </div>
                </div>

                {/* Step 4: Patient Details & Reminders */}
                <div className="space-y-4 border-t border-[#D5E3F0] pt-5 dark:border-[#1E3A5F]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-display text-sm font-semibold text-[#0B1F3A] dark:text-[#F1F6FB]">
                      4. Patient details & reminders
                    </span>
                    <div className="inline-flex rounded-lg bg-[#EAF3FB] p-0.5 text-xs dark:bg-[#112B4F]">
                      {(['new', 'returning'] as const).map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setPatientType(type)}
                          className={`rounded-md px-3 py-1 font-medium whitespace-nowrap transition-colors ${
                            patientType === type
                              ? 'bg-white text-[#0B1F3A] shadow-sm dark:bg-[#68B8EA] dark:text-[#071324]'
                              : 'text-[#475D75] dark:text-[#9CB3CC]'
                          }`}
                        >
                          {type === 'new' ? 'New Patient' : 'Returning'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label htmlFor="patient-name" className="block text-xs font-medium text-[#334B65] dark:text-[#B8CDE2]">
                        Full name
                      </label>
                      <input
                        id="patient-name"
                        type="text"
                        value={patientName}
                        onChange={(e) => {
                          setPatientName(e.target.value);
                          setErrors((prev) => ({ ...prev, patientName: undefined }));
                        }}
                        placeholder="Maya Patel"
                        className="mt-1 block min-h-[42px] w-full rounded-lg border border-[#C6D9EB] bg-white px-3.5 py-2 text-sm text-[#0B1F3A] placeholder:text-[#8AA2B9] focus:border-[#2B7CB3] dark:border-[#244670] dark:bg-[#071324] dark:text-[#F1F6FB] dark:placeholder:text-[#4F6D8C] dark:focus:border-[#68B8EA]"
                      />
                      {errors.patientName && (
                        <p className="mt-1 text-xs font-medium text-red-700 dark:text-red-400">
                          {errors.patientName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="patient-email" className="block text-xs font-medium text-[#334B65] dark:text-[#B8CDE2]">
                        Email address
                      </label>
                      <input
                        id="patient-email"
                        type="email"
                        value={patientEmail}
                        onChange={(e) => {
                          setPatientEmail(e.target.value);
                          setErrors((prev) => ({ ...prev, patientEmail: undefined }));
                        }}
                        placeholder="maya@example.com"
                        className="mt-1 block min-h-[42px] w-full rounded-lg border border-[#C6D9EB] bg-white px-3.5 py-2 text-sm text-[#0B1F3A] placeholder:text-[#8AA2B9] focus:border-[#2B7CB3] dark:border-[#244670] dark:bg-[#071324] dark:text-[#F1F6FB] dark:placeholder:text-[#4F6D8C] dark:focus:border-[#68B8EA]"
                      />
                      {errors.patientEmail && (
                        <p className="mt-1 text-xs font-medium text-red-700 dark:text-red-400">
                          {errors.patientEmail}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="patient-phone" className="block text-xs font-medium text-[#334B65] dark:text-[#B8CDE2]">
                        Mobile phone
                      </label>
                      <input
                        id="patient-phone"
                        type="tel"
                        value={patientPhone}
                        onChange={(e) => {
                          setPatientPhone(e.target.value);
                          setErrors((prev) => ({ ...prev, patientPhone: undefined }));
                        }}
                        placeholder="(206) 555-0182"
                        className="mt-1 block min-h-[42px] w-full rounded-lg border border-[#C6D9EB] bg-white px-3.5 py-2 text-sm text-[#0B1F3A] placeholder:text-[#8AA2B9] tabular-nums focus:border-[#2B7CB3] dark:border-[#244670] dark:bg-[#071324] dark:text-[#F1F6FB] dark:placeholder:text-[#4F6D8C] dark:focus:border-[#68B8EA]"
                      />
                      {errors.patientPhone && (
                        <p className="mt-1 text-xs font-medium text-red-700 dark:text-red-400">
                          {errors.patientPhone}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="patient-notes" className="block text-xs font-medium text-[#334B65] dark:text-[#B8CDE2]">
                        Notes for your dentist (optional)
                      </label>
                      <textarea
                        id="patient-notes"
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Sensitivity, insurance provider, or comfort preferences"
                        className="mt-1 block w-full rounded-lg border border-[#C6D9EB] bg-white px-3.5 py-2 text-sm text-[#0B1F3A] placeholder:text-[#8AA2B9] focus:border-[#2B7CB3] dark:border-[#244670] dark:bg-[#071324] dark:text-[#F1F6FB] dark:placeholder:text-[#4F6D8C] dark:focus:border-[#68B8EA]"
                      />
                    </div>
                  </div>

                  {/* Reminder Controls */}
                  <div className="rounded-xl border border-[#D5E3F0] bg-white p-4 dark:border-[#1E3A5F] dark:bg-[#071324]">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <Bell className="h-4 w-4 text-[#2B7CB3] dark:text-[#68B8EA]" aria-hidden="true" />
                        <span className="text-sm font-semibold text-[#0B1F3A] dark:text-[#F1F6FB]">
                          Automated Appointment Reminder
                        </span>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={reminderEnabled}
                        onClick={() => setReminderEnabled((prev) => !prev)}
                        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                          reminderEnabled ? 'bg-[#2B7CB3] dark:bg-[#68B8EA]' : 'bg-[#CBDDEE] dark:bg-[#244670]'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 rounded-full bg-white transition-transform ${
                            reminderEnabled ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>

                    {reminderEnabled && (
                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        <div>
                          <span className="block text-xs text-[#5B738C] dark:text-[#8CA6C2]">
                            Remind me
                          </span>
                          <div className="mt-1.5 flex gap-1.5">
                            {(['24h', '2h', '30m'] as ReminderLeadTime[]).map((lead) => (
                              <button
                                key={lead}
                                type="button"
                                onClick={() => setReminderLeadTime(lead)}
                                className={`flex-1 rounded-md border py-1.5 text-xs font-semibold tabular-nums transition-colors ${
                                  reminderLeadTime === lead
                                    ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white dark:border-[#68B8EA] dark:bg-[#68B8EA] dark:text-[#071324]'
                                    : 'border-[#C6D9EB] bg-[#F4F8FC] text-[#334B65] dark:border-[#244670] dark:bg-[#0D1E36] dark:text-[#B8CDE2]'
                                }`}
                              >
                                {lead}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <span className="block text-xs text-[#5B738C] dark:text-[#8CA6C2]">
                            Delivery channels
                          </span>
                          <div className="mt-1.5 flex flex-wrap gap-3 pt-1 text-xs text-[#0B1F3A] dark:text-[#DCE9F5]">
                            {(['email', 'sms', 'browser'] as const).map((channel) => (
                              <label key={channel} className="inline-flex cursor-pointer items-center gap-1.5">
                                <input
                                  type="checkbox"
                                  checked={reminderChannels[channel]}
                                  onChange={(e) =>
                                    setReminderChannels((prev) => ({
                                      ...prev,
                                      [channel]: e.target.checked,
                                    }))
                                  }
                                  className="h-3.5 w-3.5 rounded border-[#9BB7D0] text-[#2B7CB3] focus:ring-[#2B7CB3]"
                                />
                                <span>{channel === 'sms' ? 'SMS' : channel === 'browser' ? 'Browser' : 'Email'}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-4 border-t border-[#D5E3F0] pt-5 sm:flex-row sm:items-center dark:border-[#1E3A5F]">
                  <div className="text-xs text-[#475D75] dark:text-[#9CB3CC]">
                    <p className="font-semibold text-[#0B1F3A] tabular-nums dark:text-[#F1F6FB]">
                      Estimated fee: ${selectedService.standardPrice.toLocaleString()}
                    </p>
                    <p>No payment required today. Free reschedule up to 24 hrs prior.</p>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] items-center justify-center rounded-lg bg-[#0B1F3A] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#16345C] dark:bg-[#68B8EA] dark:text-[#071324] dark:hover:bg-[#8ACAF1]"
                  >
                    {reschedulingId ? 'Save New Time' : 'Confirm Appointment'}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Upcoming Appointments & Reminders Panel */}
          <aside className="rounded-2xl border border-[#D5E3F0] bg-[#F4F8FC] p-6 lg:col-span-5 dark:border-[#1E3A5F] dark:bg-[#0D1E36]">
            <div className="flex items-center justify-between gap-3 border-b border-[#D5E3F0] pb-4 dark:border-[#1E3A5F]">
              <div>
                <h3 className="font-display text-lg font-bold text-[#0B1F3A] dark:text-[#F1F6FB]">
                  Upcoming Appointments
                </h3>
                <p className="mt-0.5 text-xs text-[#475D75] dark:text-[#9CB3CC]">
                  Manage reminders, calendar invites, and reschedules.
                </p>
              </div>
              <span className="font-mono text-xs font-medium text-[#2B7CB3] tabular-nums dark:text-[#68B8EA]">
                {sortedAppointments.length} saved
              </span>
            </div>

            {sortedAppointments.length === 0 ? (
              <div className="py-12 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF3FB] text-[#2B7CB3] dark:bg-[#132946] dark:text-[#68B8EA]">
                  <Calendar className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="mt-4 font-display text-base font-semibold text-[#0B1F3A] dark:text-[#F1F6FB]">
                  No visits scheduled yet
                </p>
                <p className="mx-auto mt-1.5 max-w-xs text-xs leading-relaxed text-[#475D75] dark:text-[#9CB3CC]">
                  Complete the booking form to see your appointment countdown, toggle reminder
                  alerts, and export calendar invites.
                </p>
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                {sortedAppointments.map((appt) => (
                  <div
                    key={appt.id}
                    className="rounded-xl border border-[#D5E3F0] bg-white p-4 dark:border-[#1E3A5F] dark:bg-[#071324]"
                  >
                    <div className="flex items-start justify-between gap-2 text-xs">
                      <span className="font-medium text-[#2B7CB3] tabular-nums dark:text-[#68B8EA]">
                        {getRelativeCountdown(appt.dateISO, appt.timeSlot)}
                      </span>
                      <span className="font-mono text-[#5B738C] dark:text-[#8CA6C2]">
                        {appt.referenceCode}
                      </span>
                    </div>

                    <h4 className="mt-1 font-display text-base font-semibold text-[#0B1F3A] dark:text-[#F1F6FB]">
                      {appt.serviceTitle}
                    </h4>
                    <p className="mt-0.5 text-xs text-[#475D75] dark:text-[#9CB3CC]">
                      {appt.doctorName} · {appt.patientName}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#0B1F3A] tabular-nums dark:text-[#DCE9F5]">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-[#2B7CB3] dark:text-[#68B8EA]" aria-hidden="true" />
                        {formatAppointmentDate(appt.dateISO)}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-[#2B7CB3] dark:text-[#68B8EA]" aria-hidden="true" />
                        {appt.timeSlot}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E6EFF7] pt-3 dark:border-[#1A3354]">
                      <button
                        type="button"
                        onClick={() => {
                          const nextEnabled = !appt.reminderEnabled;
                          onUpdateAppointment(appt.id, { reminderEnabled: nextEnabled });
                          onNotify(
                            nextEnabled ? 'Reminder enabled' : 'Reminder paused',
                            `${appt.serviceTitle} (${appt.referenceCode})`,
                            'info'
                          );
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#334B65] transition-colors hover:text-[#0B1F3A] dark:text-[#B8CDE2] dark:hover:text-white"
                      >
                        {appt.reminderEnabled ? (
                          <Bell className="h-3.5 w-3.5 text-[#2B7CB3] dark:text-[#68B8EA]" aria-hidden="true" />
                        ) : (
                          <BellOff className="h-3.5 w-3.5 text-[#8AA2B9]" aria-hidden="true" />
                        )}
                        <span>
                          {appt.reminderEnabled
                            ? `Reminder ${appt.reminderLeadTime} prior`
                            : 'Reminder paused'}
                        </span>
                      </button>

                      {appt.reminderEnabled && (
                        <select
                          aria-label={`Change reminder lead time for ${appt.referenceCode}`}
                          value={appt.reminderLeadTime}
                          onChange={(e) => {
                            const lead = e.target.value as ReminderLeadTime;
                            onUpdateAppointment(appt.id, { reminderLeadTime: lead });
                            onNotify(
                              'Reminder updated',
                              `Alert set to ${leadTimeLabel(lead)} for ${appt.referenceCode}.`,
                              'info'
                            );
                          }}
                          className="rounded-md border border-[#C6D9EB] bg-[#F4F8FC] px-2 py-1 text-[11px] font-medium text-[#0B1F3A] dark:border-[#244670] dark:bg-[#0D1E36] dark:text-[#DCE9F5]"
                        >
                          <option value="24h">24h before</option>
                          <option value="2h">2h before</option>
                          <option value="30m">30m before</option>
                        </select>
                      )}
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleTestReminder(appt)}
                        className="inline-flex min-h-[34px] items-center gap-1 rounded-md border border-[#CBDDEE] bg-[#F4F8FC] px-2.5 py-1 text-xs font-medium text-[#0B1F3A] transition-colors hover:bg-[#EAF3FB] dark:border-[#244670] dark:bg-[#112B4F] dark:text-[#DCE9F5] dark:hover:bg-[#1A3B68]"
                      >
                        <Bell className="h-3 w-3 text-[#2B7CB3] dark:text-[#68B8EA]" aria-hidden="true" />
                        Test Alert
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          downloadCalendarInvite(appt);
                          onNotify(
                            'Calendar invite downloaded',
                            `Saved harborview-${appt.referenceCode.toLowerCase()}.ics.`,
                            'info'
                          );
                        }}
                        className="inline-flex min-h-[34px] items-center gap-1 rounded-md border border-[#CBDDEE] bg-[#F4F8FC] px-2.5 py-1 text-xs font-medium text-[#0B1F3A] transition-colors hover:bg-[#EAF3FB] dark:border-[#244670] dark:bg-[#112B4F] dark:text-[#DCE9F5] dark:hover:bg-[#1A3B68]"
                      >
                        <Download className="h-3 w-3 text-[#2B7CB3] dark:text-[#68B8EA]" aria-hidden="true" />
                        .ics
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStartReschedule(appt)}
                        className="inline-flex min-h-[34px] items-center gap-1 rounded-md border border-[#CBDDEE] bg-[#F4F8FC] px-2.5 py-1 text-xs font-medium text-[#0B1F3A] transition-colors hover:bg-[#EAF3FB] dark:border-[#244670] dark:bg-[#112B4F] dark:text-[#DCE9F5] dark:hover:bg-[#1A3B68]"
                      >
                        <RefreshCw className="h-3 w-3 text-[#2B7CB3] dark:text-[#68B8EA]" aria-hidden="true" />
                        Reschedule
                      </button>

                      {confirmDeleteId === appt.id ? (
                        <div className="ml-auto flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              onDeleteAppointment(appt.id);
                              setConfirmDeleteId(null);
                              onNotify(
                                'Appointment canceled',
                                `${appt.serviceTitle} (${appt.referenceCode}) removed.`,
                                'info'
                              );
                            }}
                            className="rounded-md bg-red-700 px-2.5 py-1 text-xs font-semibold text-white hover:bg-red-800"
                          >
                            Confirm Cancel
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="px-1.5 py-1 text-xs text-[#475D75] dark:text-[#9CB3CC]"
                          >
                            Keep
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(appt.id)}
                          aria-label={`Cancel appointment ${appt.referenceCode}`}
                          className="ml-auto inline-flex min-h-[34px] items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-[#5B738C] transition-colors hover:bg-red-50 hover:text-red-700 dark:text-[#8CA6C2] dark:hover:bg-red-950/40 dark:hover:text-red-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
