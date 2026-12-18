import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  FileCheck2,
  BookOpen,
  CalendarRange,
  ClipboardList,
  Settings,
  Cross,
  Menu,
  X,
} from 'lucide-react';
import { MODUL_KELAS_10 } from './data/kurikulumKelas10';
import { MODUL_KELAS_11 } from './data/kurikulumKelas11';
import { MODUL_KELAS_12 } from './data/kurikulumKelas12';
import { BANK_SOAL_DEFAULT } from './data/bankSoal';
import {
  DEFAULT_PROFIL_GURU,
  DEFAULT_SISWA,
  DEFAULT_JURNAL,
  DEFAULT_PRESENSI,
  DEFAULT_NILAI,
  DEFAULT_PEMBINAAN,
  buatDefaultPromesJadwal,
} from './data/defaultAdminData';
import DashboardView from './components/DashboardView';
import CpTpAtpKktpView from './components/CpTpAtpKktpView';
import ModulAjarView from './components/ModulAjarView';
import ProtaPromesView from './components/ProtaPromesView';
import AdministrasiGuruView from './components/AdministrasiGuruView';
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

export default function App() {
  const [activeNav, setActiveNav] = useState('dashboard');
  const [adminSubTab, setAdminSubTab] = useState('jurnal');
  const [selectedKelas, setSelectedKelas] = useState(10);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
    exportedAt: new Date().toISOString(),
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
    a.download = `Backup_SIPAK_BP_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleRestoreJson = (data) => {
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

  const navItems = [
    { id: 'dashboard', label: 'Beranda Guru', icon: LayoutDashboard },
    { id: 'kurikulum', label: 'CP, TP, ATP & KKTP', icon: FileCheck2 },
    { id: 'modul', label: 'Materi & Modul Ajar', icon: BookOpen },
    { id: 'prota', label: 'PROTA & PROMES', icon: CalendarRange },
    { id: 'admin', label: 'Administrasi Harian', icon: ClipboardList },
    { id: 'pengaturan', label: 'Identitas & Backup', icon: Settings },
  ];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-slate-50">
      {/* Sidebar Desktop */}
      <aside className="no-print hidden lg:flex lg:w-68 lg:flex-col lg:fixed lg:inset-y-0 bg-slate-950 text-white z-30">
        <div className="flex items-center gap-3 px-5 py-5 border-b border-white/10">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-500 text-slate-950 flex items-center justify-center shadow">
            <Cross className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div>
            <div className="font-extrabold text-base tracking-tight">SIPAK-BP SMA</div>
            <div className="text-[11px] text-slate-400">Modul &amp; Admin Guru PAK</div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeNav === item.id;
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

        <div className="p-4 border-t border-white/10 text-xs">
          <div className="font-bold text-white truncate">{profil.namaGuru}</div>
          <div className="text-[11px] text-slate-400 truncate">{profil.namaSekolah}</div>
          <div className="text-[11px] text-amber-300 mt-0.5">TA {profil.tahunPelajaran}</div>
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header className="no-print lg:hidden sticky top-0 z-30 bg-slate-950 text-white px-4 py-3 flex items-center justify-between shadow">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-amber-400 text-slate-950 flex items-center justify-center">
            <Cross className="w-4 h-4 stroke-[2.5]" />
          </div>
          <div>
            <div className="font-extrabold text-sm leading-tight">SIPAK-BP SMA</div>
            <div className="text-[10px] text-slate-400">Kelas X, XI, XII • TA {profil.tahunPelajaran}</div>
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
            className="w-72 bg-slate-950 text-white h-full p-4 space-y-1.5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-xs font-bold uppercase text-slate-400 px-2 pb-2">Menu Navigasi</div>
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                    activeNav === item.id ? 'bg-blue-600 text-white' : 'text-slate-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 lg:pl-68 flex flex-col min-w-0">
        {/* Top Utility Bar */}
        <div className="no-print sticky top-0 z-20 hidden lg:flex items-center justify-between bg-white/90 backdrop-blur-md border-b border-slate-200 px-6 py-3">
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              {navItems.find((n) => n.id === activeNav)?.label}
            </span>
            <span className="mx-2 text-slate-300">|</span>
            <span className="text-xs font-semibold text-blue-800">
              Pendidikan Agama Kristen &amp; Budi Pekerti — Kelas {selectedKelas} ({selectedKelas === 10 ? 'Fase E' : 'Fase F'})
            </span>
          </div>
          <div className="text-xs text-slate-500">
            {profil.namaSekolah} • TA {profil.tahunPelajaran}
          </div>
        </div>

        <main className="flex-1 p-4 md:p-6 max-w-7xl w-full mx-auto">
          {activeNav === 'dashboard' && (
            <DashboardView
              profil={profil}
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

          {activeNav === 'kurikulum' && (
            <CpTpAtpKktpView
              profil={profil}
              moduls={moduls}
              selectedKelas={selectedKelas}
              setSelectedKelas={setSelectedKelas}
              onSaveModul={handleSaveModul}
              onDeleteModul={handleDeleteModul}
            />
          )}

          {activeNav === 'modul' && (
            <ModulAjarView
              profil={profil}
              moduls={moduls}
              selectedKelas={selectedKelas}
              setSelectedKelas={setSelectedKelas}
              onSaveModul={handleSaveModul}
            />
          )}

          {activeNav === 'prota' && (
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

          {activeNav === 'admin' && (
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

          {activeNav === 'pengaturan' && (
            <PengaturanView
              profil={profil}
              setProfil={setProfil}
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
