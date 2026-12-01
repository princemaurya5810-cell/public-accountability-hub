import React from 'react';
import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export const Toast: React.FC<ToastProps> = ({ message }) => {
  if (!message) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-[132px] left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-md bg-[#141417] border border-[#F59E0B] text-xs font-medium text-[#FAFAFA] shadow-xl flex items-center gap-2 max-w-[90vw]"
    >
      <CheckCircle2 className="w-4 h-4 text-[#34D399] shrink-0" />
      <span className="truncate">{message}</span>
    </div>
  );
};
