import { Info } from 'lucide-react';

export default function Toast({ message }) {
  if (!message) return null;

  return (
    <div className="fixed bottom-24 right-4 sm:bottom-28 sm:right-6 z-[70] max-w-sm bg-purpura-950/92 backdrop-blur-md text-white px-5 py-4 rounded-3xl shadow-2xl border border-white/20 flex items-start gap-3">
      <Info className="w-5 h-5 text-coral-400 shrink-0 mt-0.5" />
      <p className="text-xs sm:text-sm leading-relaxed">{message}</p>
    </div>
  );
}

