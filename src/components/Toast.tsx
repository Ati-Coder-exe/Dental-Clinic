import { Bell, CheckCircle2, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: string;
  title: string;
  description: string;
  variant?: 'success' | 'reminder' | 'info';
}

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export function Toast({ toast, onDismiss }: ToastProps) {
  if (!toast) return null;

  const Icon =
    toast.variant === 'reminder' ? Bell : toast.variant === 'info' ? Info : CheckCircle2;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 w-[calc(100%-2.5rem)] max-w-sm animate-toast-enter rounded-xl border border-[#CBDDEE] bg-white p-4 shadow-xl shadow-[#0B1F3A]/10 dark:border-[#1E3A5F] dark:bg-[#0D1E36] dark:shadow-black/40"
    >
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EAF3FB] text-[#2B7CB3] dark:bg-[#132946] dark:text-[#68B8EA]">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-[#0B1F3A] dark:text-[#F1F6FB]">{toast.title}</p>
          <p className="mt-0.5 text-xs leading-relaxed text-[#475D75] dark:text-[#9CB3CC]">
            {toast.description}
          </p>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[#5B738C] transition-colors hover:bg-[#F4F8FC] hover:text-[#0B1F3A] dark:text-[#8CA6C2] dark:hover:bg-[#132946] dark:hover:text-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
