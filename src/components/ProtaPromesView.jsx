import React, { useState } from 'react';
import { CalendarDays, CalendarRange, Printer, Download, RotateCcw } from 'lucide-react';
import { KopSuratPrint, TandaTanganPrint } from './KopSuratPrint';
import { exportWordDoc, escapeHtml } from '../utils/exportHelpers';

const BULAN_SEM_1 = [
  { nama: 'Jul', m: [1, 2, 3] },
  { nama: 'Agt', m: [4, 5, 6, 7] },
  { nama: 'Sep', m: [8, 9, 10, 11] },
  { nama: 'Okt', m: [12, 13, 14] },
  { nama: 'Nov', m: [15, 16, 17] },
  { nama: 'Des', m: [18] },
];

const BULAN_SEM_2 = [
  { nama: 'Jan', m: [1, 2, 3] },
  { nama: 'Feb', m: [4, 5, 6, 7] },
  { nama: 'Mar', m: [8, 9, 10] },
  { nama: 'Apr', m: [11, 12, 13, 14] },
  { nama: 'Mei', m: [15, 16, 17] },
  { nama: 'Jun', m: [18] },
];

export default function ProtaPromesView({
  profil,
  moduls,
  selectedKelas,
  setSelectedKelas,
  promesJadwal,
  onToggleWeek,
  onResetPromes,
  isReadOnly = false,
}) {
  const [subTab, setSubTab] = useState('prota'); // 'prota' | 'promes'
  const [semester, setSemester] = useState(1);

  const babsKelas = moduls
    .filter((m) => m.kelas === selectedKelas)
    .sort((a, b) => a.semester - b.semester || a.bab - b.bab);

  const sem1Babs = babsKelas.filter((m) => m.semester === 1);
  const sem2Babs = babsKelas.filter((m) => m.semester === 2);
  const jpSem1 = sem1Babs.reduce((a, b) => a + (Number(b.alokasiJp) || 0), 0);
  const jpSem2 = sem2Babs.reduce((a, b) => a + (Number(b.alokasiJp) || 0), 0);

  const activeBabsPromes = semester === 1 ? sem1Babs : sem2Babs;
  const bulanList = semester === 1 ? BULAN_SEM_1 : BULAN_SEM_2;
  const weeks = Array.from({ length: 18 }, (_, i) => i + 1);

  const handleExportWord = () => {
    if (subTab === 'prota') {
      const rows = babsKelas
        .map(
          (m) => `
          <tr>
            <td style="text-align:center">Sem ${m.semester}</td>
            <td style="text-align:center">${escapeHtml(m.kodeTp)}</td>
            <td><strong>Bab ${m.bab}: ${escapeHtml(m.judul)}</strong><br/><em>Elemen: ${escapeHtml(m.elemen)}</em></td>
            <td>${escapeHtml(m.tp)}</td>
            <td style="text-align:center">${m.alokasiJp} JP</td>
          </tr>`
        )
        .join('');
      const body = `
        <p class="doc-sub">Program Tahunan (PROTA) Kelas ${selectedKelas} (${selectedKelas === 10 ? 'Fase E' : 'Fase F'}) • TA ${escapeHtml(profil.tahunPelajaran)}</p>
        <table>
          <thead>
            <tr>
              <th style="width:10%">Semester</th>
              <th style="width:12%">Kode TP</th>
              <th style="width:32%">Bab / Lingkup Materi</th>
              <th style="width:36%">Tujuan Pembelajaran</th>
              <th style="width:10%">Alokasi</th>
            </tr>
          </thead>
          <tbody>
            ${rows}
            <tr>
              <th colspan="4" style="text-align:right">Total Alokasi Jam Pelajaran (Semester 1: ${jpSem1} JP + Semester 2: ${jpSem2} JP)</th>
              <th style="text-align:center">${jpSem1 + jpSem2} JP</th>
            </tr>
          </tbody>
        </table>
      `;
      exportWordDoc(`PROTA_PAK_Kelas_${selectedKelas}`, `PROGRAM TAHUNAN (PROTA) PAK & BP KELAS ${selectedKelas}`, body, profil);
      return;
    }

    // PROMES
    const rowsPromes = activeBabsPromes
      .map((m) => {
        const scheduled = promesJadwal[m.id] || [];
        const cells = weeks
          .map((w) => {
            if (w === 9) return `<td style="text-align:center;background:#fef3c7">PTS</td>`;
            if (w === 18) return `<td style="text-align:center;background:#fce7f3">PAS</td>`;
            return `<td style="text-align:center">${scheduled.includes(w) ? '✓' : ''}</td>`;
          })
          .join('');
        return `<tr><td><strong>${escapeHtml(m.kodeTp)}</strong> Bab ${m.bab}: ${escapeHtml(m.judul)}</td><td style="text-align:center">${m.alokasiJp}</td>${cells}</tr>`;
      })
      .join('');
    const body = `
      <p class="doc-sub">Program Semester ${semester} (${semester === 1 ? 'Ganjil' : 'Genap'}) • Kelas ${selectedKelas} • TA ${escapeHtml(profil.tahunPelajaran)}</p>
      <table>
        <thead>
          <tr>
            <th style="width:28%">Bab &amp; Materi Pokok</th>
            <th style="width:6%">JP</th>
            ${weeks.map((w) => `<th style="text-align:center;width:3.5%">M${w}</th>`).join('')}
          </tr>
        </thead>
        <tbody>${rowsPromes}</tbody>
      </table>
      <p><small>Keterangan: M9 = Penilaian Tengah Semester (PTS/STS), M18 = Penilaian Akhir Semester (PAS/SAS).</small></p>
    `;
    exportWordDoc(
      `PROMES_Sem${semester}_PAK_K${selectedKelas}`,
      `PROGRAM SEMESTER ${semester} (PROMES) KELAS ${selectedKelas}`,
      body,
      profil
    );
  };

  return (
    <div className="space-y-5">
      <KopSuratPrint
        profil={profil}
        judul={
          subTab === 'prota'
            ? `PROGRAM TAHUNAN (PROTA) — KELAS ${selectedKelas}`
            : `PROGRAM SEMESTER ${semester} (PROMES) — KELAS ${selectedKelas}`
        }
        subjudul={`Pendidikan Agama Kristen dan Budi Pekerti • Tahun Pelajaran ${profil.tahunPelajaran}`}
      />

      {/* Controls */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setSubTab('prota')}
            className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
              subTab === 'prota' ? 'bg-blue-700 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <CalendarRange className="w-4 h-4" />
            Program Tahunan (PROTA)
          </button>
          <button
            onClick={() => setSubTab('promes')}
            className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
              subTab === 'promes' ? 'bg-blue-700 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <CalendarDays className="w-4 h-4" />
            Program Semester (PROMES)
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl bg-slate-100 p-1">
            {[10, 11, 12].map((k) => (
              <button
                key={k}
                onClick={() => setSelectedKelas(k)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
                  selectedKelas === k ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600'
                }`}
              >
                Kelas {k}
              </button>
            ))}
          </div>

          {subTab === 'promes' && (
            <select
              value={semester}
              onChange={(e) => setSemester(Number(e.target.value))}
              className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700"
            >
              <option value={1}>Semester 1 (Ganjil)</option>
              <option value={2}>Semester 2 (Genap)</option>
            </select>
          )}

          <button
            onClick={handleExportWord}
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 px-3 py-2 text-xs font-bold cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Word
          </button>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 px-3 py-2 text-xs font-bold cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            Cetak
          </button>
        </div>
      </div>

      {/* PROTA VIEW */}
      {subTab === 'prota' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
              <div className="text-xs font-semibold text-slate-500">Semester 1 (Ganjil)</div>
              <div className="text-2xl font-extrabold text-blue-800 mt-1">{jpSem1} JP</div>
              <div className="text-xs text-slate-600 mt-0.5">{sem1Babs.length} Bab / Modul Ajar</div>
            </div>
            <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
              <div className="text-xs font-semibold text-slate-500">Semester 2 (Genap)</div>
              <div className="text-2xl font-extrabold text-emerald-700 mt-1">{jpSem2} JP</div>
              <div className="text-xs text-slate-600 mt-0.5">{sem2Babs.length} Bab / Modul Ajar</div>
            </div>
            <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
              <div className="text-xs font-semibold text-slate-500">Total Alokasi Tahunan</div>
              <div className="text-2xl font-extrabold text-slate-900 mt-1">{jpSem1 + jpSem2} JP</div>
              <div className="text-xs text-slate-600 mt-0.5">Asumsi 3 JP/minggu • {babsKelas.length} TP</div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden print-shadow-none">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 uppercase border-b border-slate-200">
                    <th className="p-3 w-20 text-center">Sem</th>
                    <th className="p-3 w-20 text-center">Kode TP</th>
                    <th className="p-3 w-64">Bab &amp; Elemen</th>
                    <th className="p-3">Rumusan Tujuan Pembelajaran</th>
                    <th className="p-3 w-24 text-center">Alokasi JP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {babsKelas.map((m) => (
                    <tr key={m.id} className="hover:bg-slate-50">
                      <td className="p-3 text-center font-bold">
                        <span
                          className={`rounded-md px-2 py-0.5 ${
                            m.semester === 1 ? 'bg-blue-100 text-blue-800' : 'bg-emerald-100 text-emerald-800'
                          }`}
                        >
                          Sem {m.semester}
                        </span>
                      </td>
                      <td className="p-3 text-center font-bold text-slate-800">{m.kodeTp}</td>
                      <td className="p-3">
                        <div className="font-bold text-slate-900">
                          Bab {m.bab}: {m.judul}
                        </div>
                        <div className="text-[11px] text-indigo-700 mt-0.5">{m.elemen}</div>
                      </td>
                      <td className="p-3 text-slate-700 leading-relaxed">{m.tp}</td>
                      <td className="p-3 text-center font-extrabold text-slate-900">{m.alokasiJp} JP</td>
                    </tr>
                  ))}
                  <tr className="bg-slate-100 font-extrabold text-slate-900">
                    <td colSpan={4} className="p-3 text-right">
                      TOTAL ALOKASI WAKTU KELAS {selectedKelas} (1 TAHUN PELAJARAN)
                    </td>
                    <td className="p-3 text-center text-blue-800">{jpSem1 + jpSem2} JP</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* PROMES VIEW */}
      {subTab === 'promes' && (
        <div className="space-y-4">
          <div className="no-print flex flex-wrap items-center justify-between gap-2 rounded-xl bg-blue-50 border border-blue-200 px-4 py-3 text-xs text-blue-900">
            <span>
              {isReadOnly
                ? 'Jadwal pembelajaran per minggu selama satu semester.'
                : <><strong>Tips Interaktif:</strong> Klik sel minggu (M1–M18) pada baris Bab untuk menandai atau mengubah jadwal pelaksanaan pembelajaran.</>}
            </span>
            {!isReadOnly && (
              <button
                onClick={onResetPromes}
                className="inline-flex items-center gap-1 rounded-lg bg-white border border-blue-200 px-2.5 py-1 font-bold text-blue-800 hover:bg-blue-100 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                Reset Jadwal Bawaan
              </button>
            )}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden print-shadow-none">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-100 text-slate-700">
                    <th rowSpan={2} className="border border-slate-200 p-2.5 text-left min-w-[230px]">
                      Bab / Materi Pokok (Sem {semester})
                    </th>
                    <th rowSpan={2} className="border border-slate-200 p-2 text-center w-12">
                      JP
                    </th>
                    {bulanList.map((b) => (
                      <th key={b.nama} colSpan={b.m.length} className="border border-slate-200 p-1.5 text-center font-bold">
                        {b.nama}
                      </th>
                    ))}
                  </tr>
                  <tr className="bg-slate-50 text-slate-600 text-[10px]">
                    {weeks.map((w) => (
                      <th
                        key={w}
                        className={`border border-slate-200 p-1 text-center w-8 ${
                          w === 9 ? 'bg-amber-100 text-amber-900' : w === 18 ? 'bg-rose-100 text-rose-900' : ''
                        }`}
                      >
                        M{w}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {activeBabsPromes.map((m) => {
                    const scheduled = promesJadwal[m.id] || [];
                    return (
                      <tr key={m.id} className="hover:bg-slate-50">
                        <td className="border border-slate-200 p-2.5">
                          <span className="font-bold text-blue-800">{m.kodeTp}</span> •{' '}
                          <span className="font-semibold text-slate-900">Bab {m.bab}: {m.judul}</span>
                        </td>
                        <td className="border border-slate-200 p-2 text-center font-bold">{m.alokasiJp}</td>
                        {weeks.map((w) => {
                          if (w === 9) {
                            return (
                              <td
                                key={w}
                                title="Minggu ke-9: PTS / STS"
                                className="border border-slate-200 bg-amber-50 text-center text-[10px] font-bold text-amber-800"
                              >
                                PTS
                              </td>
                            );
                          }
                          if (w === 18) {
                            return (
                              <td
                                key={w}
                                title="Minggu ke-18: PAS / SAS"
                                className="border border-slate-200 bg-rose-50 text-center text-[10px] font-bold text-rose-800"
                              >
                                PAS
                              </td>
                            );
                          }
                          const active = scheduled.includes(w);
                          return (
                            <td
                              key={w}
                              onClick={() => !isReadOnly && onToggleWeek(m.id, w)}
                              className={`border border-slate-200 text-center select-none transition ${
                                isReadOnly ? '' : 'cursor-pointer '
                              }${
                                active
                                  ? 'bg-emerald-600 text-white font-bold' + (isReadOnly ? '' : ' hover:bg-emerald-700')
                                  : (isReadOnly ? '' : 'hover:bg-blue-50 ') + 'text-slate-300'
                              }`}
                            >
                              {active ? '✓' : ''}
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="p-3 bg-slate-50 border-t border-slate-200 text-[11px] text-slate-600 flex flex-wrap gap-4">
              <span><strong className="text-emerald-700">✓</strong> = Pelaksanaan Tatap Muka</span>
              <span><strong className="text-amber-700">PTS</strong> = Sumatif Tengah Semester (Minggu 9)</span>
              <span><strong className="text-rose-700">PAS</strong> = Sumatif Akhir Semester (Minggu 18)</span>
            </div>
          </div>
        </div>
      )}

      <TandaTanganPrint profil={profil} />
    </div>
  );
}
