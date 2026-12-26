import { useCallback, useEffect, useState } from 'react';
import { BookingAndRemindersSection } from './components/BookingAndRemindersSection';
import { DoctorsSection } from './components/DoctorsSection';
import { EmergencyCtaBanner } from './components/EmergencyCtaBanner';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PricingSection } from './components/PricingSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicesSection } from './components/ServicesSection';
import { Toast, type ToastMessage } from './components/Toast';
import { DENTAL_SERVICES } from './data/clinicData';
import {
  loadAppointments,
  saveAppointments,
  type AppointmentRecord,
} from './utils/appointmentStore';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
  });

  const [appointments, setAppointments] = useState<AppointmentRecord[]>(() => loadAppointments());
  const [preselectedServiceId, setPreselectedServiceId] = useState<string>(DENTAL_SERVICES[0].id);
  const [preselectedDoctorId, setPreselectedDoctorId] = useState<string>('');
  const [preselectedNote, setPreselectedNote] = useState<string>('');
  const [selectionVersion, setSelectionVersion] = useState<number>(0);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('harborview-theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    saveAppointments(appointments);
  }, [appointments]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 5000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback(
    (title: string, description: string, variant: ToastMessage['variant'] = 'success') => {
      setToast({
        id: `${Date.now()}`,
        title,
        description,
        variant,
      });
    },
    []
  );

  const scrollToAppointments = () => {
    document.getElementById('appointments')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectServiceToBook = (serviceId: string) => {
    setPreselectedServiceId(serviceId);
    setPreselectedDoctorId('');
    setPreselectedNote('');
    setSelectionVersion((v) => v + 1);
    scrollToAppointments();
  };

  const handleBookWithDoctor = (doctorId: string) => {
    setPreselectedDoctorId(doctorId);
    setPreselectedNote('');
    setSelectionVersion((v) => v + 1);
    scrollToAppointments();
  };

  const handleSelectPackage = (serviceId: string, packageName: string) => {
    setPreselectedServiceId(serviceId);
    setPreselectedDoctorId('');
    setPreselectedNote(`Interested in: ${packageName}`);
    setSelectionVersion((v) => v + 1);
    scrollToAppointments();
  };

  const handleBookUrgent = () => {
    setPreselectedServiceId('ceramic-crowns');
    setPreselectedDoctorId('dr-sharma');
    setPreselectedNote('Urgent same-day relief consultation requested.');
    setSelectionVersion((v) => v + 1);
    scrollToAppointments();
  };

  const handleSaveAppointment = (record: AppointmentRecord) => {
    setAppointments((prev) => {
      const existingIndex = prev.findIndex((item) => item.id === record.id);
      if (existingIndex >= 0) {
        const next = [...prev];
        next[existingIndex] = record;
        return next;
      }
      return [...prev, record];
    });
  };

  const handleUpdateAppointment = (id: string, patch: Partial<AppointmentRecord>) => {
    setAppointments((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  };

  const handleDeleteAppointment = (id: string) => {
    setAppointments((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-white text-[#0B1F3A] dark:bg-[#071324] dark:text-[#F1F6FB]">
      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        appointmentCount={appointments.length}
        onBookClick={scrollToAppointments}
      />

      <main>
        <HeroSection
          onBookClick={scrollToAppointments}
          onExploreServices={() =>
            document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
          }
        />

        <ServicesSection onSelectServiceToBook={handleSelectServiceToBook} />

        <DoctorsSection onBookWithDoctor={handleBookWithDoctor} />

        <EmergencyCtaBanner onBookUrgent={handleBookUrgent} />

        <PricingSection onSelectPackage={handleSelectPackage} />

        <ReviewsSection />

        <BookingAndRemindersSection
          preselectedServiceId={preselectedServiceId}
          preselectedDoctorId={preselectedDoctorId}
          preselectedNote={preselectedNote}
          selectionVersion={selectionVersion}
          appointments={appointments}
          onSaveAppointment={handleSaveAppointment}
          onUpdateAppointment={handleUpdateAppointment}
          onDeleteAppointment={handleDeleteAppointment}
          onNotify={showToast}
        />
      </main>

      <Footer
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onBookClick={scrollToAppointments}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
