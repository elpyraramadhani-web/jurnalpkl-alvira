const AWALAN_NAVBAR = ["/dasbor", "/jurnal", "/profil", "/admin"];

export function adaNavbar(pathname: string) {
  return AWALAN_NAVBAR.some((a) => pathname === a || pathname.startsWith(a + "/"));
}