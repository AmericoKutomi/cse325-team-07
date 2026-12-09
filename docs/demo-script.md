# Demo script (3–4 minutes)

Presenter: Prosper. Read the **Say** lines in your own words. **Do** tells you
what to click.

## Results (to mention in the demo)

Lighthouse scores on a phone, before → after
(Performance / Accessibility / Best Practices / SEO):

| Page | Before | After |
| --- | --- | --- |
| Log in | 78 / 94 / 100 / 90 | 100 / 100 / 100 / 100 |
| Dashboard | 73 / 95 / 100 / 90 | 100 / 100 / 100 / 100 |
| My Goals | 87 / 93 / 100 / 90 | 100 / 100 / 100 / 100 |
| Tasks | 87 / 77 / 100 / 90 | 99 / 100 / 100 / 100 |

The big one: Tasks accessibility went from **77 to 100**.

## Before you record

- Run the app (`dotnet run`) and open http://localhost:5023.
- Sign in as a test user with one goal called "Finish CSE 325 project" and
  three tasks: one overdue (High), one due later (Medium), one with no date
  (Low). None completed.
- Have the Lighthouse Before and After screenshots ready
  (`docs/screenshots/12-lighthouse-before.png` and `13-lighthouse-after.png`).
- Browser window at about 1280 px wide. Zoom 100%.

---

## 1. Intro (about 20 seconds)

**Do:** Start on the Dashboard.

**Say:**
"Hi, I'm Prosper from Team 07. This is Goal Tracker. You set a goal, break it
into tasks, and track your progress. My part of the project was Task
Operations and the final polish. I'll show what I changed."

## 2. Branding (about 20 seconds)

**Do:** Point at the sidebar name, then the browser tab, then scroll to the
footer.

**Say:**
"First, the name. Before, the app used three names: Task Manager on some pages,
Goal Tracker on the login page, and the repo name in the tab. Now it's Goal
Tracker everywhere, with one tagline, one set of colors, a new icon, and the
same footer on every page."

## 3. Tasks page, before and after (about 60 seconds)

**Do:** Click **My Goals**, then the goal's **Tasks** link.

**Say:**
"This is the Tasks page. Before my fix, the Edit and Delete buttons here
did nothing. The page was static, so the clicks never reached the server.
Now the page is interactive."

**Do:** Click **Edit** on the Low task, change the title, click **Save**.

**Say:** "Edit works in place."

**Do:** Click **Delete** on that task, then **Cancel**. Then **Delete** again
and **Yes, delete**.

**Say:** "Delete asks first, so you can't remove a task by accident."

## 4. Task Operations (about 50 seconds)

**Do:** Tick the checkbox on the Medium task.

**Say:**
"I can mark a task done with one click. The progress bar updates, and the
finished task moves to the bottom."

**Do:** Click the **Overdue** filter, then **Completed**, then **All**.

**Say:**
"These filters show active, completed or overdue tasks. The overdue task has a
red badge, so it's easy to spot."

**Do:** Change **Sort by** to **Due date**.

**Say:** "And I can sort by priority or by due date."

**Do:** Type a new task title, pick **High**, click **Add task**.

**Say:** "Adding a task works the same way, and the page tells you it was added."

## 5. Accessibility, 77 to 100 (about 40 seconds)

**Do:** Show the Lighthouse Before screenshot, then the After screenshot.

**Say:**
"Lighthouse gave this page 77 for accessibility. Some buttons had no clear
name, the form labels weren't connected to the fields, and some text was too
light. I fixed each problem. Now every field has a label, every button says
which task it's for, and the colors pass contrast checks. The score is now
100. The other pages are at 100 too, and every page now scores 99 or 100
for speed."

**Do:** Back in the app, press **Tab** a few times to show the focus outline,
then tick a checkbox with the **Space** key.

**Say:** "You can also use the whole page with just the keyboard."

## 6. Mobile view (about 30 seconds)

**Do:** Open DevTools, turn on the device toolbar, pick a phone (about 360 px
wide). Reload.

**Say:**
"On a phone, the table turns into cards so nothing scrolls sideways."

**Do:** Tap the menu button, show Dashboard / My Goals / New Goal, then close
it.

**Say:** "The menu folds into this button, and Log out is still at the top."

## 7. Wrap-up (about 20 seconds)

**Do:** Turn off the device toolbar. Show the README on GitHub, or
`docs/quality-report.md`.

**Say:**
"I also sped up the pages by cutting unused CSS, added security headers, and
wrote the README with setup steps for Windows and Mac. All the before and after
results are in the quality report. Thanks for watching."
