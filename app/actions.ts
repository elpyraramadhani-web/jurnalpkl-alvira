"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { COOKIE_ADMIN, COOKIE_MURID } from "@/lib/token";

export async function keluar() {
  const toples = await cookies();
  toples.delete(COOKIE_ADMIN);
  toples.delete(COOKIE_MURID);
  redirect("/masuk");
}