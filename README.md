# ⚡ Lead Gen AI Agent

An AI-powered lead generation agent — type any niche, get a full prospect list with names, emails, phone numbers, websites and LinkedIn links, automatically synced to Google Sheets.

## What it does

1. You type a niche (e.g. *"fitness coaches in Dubai"*)
2. The agent searches Google Maps via Apify
3. Scans each company website for real email addresses
4. Filters to only leads that have a **name, phone number, and email**
5. Streams results live into the UI
6. Syncs everything to your Google Sheet automatically

## Stack

- **Next.js 16** — frontend + API
- **Apify** (`compass/crawler-google-places`) — Google Maps scraping (free tier)
- **Google Apps Script** — writes to Google Sheets (no credentials needed)

## Setup

### 1. Clone & install

```bash
git clone https://github.com/YOUR_USERNAME/lead-gen-agent
cd lead-gen-agent
npm install
```

### 2. Create `.env.local`

```env
APIFY_TOKEN=your_apify_token_here
GOOGLE_SHEET_WEBHOOK_URL=your_apps_script_url_here
```

- Get your Apify token free at [console.apify.com](https://console.apify.com) → Settings → Integrations
- For the Google Sheets webhook, follow step 3 below

### 3. Connect Google Sheets (no credentials needed)

1. Open your Google Sheet → **Extensions → Apps Script**
2. Paste this and click **Deploy → New deployment → Web app** (Who has access: **Anyone**)

```javascript
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Name", "Company", "Phone", "Website", "Email", "LinkedIn URL"]);
  }

  data.leads.forEach(function(lead) {
    sheet.appendRow([lead.name, lead.company, lead.phone, lead.website, lead.email, lead.linkedin]);
  });

  return ContentService
    .createTextOutput(JSON.stringify({ success: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

3. Copy the deployment URL → paste as `GOOGLE_SHEET_WEBHOOK_URL` in `.env.local`

### 4. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Usage

1. Click the **Lead Generation** card on the home screen
2. Type your niche — e.g. `"gym owners in Dubai"` or `"web agencies in London"`
3. Select how many leads you want (10–30)
4. Hit **Find Leads →** and watch it work live

---

Built with [Next.js](https://nextjs.org) · Powered by [Apify](https://apify.com)
