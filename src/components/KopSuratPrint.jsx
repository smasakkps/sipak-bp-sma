import React from 'react';

export function KopSuratPrint({ profil, judul, subjudul }) {
  return (
    <div className="hidden print:block mb-6">
      <div className="border-b-4 border-double border-slate-900 pb-3 flex items-center gap-4">
        <img
          src="./logo-sekolah.jpg"
          alt="Logo Sekolah"
          className="w-16 h-16 object-contain shrink-0"
        />
        <div className="flex-1 text-center pr-16">
          <h2 className="text-lg font-bold uppercase tracking-wide text-slate-900">
            {profil.namaSekolah}
          </h2>
          <p className="text-xs text-slate-700">
            {profil.alamatSekolah} • NPSN: {profil.npsn}
          </p>
          <p className="text-xs font-semibold text-slate-800 mt-0.5">
            SIAP-PAK-BP-SMA — PERANGKAT AJAR &amp; ADMINISTRASI GURU PAK &amp; BP ({profil.tahunPelajaran})
          </p>
        </div>
      </div>
      {judul && (
        <div className="text-center mt-4 mb-3">
          <h3 className="text-base font-bold uppercase text-slate-900">{judul}</h3>
          {subjudul && <p className="text-xs text-slate-600 mt-0.5">{subjudul}</p>}
        </div>
      )}
    </div>
  );
}

export function TandaTanganPrint({ profil }) {
  return (
    <div className="hidden print:grid grid-cols-2 gap-8 mt-10 text-xs text-slate-900 print-break-inside-avoid">
      <div className="text-center">
        <p>Mengetahui,</p>
        <p>Kepala Sekolah</p>
        <div className="h-16" />
        <p className="font-bold underline">{profil.namaKepsek}</p>
        <p>NIP. {profil.nipKepsek}</p>
      </div>
      <div className="text-center">
        <p>
          {profil.kota}, {profil.tanggalPengesahan}
        </p>
        <p>Guru Pendidikan Agama Kristen &amp; Budi Pekerti</p>
        <div className="h-16" />
        <p className="font-bold underline">{profil.namaGuru}</p>
        <p>NIP. {profil.nipGuru}</p>
      </div>
    </div>
  );
}
