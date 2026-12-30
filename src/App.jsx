import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  FileCheck2,
  BookOpen,
  CalendarRange,
  ClipboardList,
  Settings,
  ShieldCheck,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { MODUL_KELAS_10 } from './data/kurikulumKelas10';
import { MODUL_KELAS_11 } from './data/kurikulumKelas11';
import { MODUL_KELAS_12 } from './data/kurikulumKelas12';
import { BANK_SOAL_DEFAULT } from './data/bankSoal';
import {
  DEFAULT_ACCOUNTS,
  DEFAULT_PROFIL_GURU,
  DEFAULT_SISWA,
  DEFAULT_JURNAL,
  DEFAULT_PRESENSI,
  DEFAULT_NILAI,
  DEFAULT_PEMBINAAN,
  buatDefaultPromesJadwal,
} from './data/defaultAdminData';
import LoginView from './components/LoginView';
import DashboardView from './components/DashboardView';
import CpTpAtpKktpView from './components/CpTpAtpKktpView';
import ModulAjarView from './components/ModulAjarView';
import ProtaPromesView from './components/ProtaPromesView';
import AdministrasiGuruView from './components/AdministrasiGuruView';
import ManajemenAkunView from './components/ManajemenAkunView';
import PengaturanView from './components/PengaturanView';

const ALL_DEFAULT_MODULS = [...MODUL_KELAS_10, ...MODUL_KELAS_11, ...MODUL_KELAS_12];
const STORAGE_PREFIX = 'sipak_bp_v1_';

function usePersistedState(key, defaultValue) {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_PREFIX + key);
      if (saved !== null) return JSON.parse(saved);
    } catch {
      // Fallback to default
    }
    return typeof defaultValue === 'function' ? defaultValue() : defaultValue;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [key, state]);

  return [state, setState];
}

const ROLE_BADGE_MAP = {
  super_admin: { label: 'Super Admin', cls: 'bg-amber-400 text-slate-950' },
  admin: { label: 'Admin (Guru)', cls: 'bg-blue-500 text-white' },
};

