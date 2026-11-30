import type { Metadata } from "next";
import { Suspense } from "react";
import { ambilJurnalSiswa, ambilSiswa } from "@/data/ambil";
import { pastikanMurid } from "@/lib/sesi";

export const metadata: Metadata = { title: "Profil PKL" };

async function IsiProfil() {
  const siswaId = await pastikanMurid();
  const [siswa, daftar] = await Promise.all([ambilSiswa(siswaId), ambilJurnalSiswa(siswaId)]);
  if (!siswa) {
    return <p className="rounded bg-red-100 px-3 py-2 text-red-800">Data siswa tidak ditemukan. Keluar lalu masuk lagi.</p>;
  }

  const inisial = siswa.nama.split(" ").slice(0, 2).map((k) => k[0]).join("").toUpperCase();
  const totalJam = daftar.reduce((t, j) => t + j.durasi_jam, 0);
  const disetujui = daftar.filter((j) => j.status === "disetujui").length;
  const baris: [string, string][] = [
    ["Tempat PKL", siswa.tempat_pkl],
    ["Pembimbing", siswa.pembimbing],
    ["Total jam", `${totalJam} jam`],
    ["Jurnal disetujui", `${disetujui} dari ${daftar.length}`],
  ];

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="mb-5 text-2xl font-bold">Profil PKL</h1>
      <div className="rounded-xl border bg-white p-6">
        <div className="mb-5 flex items-center gap-4">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-blue-600 text-lg font-bold text-white">
            {inisial}
          </span>
          <div>
            <div className="text-xl font-bold">{siswa.nama}</div>
            <div className="text-sm text-slate-600">{siswa.kelas}</div>
          </div>
        </div>
        <dl className="grid grid-cols-[140px_1fr] gap-x-4 gap-y-2 text-sm">
          {baris.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="text-slate-600">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="mt-4 rounded-xl bg-blue-100 px-4 py-3 text-sm text-blue-900">
        <strong>Lupa kode siswa?</strong> Kode tidak ditampilkan di aplikasi. Tanyakan kepada guru pembimbingmu.
      </p>
    </div>
  );
}

export default function Profil() {
  return (
    <Suspense fallback={<p className="text-slate-500">Memuat profil...</p>}>
      <IsiProfil />
    </Suspense>
  );
}