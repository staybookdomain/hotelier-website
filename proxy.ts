import { NextRequest, NextResponse } from "next/server";

function getSubdomainFromHost(host: string): string {
  const cleanHost = host.split(":")[0].toLowerCase();
  const parts = cleanHost.split(".");

  if (cleanHost === "localhost") {
    return "";
  }

  // Support local subdomains like royalorchid.localhost:3000
  if (cleanHost.endsWith(".localhost") && parts.length >= 2) {
    return parts[0] || "";
  }

  if (parts.length < 3) {
    return "";
  }

  return parts[0] || "";
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (
    pathname.startsWith("/_next/static") ||
    pathname.startsWith("/_next/image") ||
    pathname === "/favicon.ico" ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/.")
  ) {
    return NextResponse.next();
  }

  const host = request.headers.get("host") ?? "";
  let subdomain = getSubdomainFromHost(host);

  if (["www", "localhost"].includes(subdomain)) {
    subdomain = "";
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-subdomain", subdomain);

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: ["/((?!_next|favicon.ico).*)"],
};
