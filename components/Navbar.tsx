"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { keluarMurid } from "@/app/masuk/actions";
import { keluarAdmin } from "@/app/login/actions";
import { adaNavbar } from "@/lib/navigasi";

export type PeranNav = "pengunjung" | "murid" | "admin";

// navbar navigasi: menu mengikuti siapa yang sedang masuk
const menuPeran: Record<PeranNav, { href: string; teks: string }[]> = {
    pengunjung: [
        { href: "/", teks: "Beranda" },
        { href: "/masuk", teks: "Masuk murid" },
        { href: "/login", teks: "Admin" },
    ],
    murid: [
        { href: "/dasbor", teks: "Dasbor" },
        { href: "/jurnal", teks: "Daftar Jurnal" },
        { href: "/jurnal/baru", teks: "Jurnal Baru" },
        { href: "/profil", teks: "Profil PKL" },
    ],
    admin: [
        { href: "/admin", teks: "Rekap" },
        { href: "/admin/siswa", teks: "Siswa" },
    ],
};

const beranda: Record<PeranNav, string> = { pengunjung: "/", murid: "/dasbor", admin: "/admin" };

export default function Navbar({ peran, nama }: { peran: PeranNav; nama?: string }) {
    const pathname = usePathname();
    const menu = menuPeran[peran];
    const baris = useRef<HTMLDivElement>(null);


    const aktif = menu
        .filter((m) => pathname === m.href || (m.href !== "/" && pathname.startsWith(m.href + "/")))
        .sort((a, b) => b.href.length - a.href.length)[0]?.href;

    useEffect(() => {
        const tautan = baris.current?.querySelector<HTMLElement>('[aria-current="page"]');
        tautan?.scrollIntoView({ inline: "center", block: "nearest" });
    }, [pathname]);

     useEffect(() => {
        const tautan = baris.current?.querySelector<HTMLElement>('[aria-current="page"]');
        tautan?.scrollIntoView({ inline: "center", block: "nearest" });
    }, [pathname]);
    if (!adaNavbar(pathname)) return null;

    const keluar = peran === "murid" ? keluarMurid : peran === "admin" ? keluarAdmin : null;

    return (
        <header className="border-b bg-white">
            <nav aria-label="Navigasi utama" className="mx-auto max-w-5xl px-4 sm:px-6">
                <div
                    ref={baris}
                    className="flex h-14 items-center gap-6 overflow-x-auto overflow-y-hidden whitespace-nowrap text-sm [scrollbar-width:thin]"
                >
                    <Link
                        href={beranda[peran]}
                        className="flex shrink-0 items-center gap-2 text-lg font-bold text-blue-600"
                    >
                        <span className="grid h-8 w-8 place-items-center rounded-lg bg-blue-600 text-white">J</span>
                        {peran === "admin" ? "Panel Admin" : "Jurnal PKL"}
                    </Link>

                    {menu.map((m) => (
                        <Link
                            key={m.href}
                            href={m.href}
                            aria-current={m.href === aktif ? "page" : undefined}
                            className={`shrink-0 ${m.href === aktif
                                ? "font-semibold text-blue-600"
                                : "text-slate-600 hover:text-blue-600"}`}
                        >
                            {m.teks}
                        </Link>
                    ))}

                    <span className="flex-1" />

                    {peran === "murid" && <span className="shrink-0 text-slate-600">{nama ?? "Murid"}</span>}
                    {keluar && (
                        <form action={keluar} className="shrink-0">
                            <button className="rounded border px-3 py-1 hover:bg-slate-100">Keluar</button>
                        </form>
                    )}
                </div>
            </nav>
        </header>
    );
}