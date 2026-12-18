import React, { useState } from 'react';
import {
  Cross,
  ShieldCheck,
  UserCog,
  GraduationCap,
  Eye,
  EyeOff,
  LogIn,
  Lock,
  User,
  Sparkles,
} from 'lucide-react';

const ROLE_CARDS = [
  {
    role: 'super_admin',
    label: 'Super Admin',
    sub: 'Kepsek / Koordinator',
    desc: 'Akses penuh seluruh modul, manajemen akun, hak akses, dan backup sistem.',
    icon: ShieldCheck,
    demoUser: 'superadmin',
    demoPass: 'super123',
    badge: 'bg-amber-100 text-amber-900 border-amber-300',
    ring: 'ring-amber-500 border-amber-400 bg-amber-50/60',
  },
  {
    role: 'admin',
    label: 'Admin',
    sub: 'Guru PAK & BP',
    desc: 'Kelola CP/TP/ATP/KKTP, Modul Ajar, PROTA/PROMES, Jurnal, Nilai & Bank Soal.',
    icon: UserCog,
    demoUser: 'admin',
    demoPass: 'admin123',
    badge: 'bg-blue-100 text-blue-900 border-blue-300',
    ring: 'ring-blue-600 border-blue-500 bg-blue-50/60',
  },
  {
    role: 'user',
    label: 'User',
    sub: 'Siswa / Pembaca',
    desc: 'Akses baca Materi Ajar, Ayat Alkitab, LKPD, Jadwal Semester & Latihan Soal.',
    icon: GraduationCap,
    demoUser: 'user',
    demoPass: 'user123',
    badge: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    ring: 'ring-emerald-600 border-emerald-500 bg-emerald-50/60',
  },
];

export default function LoginView({ profil, accounts, onLoginSuccess }) {
  const [selectedRole, setSelectedRole] = useState('admin');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSelectRole = (card) => {
    setSelectedRole(card.role);
    setErrorMsg('');
  };

  const handleQuickFill = (card) => {
    setSelectedRole(card.role);
    setUsername(card.demoUser);
    setPassword(card.demoPass);
    setErrorMsg('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    const matched = accounts.find(
      (acc) =>
        acc.username.trim().toLowerCase() === username.trim().toLowerCase() &&
        acc.password === password
    );

    if (!matched) {
      setErrorMsg('Username atau kata sandi tidak sesuai. Periksa kembali atau gunakan tombol isi cepat akun demo.');
      return;
    }

    if (matched.aktif === false) {
      setErrorMsg('Akun ini sedang dinonaktifkan oleh Super Admin.');
      return;
    }

    if (matched.role !== selectedRole) {
      const roleName =
        matched.role === 'super_admin' ? 'Super Admin' : matched.role === 'admin' ? 'Admin' : 'User';
      setErrorMsg(`Akun "${matched.username}" terdaftar sebagai ${roleName}. Silakan pilih peran ${roleName} terlebih dahulu.`);
      return;
    }

    onLoginSuccess(matched);
  };

  const activeCard = ROLE_CARDS.find((r) => r.role === selectedRole) || ROLE_CARDS[1];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 flex items-center justify-center p-4 md:p-6">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-white">
        {/* Left Branding Panel */}
        <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-900 p-7 md:p-9 text-white flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-500 text-slate-950 flex items-center justify-center shadow-lg">
                <Cross className="w-6 h-6 stroke-[2.5]" />
              </div>
              <div>
                <div className="text-xl font-extrabold tracking-tight">SIAP-PAK-BP-SMA</div>
                <div className="text-xs text-blue-200">Kurikulum Merdeka • Kelas X, XI &amp; XII</div>
              </div>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-amber-300 mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              BSKAP No. 032/H/KR/2024 • TA {profil.tahunPelajaran}
            </div>

            <h1 className="text-2xl font-extrabold leading-snug">
              Sistem Informasi Administrasi &amp; Pembelajaran PAK &amp; Budi Pekerti
            </h1>
            <p className="text-sm text-blue-100/90 mt-3 leading-relaxed">
              Portal terpadu untuk mengelola CP, TP, ATP, KKTP, Modul Ajar lengkap 34 Bab, PROTA/PROMES, Jurnal Mengajar, Presensi, Buku Nilai Rapor, Bank Soal, dan Pembinaan Rohani.
            </p>
          </div>

          <div className="mt-8 space-y-3">
            <div className="rounded-2xl bg-white/10 border border-white/10 p-4">
              <p className="font-bible text-sm italic text-amber-100 leading-relaxed">
                “Ingatlah akan Penciptamu pada masa mudamu...” — Pengkhotbah 12:1
              </p>
              <div className="mt-2 pt-2 border-t border-white/10 text-xs text-blue-200">
                <div className="font-bold text-white">{profil.namaSekolah}</div>
                <div>{profil.alamatSekolah}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Login Form Panel */}
        <div className="lg:col-span-7 p-6 md:p-9 flex flex-col justify-center">
          <div className="mb-5">
            <h2 className="text-xl font-extrabold text-slate-900">Masuk ke SIAP-PAK-BP-SMA</h2>
            <p className="text-xs text-slate-500 mt-1">
              Pilih peran akses Anda (<strong>Super Admin</strong>, <strong>Admin</strong>, atau <strong>User</strong>), lalu masukkan kredensial akun.
            </p>
          </div>

          {/* 3-Role Selector */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-5">
            {ROLE_CARDS.map((card) => {
              const Icon = card.icon;
              const isSelected = selectedRole === card.role;
              return (
                <button
                  key={card.role}
                  type="button"
                  onClick={() => handleSelectRole(card)}
                  className={`text-left rounded-2xl border p-3 transition cursor-pointer ${
                    isSelected
                      ? `${card.ring} ring-2 shadow-xs`
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <Icon className="w-5 h-5 text-slate-800" />
                    <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${card.badge}`}>
                      {card.label}
                    </span>
                  </div>
                  <div className="text-xs font-extrabold text-slate-900">{card.sub}</div>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{card.desc}</p>
                </button>
              );
            })}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Username ({activeCard.label})
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  placeholder={`Masukkan username ${activeCard.label.toLowerCase()}...`}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 pl-10 pr-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Kata Sandi</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPass ? 'text' : 'password'}
                  required
                  placeholder="Masukkan kata sandi..."
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 pl-10 pr-10 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {errorMsg && (
              <div className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-semibold text-rose-800">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 text-sm shadow-sm transition cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              Masuk sebagai {activeCard.label}
            </button>
          </form>

          {/* Quick Demo Fill */}
          <div className="mt-6 pt-5 border-t border-slate-200">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
              Isi Cepat Akun Bawaan (Klik untuk uji coba peran):
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]">
              {ROLE_CARDS.map((c) => (
                <button
                  key={c.role}
                  type="button"
                  onClick={() => handleQuickFill(c)}
                  className="rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 px-3 py-2 text-left transition cursor-pointer"
                >
                  <div className="font-bold text-slate-900">{c.label}</div>
                  <div className="text-slate-500 font-mono">
                    {c.demoUser} / {c.demoPass}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
