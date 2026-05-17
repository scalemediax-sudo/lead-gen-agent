import { ApifyClient } from "apify-client";
import { appendLeadsToSheet, Lead } from "@/lib/sheets";
import { NextRequest } from "next/server";

const apify = new ApifyClient({ token: process.env.APIFY_TOKEN });

function parseNiche(niche: string): { searchQuery: string; location: string } {
  const match = niche.match(/\b(?:in|at|near|around)\s+([A-Za-z ,]+)$/i);
  if (match) {
    return { searchQuery: niche.replace(match[0], "").trim(), location: match[1].trim() };
  }
  return { searchQuery: niche, location: "United States" };
}

function toLinkedInSlug(company: string): string {
  return company
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function extractNameFromCompany(company: string): string {
  const match = company.match(/^([A-Z][a-z]+ [A-Z][a-z]+)/);
  return match ? match[1] : "";
}

async function extractEmailFromSite(url: string): Promise<string> {
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; LeadBot/1.0)" },
      signal: AbortSignal.timeout(4000),
    });
    const html = await res.text();
    const matches = html.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g) || [];
    return (
      matches.find(
        (e) =>
          !e.includes("example") &&
          !e.includes("sentry") &&
          !e.includes("wixpress") &&
          !e.includes("@2x") &&
          !e.endsWith(".png") &&
          !e.endsWith(".jpg") &&
          e.length < 60
      ) ?? ""
    );
  } catch {
    return "";
  }
}

async function extractEmailsBatch(
  items: Array<{ website: string; existingEmail: string }>
): Promise<string[]> {
  const BATCH = 8;
  const results: string[] = new Array(items.length).fill("");
  for (let i = 0; i < items.length; i += BATCH) {
    const slice = items.slice(i, i + BATCH);
    const emails = await Promise.all(
      slice.map(({ website, existingEmail }) =>
        existingEmail
          ? Promise.resolve(existingEmail)
          : website
          ? extractEmailFromSite(website)
          : Promise.resolve("")
      )
    );
    emails.forEach((e, j) => { results[i + j] = e; });
  }
  return results;
}

export async function POST(req: NextRequest) {
  const { niche, count = 10 } = await req.json();
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      const send = (data: object) => {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(data)}\n\n`));
      };

      try {
        const { searchQuery, location } = parseNiche(niche);

        send({ type: "log", message: `🧠 Parsing niche: "${niche}"` });
        send({ type: "log", message: `🔍 Searching Google Maps — "${searchQuery}" in ${location}` });

        // Fetch 6x more — we filter on name + phone + email so need a large pool
        const fetchCount = Math.min(count * 6, 60);

        const run = await apify.actor("compass/crawler-google-places").call({
          searchStringsArray: [searchQuery],
          locationQuery: location,
          maxCrawledPlacesPerSearch: fetchCount,
          language: "en",
          maxImages: 0,
          includeHistogram: false,
          includeOpeningHours: false,
          includePeopleAlsosearch: false,
          exportPlaceUrls: false,
          additionalInfo: false,
          skipClosedPlaces: true,
        });

        const { items } = await apify.dataset(run.defaultDatasetId).listItems();
        const rawItems = items as Record<string, unknown>[];

        send({ type: "log", message: `✅ Found ${rawItems.length} businesses — scanning for emails...` });

        const emailInputs = rawItems.map((item) => ({
          website: (item.website as string) || "",
          existingEmail: ((item.emails as string[])?.[0]) || "",
        }));

        const emails = await extractEmailsBatch(emailInputs);

        send({ type: "log", message: `📧 Email scan complete — filtering leads with confirmed emails...` });

        const leads: Lead[] = [];

        for (let idx = 0; idx < rawItems.length; idx++) {
          if (leads.length >= count) break;

          const item = rawItems[idx];
          const company = (item.title as string) || "";
          const phone = (item.phone as string) || "";
          const website = (item.website as string) || "";
          const email = emails[idx] || "";
          const name = extractNameFromCompany(company);

          // All three must be present
          if (!name || !phone || !email) continue;

          const lead: Lead = {
            name,
            company,
            phone,
            website,
            email,
            linkedin: `https://www.linkedin.com/company/${toLinkedInSlug(company)}`,
          };

          leads.push(lead);
          send({ type: "lead", lead });
        }

        send({ type: "log", message: `📊 Syncing ${leads.length} leads to Google Sheet...` });

        const hasSheets = !!process.env.GOOGLE_SHEET_WEBHOOK_URL;
        if (hasSheets) {
          await appendLeadsToSheet(leads);
          send({ type: "log", message: `✅ Google Sheet updated!` });
          send({ type: "sheets_synced" });
        } else {
          send({ type: "log", message: `⚠️ Google Sheets not configured — leads shown below only.` });
        }

        send({ type: "done", count: leads.length, emailsFound: leads.filter(l => l.email).length });
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        send({ type: "log", message: `❌ Error: ${msg}` });
        send({ type: "error", message: msg });
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
