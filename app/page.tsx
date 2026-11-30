import Link from "next/link";
import StripHari, { type Hari } from "@/components/StripHari";

// data contoh untuk ilustrasi, bukan data pengguna
const CONTOH_HARI: Hari[] = [
  { tanggal: "2026-11-18", terisi: false },
  { tanggal: "2026-11-19", terisi: false },
  { tanggal: "2026-11-20", terisi: true },
  { tanggal: "2026-11-21", terisi: true },
  { tanggal: "2026-11-22", terisi: false },
  { tanggal: "2026-11-23", terisi: true },
  { tanggal: "2026-11-24", terisi: true },
];

const FAKTA = [
  { besar: "7 hari", kecil: "batas mengisi jurnal ke belakang" },
  { besar: "1 sampai 10 jam", kecil: "durasi kegiatan per jurnal" },
  { besar: "3 status", kecil: "diajukan, disetujui, revisi" },
];

const LANGKAH = [
  { judul: "Dapat kode dari guru", isi: "Setiap murid punya satu kode rahasia untuk masuk." },
  { judul: "Isi jurnal setiap hari", isi: "Satu jurnal per hari, paling jauh 7 hari ke belakang." },
  { judul: "Guru menilai", isi: "Disetujui lalu terkunci, atau dikembalikan dengan catatan." },
];

// pita selebar layar di dalam layout yang dibatasi lebarnya
const PITA = "relative left-1/2 w-screen -translate-x-1/2";
const ISI = "mx-auto max-w-6xl px-6";

