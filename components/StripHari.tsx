export type Hari = { tanggal: string; terisi: boolean };

export default function StripHari({ hari }: { hari: Hari[] }) {
  return (
    <div className="flex justify-between">
      {hari.map((h) => {
        const d = new Date(`${h.tanggal}T00:00:00Z`);
        return (
          <div key={h.tanggal} className="text-center">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-full border text-sm font-semibold ${
                h.terisi
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-slate-300 bg-white text-slate-600"
              }`}
            >
              {d.getUTCDate()}
              <span className="sr-only">{h.terisi ? " sudah diisi" : " belum diisi"}</span>
            </div>
            <div className="mt-1 text-[11px] text-slate-600">
              {d.toLocaleDateString("id-ID", { weekday: "short", timeZone: "UTC" })}
            </div>
          </div>
        );
      })}
    </div>
  );
}