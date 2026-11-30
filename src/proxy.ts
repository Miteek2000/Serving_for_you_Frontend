import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { HOME_BY_ROLE, ROLE_COOKIE, SESSION_COOKIE, isTokenFresh } from "@/features/auth/lib/cookies";


const AUTH_PAGES = ["/iniciar-sesion", "/crear-cuenta"];
const DISTRIBUIDOR_ONLY = ["/catalogo", "/pedidos", "/lotes", "/cobranza", "/datos-de-cobro"];
const CLIENTE_ONLY = ["/distribuidores", "/mis-pedidos"];

const matches = (path: string, bases: string[]) => bases.some((base) => path === base || path.startsWith(`${base}/`));

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const role = request.cookies.get(ROLE_COOKIE)?.value;
  const loggedIn = isTokenFresh(token) && (role === "cliente" || role === "distribuidor");

  if (pathname === "/") {
    const target = loggedIn ? HOME_BY_ROLE[role as "cliente" | "distribuidor"] : "/iniciar-sesion";
    return NextResponse.redirect(new URL(target, request.url));
  }

  if (matches(pathname, AUTH_PAGES)) {
    return loggedIn ? NextResponse.redirect(new URL(HOME_BY_ROLE[role as "cliente" | "distribuidor"], request.url)) : NextResponse.next();
  }

  const protectedFor = matches(pathname, DISTRIBUIDOR_ONLY) ? "distribuidor" : matches(pathname, CLIENTE_ONLY) ? "cliente" : null;
  if (!protectedFor) return NextResponse.next();

  if (!loggedIn) {
    const login = new URL("/iniciar-sesion", request.url);
    login.searchParams.set("next", pathname);
    const response = NextResponse.redirect(login);
    if (token) response.cookies.delete(SESSION_COOKIE); // token vencido
    return response;
  }
  if (role !== protectedFor) {
    return NextResponse.redirect(new URL(HOME_BY_ROLE[role as "cliente" | "distribuidor"], request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|webp|ico)$).*)"],
};
