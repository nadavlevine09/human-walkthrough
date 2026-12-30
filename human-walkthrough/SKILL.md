---
name: human-walkthrough
description: Walks through a website or app as a real first-time person would, writes down what they'd be thinking on each screen, flags what's unclear and which pictures look off, then backs each finding with research. Use when the user says "walk through my site like a human", "what would someone think of this page", "is this clear", "does this picture look weird", "test this as a new user", "human walkthrough", or wants a fresh pair of eyes on a UI before showing it to people.
---

# Human walkthrough

Someone who has never seen the site uses it while thinking out loud. You then check their reactions against research and tell the user what to fix.

**Why it works this way:** AI "users" finish tasks more often and take neater paths than real people, and notice fewer problems (`references/evidence.md`). So the visitor never sees the code, works from screenshots, and every finding is labelled by how well it's supported. This finds likely problems early. It doesn't prove what real people do, so never report a percentage of users or say "users will".

## 1. Set up
- **Address:** a live link or a running localhost page. If the project's CLAUDE.md or memory limits testing, follow it. If the user has a skill with their own browser-testing rules (such as `playwright-rules`), load it. Test accounts only, never a real person's.
- **Who and what:** choose 2 people who would really arrive here, with different reasons and patience, and one task each. Take them from what the user said, or infer them and say so. Give each: age and job, how they got here, what they want, how good they are with phones, and what makes them leave. Never use a real named person. Use 1 person for a single screen, 3 at most.
- Don't tell the visitor what the site is, what changed, or what you suspect.

## 2. Walk
Run the `first-time-visitor` agent once per person, **one after another** (they share a browser). Send only: the person, the task, the address, a screen size only if the user wants desktop (it opens at phone size), a screenshot name prefix like `hw-maya-01.png`, and whether it may submit anything (default no). Its named screenshots are saved in the folder you're running in; move them (`hw-*.png` only) into the report folder so none are left in the project. If that agent isn't available, use a general-purpose agent with the text of `~/.claude/agents/first-time-visitor.md`. Don't do the walk yourself if you've read the code: you already know where everything is.

## 3. Check what they said
Look at the screenshots yourself.
- **Drop** anything the screenshot contradicts, and anything caused by the test itself (say so).
- **Real-person check:** where the visitor sailed through, ask four questions: would someone know to try this, see the control, understand its label, and know it worked? AI visitors miss these, so add what you find, marked "added by me".
- **Pictures:** open each screenshot with a picture in it and judge it: does it help, or is it decoration? Cropping, stretching, sharpness, AI oddities, match with the words beside it.

## 4. Back it up
For each finding worth fixing, look in `references/evidence.md` first. If nothing fits, search once or twice for NN/g, Baymard, W3C or a study, and open the page before citing it. Search with generic words only, never the site's name or text. Label each finding:
- **Backed:** a source you opened supports it. Link it.
- **Seen:** plain in the screenshot, no research needed (a cut-off button).
- **Guess:** only the visitor's reaction. Say it needs a real person.

Never stretch a source to fit. "Guess" is a respectable label.

## 5. Report
Write `diary.json` (the visitors' JSON as `{"title": "...", "visitors": [...], "findings": [{"rank": 1, "problem": "...", "thought": "...", "shot": "...", "fix": "...", "label": "Backed|Seen|Guess", "source": "url or empty"}]}`) into a new folder with the screenshots. Then run `node ~/.claude/skills/human-walkthrough/scripts/diary.mjs <folder>` and open `<folder>/index.html`.

In chat, in plain words:
1. **In five seconds they thought it was:** one line per person, next to what the site really is.
2. **Fix these first:** at most 5, worst first: where, what they thought (quoted), the fix, the label and source.
3. **Pictures:** only the ones that look off, or "none look off".
4. **What worked:** 1–2 lines.
5. **Ask a real person:** the one question this can't settle, worded so the user can text it to a friend.

Change nothing on the site. Fixes wait for the user's pick, then go through their usual review for UI changes (such as `ui-change-gate`, if they have it).
