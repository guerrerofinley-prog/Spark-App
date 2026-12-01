# Spark: coding guide

This guide walks you through the starter app one piece at a time. You don't need to
read it all at once. Do part 1 first, and come back to the rest when you need it.

1. Get it running
2. What's in the folder
3. How to read a file
4. Read the code in this order
5. React in 5 minutes
6. Changing the look
7. Where the data lives
8. Adding a new screen
9. Saving your work to GitHub
10. When something breaks

---

## 1. Get it running (once per computer)

Install these three things (the default options are fine):

1. **VS Code** from code.visualstudio.com: where you read and change the code.
2. **Git** from git-scm.com: saves versions of your work and sends them to GitHub.
3. **Node.js (LTS)** from nodejs.org: runs the app on your computer.

Then open a terminal (in VS Code: **Terminal > New Terminal**) and run these one at a time:

```
git clone https://github.com/guerrerofinley-prog/Spark-App.git
cd Spark-App
npm install
npm run dev
```

- `npm install` downloads the tools the app needs. Only needed the first time.
- `npm run dev` starts the app. Open the address it prints (usually http://localhost:5173).
- **On your phone:** join the same Wi-Fi and open the "Network" address it prints.

Leave `npm run dev` running while you work. Every time you save a file, the
browser updates by itself. Press `Ctrl + C` in the terminal to stop it.

---

## 2. What's in the folder

There are only three folders inside `src`, and each has one job:

```
Spark-App/
├── GUIDE.md             this guide
├── index.html           the one HTML page; React fills it in
├── public/              app icons and install files (you rarely touch these)
├── prototype.html       your first prototype (kept for reference)
│
└── src/                 ← all your work happens in here
    ├── main.jsx         starts the app (you rarely touch this)
    ├── App.jsx          the map: every screen and its address
    ├── styles.css       the look of the whole app (colours, buttons, cards)
    │
    ├── pages/           SCREENS: one file per screen
    ├── components/      PIECES: small parts used on many screens
    └── data/            DATA: tasks, settings, and the quick-start list
```

**pages/** (one file = one screen)

| File | Screen | Address |
|---|---|---|
| Welcome.jsx | 3 intro slides | /welcome |
| SignUp.jsx | Create account | /signup |
| Login.jsx | Log in | /login |
| Home.jsx | Home | / |
| Tasks.jsx | Today / Upcoming / Done | /tasks |
| NewTask.jsx | New task (the big +) | /new |
| TaskDetail.jsx | One task and its steps | /task/… |
| EditTask.jsx | Edit a task (the pencil) | /task/…/edit |
| Focus.jsx | Focus timer | /focus/… |
| Break.jsx | Break timer | /break/… |
| Complete.jsx | "You did it!" | /complete/… |
| Progress.jsx | Streak and weekly chart | /progress |
| Notifications.jsx | Reminder switches | /notifications |
| Settings.jsx | Settings | /settings |
| Theme.jsx | Light/dark and accent colour | /settings/theme |

**components/** (pieces used on more than one screen)

| File | What it is |
|---|---|
| TabBar.jsx | the bar at the bottom with the big + |
| Header.jsx | back button + title at the top of inner screens |
| TaskCard.jsx | one task in a list |
| ProgressBar.jsx | the coloured bar that fills up |
| EmptyState.jsx | what a list shows when it's empty |
| Icon.jsx | the little line icons |

**data/**

| File | What it is |
|---|---|
| store.jsx | keeps and saves tasks, settings and history |
| templates.js | the quick-start circles on Home |

**Rule of thumb:** if it's a whole screen, it goes in `pages`. If you'd use it on
two or more screens, it goes in `components`.

---

## 3. How to read a file

Every file is laid out the same way, top to bottom:

```jsx
/*
  HOME  ·  address: /                ← 1. A note: what this file is,
  What you see: ...                        what you see, how it works,
  How it works: ...                        and something to try
  Try this: ...
*/
import { useStore } from '../data/store'  ← 2. Imports: other files this one uses

const FILTERS = ['Today', 'Done']          ← 3. Fixed lists (in CAPITALS)

export default function Home() {            ← 4. The screen itself
  const { tasks } = useStore()              ←    a) get data
  function startTemplate() { ... }          ←    b) what buttons do
  return ( <main>...</main> )               ←    c) what you see (JSX)
}

