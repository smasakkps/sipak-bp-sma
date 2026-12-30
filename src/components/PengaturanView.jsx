import React, { useRef, useState } from 'react';
import { School, Save, Download, Upload, RotateCcw, CheckCircle2, CloudUpload, CloudDownload, GitBranch, ExternalLink, Copy } from 'lucide-react';

const GH_SYNC_KEY = 'sipak_bp_github_sync_v2';

function toBase64Utf8(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary);
}

function fromBase64Utf8(b64) {
  const binary = atob(b64.replace(/\n/g, ''));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export default function PengaturanView({
  profil,
  setProfil,
  userRole = 'admin',
  getExportPayload,
  onBackupJson,
  onRestoreJson,
  onResetAll,
}) {
  const [form, setForm] = useState(profil);
  const [savedToast, setSavedToast] = useState(false);
  const fileInputRef = useRef(null);

  const [ghConfig, setGhConfig] = useState(() => {
    try {
      const saved = localStorage.getItem(GH_SYNC_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return {
      repo: 'smasakkps/sipak-bp-data',
      branch: 'main',
      filePath: 'data/administrasi-guru.json',
      token: '',
    };
  });
  const [syncStatus, setSyncStatus] = useState({ type: '', msg: '' });
  const [syncLoading, setSyncLoading] = useState(false);

  const saveGhConfig = (next) => {
    setGhConfig(next);
    try {
      localStorage.setItem(GH_SYNC_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    setProfil(form);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2500);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        onRestoreJson(parsed);
        alert('Data cadangan berhasil dipulihkan!');
      } catch {
        alert('File JSON tidak valid.');
      }
    };
    reader.readAsText(file);
  };

  const handlePushToGitHub = async () => {
    if (!ghConfig.token.trim()) {
      setSyncStatus({
        type: 'error',
        msg: 'Masukkan GitHub Personal Access Token (PAT) terlebih dahulu untuk menyimpan data langsung ke GitHub.',
      });
      return;
    }
    setSyncLoading(true);
    setSyncStatus({ type: '', msg: '' });
    try {
      const apiUrl = `https://api.github.com/repos/${ghConfig.repo.trim()}/contents/${ghConfig.filePath.trim()}`;
      const headers = {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${ghConfig.token.trim()}`,
      };

      let sha = undefined;
      const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(ghConfig.branch)}`, { headers });
      if (getRes.ok) {
        const existing = await getRes.json();
        sha = existing.sha;
      }

      const contentStr = JSON.stringify(getExportPayload(), null, 2);
      const putRes = await fetch(apiUrl, {
        method: 'PUT',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `Sync data administrasi guru PAK (${new Date().toLocaleString('id-ID')})`,
          content: toBase64Utf8(contentStr),
          branch: ghConfig.branch,
          ...(sha ? { sha } : {}),
        }),
      });

      if (!putRes.ok) {
        const errData = await putRes.json().catch(() => ({}));
        throw new Error(errData.message || `HTTP ${putRes.status}`);
      }

      setSyncStatus({
        type: 'success',
        msg: `Seluruh data lokal berhasil disimpan ke GitHub (${ghConfig.repo}/${ghConfig.filePath})!`,
      });
    } catch (err) {
      setSyncStatus({ type: 'error', msg: `Gagal mengirim ke GitHub: ${err.message}` });
    } finally {
      setSyncLoading(false);
    }
  };

  const handlePullFromGitHub = async () => {
    setSyncLoading(true);
    setSyncStatus({ type: '', msg: '' });
    try {
      const apiUrl = `https://api.github.com/repos/${ghConfig.repo.trim()}/contents/${ghConfig.filePath.trim()}?ref=${encodeURIComponent(ghConfig.branch)}`;
      const headers = { Accept: 'application/vnd.github+json' };
      if (ghConfig.token.trim()) {
        headers.Authorization = `Bearer ${ghConfig.token.trim()}`;
      }
      const res = await fetch(apiUrl, { headers });
      if (!res.ok) {
        if (res.status === 404 && !ghConfig.token.trim()) {
          throw new Error('Repositori tujuan bersifat Private. Masukkan GitHub PAT (izin repo) terlebih dahulu untuk menarik data.');
        }
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || `HTTP ${res.status}`);
      }
      const fileObj = await res.json();
      const parsed = JSON.parse(fromBase64Utf8(fileObj.content));
      onRestoreJson(parsed);
      setSyncStatus({
        type: 'success',
        msg: `Data berhasil dipulihkan dari GitHub (${ghConfig.repo}/${ghConfig.filePath})!`,
      });
    } catch (err) {
      setSyncStatus({ type: 'error', msg: `Gagal mengambil data dari GitHub: ${err.message}` });
    } finally {
      setSyncLoading(false);
    }
  };

  const handleCopyAndOpenGitHubEdit = async () => {
    const contentStr = JSON.stringify(getExportPayload(), null, 2);
    try {
      await navigator.clipboard.writeText(contentStr);
      setSyncStatus({
        type: 'success',
        msg: 'Data JSON sudah disalin ke clipboard! Pada halaman editor GitHub yang terbuka, tekan Ctrl+A lalu Ctrl+V, kemudian klik "Commit changes".',
      });
    } catch {
      setSyncStatus({
        type: 'error',
        msg: 'Browser membatasi salin otomatis; silakan unduh Backup JSON lalu unggah/tempel ke GitHub.',
      });
    }
    const editUrl = `https://github.com/${ghConfig.repo.trim()}/edit/${ghConfig.branch.trim()}/${ghConfig.filePath.trim()}`;
    window.open(editUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-4 mb-5">
          <div className="rounded-xl bg-blue-100 p-2.5 text-blue-800">
            <School className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">Identitas Sekolah, Guru &amp; Pengesahan Dokumen</h2>
            <p className="text-xs text-slate-500">
              Data ini otomatis muncul pada Kop Surat dan Tanda Tangan setiap cetak PDF atau unduhan Word (.doc) untuk Modul Ajar, ATP, KKTP, PROTA, PROMES, dan Jurnal.
            </p>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Nama Sekolah (SMA / SMK)</label>
              <input
                required
                value={form.namaSekolah}
                onChange={(e) => setForm({ ...form, namaSekolah: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">NPSN</label>
              <input
                value={form.npsn}
                onChange={(e) => setForm({ ...form, npsn: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block font-bold text-slate-700 mb-1">Alamat Sekolah</label>
              <input
                value={form.alamatSekolah}
                onChange={(e) => setForm({ ...form, alamatSekolah: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Nama Guru PAK &amp; BP</label>
              <input
                required
                value={form.namaGuru}
                onChange={(e) => setForm({ ...form, namaGuru: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">NIP / NUPTK Guru</label>
              <input
                value={form.nipGuru}
                onChange={(e) => setForm({ ...form, nipGuru: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Nama Kepala Sekolah</label>
              <input
                value={form.namaKepsek}
                onChange={(e) => setForm({ ...form, namaKepsek: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">NIP Kepala Sekolah</label>
              <input
                value={form.nipKepsek}
                onChange={(e) => setForm({ ...form, nipKepsek: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Tahun Pelajaran</label>
              <input
                value={form.tahunPelajaran}
                onChange={(e) => setForm({ ...form, tahunPelajaran: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Kota</label>
                <input
                  value={form.kota}
                  onChange={(e) => setForm({ ...form, kota: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2.5"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Tanggal Pengesahan</label>
                <input
                  value={form.tanggalPengesahan}
                  onChange={(e) => setForm({ ...form, tanggalPengesahan: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2.5"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-slate-100">
            {savedToast ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-700 font-bold">
                <CheckCircle2 className="w-4 h-4" />
                Identitas berhasil disimpan &amp; diterapkan ke seluruh dokumen!
              </span>
            ) : (
              <span className="text-slate-400">Semua perubahan tersimpan otomatis di browser lokal.</span>
            )}
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white px-5 py-2.5 font-bold cursor-pointer"
            >
              <Save className="w-4 h-4" />
              Simpan Identitas
            </button>
          </div>
        </form>
      </div>

      {/* Sinkronisasi Cloud & Backup hanya untuk Super Admin */}
      {userRole === 'super_admin' && (
        <>
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-4 mb-4">
          <div className="rounded-xl bg-slate-900 p-2.5 text-white">
            <GitBranch className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-slate-900">Sinkronisasi Data Administrasi ke GitHub</h3>
            <p className="text-xs text-slate-500">
              Simpan dan sinkronkan seluruh data lokal (Jurnal, Presensi, Nilai, Modul, Bank Soal, Profil) langsung ke repositori GitHub Anda agar dapat diakses dari perangkat mana saja.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs mb-4">
          <div>
            <label className="block font-bold text-slate-700 mb-1">Repositori (owner/repo)</label>
            <input
              value={ghConfig.repo}
              onChange={(e) => saveGhConfig({ ...ghConfig, repo: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-3 py-2"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">Path File Data</label>
            <input
              value={ghConfig.filePath}
              onChange={(e) => saveGhConfig({ ...ghConfig, filePath: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-3 py-2"
            />
          </div>
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block font-bold text-slate-700">GitHub PAT (disimpan lokal di browser)</label>
              <a
                href="https://github.com/settings/tokens/new?description=SIAP-PAK-BP-SMA+Sync&scopes=repo"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-700 hover:underline"
              >
                Buat Token Baru
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <input
              type="password"
              placeholder="ghp_... atau github_pat_..."
              value={ghConfig.token}
              onChange={(e) => saveGhConfig({ ...ghConfig, token: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-3 py-2"
            />
          </div>
        </div>

        <div className="mb-4 rounded-xl bg-slate-50 border border-slate-200 p-3 text-[11px] text-slate-600 leading-relaxed">
          <strong>Cara cepat mendapatkan GitHub PAT:</strong> Klik <em>"Buat Token Baru"</em> di atas (izin <code>repo</code> sudah dicentang otomatis) → klik <strong>Generate token</strong> → salin token (<code>ghp_...</code>) dan tempel di kolom di atas. Token hanya tersimpan di browser perangkat Anda untuk keamanan akun.
        </div>

        {syncStatus.msg && (
          <div
            className={`mb-4 rounded-xl px-4 py-2.5 text-xs font-semibold border ${
              syncStatus.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-rose-50 border-rose-200 text-rose-800'
            }`}
          >
            {syncStatus.msg}
          </div>
        )}

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            disabled={syncLoading}
            onClick={handlePushToGitHub}
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white px-4 py-2.5 text-xs font-bold cursor-pointer"
          >
            <CloudUpload className="w-4 h-4" />
            {syncLoading ? 'Memproses...' : 'Kirim Data Lokal ke GitHub'}
          </button>

          <button
            type="button"
            disabled={syncLoading}
            onClick={handlePullFromGitHub}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-50 text-slate-800 px-4 py-2.5 text-xs font-bold cursor-pointer"
          >
            <CloudDownload className="w-4 h-4" />
            Tarik Data dari GitHub
          </button>

          <button
            type="button"
            onClick={handleCopyAndOpenGitHubEdit}
            className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-800 px-4 py-2.5 text-xs font-bold cursor-pointer"
          >
            <Copy className="w-4 h-4" />
            Tanpa Token: Salin JSON &amp; Buka GitHub
          </button>
        </div>
      </div>

      {/* Backup & Restore */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <h3 className="text-base font-bold text-slate-900 mb-1">Cadangkan &amp; Pulihkan Data Offline (File JSON)</h3>
        <p className="text-xs text-slate-500 mb-4">
          Unduh seluruh data Modul Ajar, Jurnal, Presensi, Nilai, Bank Soal, dan Catatan Konseling dalam satu file cadangan JSON.
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={onBackupJson}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 text-xs font-bold cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Unduh Backup JSON Lengkap
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 px-4 py-2.5 text-xs font-bold cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            Pulihkan dari File JSON
          </button>

          <button
            onClick={() => {
              if (window.confirm('Yakin ingin mengatur ulang seluruh data ke pengaturan awal aplikasi?')) {
                onResetAll();
              }
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 px-4 py-2.5 text-xs font-bold cursor-pointer ml-auto"
          >
            <RotateCcw className="w-4 h-4" />
            Reset Data Bawaan
          </button>
        </div>
      </div>
        </>
      )}
    </div>
  );
}
