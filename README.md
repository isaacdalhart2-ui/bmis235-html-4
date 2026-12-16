# BMIS 235 Final Project: Lock In

**By:** Isaac Dalhart (idalhart)
**Path:** Path 2 · Full Build (AI-Assisted)
**Live site:** https://bmis235-html-4.isaacdalhart2.workers.dev/

## What I'm building and why
I'm building Lock In, a study tool for college athletes in the offseason who put off studying because they open social media first. It times study sessions, asks what pulled you away when you stop, and shows a dashboard of minutes studied, streaks, top distractions and pushups. I chose this because once my season ended, TikTok became the first thing I opened at study time, and putting my phone across the room and using Screen Time didn't fix it.

The first version was basically just a timer, so I added more:
- **Pushup breaks every 20 minutes:** they help keep focus in long sessions instead of picking up the phone to distract you.
- **An AI study tutor:** you upload class notes or slides as a PDF and ask questions, so getting unstuck doesn't mean reaching for your phone. My teammate Carlos tested it and told me it wasn't working, so I changed it to try 5 Cloudflare AI models in order until one answers.
- I also added a **Reset timer** button after noticing there was no way to throw out a session.

## Pages
- `index.html`: Lock In home page. The Problem, The Solution (study check-in, pushup breaks, AI tutor, dashboard) and Did It Work?
- `presentation.html`: final presentation. Home slide with the problem, plus The solution and Takeaways cards
- Older pages from the HTML-4 assignment, still in the repo but not linked from the home page: `focus-session.html`, `cs-quiz.html`, `econ-quiz.html`, `movement-breaks.html`, `progress-log.html`

## What made what
- **I decided:** the problem, the problem statement and Did It Work? text (AI fixed spelling and grammar only), the takeaways, which features to add, and what to change after testing.
- **Claude built:** the HTML, CSS and JavaScript, the Cloudflare Worker for the AI tutor, and the older HTML-4 quiz pages (every "what does this print?" answer was checked by running the code in Python, `build/questions_src.py`).

Data is saved in the browser (localStorage) on the device you use.

## How to use the study check-in tool
Open the live site on your phone (link above). Everything is on the home page.

1. **Set your daily goal.** Type how many minutes you want to study per day (default 60). It saves automatically.
2. **Tap Start** when you sit down to study. The timer keeps running even if you lock your phone or reload the page.
3. **Tap Stop** when you're done or get pulled away. Pick what pulled you away (TikTok, Instagram, Texts, Tired, Nothing, or Other), add an optional note, and tap **Save session**. You'll see a short message with your minutes, pushups and a tip, plus how many minutes are left to hit today's goal. To throw out a session without saving it, tap **Reset timer**.
4. **Check the dashboard.** It shows today's minutes against your goal, a bar chart of the last 7 days (green bars hit the goal), your current streak of days that hit the goal, and your top distraction this week ("Nothing" isn't counted).
5. **Send me your results.** Tap **Export my data** to download a CSV of every session (`lock-in-study-sessions.csv`) and send it to me.
6. **Start over.** **Reset data** deletes all sessions and resets the goal to 60, after asking you to confirm.

## Pushup breaks
Every 20 minutes of a running session, a popup asks for 5 pushups. Tap **Done** (counts toward "Pushups this week" and the CSV) or **Skip**. For a quick demo, open the site with `?demo` at the end of the link and breaks come every 30 seconds.

## AI study tutor
Upload class notes, slides or a study guide as a PDF, then ask questions. PDFs are read in the browser with pdf.js and stay on the device; only the parts that match a question are sent to `/api/tutor`.

How it runs: `worker/index.js` is a Cloudflare Worker that serves the site and answers `/api/tutor` with Cloudflare Workers AI (`@cf/meta/llama-3.1-8b-instruct`). The AI binding is set in `wrangler.jsonc`, so there is no API key anywhere in the code. `.assetsignore` keeps the worker code and build scripts from being served as public files.

Notes: data is stored only in your browser on that device, so a different phone or browser starts empty, and clearing site data erases it. The tool is plain HTML, CSS and JS (`index.html`, `checkin.css`, `js/checkin.js`) with no build step or libraries. The other pages (`focus-session.html`, `cs-quiz.html`, `movement-breaks.html`, `progress-log.html`) are from earlier versions and are no longer linked from the home page.
