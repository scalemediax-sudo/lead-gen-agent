# 🤖 How to Build an AI Agent (Step-by-Step)

> Anyone can build this. You don't need to know how to code.
> You just need to know how to explain what you want.

---

## What is CLAUDE.md?

CLAUDE.md is a file you create inside your project folder.
It tells Claude exactly what you are building, how you want it built, and what rules to follow.

Think of it like a job description you give to a new employee on day one.
The better you write it, the better Claude builds it.

You create this file once. Every time Claude opens your project, it reads this file first.

---

## Step 1 — Choose How to Set Up Claude Code

There are 4 ways to use Claude as your developer:

---

### Option 1 — Claude.ai (Normal Claude)
**Best for:** Beginners. No setup needed.

1. Go to **claude.ai**
2. Start a new chat
3. Paste your CLAUDE.md content and describe what you want
4. Copy the code it gives you into your files manually

**Limitation:** You copy-paste code yourself. Good for small projects.

---

### Option 2 — Claude Desktop App
**Best for:** People who want a clean app experience.

1. Download the Claude desktop app from **claude.ai/download**
2. Open it on your Mac or Windows
3. Drag your project folder into the chat
4. Claude can read your files directly and write code into them

**Advantage:** Claude sees your whole project, not just what you paste.

---

### Option 3 — Cursor (AI Code Editor)
**Best for:** People who want Claude inside their code editor.

1. Download **Cursor** from cursor.sh — it's VS Code but with AI built in
2. Open your project folder in Cursor
3. Press `Ctrl + K` to ask Claude anything about your code
4. Claude edits your files directly inside the editor

**Advantage:** You see the code being written in real time, line by line.

---

### Option 4 — Terminal (Claude Code CLI)
**Best for:** The most powerful option. Claude works autonomously.

1. Install Node.js from **nodejs.org**
2. Open your terminal and run:
   ```
   npm install -g @anthropic-ai/claude-code
   ```
3. Navigate to your project folder:
   ```
   cd your-project-folder
   ```
4. Run Claude Code:
   ```
   claude
   ```
5. Type what you want to build and Claude does everything — writes files, installs packages, runs commands

**Advantage:** Claude works like a real developer. It reads your files, edits them, runs the app, fixes errors, and keeps going until it's done.

---

## Step 2 — Create Your CLAUDE.md File

Inside your project folder, create a file called `CLAUDE.md`.

This is where you explain everything to Claude. The more detail you give, the better the result.

Here is a full example of what to write:

---

```
# Project: Lead Generation AI Agent

## What I am building
A web app where the user types a niche (example: "gym owners in Dubai")
and an AI agent automatically finds businesses, extracts their emails,
phone numbers, websites, and LinkedIn profiles, then syncs everything
to a Google Sheet.

## Tech stack
- Next.js 14 with TypeScript
- Tailwind CSS for styling
- Apify for web scraping (actor: compass/crawler-google-places)
- Google Apps Script webhook for Google Sheets
- Server-Sent Events for live streaming results to the frontend

## How the agent works
1. User types a niche in the input bar
2. Backend parses the niche into a search query and location
3. Apify scrapes Google Maps for matching businesses
4. For each business, the app visits their website to find an email
5. Only leads with a name, phone number, and email are kept
6. Results stream live to the UI one by one
7. All leads are synced to a Google Sheet via webhook

## Design style
- Dark navy blue background (#030712)
- Premium SaaS look — think Linear or Vercel
- Robot avatar cards on the home screen — each agent looks like an employee
- Blue gradient accents
- No "coming soon" labels — all cards look fully active

## Agent employees on the home screen
- Alex — Lead Generation Specialist (active, clickable)
- Maya — Cold Email Copywriter (visible, not clickable yet)
- Jordan — Cold DM Specialist (visible, not clickable yet)
- Sam — Lead Qualification Analyst (visible, not clickable yet)

## Rules
- Keep everything free — use Apify free tier, Google Apps Script
- No service account JSON files — use webhook approach for Sheets
- Stream results live — do not wait for all leads before showing anything
- Filter strictly — skip any lead missing name, phone, or email
- Parallel email extraction — do not visit websites one by one

## Environment variables needed
- APIFY_TOKEN — from console.apify.com
- GOOGLE_SHEET_WEBHOOK_URL — from Google Apps Script deployment
```

---

## Step 3 — Tell Claude What to Build

Once your CLAUDE.md is ready, open your chosen tool (Terminal, Cursor, or Desktop) and type your first message.

**Good example prompt:**
> "Read the CLAUDE.md file and build the full project exactly as described. Start with the project setup, then build the backend API, then the frontend UI. Tell me when you need any API keys."

Claude will:
- Read your CLAUDE.md
- Set up the project structure
- Write all the code
- Install dependencies
- Ask you for any keys or decisions it needs
- Fix any errors it runs into

You just answer its questions and it keeps building.

---

## Step 4 — Push to GitHub

When your app is working locally, save it to GitHub.

```bash
git add .
git commit -m "My AI agent app"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin master
```

Now your code is saved and you can share it with one link.

---

## Step 5 — Deploy It Live

**Vercel** *(best for Next.js)*
1. Go to **vercel.com** → sign in with GitHub
2. Click **Add New Project** → select your repo
3. Add your environment variables (APIFY_TOKEN, etc.)
4. Click **Deploy**
5. Live in 2 minutes

**Railway** *(works for any app)*
1. Go to **railway.app** → sign in with GitHub
2. Click **New Project → Deploy from GitHub**
3. Select your repo → add environment variables
4. Deploy

---

## Step 6 — Done!

Share your live URL in your reel, bio, or DMs.

People click the link, use your AI agent, and you look like you have a full dev team.

---

## Tips for Writing a Great CLAUDE.md

| Do this | Why |
|---|---|
| Describe the end result clearly | Claude builds toward a goal, not just features |
| List your exact tech stack | Prevents Claude from choosing the wrong tools |
| Describe the design style | Saves you from editing ugly UIs |
| Write the rules it must follow | Stops Claude from overcomplicating things |
| Give examples of inputs and outputs | Claude understands context better with examples |

---

> **The secret formula:**
> You write the job description (CLAUDE.md).
> Claude is the developer who reads it and builds it.
> You are the founder. Claude is the team.

---

*Built with Claude Code · Deployed on Vercel*
*Follow for more AI automation builds — @scalemediax*
