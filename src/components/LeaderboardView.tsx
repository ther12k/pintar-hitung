import { useState } from 'react';
import {
  Award,
  BookOpen,
  Boxes,
  Check,
  Edit3,
  Flame,
  Layers,
  ListOrdered,
  Lock,
  Maximize2,
  Minus,
  Palette,
  Pencil,
  Plus,
  Puzzle,
  Scale,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Trophy,
} from 'lucide-react';
import { buildRankedLeaderboard } from '../domain/adaptiveEngine';
import { BADGES } from '../domain/curriculum';
import type { BadgeDefinition, StudentProfile, StudentProgressState } from '../domain/types';

interface LeaderboardViewProps {
  progress: StudentProgressState;
  onUpdateProfile: (patch: Partial<StudentProfile>) => void;
}

const AVATAR_COLORS: Record<StudentProfile['avatarColor'], { bg: string; text: string; label: string }> = {
  sky: { bg: 'bg-sky-600', text: 'text-white', label: 'Biru Langit' },
  emerald: { bg: 'bg-emerald-600', text: 'text-white', label: 'Hijau Daun' },
  amber: { bg: 'bg-amber-500', text: 'text-white', label: 'Kuning Cerah' },
  rose: { bg: 'bg-rose-500', text: 'text-white', label: 'Merah Muda' },
  indigo: { bg: 'bg-indigo-600', text: 'text-white', label: 'Ungu Indigo' },
};

function renderBadgeIcon(name: BadgeDefinition['iconName']) {
  switch (name) {
    case 'cube':
      return <Boxes className="w-6 h-6" />;
    case 'book':
      return <BookOpen className="w-6 h-6" />;
    case 'pencil':
      return <Pencil className="w-6 h-6" />;
    case 'layers':
      return <Layers className="w-6 h-6" />;
    case 'target':
      return <Target className="w-6 h-6" />;
    case 'scale':
      return <Scale className="w-6 h-6" />;
    case 'list':
      return <ListOrdered className="w-6 h-6" />;
    case 'plus':
      return <Plus className="w-6 h-6" />;
    case 'sparkles':
      return <Sparkles className="w-6 h-6" />;
    case 'puzzle':
      return <Puzzle className="w-6 h-6" />;
    case 'minus':
      return <Minus className="w-6 h-6" />;
    case 'shield':
      return <ShieldCheck className="w-6 h-6" />;
    case 'search':
      return <Search className="w-6 h-6" />;
    case 'palette':
      return <Palette className="w-6 h-6" />;
    case 'maximize':
      return <Maximize2 className="w-6 h-6" />;
    case 'trending':
      return <TrendingUp className="w-6 h-6" />;
    case 'flame':
      return <Flame className="w-6 h-6" />;
    case 'trophy':
      return <Trophy className="w-6 h-6" />;
    default:
      return <Star className="w-6 h-6" />;
  }
}

