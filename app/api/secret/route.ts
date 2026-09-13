export async function GET() {
  return new Response(process.env.N8N_LABS_SHARED_SECRET);
}
