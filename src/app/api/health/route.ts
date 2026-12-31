export function GET() {
  return Response.json({ ok: true, mode: "frontend-only" });
}
