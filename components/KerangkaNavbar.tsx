"use client";
import { usePathname } from "next/navigation";
import { adaNavbar } from "@/lib/navigasi";

export default function KerangkaNavbar() {
  const pathname = usePathname();
  if (!adaNavbar(pathname)) return null;
  return <div className="h-14 border-b bg-white" />;
}