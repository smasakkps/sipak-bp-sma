import React, { useRef, useState } from 'react';
import { School, Save, Download, Upload, RotateCcw, CheckCircle2 } from 'lucide-react';

export default function PengaturanView({
  profil,
  setProfil,
  onBackupJson,
  onRestoreJson,
  onResetAll,
}) {
  const [form, setForm] = useState(profil);
  const [savedToast, setSavedToast] = useState(false);
  const fileInputRef = useRef(null);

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

      {/* Backup & Restore */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <h3 className="text-base font-bold text-slate-900 mb-1">Cadangkan &amp; Pulihkan Data Administrasi (JSON)</h3>
        <p className="text-xs text-slate-500 mb-4">
          Unduh seluruh data Modul Ajar, Jurnal, Presensi, Nilai, Bank Soal, dan Catatan Konseling dalam satu file cadangan agar aman saat berganti komputer.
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
    </div>
  );
}
