import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ambilJurnalSiswa, ambilSiswa } from "@/data/ambil";
import { pastikanMurid } from "@/lib/sesi";
import { tujuhHari } from "@/lib/aturan";
import { BADGE, NAMA_STATUS, tanggalIndo } from "@/lib/tampilan";
import StripHari from "@/components/StripHari";

export const metadata: Metadata = { title: "Dasbor" };

function Kartu({ judul, nilai }: { judul: string; nilai: number }) {
  return (
    <div className="rounded-xl border bg-white p-4">
      <div className="text-sm text-slate-600">{judul}</div>
      <div className="text-3xl font-bold">{nilai}</div>
    </div>
  );
}

async function IsiDasbor() {
  const siswaId = await pastikanMurid();
  const [siswa, daftar] = await Promise.all([ambilSiswa(siswaId), ambilJurnalSiswa(siswaId)]);
  if (!siswa) {
    return <p className="rounded bg-red-100 px-3 py-2 text-red-800">Data siswa tidak ditemukan. Keluar lalu masuk lagi.</p>;
  }

  const hari = tujuhHari().map((t) => ({ tanggal: t, terisi: daftar.some((j) => j.tanggal === t) }));
  const terisi = hari.filter((h) => h.terisi).length;
  const perbaikan = daftar.filter((j) => j.status === "revisi");
  const totalJam = daftar.reduce((t, j) => t + j.durasi_jam, 0);
  const menunggu = daftar.filter((j) => j.status === "diajukan").length;
  const sekarang = new Date().toLocaleDateString("id-ID", {
    weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta",
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-4 rounded-2xl bg-blue-600 px-8 py-7 text-white">
        <div className="flex-1">
          <h1 className="text-3xl font-bold">Halo, {siswa.nama.split(" ")[0]}!</h1>
          <p className="mt-1 text-blue-100">{sekarang}. Praktik di {siswa.tempat_pkl}.</p>
        </div>
        <Link href="/jurnal/baru" className="rounded-lg bg-white px-5 py-3 text-sm font-semibold text-blue-900 hover:bg-blue-50">
          + Isi jurnal hari ini
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <Kartu judul="Total jam" nilai={totalJam} />
        <Kartu judul="Jurnal" nilai={daftar.length} />
        <Kartu judul="Menunggu" nilai={menunggu} />
        <Kartu judul="Perlu revisi" nilai={perbaikan.length} />
      </div>

      <div className="grid items-start gap-5 md:grid-cols-[2fr_1fr]">
        <div className="space-y-5">
          <div className="rounded-xl border bg-white p-5">
            <div className="mb-3 flex">
              <strong className="flex-1">7 hari terakhir</strong>
              <span className="text-sm text-slate-600">{terisi} dari 7 hari terisi</span>
            </div>
            <StripHari hari={hari} />
            <p className="mt-3 text-xs text-slate-600">Batas mengisi jurnal: 7 hari ke belakang.</p>
          </div>

          {perbaikan.length > 0 && (
            <div className="rounded-xl bg-red-100 p-5 text-red-900">
              <strong>Perlu diperbaiki</strong>
              <ul className="mt-2 space-y-3 text-sm">
                {perbaikan.map((j) => (
                  <li key={j.id}>
                    {tanggalIndo(j.tanggal)}: {j.kegiatan}
                    {j.catatan && <div>Catatan guru: {j.catatan}</div>}
                    <Link href={`/jurnal/${j.id}/ubah`} className="font-bold underline">Ubah jurnal</Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="rounded-xl border bg-white">
            <div className="p-4 font-bold">Jurnal terbaru</div>
            {daftar.length === 0 ? (
              <p className="border-t p-4 text-sm text-slate-600">Belum ada jurnal. Catat kegiatan PKL-mu hari ini.</p>
            ) : (
              daftar.slice(0, 3).map((j) => (
                <div key={j.id} className="flex items-center gap-3 border-t p-4 text-sm">
                  <span className="w-24 text-slate-600">{tanggalIndo(j.tanggal)}</span>
                  <span className="flex-1">{j.kegiatan}</span>
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${BADGE[j.status]}`}>
                    {NAMA_STATUS[j.status]}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-xl border bg-white p-5">
            <strong>Tempat PKL</strong>
            <p className="mt-2">{siswa.tempat_pkl}</p>
            <p className="text-sm text-slate-600">Pembimbing: {siswa.pembimbing}</p>
            <p className="text-sm text-slate-600">Kelas: {siswa.kelas}</p>
          </div>
          <div className="rounded-xl bg-amber-100 p-5 text-amber-900">
            <strong>Tips menulis kegiatan</strong>
            <p className="mt-2 text-sm">Tulis apa yang kamu kerjakan, alat yang dipakai, dan hasilnya, 30 sampai 500 huruf.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Dasbor() {
  return (
    <Suspense fallback={<p className="text-slate-500">Memuat dasbor...</p>}>
      <IsiDasbor />
    </Suspense>
  );
}