export default function App() {
  const [activeNav, setActiveNav] = useState('dashboard');
  const [adminSubTab, setAdminSubTab] = useState('jurnal');
  const [selectedKelas, setSelectedKelas] = useState(10);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [accounts, setAccounts] = usePersistedState('accounts', DEFAULT_ACCOUNTS);
  const [currentUser, setCurrentUser] = usePersistedState('session_user', null);

  const [profil, setProfil] = usePersistedState('profil', DEFAULT_PROFIL_GURU);
  const [moduls, setModuls] = usePersistedState('moduls', ALL_DEFAULT_MODULS);
  const [promesJadwal, setPromesJadwal] = usePersistedState('promes', () =>
    buatDefaultPromesJadwal(ALL_DEFAULT_MODULS)
  );
  const [jurnal, setJurnal] = usePersistedState('jurnal', DEFAULT_JURNAL);
  const [siswa, setSiswa] = usePersistedState('siswa', DEFAULT_SISWA);
  const [presensi, setPresensi] = usePersistedState('presensi', DEFAULT_PRESENSI);
  const [nilai, setNilai] = usePersistedState('nilai', DEFAULT_NILAI);
  const [bankSoal, setBankSoal] = usePersistedState('bankSoal', BANK_SOAL_DEFAULT);
  const [pembinaan, setPembinaan] = usePersistedState('pembinaan', DEFAULT_PEMBINAAN);

  const validAccounts = accounts.filter((a) => a.role === 'super_admin' || a.role === 'admin');
  const validSession =
    currentUser && (currentUser.role === 'super_admin' || currentUser.role === 'admin')
      ? currentUser
      : null;

  const handleLoginSuccess = (account) => {
    setCurrentUser({
      id: account.id,
      nama: account.nama,
      jabatan: account.jabatan,
      username: account.username,
      role: account.role,
      fotoProfil: account.fotoProfil || '',
    });
    setActiveNav('dashboard');
    setAdminSubTab('jurnal');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setMobileMenuOpen(false);
  };

  const handleUpdateProfilePhoto = (photoDataUrl) => {
    if (!validSession) return;
    setCurrentUser({ ...validSession, fotoProfil: photoDataUrl });
    setAccounts((prev) =>
      prev.map((acc) => (acc.id === validSession.id ? { ...acc, fotoProfil: photoDataUrl } : acc))
    );
  };

  const handleNavigate = (tab, subTab) => {
    setActiveNav(tab);
    if (subTab) setAdminSubTab(subTab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveModul = (saved) => {
    setModuls((prev) => {
      const exists = prev.some((m) => m.id === saved.id);
      if (exists) return prev.map((m) => (m.id === saved.id ? saved : m));
      return [...prev, saved];
    });
  };

  const handleDeleteModul = (id) => {
    setModuls((prev) => prev.filter((m) => m.id !== id));
  };

  const handleTogglePromesWeek = (modulId, week) => {
    setPromesJadwal((prev) => {
      const curr = prev[modulId] || [];
      const next = curr.includes(week) ? curr.filter((w) => w !== week) : [...curr, week].sort((a, b) => a - b);
      return { ...prev, [modulId]: next };
    });
  };

  const getExportPayload = () => ({
    app: 'SIAP-PAK-BP-SMA',
    exportedAt: new Date().toISOString(),
    accounts: validAccounts,
    profil,
    moduls,
    promesJadwal,
    jurnal,
    siswa,
    presensi,
    nilai,
    bankSoal,
    pembinaan,
  });

  const handleBackupJson = () => {
    const payload = getExportPayload();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Backup_SIAP-PAK-BP-SMA_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleRestoreJson = (data) => {
    if (Array.isArray(data.accounts)) {
      setAccounts(data.accounts.filter((a) => a.role === 'super_admin' || a.role === 'admin'));
    }
    if (data.profil) setProfil(data.profil);
    if (Array.isArray(data.moduls)) setModuls(data.moduls);
    if (data.promesJadwal) setPromesJadwal(data.promesJadwal);
    if (Array.isArray(data.jurnal)) setJurnal(data.jurnal);
    if (Array.isArray(data.siswa)) setSiswa(data.siswa);
    if (Array.isArray(data.presensi)) setPresensi(data.presensi);
    if (data.nilai) setNilai(data.nilai);
    if (Array.isArray(data.bankSoal)) setBankSoal(data.bankSoal);
    if (Array.isArray(data.pembinaan)) setPembinaan(data.pembinaan);
  };

  const handleResetAll = () => {
    setAccounts(DEFAULT_ACCOUNTS);
    setProfil(DEFAULT_PROFIL_GURU);
    setModuls(ALL_DEFAULT_MODULS);
    setPromesJadwal(buatDefaultPromesJadwal(ALL_DEFAULT_MODULS));
    setJurnal(DEFAULT_JURNAL);
    setSiswa(DEFAULT_SISWA);
    setPresensi(DEFAULT_PRESENSI);
    setNilai(DEFAULT_NILAI);
    setBankSoal(BANK_SOAL_DEFAULT);
    setPembinaan(DEFAULT_PEMBINAAN);
  };

  if (!validSession) {
    return <LoginView profil={profil} accounts={validAccounts} onLoginSuccess={handleLoginSuccess} />;
  }

  const userRole = validSession.role;
  const isSuperAdmin = userRole === 'super_admin';
  const roleMeta = ROLE_BADGE_MAP[userRole] || ROLE_BADGE_MAP.admin;

  const navItems = [
    { id: 'dashboard', label: 'Beranda Guru', icon: LayoutDashboard },
    { id: 'kurikulum', label: 'CP, TP, ATP & KKTP', icon: FileCheck2 },
    { id: 'modul', label: 'Materi & Modul Ajar', icon: BookOpen },
    { id: 'prota', label: 'PROTA & PROMES', icon: CalendarRange },
    { id: 'admin', label: 'Administrasi Harian', icon: ClipboardList },
    ...(isSuperAdmin ? [{ id: 'akun', label: 'Manajemen Akun', icon: ShieldCheck }] : []),
    { id: 'pengaturan', label: isSuperAdmin ? 'Identitas & Backup' : 'Identitas', icon: Settings },
  ];

  const resolvedNav = navItems.some((n) => n.id === activeNav) ? activeNav : 'dashboard';

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-slate-50">
      {/* Sidebar Desktop */}
      <aside className="no-print hidden lg:flex lg:w-68 lg:flex-col lg:fixed lg:inset-y-0 bg-slate-950 text-white z-30">
        <div className="flex items-center gap-3 px-5 py-5 border-b border-white/10">
          <div className="w-10 h-10 rounded-xl bg-white p-1 flex items-center justify-center shadow shrink-0">
            <img
              src="./logo-sekolah.jpg"
              alt="Logo SIAP-PAK-BP-SMA"
              className="w-full h-full object-contain rounded-lg"
            />
          </div>
          <div className="min-w-0">
            <div className="font-extrabold text-sm tracking-tight truncate">SIAP-PAK-BP-SMA</div>
            <div className="text-[11px] text-slate-400 truncate">Admin &amp; Pembelajaran PAK</div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = resolvedNav === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition cursor-pointer ${
                  active
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}

          {/* Quick Grade Filter */}
          <div className="mt-6 pt-5 border-t border-white/10 px-2">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
              Jenjang Kelas Aktif
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {[10, 11, 12].map((k) => (
                <button
                  key={k}
                  onClick={() => setSelectedKelas(k)}
                  className={`rounded-lg py-1.5 text-xs font-bold transition cursor-pointer ${
                    selectedKelas === k
                      ? 'bg-amber-400 text-slate-950'
                      : 'bg-white/10 text-slate-300 hover:bg-white/20'
                  }`}
                >
                  Kls {k}
                </button>
              ))}
            </div>
            <p className="text-[11px] text-slate-400 mt-2">
              {selectedKelas === 10 ? 'Fase E • Kelas X' : `Fase F • Kelas ${selectedKelas}`}
            </p>
          </div>
        </nav>

        <div className="p-4 border-t border-white/10 text-xs space-y-2.5">
          <div className="flex items-center gap-2.5">
            {validSession.fotoProfil ? (
              <img
                src={validSession.fotoProfil}
                alt={validSession.nama}
                className="w-9 h-9 rounded-full object-cover border border-white/25 shrink-0"
              />
            ) : (
              <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center font-bold text-amber-300 shrink-0">
                {(validSession.nama || 'G').charAt(0)}
              </div>
            )}
            <div className="min-w-0">
              <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-extrabold mb-0.5 ${roleMeta.cls}`}>
                {roleMeta.label}
              </span>
              <div className="font-bold text-white truncate">{validSession.nama}</div>
              <div className="text-[11px] text-slate-400 truncate">{profil.namaSekolah}</div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 hover:bg-rose-600/90 text-white py-2 text-xs font-bold transition cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Keluar Akun
          </button>
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header className="no-print lg:hidden sticky top-0 z-30 bg-slate-950 text-white px-4 py-3 flex items-center justify-between shadow">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-white p-0.5 flex items-center justify-center shrink-0">
            <img
              src="./logo-sekolah.jpg"
              alt="Logo"
              className="w-full h-full object-contain rounded"
            />
          </div>
          <div className="min-w-0">
            <div className="font-extrabold text-sm leading-tight truncate">SIAP-PAK-BP-SMA</div>
            <div className="text-[10px] text-slate-400 truncate">
              {roleMeta.label} • {validSession.nama}
            </div>
          </div>
        </div>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-lg bg-white/10 cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="no-print lg:hidden fixed inset-0 z-40 bg-slate-900/60" onClick={() => setMobileMenuOpen(false)}>
          <div
            className="w-72 bg-slate-950 text-white h-full p-4 flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-1.5">
              <div className="text-xs font-bold uppercase text-slate-400 px-2 pb-2">Menu Navigasi</div>
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavigate(item.id)}
                    className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                      resolvedNav === item.id ? 'bg-blue-600 text-white' : 'text-slate-300'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </button>
                );
              })}
            </div>
            <button
              onClick={handleLogout}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-rose-600 text-white py-2.5 text-xs font-bold"
            >
              <LogOut className="w-4 h-4" />
              Keluar ({validSession.username})
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 lg:pl-68 flex flex-col min-w-0">
        {/* Top Utility Bar */}
        <div className="no-print sticky top-0 z-20 hidden lg:flex items-center justify-between bg-white/90 backdrop-blur-md border-b border-slate-200 px-6 py-3">
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              {navItems.find((n) => n.id === resolvedNav)?.label}
            </span>
            <span className="mx-2 text-slate-300">|</span>
            <span className="text-xs font-semibold text-blue-800">
              Pendidikan Agama Kristen &amp; Budi Pekerti — Kelas {selectedKelas} ({selectedKelas === 10 ? 'Fase E' : 'Fase F'})
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-600">
            <span>{profil.namaSekolah} • TA {profil.tahunPelajaran}</span>
            <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${roleMeta.cls}`}>
              {roleMeta.label}
            </span>
          </div>
        </div>

        <main className="flex-1 p-4 md:p-6 max-w-7xl w-full mx-auto">
          {resolvedNav === 'dashboard' && (
            <DashboardView
              profil={profil}
              currentUser={validSession}
              onUpdateProfilePhoto={handleUpdateProfilePhoto}
              moduls={moduls}
              siswa={siswa}
              jurnal={jurnal}
              nilai={nilai}
              bankSoal={bankSoal}
              pembinaan={pembinaan}
              selectedKelas={selectedKelas}
              setSelectedKelas={setSelectedKelas}
              onNavigate={handleNavigate}
            />
          )}

          {resolvedNav === 'kurikulum' && (
            <CpTpAtpKktpView
              profil={profil}
              moduls={moduls}
              selectedKelas={selectedKelas}
              setSelectedKelas={setSelectedKelas}
              onSaveModul={handleSaveModul}
              onDeleteModul={handleDeleteModul}
            />
          )}

          {resolvedNav === 'modul' && (
            <ModulAjarView
              profil={profil}
              moduls={moduls}
              selectedKelas={selectedKelas}
              setSelectedKelas={setSelectedKelas}
              onSaveModul={handleSaveModul}
            />
          )}

          {resolvedNav === 'prota' && (
            <ProtaPromesView
              profil={profil}
              moduls={moduls}
              selectedKelas={selectedKelas}
              setSelectedKelas={setSelectedKelas}
              promesJadwal={promesJadwal}
              onToggleWeek={handleTogglePromesWeek}
              onResetPromes={() => setPromesJadwal(buatDefaultPromesJadwal(moduls))}
            />
          )}

          {resolvedNav === 'admin' && (
            <AdministrasiGuruView
              profil={profil}
              moduls={moduls}
              selectedKelas={selectedKelas}
              setSelectedKelas={setSelectedKelas}
              initialSubTab={adminSubTab}
              onChangeSubTab={setAdminSubTab}
              jurnal={jurnal}
              setJurnal={setJurnal}
              siswa={siswa}
              setSiswa={setSiswa}
              presensi={presensi}
              setPresensi={setPresensi}
              nilai={nilai}
              setNilai={setNilai}
              bankSoal={bankSoal}
              setBankSoal={setBankSoal}
              pembinaan={pembinaan}
              setPembinaan={setPembinaan}
            />
          )}

          {resolvedNav === 'akun' && isSuperAdmin && (
            <ManajemenAkunView
              accounts={validAccounts}
              setAccounts={setAccounts}
              currentUser={validSession}
            />
          )}

          {resolvedNav === 'pengaturan' && (
            <PengaturanView
              profil={profil}
              setProfil={setProfil}
              userRole={userRole}
              getExportPayload={getExportPayload}
              onBackupJson={handleBackupJson}
              onRestoreJson={handleRestoreJson}
              onResetAll={handleResetAll}
            />
          )}
        </main>
      </div>
    </div>
  );
}
