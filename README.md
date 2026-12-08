# HTML-4: Lock In

**By:** Isaac Dalhart (idalhart)
**Path:** Path 2 · Full Build (AI-Assisted)
**Live site:** https://bmis235-html-4.isaacdalhart2.workers.dev/

## What I'm building and why
I'm building a study check-in tool for college athletes in the offseason who put off studying because they open social media first. It times study sessions, asks what pulled you away when you stop, and shows a dashboard of minutes studied, streaks, and top distractions. I chose this because once my season ended, TikTok became the first thing I opened at study time, and seeing the pattern in real numbers is the first step to changing it.

## Pages
- `index.html`: The Problem, My Tools, Did It Work?
- `focus-session.html`: phone check-in, focus timer, 3 CS questions, movement break
- `cs-quiz.html`: CS 121 practice quiz (58 questions)
- `movement-breaks.html`: exercise breaks with a timer
- `progress-log.html`: focused hours, daily screen time and pickups, quiz scores, CSV export

## What made what
- **I decided:** the problem, the problem statement (AI fixed spelling and grammar only), the targets, which tools to build, and which class to quiz on.
- **Claude built:** the HTML, CSS and JavaScript, and the quiz questions, based on the CS 121 code-along repo. Every "what does this print?" answer was checked by running the code in Python (`build/questions_src.py`).

Data is saved in the browser (localStorage) on the device you use.
