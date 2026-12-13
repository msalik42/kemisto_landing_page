import { NextRequest } from "next/server";
export const runtime = "nodejs";
export async function POST(request: NextRequest) {
  const headers = {
    "Cache-Control": "no-store",
    "Referrer-Policy": "no-referrer",
  };
  const expectedOrigin =
    process.env.LANDING_ORIGIN ||
    request.nextUrl.protocol +
      "//" +
      (request.headers.get("host") || request.nextUrl.host);
  if (request.headers.get("origin") !== expectedOrigin)
    return Response.json(
      { message: "Untrusted request origin." },
      { status: 403, headers },
    );
  let body;
  try {
    const text = await request.text();
    if (text.length > 4096)
      return Response.json(
        { message: "Search request is too large." },
        { status: 413, headers },
      );
    body = JSON.parse(text);
  } catch {
    return Response.json(
      { message: "Invalid search request." },
      { status: 400, headers },
    );
  }
  try {
    const response = await fetch(
      (process.env.API_URL || "http://127.0.0.1:4000") +
        "/public/medicine-search",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        cache: "no-store",
        signal: AbortSignal.timeout(15000),
      },
    );
    return new Response(response.body, {
      status: response.status,
      headers: { ...headers, "Content-Type": "application/json" },
    });
  } catch {
    return Response.json(
      { message: "Medicine search is temporarily unavailable." },
      { status: 503, headers },
    );
  }
}
