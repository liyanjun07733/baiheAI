export const dynamic = "force-dynamic";

export function GET() {
  return new Response(null, {
    status: 403,
    headers: { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" },
  });
}
