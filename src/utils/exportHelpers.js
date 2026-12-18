export const hitungNilaiAkhir = (nilai = {}) => {
  const tp1 = Number(nilai.tp1) || 0;
  const tp2 = Number(nilai.tp2) || 0;
  const tp3 = Number(nilai.tp3) || 0;
  const pts = Number(nilai.pts) || 0;
  const pas = Number(nilai.pas) || 0;
  const rataTp = (tp1 + tp2 + tp3) / 3;
  const akhir = Math.round(rataTp * 0.6 + pts * 0.2 + pas * 0.2);

  let predikat = 'Baru Berkembang';
  let tuntas = false;
  let badgeClass = 'bg-rose-100 text-rose-800 border-rose-200';

  if (akhir >= 86) {
    predikat = 'Mahir';
    tuntas = true;
    badgeClass = 'bg-emerald-100 text-emerald-800 border-emerald-200';
  } else if (akhir >= 66) {
    predikat = 'Cakap';
    tuntas = true;
    badgeClass = 'bg-sky-100 text-sky-800 border-sky-200';
  } else if (akhir >= 41) {
    predikat = 'Layak';
    tuntas = false;
    badgeClass = 'bg-amber-100 text-amber-800 border-amber-200';
  }

  return { rataTp: Math.round(rataTp), akhir, predikat, tuntas, badgeClass };
};

export const buatDeskripsiRapor = (namaSiswa, tingkat, akhirObj) => {
  const fase = Number(tingkat) === 10 ? 'Fase E' : 'Fase F';
  if (akhirObj.akhir >= 86) {
    return `${namaSiswa} menunjukkan penguasaan yang sangat baik (Mahir) pada Pendidikan Agama Kristen dan Budi Pekerti ${fase}, mampu menganalisis nilai-nilai Kristiani berdasarkan Alkitab serta konsisten menjadi teladan kasih, toleransi, dan kepedulian lingkungan.`;
  }
  if (akhirObj.akhir >= 66) {
    return `${namaSiswa} menunjukkan penguasaan yang baik (Cakap) pada Pendidikan Agama Kristen dan Budi Pekerti ${fase}, memahami karya Allah serta mampu menerapkan nilai kasih, keadilan, dan moderasi beragama dalam kehidupan sehari-hari.`;
  }
  if (akhirObj.akhir >= 41) {
    return `${namaSiswa} mulai memahami konsep dasar Pendidikan Agama Kristen dan Budi Pekerti ${fase} (Layak), namun perlu pendampingan dan pembiasaan lebih lanjut dalam menafsirkan teks Alkitab serta mengaitkannya dengan sikap keseharian.`;
  }
  return `${namaSiswa} masih memerlukan bimbingan intensif dan program remedial pada capaian Pendidikan Agama Kristen dan Budi Pekerti ${fase}.`;
};

export const exportCsv = (filename, headers, rows) => {
  const escapeCell = (val) => {
    const str = String(val ?? '').replace(/"/g, '""');
    return `"${str}"`;
  };
  const csvContent = [
    headers.map(escapeCell).join(','),
    ...rows.map((row) => row.map(escapeCell).join(',')),
  ].join('\r\n');

  const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename.endsWith('.csv') ? filename : `${filename}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const escapeHtml = (unsafe) =>
  String(unsafe ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');

export const exportWordDoc = (filename, judulDokumen, bodyHtml, profil) => {
  const html = `
<html xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns="http://www.w3.org/TR/REC-html40">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(judulDokumen)}</title>
  <style>
    @page { size: A4; margin: 2cm; }
    body { font-family: 'Calibri', 'Arial', sans-serif; font-size: 11pt; line-height: 1.45; color: #111827; }
    .kop { border-bottom: 3px double #111827; padding-bottom: 8px; margin-bottom: 16px; text-align: center; }
    .kop h2 { margin: 0; font-size: 14pt; text-transform: uppercase; letter-spacing: 0.5px; }
    .kop p { margin: 2px 0; font-size: 9.5pt; color: #374151; }
    h1.doc-title { text-align: center; font-size: 13pt; text-transform: uppercase; margin: 12px 0 4px 0; }
    p.doc-sub { text-align: center; font-size: 10.5pt; margin: 0 0 14px 0; color: #374151; }
    h3 { font-size: 11.5pt; color: #1e3a8a; margin: 14px 0 6px 0; border-bottom: 1px solid #cbd5e1; padding-bottom: 2px; }
    h4 { font-size: 10.5pt; margin: 10px 0 4px 0; }
    table { width: 100%; border-collapse: collapse; margin: 8px 0 12px 0; }
    th, td { border: 1px solid #64748b; padding: 6px 8px; vertical-align: top; font-size: 10pt; text-align: left; }
    th { background-color: #e2e8f0; font-weight: bold; }
    .ayat-box { background-color: #f8fafc; border-left: 4px solid #1e3a8a; padding: 8px 12px; margin: 8px 0; font-style: italic; }
    ul, ol { margin: 4px 0 8px 20px; padding: 0; }
    li { margin-bottom: 3px; }
    .ttd-table, .ttd-table td { border: none !important; margin-top: 24px; }
    .ttd-table td { width: 50%; text-align: center; padding: 6px; }
  </style>
</head>
<body>
  <div class="kop">
    <h2>${escapeHtml(profil.namaSekolah)}</h2>
    <p>${escapeHtml(profil.alamatSekolah)} | NPSN: ${escapeHtml(profil.npsn)}</p>
    <p><strong>ADMINISTRASI GURU PENDIDIKAN AGAMA KRISTEN DAN BUDI PEKERTI — TAHUN PELAJARAN ${escapeHtml(profil.tahunPelajaran)}</strong></p>
  </div>
  <h1 class="doc-title">${escapeHtml(judulDokumen)}</h1>
  ${bodyHtml}
  <table class="ttd-table">
    <tr>
      <td>
        Mengetahui,<br/>
        Kepala Sekolah<br/><br/><br/><br/>
        <strong><u>${escapeHtml(profil.namaKepsek)}</u></strong><br/>
        NIP. ${escapeHtml(profil.nipKepsek)}
      </td>
      <td>
        ${escapeHtml(profil.kota)}, ${escapeHtml(profil.tanggalPengesahan)}<br/>
        Guru Mata Pelajaran PAK &amp; BP<br/><br/><br/><br/>
        <strong><u>${escapeHtml(profil.namaGuru)}</u></strong><br/>
        NIP. ${escapeHtml(profil.nipGuru)}
      </td>
    </tr>
  </table>
</body>
</html>`;

  const blob = new Blob(['\ufeff', html], { type: 'application/msword' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename.endsWith('.doc') ? filename : `${filename}.doc`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
