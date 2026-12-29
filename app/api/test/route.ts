export async function GET() {
  const baseUrl = process.env.ATF_SERVICE_URL ?? "http://localhost:8080"
  try {
    const response = await fetch(new URL("/api/test", baseUrl), {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    })
    if (response.ok) {
      return new Response(await response.text())
    }
  } catch {
    // The Spring service may be starting or unavailable.
  }
  return new Response("ATF service unavailable", { status: 502 })
}
