import type { PlaceValueBreakdown } from './types';

const SATUAN_WORDS = [
  '',
  'satu',
  'dua',
  'tiga',
  'empat',
  'lima',
  'enam',
  'tujuh',
  'delapan',
  'sembilan',
];

/**
 * Mengubah bilangan cacah 0 sampai 1.000 menjadi nama bilangan baku bahasa Indonesia.
 * Menangani aturan khusus: 0 (nol), 10 (sepuluh), 11 (sebelas), 12-19 (... belas),
 * 100 (seratus), dan 1.000 (seribu).
 */
export function terbilang(n: number): string {
  const num = Math.round(n);
  if (num < 0 || num > 1000) {
    throw new RangeError(`Bilangan harus berada di rentang 0 sampai 1000, diterima: ${n}`);
  }
  if (num === 0) return 'nol';
  if (num === 1000) return 'seribu';

  const parts: string[] = [];
  const ratusan = Math.floor(num / 100);
  const sisa = num % 100;

  if (ratusan === 1) {
    parts.push('seratus');
  } else if (ratusan > 1) {
    parts.push(`${SATUAN_WORDS[ratusan]} ratus`);
  }

  if (sisa > 0) {
    if (sisa < 10) {
      parts.push(SATUAN_WORDS[sisa]);
    } else if (sisa === 10) {
      parts.push('sepuluh');
    } else if (sisa === 11) {
      parts.push('sebelas');
    } else if (sisa < 20) {
      parts.push(`${SATUAN_WORDS[sisa - 10]} belas`);
    } else {
      const puluhan = Math.floor(sisa / 10);
      const satuan = sisa % 10;
      parts.push(`${SATUAN_WORDS[puluhan]} puluh`);
      if (satuan > 0) {
        parts.push(SATUAN_WORDS[satuan]);
      }
    }
  }

  return parts.join(' ');
}

/**
 * Kapitalisasi huruf pertama untuk tampilan di tabel atau kartu (mis. "Seratus dua puluh lima").
 */
export function terbilangKapital(n: number): string {
  const word = terbilang(n);
  return word.charAt(0).toUpperCase() + word.slice(1);
}

/**
 * Memformat lambang bilangan sesuai ejaan Indonesia (1.000 dengan titik pemisah ribuan).
 */
export function formatLambangBilangan(n: number): string {
  const num = Math.round(n);
  if (num >= 1000) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }
  return String(num);
}

/**
 * Menghasilkan bentuk panjang sesuai Smart MATIKA halaman 11:
 * contoh: 265 -> "200 + 60 + 5", 309 -> "300 + 0 + 9", 690 -> "600 + 90 + 0", 1000 -> "1.000 + 0 + 0 + 0".
 */
export function bentukPanjang(n: number): string {
  const num = Math.round(n);
  if (num === 1000) {
    return '1.000 + 0 + 0 + 0';
  }
  if (num < 100) {
    const puluhan = Math.floor(num / 10) * 10;
    const satuan = num % 10;
    if (num < 10) return String(satuan);
    return `${puluhan} + ${satuan}`;
  }
  const ratusan = Math.floor(num / 100) * 100;
  const puluhan = Math.floor((num % 100) / 10) * 10;
  const satuan = num % 10;
  return `${ratusan} + ${puluhan} + ${satuan}`;
}

/**
 * Mengurai bilangan 0..1000 ke dalam nilai tempat lengkap untuk visualisasi kubus dan panduan langkah.
 */
export function uraiNilaiTempat(n: number): PlaceValueBreakdown {
  const num = Math.max(0, Math.min(1000, Math.round(n)));
  const ribuan = Math.floor(num / 1000);
  const ratusan = Math.floor((num % 1000) / 100);
  const puluhan = Math.floor((num % 100) / 10);
  const satuan = num % 10;

  return {
    value: num,
    ribuan,
    ratusan,
    puluhan,
    satuan,
    ribuanValue: ribuan * 1000,
    ratusanValue: ratusan * 100,
    puluhanValue: puluhan * 10,
    satuanValue: satuan,
    expandedForm: bentukPanjang(num),
    wordForm: terbilang(num),
    formattedNumber: formatLambangBilangan(num),
  };
}

/**
 * Menormalkan jawaban teks siswa (huruf kecil, spasi tunggal, menerima "satu ribu" setara "seribu").
 */
export function normalizeJawabanKata(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/^satu ribu$/, 'seribu');
}

/**
 * Mengonversi input angka siswa (misalnya "1.000", "1000", " 249 ") menjadi string angka murni.
 */
export function parseAngkaInput(input: string): number | null {
  const cleaned = input.trim().replace(/[.\s,]/g, '');
  if (!/^\d+$/.test(cleaned)) {
    return null;
  }
  const parsed = Number.parseInt(cleaned, 10);
  if (Number.isNaN(parsed)) return null;
  return parsed;
}
