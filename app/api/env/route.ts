export async function GET() {
  return new Response(JSON.stringify({
    lead: process.env.N8N_LEAD_QUALIFICATION_WEBHOOK_URL,
    support: process.env.N8N_SUPPORT_TRIAGE_WEBHOOK_URL,
    visualizer: process.env.N8N_AUTOMATION_VISUALIZER_WEBHOOK_URL
  }));
}
