import React, { useState } from 'react';
import {
  BookOpen,
  Search,
  Printer,
  Download,
  Presentation,
  Edit3,
  Music,
  BookText,
  ClipboardCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { KopSuratPrint, TandaTanganPrint } from './KopSuratPrint';
import { exportWordDoc, escapeHtml } from '../utils/exportHelpers';

export default function ModulAjarView({
  profil,
  moduls,
  selectedKelas,
  setSelectedKelas,
  onSaveModul,
  isReadOnly = false,
}) {
  const [semesterFilter, setSemesterFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [activeModulId, setActiveModulId] = useState(null);
  const [detailTab, setDetailTab] = useState('modul'); // 'modul' | 'materi' | 'lkpd' | 'presentasi'
  const [editingModul, setEditingModul] = useState(null);

  const listKelas = moduls
    .filter((m) => m.kelas === selectedKelas)
    .filter((m) => (semesterFilter === 'all' ? true : m.semester === Number(semesterFilter)))
    .filter((m) => {
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return (
        m.judul.toLowerCase().includes(q) ||
        m.elemen.toLowerCase().includes(q) ||
        m.kodeTp.toLowerCase().includes(q) ||
        (m.ayatKunci?.ref || '').toLowerCase().includes(q)
      );
    })
    .sort((a, b) => a.semester - b.semester || a.bab - b.bab);

  const activeModul = listKelas.find((m) => m.id === activeModulId) || listKelas[0] || null;

  const handleExportWordModul = (m) => {
    if (!m) return;
    const body = `
      <p class="doc-sub"><strong>${escapeHtml(m.judul)}</strong> — Kelas ${m.kelas} (${m.fase === 'E' ? 'Fase E' : 'Fase F'}) • Semester ${m.semester}</p>
      <h3>A. Informasi Umum</h3>
      <table>
        <tr><th style="width:30%">Penyusun / Sekolah</th><td>${escapeHtml(profil.namaGuru)} / ${escapeHtml(profil.namaSekolah)}</td></tr>
        <tr><th>Tahun Pelajaran / Alokasi</th><td>${escapeHtml(profil.tahunPelajaran)} • ${m.alokasiJp} JP (Bab ${m.bab} / Kode TP: ${escapeHtml(m.kodeTp)})</td></tr>
        <tr><th>Elemen / Sub-Elemen</th><td>${escapeHtml(m.elemen)} (${escapeHtml(m.subElemen)})</td></tr>
        <tr><th>Kompetensi Awal</th><td>${escapeHtml(m.modulAjar?.kompetensiAwal)}</td></tr>
        <tr><th>Profil Pelajar Pancasila</th><td>${escapeHtml((m.p5 || []).join(', '))}</td></tr>
        <tr><th>Sarana &amp; Prasarana</th><td>${escapeHtml(m.modulAjar?.saranaPrasarana)}</td></tr>
        <tr><th>Target &amp; Model Belajar</th><td>${escapeHtml(m.modulAjar?.targetSiswa)} • Model: ${escapeHtml(m.modulAjar?.modelPembelajaran)}</td></tr>
      </table>

      <h3>B. Komponen Inti</h3>
      <p><strong>1. Tujuan Pembelajaran (TP):</strong> ${escapeHtml(m.tp)}</p>
      <p><strong>2. Pemahaman Bermakna:</strong> ${escapeHtml(m.modulAjar?.pemahamanBermakna)}</p>
      <p><strong>3. Pertanyaan Pemantik:</strong></p>
      <ul>${(m.modulAjar?.pertanyaanPemantik || []).map((q) => `<li>${escapeHtml(q)}</li>`).join('')}</ul>

      <p><strong>4. Kegiatan Pembelajaran:</strong></p>
      <h4>a. Pendahuluan</h4>
      <ol>${(m.modulAjar?.kegiatan?.pendahuluan || []).map((k) => `<li>${escapeHtml(k)}</li>`).join('')}</ol>
      <h4>b. Kegiatan Inti</h4>
      <ol>${(m.modulAjar?.kegiatan?.inti || []).map((k) => `<li>${escapeHtml(k)}</li>`).join('')}</ol>
      <h4>c. Penutup</h4>
      <ol>${(m.modulAjar?.kegiatan?.penutup || []).map((k) => `<li>${escapeHtml(k)}</li>`).join('')}</ol>

      <p><strong>5. Asesmen &amp; Pengayaan/Remedial:</strong></p>
      <ul>
        <li><strong>Diagnostik:</strong> ${escapeHtml(m.modulAjar?.asesmen?.diagnostik)}</li>
        <li><strong>Formatif:</strong> ${escapeHtml(m.modulAjar?.asesmen?.formatif)}</li>
        <li><strong>Sumatif:</strong> ${escapeHtml(m.modulAjar?.asesmen?.sumatif)}</li>
        <li><strong>Pengayaan &amp; Remedial:</strong> ${escapeHtml(m.modulAjar?.pengayaanRemedial)}</li>
      </ul>

      <h3>C. Materi Ajar &amp; Landasan Alkitab</h3>
      <div class="ayat-box">
        <strong>${escapeHtml(m.ayatKunci?.ref)}:</strong> "${escapeHtml(m.ayatKunci?.teks)}"<br/>
        <small>Lagu Rohani Rekomendasi: ${escapeHtml(m.laguRohani)}</small>
      </div>
      <p>${escapeHtml(m.materi?.ringkasan)}</p>
      ${(m.materi?.subtopik || [])
        .map((st) => `<h4>${escapeHtml(st.judul)}</h4><p>${escapeHtml(st.isi)}</p>`)
        .join('')}
      <p><strong>Studi Kasus Kontekstual:</strong> ${escapeHtml(m.materi?.studiKasus)}</p>

      <h3>D. Lampiran: LKPD &amp; Rubrik KKTP</h3>
      <p><strong>${escapeHtml(m.modulAjar?.lkpd?.judul)}</strong> — <em>${escapeHtml(m.modulAjar?.lkpd?.petunjuk)}</em></p>
      <ol>${(m.modulAjar?.lkpd?.tugas || []).map((t) => `<li>${escapeHtml(t)}</li>`).join('')}</ol>
      <h4>Kriteria Ketercapaian (KKTP):</h4>
      <ul>${(m.kktp?.kriteria || []).map((k) => `<li>${escapeHtml(k)}</li>`).join('')}</ul>
    `;

    exportWordDoc(
      `Modul_Ajar_PAK_K${m.kelas}_Bab${m.bab}`,
      `MODUL AJAR PENDIDIKAN AGAMA KRISTEN & BUDI PEKERTI — KELAS ${m.kelas}`,
      body,
      profil
    );
  };

  const openEditModal = () => {
    if (!activeModul) return;
    setEditingModul({
      ...activeModul,
      subtopik0Judul: activeModul.materi?.subtopik?.[0]?.judul || '',
      subtopik0Isi: activeModul.materi?.subtopik?.[0]?.isi || '',
      subtopik1Judul: activeModul.materi?.subtopik?.[1]?.judul || '',
      subtopik1Isi: activeModul.materi?.subtopik?.[1]?.isi || '',
      intiText: (activeModul.modulAjar?.kegiatan?.inti || []).join('\n'),
      lkpdTugasText: (activeModul.modulAjar?.lkpd?.tugas || []).join('\n'),
    });
  };

  const saveModulEdit = (e) => {
    e.preventDefault();
    const subtopik = [];
    if (editingModul.subtopik0Judul.trim()) {
      subtopik.push({ judul: editingModul.subtopik0Judul.trim(), isi: editingModul.subtopik0Isi.trim() });
    }
    if (editingModul.subtopik1Judul.trim()) {
      subtopik.push({ judul: editingModul.subtopik1Judul.trim(), isi: editingModul.subtopik1Isi.trim() });
    }
    const updated = {
      ...editingModul,
      materi: {
        ...editingModul.materi,
        subtopik: subtopik.length ? subtopik : editingModul.materi.subtopik,
      },
      modulAjar: {
        ...editingModul.modulAjar,
        kegiatan: {
          ...editingModul.modulAjar.kegiatan,
          inti: editingModul.intiText
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean),
        },
        lkpd: {
          ...editingModul.modulAjar.lkpd,
          tugas: editingModul.lkpdTugasText
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean),
        },
      },
    };
    onSaveModul(updated);
    setEditingModul(null);
  };

  return (
    <div className="space-y-5">
      {activeModul && (
        <KopSuratPrint
          profil={profil}
          judul={`MODUL AJAR KURIKULUM MERDEKA — BAB ${activeModul.bab}`}
          subjudul={`${activeModul.judul} | Kelas ${activeModul.kelas} (${activeModul.fase === 'E' ? 'Fase E' : 'Fase F'})`}
        />
      )}

      {/* Top Filter Bar */}
      <div className="no-print flex flex-col md:flex-row md:items-center md:justify-between gap-3 bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl bg-slate-100 p-1">
            {[10, 11, 12].map((k) => (
              <button
                key={k}
                onClick={() => setSelectedKelas(k)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                  selectedKelas === k
                    ? 'bg-blue-700 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Kelas {k} ({k === 10 ? 'Fase E' : 'Fase F'})
              </button>
            ))}
          </div>

          <select
            value={semesterFilter}
            onChange={(e) => setSemesterFilter(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700"
          >
            <option value="all">Semua Semester</option>
            <option value="1">Semester 1 (Ganjil)</option>
            <option value="2">Semester 2 (Genap)</option>
          </select>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari judul bab, elemen, ayat..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-300 pl-9 pr-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Master-Detail Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Sidebar List Bab */}
        <div className="no-print lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-3 shadow-sm max-h-[75vh] overflow-y-auto space-y-1.5">
          <div className="px-2 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center justify-between">
            <span>Daftar Bab Kelas {selectedKelas}</span>
            <span>{listKelas.length} Bab</span>
          </div>
          {listKelas.length === 0 ? (
            <p className="p-4 text-xs text-slate-500 text-center">Tidak ada bab yang cocok dengan pencarian.</p>
          ) : (
            listKelas.map((m) => {
              const selected = activeModul?.id === m.id;
              return (
                <button
                  key={m.id}
                  onClick={() => setActiveModulId(m.id)}
                  className={`w-full text-left rounded-xl p-3 border transition cursor-pointer ${
                    selected
                      ? 'bg-blue-50 border-blue-300 ring-1 ring-blue-300'
                      : 'bg-white border-slate-100 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-bold">
                    <span className={selected ? 'text-blue-700' : 'text-slate-500'}>
                      Bab {m.bab} • Sem {m.semester} • TP {m.kodeTp}
                    </span>
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-slate-600">{m.alokasiJp} JP</span>
                  </div>
                  <div className="text-sm font-bold text-slate-900 mt-1 line-clamp-2">{m.judul}</div>
                  <div className="mt-1.5 flex items-center justify-between text-[11px] text-slate-500">
                    <span className="truncate">{m.elemen}</span>
                    <span className="font-medium text-amber-800 shrink-0 ml-2">{m.ayatKunci?.ref}</span>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Detail Pane */}
        <div className="lg:col-span-8">
          {activeModul ? (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm print-shadow-none overflow-hidden">
              {/* Header Modul */}
              <div className="bg-gradient-to-r from-slate-900 to-blue-950 p-5 md:p-6 text-white print:bg-white print:text-black print:border-b print:border-slate-300">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded-md bg-amber-400 text-slate-950 font-extrabold px-2 py-0.5">
                        Bab {activeModul.bab}
                      </span>
                      <span className="rounded-md bg-white/15 px-2 py-0.5 font-semibold print:border print:border-slate-400">
                        Kelas {activeModul.kelas} • Sem {activeModul.semester}
                      </span>
                      <span className="rounded-md bg-white/15 px-2 py-0.5 font-semibold print:border print:border-slate-400">
                        {activeModul.elemen}
                      </span>
                      <span className="rounded-md bg-white/15 px-2 py-0.5 font-semibold print:border print:border-slate-400">
                        {activeModul.alokasiJp} JP
                      </span>
                    </div>
                    <h2 className="text-xl md:text-2xl font-extrabold mt-2">{activeModul.judul}</h2>
                  </div>

                  <div className="no-print flex flex-wrap gap-2">
                    {!isReadOnly && (
                      <button
                        onClick={openEditModal}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 hover:bg-white/25 px-3 py-1.5 text-xs font-semibold cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        Edit
                      </button>
                    )}
                    <button
                      onClick={() => handleExportWordModul(activeModul)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-3 py-1.5 text-xs font-bold cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Word
                    </button>
                    <button
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white text-slate-900 hover:bg-slate-100 px-3 py-1.5 text-xs font-bold cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      Cetak
                    </button>
                  </div>
                </div>
              </div>

              {/* Sub-Tab Selector inside Modul */}
              <div className="no-print flex flex-wrap gap-1.5 border-b border-slate-200 bg-slate-50 px-5 py-3">
                {[
                  { id: 'modul', label: 'Modul Ajar Lengkap', icon: BookOpen },
                  { id: 'materi', label: 'Materi & Ayat Alkitab', icon: BookText },
                  { id: 'lkpd', label: 'LKPD & Rubrik KKTP', icon: ClipboardCheck },
                  { id: 'presentasi', label: 'Mode Mengajar (Slide)', icon: Presentation },
                ].map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setDetailTab(tab.id)}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition cursor-pointer ${
                        detailTab === tab.id
                          ? 'bg-blue-700 text-white shadow-sm'
                          : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="p-5 md:p-6 space-y-6">
                {/* 1. MODUL AJAR */}
                {detailTab === 'modul' && (
                  <div className="space-y-5">
                    <div>
                      <h3 className="text-sm font-extrabold uppercase tracking-wider text-blue-900 mb-3">
                        A. Informasi Umum Modul Ajar
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                        <div className="rounded-xl bg-slate-50 p-3 border border-slate-200">
                          <span className="font-bold text-slate-500 block">Identitas Penyusun &amp; Sekolah</span>
                          <span className="font-semibold text-slate-900">
                            {profil.namaGuru} • {profil.namaSekolah}
                          </span>
                        </div>
                        <div className="rounded-xl bg-slate-50 p-3 border border-slate-200">
                          <span className="font-bold text-slate-500 block">Model Pembelajaran &amp; Target</span>
                          <span className="font-semibold text-slate-900">
                            {activeModul.modulAjar?.modelPembelajaran} ({activeModul.modulAjar?.targetSiswa})
                          </span>
                        </div>
                        <div className="rounded-xl bg-slate-50 p-3 border border-slate-200">
                          <span className="font-bold text-slate-500 block">Kompetensi Awal</span>
                          <span className="text-slate-800">{activeModul.modulAjar?.kompetensiAwal}</span>
                        </div>
                        <div className="rounded-xl bg-slate-50 p-3 border border-slate-200">
                          <span className="font-bold text-slate-500 block">Sarana &amp; Prasarana</span>
                          <span className="text-slate-800">{activeModul.modulAjar?.saranaPrasarana}</span>
                        </div>
                      </div>
                      <div className="mt-3 flex flex-wrap items-center gap-1.5">
                        <span className="text-xs font-bold text-slate-600 mr-1">Profil Pelajar Pancasila:</span>
                        {(activeModul.p5 || []).map((p) => (
                          <span
                            key={p}
                            className="rounded-full bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-800"
                          >
                            {p}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h3 className="text-sm font-extrabold uppercase tracking-wider text-blue-900">
                        B. Komponen Inti
                      </h3>
                      <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 space-y-2">
                        <div>
                          <span className="text-xs font-bold text-blue-900">Tujuan Pembelajaran ({activeModul.kodeTp}):</span>
                          <p className="text-sm text-slate-900 font-medium mt-0.5">{activeModul.tp}</p>
                        </div>
                        <div>
                          <span className="text-xs font-bold text-blue-900">Pemahaman Bermakna:</span>
                          <p className="text-xs text-slate-700 mt-0.5">{activeModul.modulAjar?.pemahamanBermakna}</p>
                        </div>
                      </div>

                      <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4">
                        <span className="text-xs font-bold text-amber-900 block mb-1.5">Pertanyaan Pemantik:</span>
                        <ul className="list-disc pl-5 space-y-1 text-xs text-slate-800">
                          {(activeModul.modulAjar?.pertanyaanPemantik || []).map((q, i) => (
                            <li key={i}>{q}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Langkah Pembelajaran */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                        Skenario Kegiatan Pembelajaran ({activeModul.alokasiJp} JP)
                      </h4>
                      <div className="grid grid-cols-1 gap-3">
                        {[
                          { label: '1. Pendahuluan (Doa, Pujian & Apersepsi)', items: activeModul.modulAjar?.kegiatan?.pendahuluan, color: 'border-l-emerald-500' },
                          { label: '2. Kegiatan Inti (Eksplorasi Alkitab & Kontekstualisasi)', items: activeModul.modulAjar?.kegiatan?.inti, color: 'border-l-blue-600' },
                          { label: '3. Penutup (Refleksi Iman & Doa Berkat)', items: activeModul.modulAjar?.kegiatan?.penutup, color: 'border-l-purple-600' },
                        ].map((fase) => (
                          <div
                            key={fase.label}
                            className={`rounded-xl border border-slate-200 border-l-4 ${fase.color} bg-white p-3.5 print-break-inside-avoid`}
                          >
                            <div className="text-xs font-bold text-slate-900 mb-1.5">{fase.label}</div>
                            <ol className="list-decimal pl-5 space-y-1 text-xs text-slate-700">
                              {(fase.items || []).map((item, idx) => (
                                <li key={idx}>{item}</li>
                              ))}
                            </ol>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Asesmen & Pengayaan */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs print-break-inside-avoid">
                      <div className="rounded-xl border border-slate-200 p-4 bg-slate-50">
                        <h4 className="font-bold text-slate-900 mb-2">Rencana Asesmen</h4>
                        <ul className="space-y-1.5 text-slate-700">
                          <li><strong>Diagnostik:</strong> {activeModul.modulAjar?.asesmen?.diagnostik}</li>
                          <li><strong>Formatif:</strong> {activeModul.modulAjar?.asesmen?.formatif}</li>
                          <li><strong>Sumatif:</strong> {activeModul.modulAjar?.asesmen?.sumatif}</li>
                        </ul>
                      </div>
                      <div className="rounded-xl border border-slate-200 p-4 bg-slate-50">
                        <h4 className="font-bold text-slate-900 mb-2">Pengayaan &amp; Remedial</h4>
                        <p className="text-slate-700 leading-relaxed">{activeModul.modulAjar?.pengayaanRemedial}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. MATERI AJAR & ALKITAB */}
                {detailTab === 'materi' && (
                  <div className="space-y-5">
                    <div className="rounded-2xl bg-amber-50/80 border border-amber-200 p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-amber-900">
                          Landasan Firman Tuhan • {activeModul.ayatKunci?.ref}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-amber-900 border border-amber-200">
                          <Music className="w-3.5 h-3.5" />
                          {activeModul.laguRohani}
                        </span>
                      </div>
                      <blockquote className="font-bible text-lg text-slate-900 italic leading-relaxed">
                        “{activeModul.ayatKunci?.teks}”
                      </blockquote>
                    </div>

                    <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
                      <h3 className="text-sm font-bold text-slate-900 mb-1.5">Inti Sari Teologis &amp; Pedagogis</h3>
                      <p className="text-sm text-slate-700 leading-relaxed">{activeModul.materi?.ringkasan}</p>
                    </div>

                    <div className="space-y-3">
                      <h3 className="text-sm font-bold text-slate-900">Uraian Materi Pembelajaran</h3>
                      {(activeModul.materi?.subtopik || []).map((st, idx) => (
                        <div key={idx} className="rounded-xl border border-slate-200 p-4 bg-white">
                          <h4 className="text-sm font-bold text-blue-900 mb-1.5">{st.judul}</h4>
                          <p className="text-sm text-slate-700 leading-relaxed">{st.isi}</p>
                        </div>
                      ))}
                    </div>

                    <div className="rounded-xl border-l-4 border-rose-500 bg-rose-50/60 border border-rose-200 p-4">
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-rose-900 mb-1">
                        Studi Kasus Kontekstual (Diskusi Kelas)
                      </h4>
                      <p className="text-sm text-slate-800 leading-relaxed">{activeModul.materi?.studiKasus}</p>
                    </div>
                  </div>
                )}

                {/* 3. LKPD & RUBRIK KKTP */}
                {detailTab === 'lkpd' && (
                  <div className="space-y-5">
                    <div className="rounded-2xl border-2 border-dashed border-blue-300 bg-blue-50/40 p-5">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-blue-800">
                          Lembar Kerja Peserta Didik (LKPD)
                        </span>
                        <span className="text-xs text-slate-500">Nama Siswa: ___________________ | Kelas: _____</span>
                      </div>
                      <h3 className="text-lg font-extrabold text-slate-900">{activeModul.modulAjar?.lkpd?.judul}</h3>
                      <p className="text-xs text-slate-600 mt-1 italic">{activeModul.modulAjar?.lkpd?.petunjuk}</p>
                      <ol className="list-decimal pl-5 mt-3 space-y-2 text-sm text-slate-800">
                        {(activeModul.modulAjar?.lkpd?.tugas || []).map((t, idx) => (
                          <li key={idx}>{t}</li>
                        ))}
                      </ol>
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-slate-900 mb-2">Kriteria Ketercapaian Tujuan Pembelajaran (KKTP)</h3>
                      <ul className="space-y-1.5 text-xs text-slate-700 mb-4">
                        {(activeModul.kktp?.kriteria || []).map((k, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="font-bold text-emerald-700">✓</span>
                            <span>{k}</span>
                          </li>
                        ))}
                      </ul>
                      <table className="w-full text-xs border-collapse border border-slate-200">
                        <thead>
                          <tr className="bg-slate-100">
                            <th className="border border-slate-200 p-2 text-left">Level Capaian</th>
                            <th className="border border-slate-200 p-2 text-center">Interval</th>
                            <th className="border border-slate-200 p-2 text-left">Deskripsi Rubrik</th>
                          </tr>
                        </thead>
                        <tbody>
                          {(activeModul.kktp?.rubrik || []).map((r) => (
                            <tr key={r.level}>
                              <td className="border border-slate-200 p-2 font-bold">{r.level}</td>
                              <td className="border border-slate-200 p-2 text-center font-semibold text-blue-700">{r.rentang}</td>
                              <td className="border border-slate-200 p-2">{r.deskripsi}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      <div className="rounded-xl bg-slate-50 p-4 border border-slate-200">
                        <h4 className="font-bold text-slate-800 mb-1.5">Glosarium</h4>
                        {(activeModul.modulAjar?.glosarium || []).length > 0 ? (
                          <ul className="space-y-1">
                            {activeModul.modulAjar.glosarium.map((g, i) => (
                              <li key={i}>
                                <strong>{g.istilah}:</strong> {g.arti}
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-slate-500">Istilah kunci sesuai uraian materi bab ini.</p>
                        )}
                      </div>
                      <div className="rounded-xl bg-slate-50 p-4 border border-slate-200">
                        <h4 className="font-bold text-slate-800 mb-1.5">Daftar Pustaka</h4>
                        <ul className="list-disc pl-4 space-y-1 text-slate-700">
                          {(activeModul.modulAjar?.daftarPustaka || []).map((d, i) => (
                            <li key={i}>{d}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

                {/* 4. MODE PRESENTASI MENGAJAR */}
                {detailTab === 'presentasi' && (
                  <div className="space-y-5 rounded-2xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-6 md:p-8 text-white">
                    <div className="flex items-center justify-between text-xs text-blue-200 border-b border-white/15 pb-3">
                      <span className="inline-flex items-center gap-1.5 font-bold">
                        <Sparkles className="w-4 h-4 text-amber-300" />
                        MODE PROYEKTOR KELAS • BAB {activeModul.bab} (KELAS {activeModul.kelas})
                      </span>
                      <span>Lagu: {activeModul.laguRohani}</span>
                    </div>

                    <div>
                      <h3 className="text-2xl md:text-3xl font-extrabold text-amber-300">{activeModul.judul}</h3>
                      <p className="text-sm text-blue-100 mt-2">{activeModul.tp}</p>
                    </div>

                    <div className="rounded-2xl bg-white/10 border border-white/15 p-5">
                      <div className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-1">
                        Ayat Kunci — {activeModul.ayatKunci?.ref}
                      </div>
                      <p className="font-bible text-xl italic leading-relaxed">“{activeModul.ayatKunci?.teks}”</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="rounded-xl bg-white/10 p-4">
                        <div className="text-xs font-bold uppercase text-sky-300 mb-2">Pertanyaan Pemantik</div>
                        <ul className="list-disc pl-4 space-y-1.5 text-sm">
                          {(activeModul.modulAjar?.pertanyaanPemantik || []).map((q, i) => (
                            <li key={i}>{q}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-xl bg-white/10 p-4">
                        <div className="text-xs font-bold uppercase text-emerald-300 mb-2">Pokok Materi</div>
                        <ul className="space-y-2 text-sm">
                          {(activeModul.materi?.subtopik || []).map((st, i) => (
                            <li key={i}>
                              <strong className="text-white">{st.judul}</strong>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="rounded-xl bg-rose-500/20 border border-rose-300/30 p-4">
                      <div className="text-xs font-bold uppercase text-rose-200 mb-1">Diskusi Studi Kasus</div>
                      <p className="text-sm leading-relaxed">{activeModul.materi?.studiKasus}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-sm text-slate-500">
              Pilih salah satu bab di sebelah kiri untuk melihat Modul Ajar &amp; Materi lengkap.
            </div>
          )}
        </div>
      </div>

      <TandaTanganPrint profil={profil} />

      {/* Modal Edit Modul */}
      {editingModul && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-4">
              <h3 className="text-base font-bold text-slate-900">Edit Modul Ajar Bab {editingModul.bab}</h3>
              <button onClick={() => setEditingModul(null)} className="p-1 rounded hover:bg-slate-100 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={saveModulEdit} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Judul Bab</label>
                <input
                  required
                  value={editingModul.judul}
                  onChange={(e) => setEditingModul({ ...editingModul, judul: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Ayat Kunci</label>
                  <input
                    value={editingModul.ayatKunci?.ref || ''}
                    onChange={(e) =>
                      setEditingModul({
                        ...editingModul,
                        ayatKunci: { ...editingModul.ayatKunci, ref: e.target.value },
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Lagu Rohani</label>
                  <input
                    value={editingModul.laguRohani || ''}
                    onChange={(e) => setEditingModul({ ...editingModul, laguRohani: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Teks Ayat Kunci</label>
                <textarea
                  rows={2}
                  value={editingModul.ayatKunci?.teks || ''}
                  onChange={(e) =>
                    setEditingModul({
                      ...editingModul,
                      ayatKunci: { ...editingModul.ayatKunci, teks: e.target.value },
                    })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Ringkasan Materi Teologis</label>
                <textarea
                  rows={2}
                  value={editingModul.materi?.ringkasan || ''}
                  onChange={(e) =>
                    setEditingModul({
                      ...editingModul,
                      materi: { ...editingModul.materi, ringkasan: e.target.value },
                    })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Studi Kasus Kontekstual</label>
                <textarea
                  rows={2}
                  value={editingModul.materi?.studiKasus || ''}
                  onChange={(e) =>
                    setEditingModul({
                      ...editingModul,
                      materi: { ...editingModul.materi, studiKasus: e.target.value },
                    })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Kegiatan Inti (1 baris per langkah)</label>
                <textarea
                  rows={3}
                  value={editingModul.intiText}
                  onChange={(e) => setEditingModul({ ...editingModul, intiText: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Tugas LKPD (1 baris per tugas)</label>
                <textarea
                  rows={2}
                  value={editingModul.lkpdTugasText}
                  onChange={(e) => setEditingModul({ ...editingModul, lkpdTugasText: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setEditingModul(null)}
                  className="rounded-xl border border-slate-300 px-4 py-2 font-semibold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-blue-700 text-white px-4 py-2 font-bold cursor-pointer"
                >
                  Simpan Modul
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
