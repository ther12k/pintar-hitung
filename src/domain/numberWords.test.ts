import test from 'node:test';
import assert from 'node:assert/strict';
import {
  bentukPanjang,
  formatLambangBilangan,
  normalizeJawabanKata,
  parseAngkaInput,
  terbilang,
  terbilangKapital,
  uraiNilaiTempat,
} from './numberWords';

test('terbilang handles textbook Tabel 1.1 and Tabel 1.2 numbers accurately', () => {
  assert.equal(terbilang(0), 'nol');
  assert.equal(terbilang(75), 'tujuh puluh lima');
  assert.equal(terbilang(109), 'seratus sembilan');
  assert.equal(terbilang(114), 'seratus empat belas');
  assert.equal(terbilang(125), 'seratus dua puluh lima');
  assert.equal(terbilang(150), 'seratus lima puluh');
  assert.equal(terbilang(249), 'dua ratus empat puluh sembilan');
  assert.equal(terbilang(411), 'empat ratus sebelas');
  assert.equal(terbilang(513), 'lima ratus tiga belas');
  assert.equal(terbilang(707), 'tujuh ratus tujuh');
  assert.equal(terbilang(780), 'tujuh ratus delapan puluh');
  assert.equal(terbilang(801), 'delapan ratus satu');
  assert.equal(terbilang(900), 'sembilan ratus');
  assert.equal(terbilang(995), 'sembilan ratus sembilan puluh lima');
  assert.equal(terbilang(1000), 'seribu');
  assert.equal(terbilangKapital(125), 'Seratus dua puluh lima');
});

test('terbilang throws on out-of-range inputs', () => {
  assert.throws(() => terbilang(-1), RangeError);
  assert.throws(() => terbilang(1001), RangeError);
});

test('bentukPanjang matches Smart MATIKA Hal. 11 format including zeros', () => {
  assert.equal(bentukPanjang(265), '200 + 60 + 5');
  assert.equal(bentukPanjang(309), '300 + 0 + 9');
  assert.equal(bentukPanjang(690), '600 + 90 + 0');
  assert.equal(bentukPanjang(803), '800 + 0 + 3');
  assert.equal(bentukPanjang(1000), '1.000 + 0 + 0 + 0');
});

test('uraiNilaiTempat decomposes place values and formats 1.000 correctly', () => {
  const b522 = uraiNilaiTempat(522);
  assert.equal(b522.ratusan, 5);
  assert.equal(b522.puluhan, 2);
  assert.equal(b522.satuan, 2);
  assert.equal(b522.ratusanValue, 500);
  assert.equal(b522.expandedForm, '500 + 20 + 2');

  const b1000 = uraiNilaiTempat(1000);
  assert.equal(b1000.ribuan, 1);
  assert.equal(b1000.ratusan, 0);
  assert.equal(b1000.formattedNumber, '1.000');
  assert.equal(formatLambangBilangan(1000), '1.000');
});

test('input normalization accepts common Indonesian student variations', () => {
  assert.equal(normalizeJawabanKata('  Satu   Ribu '), 'seribu');
  assert.equal(normalizeJawabanKata('Seratus   Sembilan'), 'seratus sembilan');
  assert.equal(parseAngkaInput('1.000'), 1000);
  assert.equal(parseAngkaInput(' 249 '), 249);
  assert.equal(parseAngkaInput('abc'), null);
});
