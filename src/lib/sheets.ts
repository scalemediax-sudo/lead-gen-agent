export interface Lead {
  name: string;
  company: string;
  phone: string;
  website: string;
  email: string;
  linkedin: string;
}

export async function appendLeadsToSheet(leads: Lead[]): Promise<void> {
  const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  if (!webhookUrl) return;

  await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ leads }),
  });
}
