import confetti from 'canvas-confetti';
import type { CelebrationKind } from '../domain/celebration';

const CELEBRATION_COLORS = ['#0284C7', '#10B981', '#F59E0B', '#F43F5E', '#4F46E5'];

/**
 * Memicu animasi confetti berbasis pustaka canvas-confetti.
 * Otomatis menghormati preferensi aksesibilitas prefers-reduced-motion.
 */
export function fireCelebrationConfetti(kind: CelebrationKind): void {
  if (typeof window === 'undefined') return;
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return;

  try {
    if (kind === 'new-badge') {
      confetti({
        particleCount: 85,
        spread: 72,
        origin: { y: 0.62 },
        colors: CELEBRATION_COLORS,
        disableForReducedMotion: true,
      });
      return;
    }

    // Skor sempurna 100% atau gabungan 100% + lencana baru: semburan kanan-kiri meriah
    confetti({
      particleCount: 95,
      spread: 80,
      origin: { y: 0.6 },
      colors: CELEBRATION_COLORS,
      disableForReducedMotion: true,
    });

    window.setTimeout(() => {
      confetti({
        particleCount: 60,
        angle: 60,
        spread: 55,
        origin: { x: 0.05, y: 0.68 },
        colors: CELEBRATION_COLORS,
        disableForReducedMotion: true,
      });
      confetti({
        particleCount: 60,
        angle: 120,
        spread: 55,
        origin: { x: 0.95, y: 0.68 },
        colors: CELEBRATION_COLORS,
        disableForReducedMotion: true,
      });
    }, 240);

    if (kind === 'perfect-and-badge') {
      window.setTimeout(() => {
        confetti({
          particleCount: 75,
          spread: 95,
          origin: { y: 0.5 },
          colors: CELEBRATION_COLORS,
          disableForReducedMotion: true,
        });
      }, 520);
    }
  } catch {
    // Abaikan jika canvas 2D tidak tersedia pada lingkungan headless tertentu
  }
}
