import Link from "next/link";

export default function EventTidakAda() {
    return (
        <div className="py-16 text-center">
            <h1 className= "text-2xl font-bold">Jurnal tidak ditemukan</h1>
            <p className="mt-2 text-slate-600">Jurnal ini tidak ada atau bukan milikmu</p>
            <Link href="/event" className="mt-4 inline-block text-blue-600 hover:underline">Kembali ke jurnal saya</Link>
        </div>
    );
}    