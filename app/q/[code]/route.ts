import { NextRequest } from "next/server";
export const dynamic = "force-dynamic";
export const runtime = "nodejs";
const headers = {
  "Cache-Control": "no-store, max-age=0, must-revalidate",
  "X-Robots-Tag": "noindex, nofollow",
  "Referrer-Policy": "no-referrer",
};
function message(title: string, text: string, status: number) {
  return new Response(
    `<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title} | Kemisto</title></head><body style="margin:0;background:#f8fafc;color:#0b1d3a;font:18px/1.6 Arial,sans-serif"><main style="max-width:520px;margin:15vh auto;padding:24px"><a href="/" style="color:inherit;font-weight:bold">kemisto.com</a><h1 style="font-size:30px;line-height:1.25">${title}</h1><p>${text}</p></main></body></html>`,
    {
      status,
      headers: { ...headers, "Content-Type": "text/html; charset=utf-8" },
    },
  );
}
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ code: string }> },
) {
  const { code } = await params;
  if (!/^[2-9A-HJ-NP-Z]{10}$/.test(code))
    return message(
      "QR code not found",
      "Please check the display ID or ask the pharmacy for help.",
      404,
    );
  try {
    const response = await fetch(
      (process.env.API_URL || "http://127.0.0.1:4000") +
        "/public/qr-codes/" +
        code,
      { cache: "no-store", signal: AbortSignal.timeout(10000) },
    );
    if (!response.ok) throw new Error("QR lookup failed");
    const result = await response.json();
    if (result.state === "ready") {
      const url = new URL(result.url);
      const domain =
        process.env.STOREFRONT_BASE_DOMAIN ||
        (process.env.NODE_ENV === "production" ? "kemisto.com" : "localhost");
      if (
        !["http:", "https:"].includes(url.protocol) ||
        url.username ||
        url.password ||
        !new RegExp(
          "^[a-z0-9-]+\\." +
            domain.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") +
            "$",
        ).test(url.hostname)
      )
        throw new Error("Invalid QR destination");
      return new Response(null, {
        status: 302,
        headers: { ...headers, Location: url.href },
      });
    }
    if (result.state === "unassigned")
      return message(
        "Not activated yet",
        "This pharmacy display hasn't been activated yet. Please ask the pharmacy team for assistance.",
        200,
      );
    if (result.state === "unknown")
      return message(
        "QR code not found",
        "Please check the display ID or ask the pharmacy for help.",
        404,
      );
    return message(
      "Pharmacy website unavailable",
      "This display is currently unavailable. Please contact the pharmacy directly.",
      result.state === "disabled" ? 410 : 503,
    );
  } catch {
    return message(
      "Please try again shortly",
      "We couldn't open the pharmacy website right now. Please try scanning again in a moment.",
      503,
    );
  }
}
