# human-walkthrough

A Claude Code skill that uses your website the way a first-time visitor would, and writes down what they'd be thinking on every screen.

You built the site, so you already know where everything is. This gives you two people who don't: each has a reason for being there, limited patience, and a phone. You get back what confused them, which pictures looked off, and where they'd leave.

![One entry from a report: a screenshot beside the simulated visitor's thought, what they expected and what they got](example.jpg)

*One entry from a walkthrough of Rashi, a Claude Code add-on I'm testing. The visitor is simulated.*

## What you get

- **A diary:** a page with each screenshot next to the visitor's thought, what they expected to happen, and what did.
- **A short fix list:** at most five problems, worst first.
- **A picture check:** cropped faces, stretched images, generic stock, odd AI details, pictures that don't match the words.
- **An honest label on every finding:**
  - **Backed:** a research source, opened and linked, supports it.
  - **Seen:** it's plain in the screenshot.
  - **Guess:** only the visitor's reaction. Ask a real person.

It never changes your site.

## How it works

1. Claude picks two likely visitors and gives each one task.
2. A separate agent plays each visitor. It gets its own private browser at phone size and no access to your code. It looks at screenshots before it decides what to tap.
3. Claude checks the notes against the screenshots and drops anything they contradict.
4. Each finding is matched to usability research and labelled.

## What it can't do

It finds likely problems. It doesn't replace watching a real person. Studies found that AI visitors [finish more tasks and spot fewer problems than people do](https://arxiv.org/abs/2512.03568), and that [their clicks differed significantly from real people's in 53% of tasks](https://arxiv.org/abs/2605.18302). That's why the labels exist, and why each report ends with one question to ask a real person. The sources are in [`evidence.md`](human-walkthrough/references/evidence.md).

## Install

```bash
git clone https://github.com/nadavlevine09/human-walkthrough.git
mkdir -p ~/.claude/skills ~/.claude/agents
cp -r human-walkthrough/human-walkthrough ~/.claude/skills/
cp human-walkthrough/agents/first-time-visitor.md ~/.claude/agents/
```

Restart Claude Code so it loads both.

## Use

Say **"walk through my site like a human"** and give the address. A page running on your own computer works too. You can also say who should visit: "walk through this as a parent who's never heard of us."

By default the visitor doesn't submit forms, sign up or buy anything.

## Needs

- [Claude Code](https://claude.com/claude-code) 2.1.271 or later
- Node.js 18 or later, and Google Chrome. The browser tool ([Playwright MCP](https://github.com/microsoft/playwright-mcp)) downloads itself the first time.
- macOS or Linux
