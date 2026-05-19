# How to Build an AI Agent with Claude

---

## What is CLAUDE.md?

CLAUDE.md is a file you create inside your project folder.

It is the first thing Claude reads every time you open your project. Think of it as a job description you hand to a new employee on day one — you describe what you want built, how it should look, what tools to use, and what rules to follow.

The better you write it, the better Claude builds.

You only write it once. Claude handles everything else.

---

## Three Ways to Install Claude

### 1. Cursor (Recommended for Beginners)

Cursor is VS Code with AI built in. You write your CLAUDE.md, open the folder, and Claude edits your files directly inside the editor.

**Setup:**
1. Download Cursor from **cursor.sh**
2. Open your project folder in Cursor
3. Press `Ctrl + L` to open the AI chat
4. Type: *"Read the CLAUDE.md file and build the project"*

Claude will read your file and start writing code, line by line, inside your editor.

---

### 2. Desktop App

The Claude desktop app lets you drag your project folder into the chat and Claude reads all your files directly — no copy-pasting.

**Setup:**
1. Download from **claude.ai/download**
2. Open the app on Mac or Windows
3. Drag your project folder into the chat window
4. Paste your CLAUDE.md content and say what you want built

---

### 3. Terminal (Claude Code CLI — Most Powerful)

This is the most powerful option. Claude works fully autonomously — it reads your files, writes code, installs packages, runs the app, and fixes errors on its own.

**Setup:**
1. Install Node.js from **nodejs.org**
2. Open your terminal and run:
   ```
   npm install -g @anthropic-ai/claude-code
   ```
3. Navigate to your project folder:
   ```
   cd your-project-folder
   ```
4. Start Claude Code:
   ```
   claude
   ```

Claude now works like a real developer. You just answer its questions.

---

## How to Explain Your Project to Claude

This is the most important part. Claude can only build what you describe.

Here is what to include in your CLAUDE.md — and how to write each section.

---

### 1. What you are building

Write one paragraph describing the final product. Explain it like you are describing it to a friend who has never seen it.

**Example:**
> A web app where the user types a niche (like "gym owners in Dubai") and an AI agent automatically finds businesses, extracts their emails, phone numbers, and websites, then syncs everything to a Google Sheet.

---

### 2. Tech stack

List every technology you want used. If you do not specify, Claude will choose — and it may choose something you don't want.

**Example:**
```
- Next.js 14 with TypeScript
- Tailwind CSS for styling
- Apify for web scraping
- Google Apps Script for Google Sheets
```

---

### 3. How it works — step by step

Write the exact flow of your app. Number each step. Be specific.

**Example:**
```
1. User types a niche in the search bar
2. Backend converts it into a location + keyword query
3. Apify scrapes Google Maps for matching businesses
4. For each business, the app visits their website to find an email
5. Only leads with a name, phone, and email are kept
6. Results stream live to the UI one by one
7. All leads sync to Google Sheets automatically
```

---

### 4. Design style

Describe the look. Give colour codes if you have them. Reference apps you like.

**Example:**
> Dark navy background (#030712). Premium SaaS look — think Linear or Vercel. Blue gradient accents. Cards with hover glow.

---

### 5. Rules Claude must follow

Write any hard limits. This stops Claude from overcomplicating things or going in the wrong direction.

**Example:**
```
- Keep it free — use Apify free tier only
- No service account files — use webhook for Google Sheets
- Stream results live — do not wait for all leads before showing anything
- Skip any lead missing a name, phone number, or email
```

---

### 6. Environment variables needed

List any API keys or secrets the app will need. Claude will remind you to add them.

**Example:**
```
- APIFY_TOKEN — from console.apify.com
- GOOGLE_SHEET_WEBHOOK_URL — from Google Apps Script
```

---

## Full CLAUDE.md Example

```
# Project: Lead Generation AI Agent

## What I am building
A web app where the user types a niche and an AI agent finds
businesses, extracts their contact details, and syncs them to
a Google Sheet automatically.

## Tech stack
- Next.js 14 with TypeScript
- Tailwind CSS
- Apify (compass/crawler-google-places)
- Google Apps Script webhook

## How it works
1. User types a niche
2. Backend parses it into a search query and location
3. Apify scrapes Google Maps
4. App visits each website to find an email
5. Leads with name + phone + email stream live to the UI
6. All leads sync to Google Sheets

## Design
- Dark navy background (#030712)
- Premium look — Linear / Vercel style
- Blue gradient accents

## Rules
- Free tools only
- No service account JSON
- Parallel email extraction — not one by one

## Environment variables
- APIFY_TOKEN
- GOOGLE_SHEET_WEBHOOK_URL
```

---

## First Prompt to Send Claude

Once your CLAUDE.md is ready, send this:

> *"Read the CLAUDE.md and build the full project exactly as described. Start with setup, then the backend API, then the frontend. Let me know when you need any API keys."*

Claude will do the rest.

---

*Built with Claude Code · @scalemediax*
