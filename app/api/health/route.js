export function GET() {
  return Response.json({
    ok: true,
    service: "sai-siddhi-opticians-storefront",
    timestamp: new Date().toISOString()
  });
}