function Ikon({ warna, children }: { warna: string; children: React.ReactNode }) {
  return (
    <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${warna}`}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
    </span>
  );
}

function KartuPeran({ warna, huruf, judul, isi, href, tombol, kelas }: {
  warna: string; huruf: string; judul: string; isi: string; href: string; tombol: string; kelas: string;
}) {
  return (
    <div className="rounded-xl border bg-white p-5">
      <span className={`inline-flex h-9 w-9 items-center justify-center rounded-lg font-bold text-white ${warna}`}>
        {huruf}
      </span>
      <h2 className="mb-1 mt-3 font-bold">{judul}</h2>
      <p className="mb-4 text-sm text-slate-600">{isi}</p>
      <Link href={href} className={`inline-block rounded-lg px-4 py-2 text-sm font-semibold text-white ${kelas}`}>
        {tombol}
      </Link>
    </div>
  );
}

export default function Beranda() {
  return (
    <div className="-my-8">
      <section className={`${PITA} bg-blue-50`}>
        <div className={`${ISI} grid items-center gap-12 py-16 md:grid-cols-[1.15fr_1fr]`}>
          <div>
            <span className="inline-block rounded-full bg-blue-100 px-4 py-1.5 text-sm font-semibold text-blue-900">
              Jurnal harian praktik kerja lapangan
            </span>
            <h1 className="mb-4 mt-5 text-5xl font-bold leading-tight">
              Catat setiap langkah PKL-mu,{" "}
              <span className="rounded-lg bg-amber-200 px-2">hari demi hari</span>.
            </h1>
            <p className="mb-7 max-w-lg text-lg text-slate-600">
              Isi jurnal dalam hitungan menit, pantau status persetujuan, dan baca masukan guru
              pembimbing, semuanya di satu tempat.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <KartuPeran warna="bg-blue-600" huruf="M" judul="Saya murid"
                isi="Masuk dengan kode siswa dari guru pembimbing." href="/masuk"
                tombol="Masuk murid" kelas="bg-blue-600 hover:bg-blue-700" />
              <KartuPeran warna="bg-slate-900" huruf="P" judul="Saya pembimbing"
                isi="Nilai jurnal dan kelola data siswa." href="/login"
                tombol="Masuk admin" kelas="bg-slate-900 hover:bg-slate-700" />
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-xl border bg-white p-5 shadow-lg shadow-blue-900/10">
              <div className="mb-2 flex items-center">
                <strong className="flex-1">Jurnal 24 Nov 2026</strong>
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">Diajukan</span>
              </div>
              <p className="mb-3 text-sm">Instalasi aplikasi kasir pada komputer baru milik toko.</p>
              <span className="mr-2 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-900">Instalasi perangkat lunak</span>
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">6 jam</span>
            </div>
            <div className="rounded-xl border bg-white p-5">
              <div className="mb-3 flex">
                <strong className="flex-1">7 hari terakhir</strong>
                <span className="text-sm text-slate-600">4 dari 7 hari terisi</span>
              </div>
              <StripHari hari={CONTOH_HARI} />
            </div>
            <div className="rounded-xl bg-red-100 px-4 py-3 text-sm text-red-900">
              <strong>Catatan guru:</strong> Lengkapi hasil pengujian koneksi.
            </div>
            <p className="text-center text-xs text-slate-600">Contoh tampilan</p>
          </div>
        </div>
      </section>

      <section className={`${PITA} border-b bg-white`}>
        <div className={`${ISI} grid gap-6 py-9 text-center sm:grid-cols-3`}>
          {FAKTA.map((f) => (
            <div key={f.besar}>
              <div className="text-3xl font-bold text-blue-900">{f.besar}</div>
              <div className="text-sm text-slate-600">{f.kecil}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="fitur" className={`${ISI} py-16`}>
        <h2 className="mb-2 text-3xl font-bold">Semua yang kamu butuhkan</h2>
        <p className="mb-7 text-slate-600">Sederhana untuk murid, jelas untuk pembimbing.</p>
        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-xl border bg-white p-6">
            <Ikon warna="bg-blue-600"><path d="M4 20h4L19 9l-4-4L4 16z" /></Ikon>
            <h3 className="mb-1.5 mt-4 text-lg font-bold">Isi jurnal harian</h3>
            <p className="text-sm text-slate-600">Tanggal, kegiatan, kompetensi, dan durasi jam. Galat tampil per kolom dan isianmu tidak hilang.</p>
          </div>
          <div className="rounded-xl border bg-white p-6">
            <Ikon warna="bg-amber-700"><circle cx="12" cy="12" r="9" /><path d="M8 12.5l2.5 2.5L16 9.5" /></Ikon>
            <h3 className="mb-1.5 mt-4 text-lg font-bold">Pantau status</h3>
            <p className="text-sm text-slate-600">Lihat jurnal yang masih diajukan, sudah disetujui, atau perlu revisi.</p>
          </div>
          <div className="rounded-xl border bg-white p-6">
            <Ikon warna="bg-green-700"><path d="M5 5h14v10H9l-4 4z" /></Ikon>
            <h3 className="mb-1.5 mt-4 text-lg font-bold">Catatan revisi</h3>
            <p className="text-sm text-slate-600">Baca masukan guru, perbaiki jurnalmu, lalu ajukan lagi.</p>
          </div>
        </div>
      </section>

      <section id="cara-kerja" className={`${PITA} border-y bg-white`}>
        <div className={`${ISI} py-14`}>
          <h2 className="mb-7 text-3xl font-bold">Cara kerjanya</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {LANGKAH.map((l, i) => (
              <div key={l.judul} className="rounded-xl border bg-white p-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-900 font-bold text-white">{i + 1}</span>
                <h3 className="mb-1.5 mt-3.5 text-[17px] font-bold">{l.judul}</h3>
                <p className="text-sm text-slate-600">{l.isi}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${ISI} py-14`}>
        <div className="flex flex-wrap items-center gap-6 rounded-2xl bg-blue-900 p-10 text-white">
          <div className="flex-1">
            <h2 className="mb-1.5 text-3xl font-bold">Mulai catat jurnalmu hari ini</h2>
            <p className="text-blue-100">Satu kode, satu jurnal per hari, dan semuanya tersimpan rapi.</p>
          </div>
          <Link href="/masuk" className="rounded-lg bg-white px-5 py-3 text-sm font-semibold text-blue-900 hover:bg-blue-50">Masuk murid</Link>
          <Link href="/login" className="rounded-lg border border-blue-300 px-5 py-3 text-sm font-semibold hover:bg-blue-800">Masuk admin</Link>
        </div>
      </section>
    </div>
  );
}