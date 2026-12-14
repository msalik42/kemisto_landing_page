export const runtime = "nodejs";
export async function GET() {
  try {
    const upstream = await fetch(
      (process.env.API_URL || "http://127.0.0.1:4000") +
        "/public/partner-locations",
      { cache: "no-store", signal: AbortSignal.timeout(15000) },
    );
    return new Response(upstream.body, {
      status: upstream.status,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return Response.json(
      { message: "City list is temporarily unavailable." },
      { status: 503 },
    );
  }
}
