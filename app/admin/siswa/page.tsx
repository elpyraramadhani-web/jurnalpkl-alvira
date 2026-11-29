import type { Metadata } from "next";
import { ambilRekap, ambilSiswaAdmin } from "@/data/ambil";
import { hapusSiswa } from "@/app/admin/actions";
import { pastikanAdmin } from "@/lib/sesi";
import FormSiswa from "@/components/FormSiswa";
import TombolHapus from "@/components/TombolHapus";

export const metadata: Metadata = { title: "Kelola Siswa" };

type Params = Promise<{ [kunci: string]: string | string[] | undefined }>;

export default async function KelolaSiswa({ searchParams }: { searchParams: Params }) {
  await pastikanAdmin();
  const { info, galat } = await searchParams;
  const [siswa, rekap] = await Promise.all([ambilSiswaAdmin(), ambilRekap()]);
  const jumlah = new Map(rekap.map((r) => [r.id, r.jurnal]));

  return (
    <div>
      <h1 className="mb-5 text-2xl font-bold">Kelola Siswa</h1>

      {typeof info === "string" && (
        <p className="mb-4 rounded bg-green-100 px-3 py-2 text-green-800">{info}</p>
      )}
      {typeof galat === "string" && (
        <p className="mb-4 rounded bg-red-100 px-3 py-2 text-red-800">{galat}</p>
      )}

      <FormSiswa />

      <div className="overflow-x-auto rounded-xl border bg-white">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs text-slate-600">
            <tr>
              <th className="p-3">Nama</th>
              <th className="p-3">Kelas</th>
              <th className="p-3">Tempat PKL</th>
              <th className="p-3">Pembimbing</th>
              <th className="p-3">Kode</th>
              <th className="p-3">Jurnal</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {siswa.map((s) => (
              <tr key={s.id} className="border-t">
                <td className="p-3">{s.nama}</td>
                <td className="p-3">{s.kelas}</td>
                <td className="p-3">{s.tempat_pkl}</td>
                <td className="p-3">{s.pembimbing}</td>
                <td className="p-3 font-mono">{s.kode}</td>
                <td className="p-3">{jumlah.get(s.id) ?? 0}</td>
                <td className="p-3">
                  <form action={hapusSiswa}>
                    <input type="hidden" name="id" value={s.id} />
                    <TombolHapus />
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}