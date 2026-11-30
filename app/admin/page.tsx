import type { Metadata } from "next";
import Link from "next/link";
import { ambilRekap, ambilSemuaJurnal } from "@/data/ambil";
import type { Status } from "@/data/tipe";
import { nilaiJurnal } from "@/app/admin/actions";
import { pastikanAdmin } from "@/lib/sesi";
import { BADGE, NAMA_STATUS, tanggalIndo } from "@/lib/tampilan";

export const metadata: Metadata = { title: "Rekap Admin" };

type Params = Promise<{ [kunci: string]: string | string[] | undefined }>;
const STATUS: Status[] = ["diajukan", "revisi", "disetujui"];

export default async function Admin({ searchParams }: { searchParams: Params }) {
  await pastikanAdmin();
  const sp = await searchParams;
  const { info, galat } = sp;

  // hanya terima nilai yang valid dari URL
  const status = STATUS.find((s) => s === sp.status) ?? "";
  const idSiswa = Number(sp.siswa);
  const siswa = Number.isInteger(idSiswa) && idSiswa > 0 ? idSiswa : null;

  // alamat tujuan setelah menilai, supaya saringan tidak hilang
  const q = new URLSearchParams();
  if (status) q.set("status", status);
  if (siswa) q.set("siswa", String(siswa));
  const kembali = "/admin" + (q.toString() ? `?${q}` : "");

  const [rekap, daftar] = await Promise.all([
    ambilRekap(),
    ambilSemuaJurnal({ status, siswa }),
  ]);

  return (
    <div>
      <div className="mb-5 flex items-center">
        <h1 className="flex-1 text-2xl font-bold">Rekap Admin</h1>
        <Link href="/admin/siswa" className="text-blue-700 underline">Kelola siswa</Link>
      </div>

      {typeof info === "string" && (
        <p className="mb-4 rounded bg-green-100 px-3 py-2 text-green-800">{info}</p>
      )}
      {typeof galat === "string" && (
        <p className="mb-4 rounded bg-red-100 px-3 py-2 text-red-800">{galat}</p>
      )}

      <div className="mb-6 overflow-x-auto rounded-xl border bg-white">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs text-slate-600">
            <tr>
              <th className="p-3">Siswa</th>
              <th className="p-3">Kelas</th>
              <th className="p-3">Jurnal</th>
              <th className="p-3">Total jam</th>
              <th className="p-3">Menunggu</th>
            </tr>
          </thead>
          <tbody>
            {rekap.map((r) => (
              <tr key={r.id} className="border-t">
                <td className="p-3">{r.nama}</td>
                <td className="p-3">{r.kelas}</td>
                <td className="p-3">{r.jurnal}</td>
                <td className="p-3">{r.jam}</td>
                <td className="p-3">{r.menunggu}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <form method="get" className="mb-4 flex flex-wrap items-center gap-3">
        <select name="status" defaultValue={status} className="rounded border bg-white px-3 py-2 text-sm">
          <option value="">Semua status</option>
          {STATUS.map((s) => (
            <option key={s} value={s}>{NAMA_STATUS[s]}</option>
          ))}
        </select>
        <select name="siswa" defaultValue={siswa ?? ""} className="rounded border bg-white px-3 py-2 text-sm">
          <option value="">Semua siswa</option>
          {rekap.map((r) => (
            <option key={r.id} value={r.id}>{r.nama}</option>
          ))}
        </select>
        <button className="rounded bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700">Saring</button>
      </form>

      {daftar.length === 0 ? (
        <div className="rounded-xl border bg-white p-10 text-center text-sm text-slate-600">
          Tidak ada jurnal yang cocok.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border bg-white">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-xs text-slate-600">
              <tr>
                <th className="p-3">Tanggal</th>
                <th className="p-3">Siswa</th>
                <th className="p-3">Kegiatan</th>
                <th className="p-3">Jam</th>
                <th className="p-3">Status</th>
                <th className="p-3">Penilaian</th>
              </tr>
            </thead>
            <tbody>
              {daftar.map((j) => (
                <tr key={j.id} className="border-t align-top">
                  <td className="p-3 whitespace-nowrap">{tanggalIndo(j.tanggal)}</td>
                  <td className="p-3">{j.siswa?.nama ?? "-"}</td>
                  <td className="p-3">
                    {j.kegiatan}
                    <div className="text-xs text-slate-600">{j.kompetensi}</div>
                    {j.status === "revisi" && j.catatan && (
                      <div className="mt-1 text-xs text-red-800">Catatan: {j.catatan}</div>
                    )}
                  </td>
                  <td className="p-3">{j.durasi_jam}</td>
                  <td className="p-3">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${BADGE[j.status]}`}>
                      {NAMA_STATUS[j.status]}
                    </span>
                  </td>
                  <td className="p-3">
                    {j.status === "diajukan" ? (
                      <div className="flex flex-col gap-2">
                        <form action={nilaiJurnal}>
                          <input type="hidden" name="id" value={j.id} />
                          <input type="hidden" name="aksi" value="setujui" />
                          <input type="hidden" name="kembali" value={kembali} />
                          <button className="rounded bg-green-600 px-3 py-1 text-xs text-white hover:bg-green-700">
                            Setujui
                          </button>
                        </form>
                        <form action={nilaiJurnal} className="flex gap-2">
                          <input type="hidden" name="id" value={j.id} />
                          <input type="hidden" name="aksi" value="revisi" />
                          <input type="hidden" name="kembali" value={kembali} />
                          <input
                            name="catatan"
                            required
                            minLength={5}
                            maxLength={300}
                            placeholder="Catatan revisi"
                            className="w-40 rounded border px-2 py-1 text-xs"
                          />
                          <button className="rounded border px-3 py-1 text-xs hover:bg-slate-100">Revisi</button>
                        </form>
                      </div>
                    ) : (
                      <span className="text-slate-500">-</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}