import React, { useState } from 'react';
import {
  ListChecks,
  Target,
  Printer,
  Download,
  Plus,
  Edit3,
  Trash2,
  X,
  BookMarked,
} from 'lucide-react';
import { CAPAIAN_PEMBELAJARAN } from '../data/capaianPembelajaran';
import { KopSuratPrint, TandaTanganPrint } from './KopSuratPrint';
import { exportWordDoc, escapeHtml } from '../utils/exportHelpers';

const ELEMEN_LIST = [
  'Semua Elemen',
  'Allah Berkarya',
  'Manusia dan Nilai-Nilai Kristiani',
  'Gereja dan Masyarakat Majemuk',
  'Alam dan Lingkungan Hidup',
];

export default function CpTpAtpKktpView({
  profil,
  moduls,
  selectedKelas,
  setSelectedKelas,
  onSaveModul,
  onDeleteModul,
  isReadOnly = false,
}) {
  const [subTab, setSubTab] = useState('atp'); // 'cp' | 'atp' | 'kktp'
  const [semesterFilter, setSemesterFilter] = useState('all');
  const [elemenFilter, setElemenFilter] = useState('Semua Elemen');
  const [editingItem, setEditingItem] = useState(null);
  const [kktpExpandedId, setKktpExpandedId] = useState(null);

  const filteredModuls = moduls
    .filter((m) => m.kelas === selectedKelas)
    .filter((m) => (semesterFilter === 'all' ? true : m.semester === Number(semesterFilter)))
    .filter((m) => (elemenFilter === 'Semua Elemen' ? true : m.elemen === elemenFilter))
    .sort((a, b) => a.semester - b.semester || a.bab - b.bab);

  const faseLabel = selectedKelas === 10 ? 'Fase E (Kelas X)' : `Fase F (Kelas ${selectedKelas})`;

  const handleExportWord = () => {
    if (subTab === 'cp') {
      const fKey = selectedKelas === 10 ? 'E' : 'F';
      const cpData = CAPAIAN_PEMBELAJARAN.fase[fKey];
      const body = `
        <p class="doc-sub">${escapeHtml(CAPAIAN_PEMBELAJARAN.regulasi)} — ${escapeHtml(cpData.nama)}</p>
        <h3>1. Rasional &amp; Tujuan Mata Pelajaran</h3>
        <p>${escapeHtml(CAPAIAN_PEMBELAJARAN.rasional)}</p>
        <ul>${CAPAIAN_PEMBELAJARAN.tujuan.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}</ul>
        <h3>2. Capaian Pembelajaran Umum (${escapeHtml(cpData.nama)})</h3>
        <p>${escapeHtml(cpData.cpUmum)}</p>
        <h3>3. Capaian Pembelajaran Per Elemen</h3>
        <table>
          <thead><tr><th style="width:28%">Elemen</th><th>Capaian Pembelajaran</th></tr></thead>
          <tbody>
            ${cpData.perElemen
              .map(
                (el) =>
                  `<tr><td><strong>${escapeHtml(el.elemen)}</strong></td><td>${escapeHtml(el.cp)}</td></tr>`
              )
              .join('')}
          </tbody>
        </table>
      `;
      exportWordDoc(`CP_PAK_Kelas_${selectedKelas}`, `CAPAIAN PEMBELAJARAN (CP) PAK & BP ${faseLabel}`, body, profil);
      return;
    }

    if (subTab === 'atp') {
      const rowsHtml = filteredModuls
        .map(
          (m) => `
          <tr>
            <td><strong>${escapeHtml(m.kodeTp)}</strong><br/>Bab ${m.bab} (Sem ${m.semester})</td>
            <td><strong>${escapeHtml(m.elemen)}</strong><br/><em>${escapeHtml(m.subElemen)}</em></td>
            <td><strong>${escapeHtml(m.judul)}</strong><br/>${escapeHtml(m.tp)}</td>
            <td><ol>${(m.atpLangkah || []).map((l) => `<li>${escapeHtml(l)}</li>`).join('')}</ol></td>
            <td>${escapeHtml((m.p5 || []).join(', '))}<br/><br/><em>Ayat: ${escapeHtml(m.ayatKunci?.ref)}</em></td>
            <td style="text-align:center">${m.alokasiJp} JP</td>
          </tr>`
        )
        .join('');
      const body = `
        <p class="doc-sub">Kelas ${selectedKelas} (${faseLabel}) • Tahun Pelajaran ${escapeHtml(profil.tahunPelajaran)}</p>
        <table>
          <thead>
            <tr>
              <th style="width:10%">Kode TP</th>
              <th style="width:15%">Elemen</th>
              <th style="width:26%">Materi &amp; Tujuan Pembelajaran (TP)</th>
              <th style="width:27%">Alur Tujuan Pembelajaran (ATP)</th>
              <th style="width:15%">P5 &amp; Ayat</th>
              <th style="width:7%">JP</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      `;
      exportWordDoc(
        `ATP_TP_PAK_Kelas_${selectedKelas}`,
        `ALUR TUJUAN PEMBELAJARAN (ATP) & TP KELAS ${selectedKelas}`,
        body,
        profil
      );
      return;
    }

    // KKTP
    const rowsKktp = filteredModuls
      .map(
        (m) => `
        <tr>
          <td><strong>${escapeHtml(m.kodeTp)}</strong><br/>Bab ${m.bab}: ${escapeHtml(m.judul)}</td>
          <td><ul>${(m.kktp?.kriteria || []).map((k) => `<li>${escapeHtml(k)}</li>`).join('')}</ul></td>
          <td>
            ${(m.kktp?.rubrik || [])
              .map(
                (r) =>
                  `<p style="margin:2px 0"><strong>${escapeHtml(r.level)} (${escapeHtml(r.rentang)}):</strong> ${escapeHtml(r.deskripsi)}</p>`
              )
              .join('')}
          </td>
        </tr>`
      )
      .join('');
    const body = `
      <p class="doc-sub">Kriteria Ketercapaian Tujuan Pembelajaran (KKTP) • Kelas ${selectedKelas} (${faseLabel})</p>
      <p><strong>Pendekatan Interval Nilai KKTP:</strong> 0–40% (Belum Mencapai/Remedial Total), 41–65% (Layak/Remedial Bagian Tertentu), 66–85% (Cakap/Tuntas), 86–100% (Mahir/Pengayaan).</p>
      <table>
        <thead>
          <tr>
            <th style="width:22%">Kode TP &amp; Bab</th>
            <th style="width:33%">Deskripsi Kriteria Ketercapaian</th>
            <th style="width:45%">Rubrik 4 Level &amp; Interval</th>
          </tr>
        </thead>
        <tbody>${rowsKktp}</tbody>
      </table>
    `;
    exportWordDoc(`KKTP_PAK_Kelas_${selectedKelas}`, `KRITERIA KETERCAPAIAN TUJUAN PEMBELAJARAN (KKTP) KELAS ${selectedKelas}`, body, profil);
  };

  const openNewTpModal = () => {
    const nextBab = moduls.filter((m) => m.kelas === selectedKelas).length + 1;
    setEditingItem({
      isNew: true,
      id: `k${selectedKelas}-custom-${Date.now()}`,
      kelas: selectedKelas,
      fase: selectedKelas === 10 ? 'E' : 'F',
      semester: semesterFilter === 'all' ? 1 : Number(semesterFilter),
      bab: nextBab,
      kodeTp: `${selectedKelas}.1.${nextBab}`,
      elemen: 'Allah Berkarya',
      subElemen: 'Allah Pencipta',
      judul: '',
      alokasiJp: 9,
      ayatKunci: { ref: '', teks: '' },
      laguRohani: 'KJ No. 376 — Ikut Dikau Saja, Tuhan',
      tp: '',
      atpLangkahText: '',
      p5Text: 'Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia, Bernalar Kritis',
      kriteriaText: '',
    });
  };

  const openEditTpModal = (m) => {
    setEditingItem({
      isNew: false,
      ...m,
      atpLangkahText: (m.atpLangkah || []).join('\n'),
      p5Text: (m.p5 || []).join(', '),
      kriteriaText: (m.kktp?.kriteria || []).join('\n'),
    });
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editingItem.judul.trim() || !editingItem.tp.trim()) return;

    const atpLangkah = editingItem.atpLangkahText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const p5 = editingItem.p5Text
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const kriteria = editingItem.kriteriaText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const existing = moduls.find((m) => m.id === editingItem.id);
    const saved = {
      ...(existing || {}),
      id: editingItem.id,
      kelas: Number(editingItem.kelas),
      fase: Number(editingItem.kelas) === 10 ? 'E' : 'F',
      semester: Number(editingItem.semester),
      bab: Number(editingItem.bab),
      kodeTp: editingItem.kodeTp.trim(),
      elemen: editingItem.elemen,
      subElemen: editingItem.subElemen.trim() || editingItem.elemen,
      judul: editingItem.judul.trim(),
      alokasiJp: Number(editingItem.alokasiJp) || 9,
      ayatKunci: editingItem.ayatKunci,
      laguRohani: editingItem.laguRohani || 'KJ No. 376',
      tp: editingItem.tp.trim(),
      atpLangkah: atpLangkah.length ? atpLangkah : [editingItem.tp.trim()],
      p5: p5.length ? p5 : ['Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia'],
      kktp: {
        kriteria: kriteria.length ? kriteria : [`Memahami dan menerapkan materi ${editingItem.judul}`],
        rubrik: existing?.kktp?.rubrik || [
          { level: 'Baru Berkembang', rentang: '0 - 40%', deskripsi: 'Memerlukan bimbingan penuh dalam memahami konsep dasar.' },
          { level: 'Layak', rentang: '41 - 65%', deskripsi: 'Mampu menjelaskan konsep dasar namun belum konsisten mengaplikasikan.' },
          { level: 'Cakap', rentang: '66 - 85%', deskripsi: 'Mampu menganalisis teks Alkitab dan menerapkan nilai Kristiani dengan baik.' },
          { level: 'Mahir', rentang: '86 - 100%', deskripsi: 'Mampu mengevaluasi secara kritis-teologis dan menjadi teladan nyata.' },
        ],
      },
      materi: existing?.materi || {
        ringkasan: editingItem.tp,
        subtopik: [{ judul: '1. Landasan Alkitab dan Penerapan', isi: editingItem.tp }],
        studiKasus: 'Diskusikan penerapan nilai Kristiani dari topik ini dalam kehidupan pelajar SMA.',
      },
      modulAjar: existing?.modulAjar || {
        kompetensiAwal: 'Siswa memahami pengetahuan dasar PAK sebelumnya.',
        saranaPrasarana: 'Alkitab, Papan Tulis, LCD Proyektor, LKPD.',
        targetSiswa: `Peserta didik kelas ${editingItem.kelas}.`,
        modelPembelajaran: 'Discovery & Problem Based Learning.',
        pemahamanBermakna: editingItem.tp,
        pertanyaanPemantik: [`Bagaimana kaitan ${editingItem.judul} dengan kehidupan iman remaja Kristen?`],
        kegiatan: {
          pendahuluan: ['Salam, pujian rohani, doa pembuka, dan apersepsi.'],
          inti: ['Eksplorasi teks Alkitab, diskusi kelompok studi kasus, dan presentasi.'],
          penutup: ['Refleksi iman pribadi, kesimpulan, dan doa berkat.'],
        },
        asesmen: {
          diagnostik: 'Tanya jawab awal pemahaman siswa.',
          formatif: 'Observasi diskusi kelompok dan LKPD.',
          sumatif: 'Penilaian produk/esain dan tes tertulis.',
        },
        pengayaanRemedial: 'Pengayaan studi kasus lanjutan; Remedial pendampingan membaca Alkitab.',
        lkpd: {
          judul: `LKPD: ${editingItem.judul}`,
          petunjuk: 'Pelajari ayat kunci dan kerjakan tugas di bawah ini.',
          tugas: ['Jelaskan pesan utama ayat kunci dan langkah penerapan konkret di sekolah.'],
        },
        glosarium: [],
        daftarPustaka: ['Kemendikbudristek. Buku Pendidikan Agama Kristen dan Budi Pekerti SMA.'],
      },
    };

    onSaveModul(saved);
    setEditingItem(null);
  };

  return (
    <div className="space-y-5">
      <KopSuratPrint
        profil={profil}
        judul={
          subTab === 'cp'
            ? `CAPAIAN PEMBELAJARAN (CP) PAK & BP — ${faseLabel}`
            : subTab === 'atp'
            ? `ALUR TUJUAN PEMBELAJARAN (ATP) & TP — KELAS ${selectedKelas}`
            : `KRITERIA KETERCAPAIAN TUJUAN PEMBELAJARAN (KKTP) — KELAS ${selectedKelas}`
        }
        subjudul={`Berdasarkan ${CAPAIAN_PEMBELAJARAN.regulasi}`}
      />

      {/* Header & Controls */}
      <div className="no-print flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'cp', label: 'Capaian Pembelajaran (CP)', icon: BookMarked },
            { id: 'atp', label: 'TP & Alur Tujuan (ATP)', icon: ListChecks },
            { id: 'kktp', label: 'KKTP & Rubrik', icon: Target },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setSubTab(t.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition cursor-pointer ${
                  subTab === t.id
                    ? 'bg-blue-700 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Pilihan Kelas */}
          <div className="inline-flex rounded-xl bg-slate-100 p-1">
            {[10, 11, 12].map((k) => (
              <button
                key={k}
                onClick={() => setSelectedKelas(k)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                  selectedKelas === k
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Kelas {k}
              </button>
            ))}
          </div>

          <button
            onClick={handleExportWord}
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 px-3 py-2 text-xs font-bold transition cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Unduh Word
          </button>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 px-3 py-2 text-xs font-bold transition cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            Cetak PDF
          </button>
        </div>
      </div>

      {/* TAB 1: CP */}
      {subTab === 'cp' && (
        <div className="space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm print-shadow-none space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                  {CAPAIAN_PEMBELAJARAN.regulasi}
                </span>
                <h2 className="text-xl font-extrabold text-slate-900 mt-0.5">
                  Capaian Pembelajaran {selectedKelas === 10 ? 'Fase E (Kelas X)' : 'Fase F (Kelas XI & XII)'}
                </h2>
              </div>
              <span className="rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-bold text-blue-800">
                4 Elemen Utama PAK &amp; BP
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl bg-slate-50 p-4 border border-slate-200">
                <h3 className="text-sm font-bold text-slate-800 mb-1.5">Rasional Mata Pelajaran</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{CAPAIAN_PEMBELAJARAN.rasional}</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-4 border border-slate-200">
                <h3 className="text-sm font-bold text-slate-800 mb-1.5">Tujuan Mata Pelajaran</h3>
                <ul className="list-disc pl-4 space-y-1 text-xs text-slate-600">
                  {CAPAIAN_PEMBELAJARAN.tujuan.map((t, idx) => (
                    <li key={idx}>{t}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-xl bg-blue-50/70 border border-blue-200 p-4">
              <h3 className="text-sm font-bold text-blue-950 mb-1">
                Capaian Pembelajaran Umum — {CAPAIAN_PEMBELAJARAN.fase[selectedKelas === 10 ? 'E' : 'F'].nama}
              </h3>
              <p className="text-sm text-slate-800 leading-relaxed">
                {CAPAIAN_PEMBELAJARAN.fase[selectedKelas === 10 ? 'E' : 'F'].cpUmum}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-800 mb-3">Rincian Capaian Pembelajaran per Elemen</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {CAPAIAN_PEMBELAJARAN.fase[selectedKelas === 10 ? 'E' : 'F'].perElemen.map((el, idx) => {
                  const info = CAPAIAN_PEMBELAJARAN.elemenList.find((e) => e.nama === el.elemen);
                  return (
                    <div key={el.elemen} className="rounded-xl border border-slate-200 p-4 bg-white print-break-inside-avoid">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-sm font-extrabold text-indigo-900">
                          {idx + 1}. {el.elemen}
                        </span>
                        <span className="text-[11px] font-semibold bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-md">
                          {info?.subElemen.join(' • ')}
                        </span>
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed">{el.cp}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: TP & ATP */}
      {subTab === 'atp' && (
        <div className="space-y-4">
          {/* Filter Bar */}
          <div className="no-print flex flex-wrap items-center justify-between gap-3 bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={semesterFilter}
                onChange={(e) => setSemesterFilter(e.target.value)}
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700"
              >
                <option value="all">Semua Semester (1 &amp; 2)</option>
                <option value="1">Semester 1 (Ganjil)</option>
                <option value="2">Semester 2 (Genap)</option>
              </select>

              <select
                value={elemenFilter}
                onChange={(e) => setElemenFilter(e.target.value)}
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700"
              >
                {ELEMEN_LIST.map((el) => (
                  <option key={el} value={el}>
                    {el}
                  </option>
                ))}
              </select>

              <span className="text-xs text-slate-500 ml-1">
                Menampilkan <strong>{filteredModuls.length}</strong> TP/Bab • Total{' '}
                <strong>{filteredModuls.reduce((a, b) => a + (Number(b.alokasiJp) || 0), 0)} JP</strong>
              </span>
            </div>

            {!isReadOnly && (
              <button
                onClick={openNewTpModal}
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white px-3.5 py-2 text-xs font-bold shadow-sm transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Tambah TP / ATP Baru
              </button>
            )}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden print-shadow-none">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 text-xs uppercase tracking-wider border-b border-slate-200">
                    <th className="py-3 px-4 w-24">Kode / Bab</th>
                    <th className="py-3 px-4 w-44">Elemen &amp; Ayat</th>
                    <th className="py-3 px-4">Materi &amp; Tujuan Pembelajaran (TP)</th>
                    <th className="py-3 px-4">Alur Tujuan Pembelajaran (ATP)</th>
                    <th className="py-3 px-4 w-20 text-center">JP</th>
                    {!isReadOnly && <th className="no-print py-3 px-4 w-24 text-center">Aksi</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs">
                  {filteredModuls.map((m) => (
                    <tr key={m.id} className="hover:bg-slate-50/80 print-break-inside-avoid">
                      <td className="py-3.5 px-4 align-top">
                        <span className="inline-block rounded-md bg-blue-100 text-blue-800 font-bold px-2 py-0.5">
                          {m.kodeTp}
                        </span>
                        <div className="mt-1 font-semibold text-slate-700">Bab {m.bab}</div>
                        <div className="text-[11px] text-slate-500">Sem {m.semester}</div>
                      </td>
                      <td className="py-3.5 px-4 align-top">
                        <div className="font-bold text-indigo-900">{m.elemen}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5">{m.subElemen}</div>
                        {m.ayatKunci?.ref && (
                          <div className="mt-1.5 inline-block rounded bg-amber-50 border border-amber-200 px-1.5 py-0.5 text-[11px] font-medium text-amber-900">
                            {m.ayatKunci.ref}
                          </div>
                        )}
                      </td>
                      <td className="py-3.5 px-4 align-top">
                        <div className="font-bold text-slate-900 text-sm mb-1">{m.judul}</div>
                        <p className="text-slate-700 leading-relaxed">{m.tp}</p>
                        <div className="mt-2 flex flex-wrap gap-1">
                          {(m.p5 || []).map((p) => (
                            <span
                              key={p}
                              className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600"
                            >
                              {p}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 align-top">
                        <ol className="list-decimal pl-4 space-y-1 text-slate-700">
                          {(m.atpLangkah || []).map((step, i) => (
                            <li key={i}>{step}</li>
                          ))}
                        </ol>
                      </td>
                      <td className="py-3.5 px-4 align-top text-center font-bold text-slate-800">
                        {m.alokasiJp} JP
                      </td>
                      {!isReadOnly && (
                        <td className="no-print py-3.5 px-4 align-top text-center">
                          <div className="inline-flex items-center gap-1">
                            <button
                              onClick={() => openEditTpModal(m)}
                              title="Edit TP / ATP"
                              className="p-1.5 rounded-lg text-blue-700 hover:bg-blue-50 cursor-pointer"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => {
                                if (window.confirm(`Hapus TP ${m.kodeTp} (${m.judul})?`)) {
                                  onDeleteModul(m.id);
                                }
                              }}
                              title="Hapus"
                              className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: KKTP */}
      {subTab === 'kktp' && (
        <div className="space-y-4">
          {/* Penjelasan 3 Pendekatan KKTP Kurikulum Merdeka */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm print-shadow-none">
            <h2 className="text-base font-bold text-slate-900 mb-3">
              Acuan Interval Nilai &amp; 3 Pendekatan KKTP Kurikulum Merdeka (Kelas {selectedKelas})
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              {[
                { range: '0 - 40%', label: 'Baru Berkembang', aksi: 'Belum tuntas — Remedial di seluruh bagian', color: 'bg-rose-50 border-rose-200 text-rose-900' },
                { range: '41 - 65%', label: 'Layak', aksi: 'Belum tuntas — Remedial di bagian tertentu', color: 'bg-amber-50 border-amber-200 text-amber-900' },
                { range: '66 - 85%', label: 'Cakap (KKTP)', aksi: 'Sudah mencapai ketuntasan — Tidak perlu remedial', color: 'bg-sky-50 border-sky-200 text-sky-900' },
                { range: '86 - 100%', label: 'Mahir', aksi: 'Melampaui ketuntasan — Diberi pengayaan', color: 'bg-emerald-50 border-emerald-200 text-emerald-900' },
              ].map((iv) => (
                <div key={iv.label} className={`rounded-xl border p-3 ${iv.color}`}>
                  <div className="font-extrabold text-sm">{iv.range}</div>
                  <div className="font-bold mt-0.5">{iv.label}</div>
                  <div className="text-[11px] opacity-90 mt-1">{iv.aksi}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filteredModuls.map((m) => {
              const isOpen = kktpExpandedId === null || kktpExpandedId === m.id;
              return (
                <div key={m.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm print-break-inside-avoid print-shadow-none">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="rounded-md bg-indigo-100 text-indigo-800 text-xs font-bold px-2 py-0.5">
                          TP {m.kodeTp}
                        </span>
                        <span className="text-xs font-semibold text-slate-500">
                          Bab {m.bab} • Sem {m.semester} • {m.elemen}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900 mt-1">{m.judul}</h3>
                      <p className="text-xs text-slate-600 mt-0.5">{m.tp}</p>
                    </div>
                    <div className="no-print flex items-center gap-2">
                      {!isReadOnly && (
                        <button
                          onClick={() => openEditTpModal(m)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          Ubah Kriteria
                        </button>
                      )}
                      <button
                        onClick={() => setKktpExpandedId(kktpExpandedId === m.id ? null : m.id)}
                        className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
                      >
                        {isOpen ? 'Fokuskan' : 'Lihat'}
                      </button>
                    </div>
                  </div>

                  {isOpen && (
                    <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-1 lg:grid-cols-12 gap-4">
                      <div className="lg:col-span-5 rounded-xl bg-slate-50 p-3.5 border border-slate-200">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                          1. Pendekatan Deskripsi Kriteria (Memadai / Belum)
                        </h4>
                        <ul className="space-y-1.5 text-xs text-slate-700">
                          {(m.kktp?.kriteria || []).map((k, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="mt-0.5 w-4 h-4 rounded bg-emerald-100 text-emerald-700 font-bold flex items-center justify-center shrink-0 text-[10px]">
                                ✓
                              </span>
                              <span>{k}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="lg:col-span-7 overflow-x-auto">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                          2. Pendekatan Rubrik 4 Level &amp; Interval Nilai
                        </h4>
                        <table className="w-full text-xs border-collapse border border-slate-200">
                          <thead>
                            <tr className="bg-slate-100 text-slate-700">
                              <th className="border border-slate-200 p-2 w-28">Level</th>
                              <th className="border border-slate-200 p-2 w-20 text-center">Interval</th>
                              <th className="border border-slate-200 p-2">Indikator Capaian</th>
                            </tr>
                          </thead>
                          <tbody>
                            {(m.kktp?.rubrik || []).map((r) => (
                              <tr key={r.level}>
                                <td className="border border-slate-200 p-2 font-bold text-slate-800">{r.level}</td>
                                <td className="border border-slate-200 p-2 text-center font-semibold text-blue-700">
                                  {r.rentang}
                                </td>
                                <td className="border border-slate-200 p-2 text-slate-700">{r.deskripsi}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      <TandaTanganPrint profil={profil} />

      {/* Modal Tambah / Edit TP-ATP-KKTP */}
      {editingItem && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-4">
              <h3 className="text-lg font-bold text-slate-900">
                {editingItem.isNew ? 'Tambah TP / ATP / KKTP Baru' : `Edit TP ${editingItem.kodeTp}`}
              </h3>
              <button onClick={() => setEditingItem(null)} className="p-1 rounded-lg hover:bg-slate-100 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveEdit} className="space-y-3 text-sm">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Kelas</label>
                  <select
                    value={editingItem.kelas}
                    onChange={(e) => setEditingItem({ ...editingItem, kelas: Number(e.target.value) })}
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs"
                  >
                    <option value={10}>Kelas 10</option>
                    <option value={11}>Kelas 11</option>
                    <option value={12}>Kelas 12</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Semester</label>
                  <select
                    value={editingItem.semester}
                    onChange={(e) => setEditingItem({ ...editingItem, semester: Number(e.target.value) })}
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs"
                  >
                    <option value={1}>Semester 1</option>
                    <option value={2}>Semester 2</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Kode TP</label>
                  <input
                    required
                    value={editingItem.kodeTp}
                    onChange={(e) => setEditingItem({ ...editingItem, kodeTp: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Alokasi JP</label>
                  <input
                    type="number"
                    min="1"
                    value={editingItem.alokasiJp}
                    onChange={(e) => setEditingItem({ ...editingItem, alokasiJp: Number(e.target.value) })}
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Elemen CP</label>
                  <select
                    value={editingItem.elemen}
                    onChange={(e) => setEditingItem({ ...editingItem, elemen: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs"
                  >
                    {ELEMEN_LIST.filter((e) => e !== 'Semua Elemen').map((el) => (
                      <option key={el} value={el}>
                        {el}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Referensi Ayat Alkitab</label>
                  <input
                    placeholder="Contoh: Roma 12:1-2"
                    value={editingItem.ayatKunci?.ref || ''}
                    onChange={(e) =>
                      setEditingItem({
                        ...editingItem,
                        ayatKunci: { ...editingItem.ayatKunci, ref: e.target.value },
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Judul Bab / Topik Materi</label>
                <input
                  required
                  value={editingItem.judul}
                  onChange={(e) => setEditingItem({ ...editingItem, judul: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Rumusan Tujuan Pembelajaran (TP)</label>
                <textarea
                  required
                  rows={2}
                  value={editingItem.tp}
                  onChange={(e) => setEditingItem({ ...editingItem, tp: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Langkah Alur Tujuan Pembelajaran (ATP) — 1 baris per langkah
                </label>
                <textarea
                  rows={3}
                  value={editingItem.atpLangkahText}
                  onChange={(e) => setEditingItem({ ...editingItem, atpLangkahText: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Kriteria Ketercapaian (KKTP) — 1 baris per kriteria
                </label>
                <textarea
                  rows={3}
                  value={editingItem.kriteriaText}
                  onChange={(e) => setEditingItem({ ...editingItem, kriteriaText: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Dimensi Profil Pelajar Pancasila (pisahkan dengan koma)
                </label>
                <input
                  value={editingItem.p5Text}
                  onChange={(e) => setEditingItem({ ...editingItem, p5Text: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 text-xs font-bold cursor-pointer"
                >
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
