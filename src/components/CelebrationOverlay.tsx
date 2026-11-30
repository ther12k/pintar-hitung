import { useEffect } from 'react';
import { Award, Sparkles, Trophy, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { CelebrationPayload } from '../domain/celebration';

interface CelebrationOverlayProps {
  celebration: CelebrationPayload | null;
  onDismiss: () => void;
}

export function CelebrationOverlay({ celebration, onDismiss }: CelebrationOverlayProps) {
  useEffect(() => {
    if (!celebration) return;
    const timer = window.setTimeout(() => {
      onDismiss();
    }, 6500);
    return () => window.clearTimeout(timer);
  }, [celebration, onDismiss]);

  return (
    <AnimatePresence>
      {celebration && (
        <div
          className="fixed top-16 md:top-20 left-0 right-0 z-50 px-4 pointer-events-none flex justify-center"
          role="status"
          aria-live="polite"
          data-testid="celebration-banner"
        >
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto w-full max-w-lg rounded-2xl bg-white border-2 border-amber-300 shadow-lg p-4 sm:p-5 flex items-start gap-3.5"
          >
            <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center shrink-0">
              {celebration.kind === 'new-badge' ? (
                <Award className="w-6 h-6" />
              ) : celebration.kind === 'perfect-quiz' ? (
                <Trophy className="w-6 h-6" />
              ) : (
                <Sparkles className="w-6 h-6" />
              )}
            </div>

            <div className="flex-1 min-w-0 space-y-1">
              <p className="font-display text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                {celebration.title}
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">{celebration.message}</p>
            </div>

            <button
              type="button"
              aria-label="Tutup ucapan perayaan"
              onClick={onDismiss}
              className="min-w-[40px] min-h-[40px] rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center transition-colors shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