export function LeaderboardView({ progress, onUpdateProfile }: LeaderboardViewProps) {
  const [timeframe, setTimeframe] = useState<'weekly' | 'all-time'>('weekly');
  const [editingProfile, setEditingProfile] = useState<boolean>(false);
  const [draftName, setDraftName] = useState<string>(progress.profile.name);
  const [draftClass, setDraftClass] = useState<string>(progress.profile.className);
  const [draftColor, setDraftColor] = useState<StudentProfile['avatarColor']>(
    progress.profile.avatarColor,
  );

  const ranked = buildRankedLeaderboard(progress, timeframe);
  const myRankIndex = ranked.findIndex((r) => r.isCurrentUser);
  const topThree = ranked.slice(0, 3);

  const handleSaveProfile = () => {
    const cleanName = draftName.trim() || progress.profile.name;
    const cleanClass = draftClass.trim() || progress.profile.className;
    onUpdateProfile({
      name: cleanName,
      className: cleanClass,
      avatarColor: draftColor,
    });
    setEditingProfile(false);
  };

  return (
    <div className="space-y-8">
      {/* Header + Filter Switch */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-sm font-semibold text-sky-700">Motivasi Belajar · SD Nusantara</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
            Papan Peringkat & Lencana
          </h1>
          <p className="text-sm text-slate-600 tabular-nums">
            Peringkat {progress.profile.name} saat ini:{' '}
            <strong className="text-slate-900">#{myRankIndex + 1}</strong> dari {ranked.length}{' '}
            siswa · {timeframe === 'weekly' ? `${progress.weeklyXp} XP minggu ini` : `${progress.xp} total XP`}
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-200/75 rounded-xl self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setTimeframe('weekly')}
            className={`min-h-[40px] px-4 py-1.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
              timeframe === 'weekly'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Minggu Ini
          </button>
          <button
            type="button"
            onClick={() => setTimeframe('all-time')}
            className={`min-h-[40px] px-4 py-1.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
              timeframe === 'all-time'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Semua Waktu
          </button>
        </div>
      </div>

      {/* Main Split: Leaderboard (7 cols) + Profile & Badges (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-5">
          {/* Top 3 Podium Cards */}
          <div className="grid grid-cols-3 gap-3">
            {topThree.map((entry, idx) => {
              const score = timeframe === 'weekly' ? entry.weeklyXp : entry.xp;
              const av = AVATAR_COLORS[entry.avatarColor];
              const medalAccent =
                idx === 0
                  ? 'border-amber-300 bg-amber-50/60'
                  : idx === 1
                    ? 'border-slate-300 bg-slate-50'
                    : 'border-orange-200 bg-orange-50/40';
              return (
                <div
                  key={entry.id}
                  className={`rounded-2xl border p-4 text-center space-y-2 ${medalAccent}`}
                >
                  <p className="font-mono text-xs font-extrabold text-slate-600 tabular-nums">
                    Juara #{idx + 1}
                  </p>
                  <div
                    className={`w-12 h-12 rounded-2xl mx-auto flex items-center justify-center font-display text-lg font-extrabold ${av.bg} ${av.text}`}
                  >
                    {entry.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="font-display font-bold text-sm text-slate-900 truncate">
                      {entry.name}
                    </p>
                    <p className="text-xs text-slate-500">{entry.className}</p>
                  </div>
                  <p className="font-mono text-base font-extrabold text-sky-800 tabular-nums">
                    {score} XP
                  </p>
                </div>
              );
            })}
          </div>

          {/* Full Ranked Table */}
          <div className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold text-slate-500">
                    <th className="py-3.5 pl-5 pr-3">Peringkat</th>
                    <th className="py-3.5 px-3">Siswa</th>
                    <th className="py-3.5 px-3 text-right">Bintang</th>
                    <th className="py-3.5 pl-3 pr-5 text-right">
                      {timeframe === 'weekly' ? 'XP Minggu Ini' : 'Total XP'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {ranked.map((entry, idx) => {
                    const score = timeframe === 'weekly' ? entry.weeklyXp : entry.xp;
                    const av = AVATAR_COLORS[entry.avatarColor];
                    return (
                      <tr
                        key={entry.id}
                        className={entry.isCurrentUser ? 'bg-sky-50/80 font-semibold' : 'bg-white'}
                      >
                        <td className="py-3.5 pl-5 pr-3 font-mono font-bold text-slate-700 tabular-nums">
                          #{idx + 1}
                        </td>
                        <td className="py-3.5 px-3">
                          <div className="flex items-center gap-3">
                            <span
                              className={`w-9 h-9 rounded-xl flex items-center justify-center font-display font-bold text-sm shrink-0 ${av.bg} ${av.text}`}
                            >
                              {entry.name.charAt(0).toUpperCase()}
                            </span>
                            <div>
                              <p className="text-slate-900 font-semibold leading-tight">
                                {entry.name}
                                {entry.isCurrentUser ? ' (Kamu)' : ''}
                              </p>
                              <p className="text-xs text-slate-500">{entry.className}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-3 text-right font-mono tabular-nums text-amber-700 font-semibold">
                          {entry.stars} ★
                        </td>
                        <td className="py-3.5 pl-3 pr-5 text-right font-mono font-bold text-slate-900 tabular-nums">
                          {score} XP
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column: Profile Card & Badges Collection */}
        <div className="lg:col-span-5 space-y-5">
          {/* Student Profile Card */}
          <section className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-slate-900">Profil Siswa</h2>
              {!editingProfile && (
                <button
                  type="button"
                  onClick={() => {
                    setDraftName(progress.profile.name);
                    setDraftClass(progress.profile.className);
                    setDraftColor(progress.profile.avatarColor);
                    setEditingProfile(true);
                  }}
                  className="min-h-[40px] px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  Ubah Profil
                </button>
              )}
            </div>

            {editingProfile ? (
              <div className="space-y-4">
                <div>
                  <label htmlFor="student-name-input" className="block text-xs font-semibold text-slate-600 mb-1">
                    Nama Panggilan Anak
                  </label>
                  <input
                    id="student-name-input"
                    type="text"
                    value={draftName}
                    onChange={(e) => setDraftName(e.target.value)}
                    maxLength={28}
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 focus:border-sky-600 focus:outline-none text-sm font-semibold text-slate-900"
                  />
                </div>
                <div>
                  <label htmlFor="student-class-input" className="block text-xs font-semibold text-slate-600 mb-1">
                    Kelas
                  </label>
                  <input
                    id="student-class-input"
                    type="text"
                    value={draftClass}
                    onChange={(e) => setDraftClass(e.target.value)}
                    maxLength={16}
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 focus:border-sky-600 focus:outline-none text-sm font-semibold text-slate-900"
                  />
                </div>
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-slate-600">Warna Avatar</p>
                  <div className="flex flex-wrap gap-2">
                    {(Object.keys(AVATAR_COLORS) as StudentProfile['avatarColor'][]).map((colorKey) => (
                      <button
                        key={colorKey}
                        type="button"
                        aria-label={`Pilih warna ${AVATAR_COLORS[colorKey].label}`}
                        onClick={() => setDraftColor(colorKey)}
                        className={`w-10 h-10 rounded-xl ${AVATAR_COLORS[colorKey].bg} flex items-center justify-center text-white transition-transform ${
                          draftColor === colorKey ? 'ring-2 ring-offset-2 ring-slate-900 scale-105' : ''
                        }`}
                      >
                        {draftColor === colorKey && <Check className="w-5 h-5" />}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handleSaveProfile}
                    className="min-h-[44px] px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold transition-colors"
                  >
                    Simpan Profil
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingProfile(false)}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold transition-colors"
                  >
                    Batal
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center font-display text-2xl font-extrabold shrink-0 ${
                    AVATAR_COLORS[progress.profile.avatarColor].bg
                  } ${AVATAR_COLORS[progress.profile.avatarColor].text}`}
                >
                  {progress.profile.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-display text-xl font-bold text-slate-900">
                    {progress.profile.name}
                  </p>
                  <p className="text-sm text-slate-600 tabular-nums">
                    {progress.profile.className} · {progress.xp} XP · {progress.stars} Bintang
                  </p>
                </div>
              </div>
            )}
          </section>

          {/* Badges Showcase */}
          <section className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-500" />
                <h2 className="font-display text-lg font-bold text-slate-900">Koleksi Lencana</h2>
              </div>
              <span className="text-xs font-semibold text-slate-500 tabular-nums">
                {progress.unlockedBadgeIds.length}/{BADGES.length} terbuka
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {[...BADGES]
                .sort(
                  (a, b) =>
                    Number(progress.unlockedBadgeIds.includes(b.id)) -
                    Number(progress.unlockedBadgeIds.includes(a.id)),
                )
                .map((badge) => {
                const isUnlocked = progress.unlockedBadgeIds.includes(badge.id);
                return (
                  <div
                    key={badge.id}
                    className={`rounded-2xl border p-3.5 flex items-center gap-3.5 ${
                      isUnlocked
                        ? 'bg-amber-50/45 border-amber-200'
                        : 'bg-slate-50 border-slate-200/80 opacity-70'
                    }`}
                  >
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                        isUnlocked
                          ? 'bg-amber-500 text-white'
                          : 'bg-slate-200 text-slate-500'
                      }`}
                    >
                      {isUnlocked ? renderBadgeIcon(badge.iconName) : <Lock className="w-5 h-5" />}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-900">{badge.title}</p>
                      <p className="text-xs text-slate-600 leading-snug">{badge.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
