import React, { useState } from 'react';
import { ShieldCheck, UserPlus, Trash2, KeyRound, CheckCircle2, XCircle } from 'lucide-react';

const ROLE_LABELS = {
  super_admin: { label: 'Super Admin', badge: 'bg-amber-100 text-amber-900 border-amber-300' },
  admin: { label: 'Admin (Guru PAK)', badge: 'bg-blue-100 text-blue-900 border-blue-300' },
  user: { label: 'User (Siswa/Tamu)', badge: 'bg-emerald-100 text-emerald-900 border-emerald-300' },
};

export default function ManajemenAkunView({ accounts, setAccounts, currentUser }) {
  const [form, setForm] = useState({
    nama: '',
    jabatan: '',
    username: '',
    password: '',
    role: 'admin',
  });
  const [msg, setMsg] = useState('');

  const handleAddAccount = (e) => {
    e.preventDefault();
    setMsg('');
    const uname = form.username.trim().toLowerCase();
    if (!uname || !form.password.trim() || !form.nama.trim()) return;
    if (accounts.some((a) => a.username.toLowerCase() === uname)) {
      setMsg(`Username "${uname}" sudah digunakan.`);
      return;
    }

    const newAcc = {
      id: `acc-${Date.now()}`,
      nama: form.nama.trim(),
      jabatan: form.jabatan.trim() || ROLE_LABELS[form.role].label,
      username: uname,
      password: form.password,
      role: form.role,
      aktif: true,
    };
    setAccounts([...accounts, newAcc]);
    setForm({ nama: '', jabatan: '', username: '', password: '', role: 'admin' });
    setMsg(`Akun "${uname}" berhasil ditambahkan.`);
  };

  const toggleActive = (id) => {
    const target = accounts.find((a) => a.id === id);
    if (!target) return;
    if (target.id === currentUser.id) {
      alert('Anda tidak dapat menonaktifkan akun yang sedang digunakan.');
      return;
    }
    setAccounts(accounts.map((a) => (a.id === id ? { ...a, aktif: !a.aktif } : a)));
  };

  const handleResetPassword = (id) => {
    const newPass = window.prompt('Masukkan kata sandi baru untuk akun ini:');
    if (!newPass || !newPass.trim()) return;
    setAccounts(accounts.map((a) => (a.id === id ? { ...a, password: newPass.trim() } : a)));
    alert('Kata sandi berhasil diperbarui.');
  };

  const handleDelete = (id) => {
    const target = accounts.find((a) => a.id === id);
    if (!target) return;
    if (target.id === currentUser.id) {
      alert('Tidak dapat menghapus akun yang sedang login.');
      return;
    }
    if (
      target.role === 'super_admin' &&
      accounts.filter((a) => a.role === 'super_admin' && a.aktif).length <= 1
    ) {
      alert('Minimal harus ada satu Super Admin aktif.');
      return;
    }
    if (window.confirm(`Hapus akun "${target.username}" (${target.nama})?`)) {
      setAccounts(accounts.filter((a) => a.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Matriks Hak Akses */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-4 mb-4">
          <div className="rounded-xl bg-amber-100 p-2.5 text-amber-900">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">Manajemen Akun &amp; Hak Akses (Super Admin)</h2>
            <p className="text-xs text-slate-500">
              Kelola pengguna SIAP-PAK-BP-SMA beserta tingkat kewenangan Super Admin, Admin (Guru PAK), dan User (Siswa/Pembaca).
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4">
            <div className="font-extrabold text-amber-950 mb-1">1. Super Admin</div>
            <p className="text-slate-700 leading-relaxed">
              Akses penuh seluruh sistem: Manajemen Akun &amp; Reset Sandi, Identitas Sekolah, Backup/Sync GitHub, Kurikulum (CP/TP/ATP/KKTP), Modul Ajar, PROTA/PROMES, serta seluruh Administrasi Guru.
            </p>
          </div>
          <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4">
            <div className="font-extrabold text-blue-950 mb-1">2. Admin (Guru PAK &amp; BP)</div>
            <p className="text-slate-700 leading-relaxed">
              Mengelola CP/TP/ATP/KKTP, mengedit Modul Ajar &amp; LKPD, mengatur PROTA/PROMES, mencatat Jurnal, Presensi, Buku Nilai &amp; Rapor, Bank Soal, Konseling, dan Identitas/Sync GitHub.
            </p>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
            <div className="font-extrabold text-emerald-950 mb-1">3. User (Siswa / Pembaca)</div>
            <p className="text-slate-700 leading-relaxed">
              Mode baca &amp; belajar: melihat CP/TP/ATP/KKTP, membaca Materi &amp; Ayat Alkitab, mengunduh/mencetak LKPD, melihat Jadwal Semester, serta mengerjakan Latihan Soal tanpa akses data nilai/konseling guru.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form Tambah Akun */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
            <UserPlus className="w-4 h-4 text-blue-700" />
            Tambah Akun Pengguna Baru
          </h3>
          <form onSubmit={handleAddAccount} className="space-y-3 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Nama Lengkap</label>
              <input
                required
                placeholder="Contoh: Pdt. Esther Nainggolan, S.Th."
                value={form.nama}
                onChange={(e) => setForm({ ...form, nama: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3 py-2"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Peran / Role</label>
              <select
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 font-semibold"
              >
                <option value="super_admin">Super Admin</option>
                <option value="admin">Admin (Guru PAK)</option>
                <option value="user">User (Siswa / Pembaca)</option>
              </select>
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Jabatan / Keterangan Kelas</label>
              <input
                placeholder="Contoh: Guru PAK Kelas XI / Siswa X-1"
                value={form.jabatan}
                onChange={(e) => setForm({ ...form, jabatan: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3 py-2"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Username</label>
                <input
                  required
                  placeholder="username"
                  value={form.username}
                  onChange={(e) => setForm({ ...form, username: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Kata Sandi</label>
                <input
                  required
                  type="text"
                  placeholder="minimal 6 karakter"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2"
                />
              </div>
            </div>
            {msg && <div className="text-xs font-semibold text-blue-800 bg-blue-50 p-2 rounded-lg">{msg}</div>}
            <button
              type="submit"
              className="w-full rounded-xl bg-blue-700 hover:bg-blue-800 text-white py-2.5 font-bold cursor-pointer"
            >
              + Tambah Akun
            </button>
          </form>
        </div>

        {/* Daftar Akun */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900">Daftar Akun Terdaftar ({accounts.length})</h3>
            <span className="text-xs text-slate-500">
              Sedang login: <strong>{currentUser.username}</strong>
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-100 text-slate-700 border-b border-slate-200">
                  <th className="p-3">Pengguna &amp; Jabatan</th>
                  <th className="p-3">Username</th>
                  <th className="p-3">Peran</th>
                  <th className="p-3 text-center">Status</th>
                  <th className="p-3 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {accounts.map((acc) => {
                  const roleMeta = ROLE_LABELS[acc.role] || ROLE_LABELS.user;
                  return (
                    <tr key={acc.id} className="hover:bg-slate-50">
                      <td className="p-3">
                        <div className="font-bold text-slate-900">{acc.nama}</div>
                        <div className="text-[11px] text-slate-500">{acc.jabatan}</div>
                      </td>
                      <td className="p-3 font-mono font-semibold text-slate-700">{acc.username}</td>
                      <td className="p-3">
                        <span className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${roleMeta.badge}`}>
                          {roleMeta.label}
                        </span>
                      </td>
                      <td className="p-3 text-center">
                        <button
                          onClick={() => toggleActive(acc.id)}
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold cursor-pointer ${
                            acc.aktif !== false
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-slate-100 text-slate-500 border border-slate-200'
                          }`}
                        >
                          {acc.aktif !== false ? (
                            <>
                              <CheckCircle2 className="w-3 h-3" /> Aktif
                            </>
                          ) : (
                            <>
                              <XCircle className="w-3 h-3" /> Nonaktif
                            </>
                          )}
                        </button>
                      </td>
                      <td className="p-3 text-center">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            onClick={() => handleResetPassword(acc.id)}
                            title="Ganti Kata Sandi"
                            className="p-1.5 rounded-lg text-blue-700 hover:bg-blue-50 cursor-pointer"
                          >
                            <KeyRound className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(acc.id)}
                            title="Hapus Akun"
                            className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
