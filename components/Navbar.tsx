"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { keluar } from "@/app/actions";

const menu = [
    { href: "/", teks: "Beranda" },
    { href: "/masuk", teks: "Masuk" },
    { href: "/jurnal", teks: "Jurnal" },
    { href: "/admin", teks: "Admin" },
];

type Props = {
    peran: "admin" | "murid" | "pengunjung";
    nama?: string;
};

export default function Navbar({ peran, nama }: Props) {
    const pathname = usePathname();
    return (
        <nav className="flex items-center gap-6 border-b bg-white px-6 py-3">
            <span className="text-lg font-bold text-blue-600">Jurnal PKL</span>
            {menu.map((m) => {
                const aktif = m.href === "/" ? pathname === "/" : pathname === m.href || pathname.startsWith(m.href + "/");
                return (
                    <Link
                        key={m.href}
                        href={m.href}
                        className={aktif ? "font-semibold text-blue-600" : "text-slate-600 hover:text-blue-600"}
                    >
                        {m.teks}
                    </Link>
                );
            })}

            {peran !== "pengunjung" && (
                <div className="ml-auto flex items-center gap-3">
                    <span className="text-sm text-slate-700">
                        {peran === "admin" ? "Admin" : nama ?? "Siswa"}
                    </span>
                    <form action={keluar}>
                        <button className="rounded border px-3 py-1 text-sm text-slate-600 hover:bg-slate-100">
                            Keluar
                        </button>
                    </form>
                </div>
            )}
        </nav>
    );
}