function greeting() { ... }                 ← 5. Small helpers, if any
```

Read the note at the top first. It tells you what to look for.

---

## 4. Read the code in this order

Start small and build up. Open each file, read the note at the top, then skim the rest.

1. `src/pages/Complete.jsx`: the shortest screen
2. `src/App.jsx`: the map of all screens
3. `src/components/Header.jsx` and `ProgressBar.jsx`: small reusable pieces
4. `src/pages/Home.jsx`: a full screen using those pieces
5. `src/data/templates.js`: the quick-start list (easy to change)
6. `src/styles.css` part 1: the colours
7. `src/data/store.jsx`: how tasks are saved
8. `src/pages/NewTask.jsx`: a form that makes a task
9. `src/pages/Focus.jsx`: a timer (the trickiest one, save it for last)

---

## 5. React in 5 minutes

A screen is a **function that returns something that looks like HTML**. This is called JSX.

```jsx
export default function Complete() {
  return (
    <main className="page">
      <h1>You did it!</h1>
    </main>
  )
}
```

What's different from normal HTML:

| HTML | JSX (React) |
|---|---|
| `class="card"` | `className="card"` |
| `<a href="/tasks">` | `<Link to="/tasks">` |
| `onclick="..."` | `onClick={() => doSomething()}` |
| text only | `{curly braces}` put JavaScript in, like `{task.title}` |

Three ideas you'll see everywhere:

- **useState** remembers something that can change on the screen:
  ```jsx
  const [slide, setSlide] = useState(0)   // slide starts at 0
  setSlide(slide + 1)                      // change it; the screen redraws
  ```
- **.map()** turns a list into many items on screen:
  ```jsx
  {tasks.map((task) => <TaskCard key={task.id} task={task} />)}
  ```
- **condition && ...** shows something only when the condition is true:
  ```jsx
  {step && <p>{step.text}</p>}
  ```

**Try it:** in `Complete.jsx`, change "You did it!" to something else, save, then
finish a task to see it.

---

## 6. Changing the look

All styles live in one file: `src/styles.css`. It has 7 numbered parts. Part 1 is the colours:

```css
:root {
  --bg: #ffffff;      /* background */
  --text: #0a0a0a;    /* main text */
  --accent: #db2777;  /* the pink */
}
```

Change `--accent` and every button, tick and bar in the app changes with it.
The `[data-theme='dark']` block is dark mode.
The `[data-accent='teal']` lines are the choices in **Settings > Theme & colours**.

Styles you can reuse anywhere with `className`:

| Class | What it does |
|---|---|
| `btn` | pink pill button. Add `full`, `grey`, `outline` or `danger` |
| `card` | grey rounded box. Add `highlight` for the soft pink one |
| `row` / `stack` | side by side / on top of each other |
| `muted` / `small` / `bold` | grey / smaller / bolder text |
| `chip` | a pill you turn on and off. Add `on` when it's selected |

**Try it:** add a "Mint" accent colour.
1. In `styles.css` part 1, copy both `teal` lines, change `teal` to `mint`, and pick new colours.
2. In `src/pages/Theme.jsx`, add `{ id: 'mint', label: 'Mint', colour: '#10b981' },` to `ACCENTS`.

---

## 7. Where the data lives

`src/data/store.jsx` keeps the tasks and settings and saves them in the browser,
so they're still there after a refresh. Any screen can use them:

```jsx
const { tasks, addTask, settings } = useStore()
```

The note at the top of `store.jsx` shows what a task looks like.

**Note:** data is saved only in this browser on this device. Accounts that sync
between phones need a backend (a server), which is a later step.

**Try it:** add your own quick-start circle in `src/data/templates.js`.

---

## 8. Adding a new screen

1. Make a new file `src/pages/Music.jsx`:
   ```jsx
   import Header from '../components/Header'

   export default function Music() {
     return (
       <main className="page no-tabs">
         <Header title="Music" />
         <p>Coming soon</p>
       </main>
     )
   }
   ```
2. In `src/App.jsx`, import it at the top and add a route:
   ```jsx
   import Music from './pages/Music'
   ...
   <Route path="/music" element={<Music />} />
   ```
3. Link to it from any screen: `<Link to="/music">Music</Link>`

---

## 9. Saving your work to GitHub

Before you start working, get the newest code:

```
git pull
```

After a change works:

```
git add .
git commit -m "Say what you changed"
git push
```

Small commits are best: one change, one commit.

**Putting it online (later):** `npm run build` makes a `dist/` folder with the
finished app. Free hosts like Vercel or GitHub Pages put it online with a link.
On a phone, open the link and choose **Add to Home Screen**: it opens like an app.

---

## 10. When something breaks

- **Red error in the browser or terminal?** Read the first line. It usually names the file and line.
- **White screen?** Press `F12` in the browser, open **Console**, and read the red text.
- **Undo a change you haven't committed:** in VS Code, open Source Control (the branch icon),
  right-click the file, **Discard Changes**.
- **Start the app fresh:** Settings > Reset everything.
- Still stuck? Copy the error message and bring it to the next session.

---

## What's next (ideas)

- Swap the pink "steps" logo for the real logo when it's ready
- Bring the Music and Calendar screens over from `prototype.html`
- Real accounts and reminders (needs a backend)
- App Store / Google Play version (wraps this same code later)
