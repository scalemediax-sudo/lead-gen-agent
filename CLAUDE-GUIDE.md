# Build AI Agents with Claude — No Code Required

---

## What This Is

This is a lead generation AI agent.

You type a niche — like *"gym owners in Dubai"* — and it automatically:

- Searches Google Maps for real businesses in that niche
- Visits each business website and extracts their email address
- Filters out any lead that is missing a name, phone number, or email
- Streams every lead live into your screen one by one
- Syncs the full list to your Google Sheet automatically

No manual searching. No copy-pasting. You type one sentence and get a ready-to-use prospect list in under a minute.

---

## How It Was Built

This entire app was built using **Claude Code** — an AI developer you talk to in plain English.

No hiring. No agency. No coding experience needed.

Here is exactly how it was done:

---

### Step 1 — Write a CLAUDE.md File

CLAUDE.md is a file you create inside your project folder.

It tells Claude what you want built. Claude reads this file every time it opens your project — like an employee reading their job description on day one.

This is what the CLAUDE.md for this agent looked like:

```
# Project: Lead Generation AI Agent

## What I am building
A web app where the user types a niche like "gym owners in Dubai"
and an AI agent finds real businesses, extracts their emails and
phone numbers, and automatically syncs everything to a Google Sheet.

## Tech stack
- Next.js 14 with TypeScript
- Tailwind CSS for styling
- Apify for Google Maps scraping
- Google Apps Script for syncing to Google Sheets

## How the agent works
1. User types a niche
2. App converts it into a location and keyword search
3. Apify scrapes Google Maps for matching businesses
4. App visits each website to find a real email address
5. Leads with a name, phone, and email stream live to the screen
6. All leads sync to Google Sheets automatically

## Design
- Dark navy background (#030712)
- Premium look — Linear and Vercel style
- Blue gradient accents
- Robot avatar cards for each AI agent employee

## Rules
- Free tools only — Apify free tier, Google Apps Script
- No service account files — use webhook for Sheets
- Stream results live — do not wait for everything to finish
- Skip any lead missing a name, phone number, or email

## Environment variables needed
- APIFY_TOKEN
- GOOGLE_SHEET_WEBHOOK_URL
```

That is the entire brief. Claude built the rest.

---

### Step 2 — Install Claude Code

There are three ways to run Claude as your developer.

**Cursor** — Best if you want to see the code being written in real time.
Download Cursor from cursor.sh. Open your project folder. Press `Ctrl + L` and type what you want built.

**Desktop App** — Best if you want a clean, simple interface.
Download from claude.ai/download. Drag your project folder into the chat. Claude reads all your files directly.

**Terminal (Claude Code CLI)** — The most powerful option. Claude works fully on its own.
```
npm install -g @anthropic-ai/claude-code
cd your-project-folder
claude
```
Claude reads your files, writes all the code, installs packages, runs the app, and fixes errors by itself. You just answer its questions.

---

### Step 3 — Tell Claude What to Build

Once your CLAUDE.md is ready, send Claude this one message:

> *"Read the CLAUDE.md and build the full project exactly as described. Start with setup, then the backend, then the frontend. Ask me when you need any API keys."*

Claude will:
- Set up the full project structure
- Write every file and every function
- Install all dependencies
- Ask you for API keys when needed
- Fix any errors it runs into on its own

You just watch it build.

---

### Step 4 — Add Your API Keys

Two free accounts are all you need:

**Apify** — for scraping Google Maps
- Sign up free at console.apify.com
- Go to Settings → Integrations → copy your API token

**Google Sheets** — for syncing leads automatically
- Open your Google Sheet
- Go to Extensions → Apps Script
- Paste the webhook script Claude gives you
- Deploy it and copy the URL

Add both to a `.env.local` file in your project folder:
```
APIFY_TOKEN=your_token_here
GOOGLE_SHEET_WEBHOOK_URL=your_script_url_here
```

---

### Step 5 — Push to GitHub and Deploy

Save your project on GitHub:
```
git init
git add .
git commit -m "Lead gen AI agent"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin master
```

Deploy live on **Vercel** in 2 minutes:
1. Go to vercel.com → connect your GitHub
2. Select your repo → add your two environment variables
3. Click Deploy

Your agent is now live. Anyone can use it from a link.

---

## What You Can Build Next

The same approach works for any AI agent:

- **Cold Email Writer** — paste a company name, get a personalised cold email
- **DM Outreach Agent** — generate custom DMs for Instagram or LinkedIn
- **Lead Qualifier** — score and rank every lead by how likely they are to buy
- **Content Repurposer** — paste a video transcript, get 10 tweets and a newsletter

You write the CLAUDE.md. Claude builds it. You ship it.

---

*Built with Claude Code · @scalemediax*
