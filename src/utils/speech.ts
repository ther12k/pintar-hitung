/**
 * Membacakan teks bahasa Indonesia menggunakan Web Speech API jika didukung browser.
 * Aman dijalankan di tablet maupun desktop tanpa error jika speechSynthesis tidak tersedia.
 */
export function speakIndonesian(text: string): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'id-ID';
    utterance.rate = 0.92;
    utterance.pitch = 1.05;
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    return false;
  }
}
