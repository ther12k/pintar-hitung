import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Membacakan teks bahasa Inggris dengan Web Speech API. Jika browser tidak
 * mendukung sintesis suara, `supported` bernilai false dan tombol suara
 * sebaiknya tidak ditampilkan.
 */
export function useEnglishSpeech() {
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [speaking, setSpeaking] = useState<string | null>(null);
  const run = useRef(0);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!supported) return;
    return () => {
      window.clearTimeout(timer.current);
      window.speechSynthesis.cancel();
    };
  }, [supported]);

  const stop = useCallback(() => {
    if (!supported) return;
    run.current += 1;
    window.clearTimeout(timer.current);
    window.speechSynthesis.cancel();
    setSpeaking(null);
  }, [supported]);

  // `cancel()` lalu `speak()` berturut-turut kadang ditelan Chromium, jadi beri jeda singkat.
  const speak = useCallback((key: string, lines: string[]) => {
    if (!supported) return;
    stop();
    if (lines.length === 0) return;
    const current = ++run.current;
    timer.current = window.setTimeout(() => {
      lines.forEach((line, index) => {
        const utterance = new SpeechSynthesisUtterance(line);
        utterance.lang = 'en-US';
        utterance.rate = 0.85;
        const active = () => run.current === current;
        if (index === 0) utterance.onstart = () => { if (active()) setSpeaking(key); };
        utterance.onend = utterance.onerror = () => { if (active() && index === lines.length - 1) setSpeaking(null); };
        window.speechSynthesis.speak(utterance);
      });
    }, 60);
  }, [supported, stop]);

  const toggle = useCallback((key: string, lines: string[] = [key]) => {
    if (speaking === key) stop();
    else speak(key, lines);
  }, [speaking, speak, stop]);

  return { supported, speaking, toggle, stop };
}

export type EnglishSpeech = ReturnType<typeof useEnglishSpeech>;
