# Spark: coding guide

This guide walks you through the starter app one piece at a time. You don't need to
read it all at once. Do part 1 today, and come back to the rest when you need it.

---

## 1. Get it running (once per computer)

Install these three things (default options are fine):

1. **VS Code** from code.visualstudio.com: where you read and change the code.
2. **Git** from git-scm.com: saves versions of your work and sends them to GitHub.
3. **Node.js (LTS)** from nodejs.org: runs the app on your computer.

Then open a terminal (in VS Code: **Terminal > New Terminal**) and run:

```
git clone https://github.com/guerrerofinley-prog/Spark-App.git
cd Spark-App
npm install
npm run dev
```

`npm install` downloads the tools the app needs (only needed the first time, or after
someone adds a new tool). `npm run dev` starts the app. Open the address it prints
(usually http://localhost:5173) in your browser.

**On your phone:** connect to the same Wi-Fi and open the "Network" address it prints
(like http://192.168.1.20:5173).

Leave `npm run dev` running while you work. Every time you save a file, the browser
updates by itself. Press `Ctrl + C` in the terminal to stop it.

---

## 2. What's in the folder

```
Spark-App/
├── index.html            the one HTML page; React fills it in
├── GUIDE.md              this guide
├── public/               files used as-is: app icons, manifest, offline helper
├── prototype.html        your first prototype (kept for reference)
└── src/                  ← almost all your work happens in here
    ├── main.jsx          starts the app (you rarely touch this)
    ├── App.jsx           the list of screens and their addresses
    ├── styles/
    │   └── global.css    colours, fonts, buttons, cards: the look of the whole app
    ├── data/
    │   ├── store.jsx     where tasks and settings are kept and saved
    │   └── templates.js  the quick-start circles on Home
    ├── components/       pieces used on many screens
    │   ├── TabBar.jsx    the bottom bar with the big +
    │   ├── Header.jsx    back button + title at the top
    │   ├── TaskCard.jsx  one task in a list
    │   ├── EmptyState.jsx what a list shows when it's empty
    │   └── Icon.jsx      the little line icons
    └── pages/            one file per screen
        ├── Welcome.jsx   the 3 intro screens
        ├── SignUp.jsx / Login.jsx
        ├── Home.jsx
        ├── Tasks.jsx     Today / Upcoming / Done
        ├── NewTask.jsx
        ├── TaskDetail.jsx  one task with its steps
        ├── EditSteps.jsx
        ├── Focus.jsx     the timer
        ├── Break.jsx
        ├── Complete.jsx  "You did it!"
        ├── Progress.jsx  streak and weekly chart
        ├── Notifications.jsx
        ├── Settings.jsx
        └── Theme.jsx     light/dark and accent colour
```

---

## 3. How a screen works (React in 5 minutes)

A screen is a **function that returns something that looks like HTML**. This is called JSX.
Open `src/pages/Complete.jsx`, it's the shortest one:

```jsx
export default function Complete() {
  return (
    <main className="page">
      <h1>You did it!</h1>
    </main>
  )
}
```

Things that are different from normal HTML:

| HTML                    | JSX (React)                      |
|-------------------------|----------------------------------|
| `class="card"`          | `className="card"`               |
| `<a href="/tasks">`     | `<Link to="/tasks">`             |
| `onclick="..."`         | `onClick={() => doSomething()}`  |
| text only               | `{curly braces}` put JavaScript in, like `{task.title}` |

**Try it:** change "You did it!" in `Complete.jsx` to something else, save, and tick
the last step of a task to see it.

---

## 4. Changing the look

Every colour lives at the top of `src/styles/global.css`:

```css
:root {
  --bg: #ffffff;      /* background */
  --text: #0a0a0a;    /* main text */
  --accent: #db2777;  /* the pink */
}
```

Change `--accent` and every button, tick and bar in the app changes with it.
The `[data-theme='dark']` block below it is dark mode.
The `[data-accent='teal']` lines are the colour choices in **Settings > Theme & colours**.

**Try it:** add a new accent colour:
1. In `global.css`, copy the `teal` lines and change `teal` to `mint` and the colours.
2. In `src/pages/Theme.jsx`, add `{ id: 'mint', label: 'Mint', color: '#...' }` to `ACCENTS`.

Shared styles you can reuse anywhere: `btn`, `btn ghost`, `btn outline`, `card`,
`chip`, `input`, `muted`, `small`, `row`, `stack`.

---

## 5. Where the data lives

`src/data/store.jsx` keeps the tasks and settings and saves them in the browser,
so they're still there after a refresh. Any screen can use them:

```jsx
const { tasks, addTask, settings } = useStore()
```

A task looks like this:

```js
{
  id: 'k3j9x2',
  title: 'Tidy my room',
  due: '2026-12-05',          // or '' for no date
  doneAt: null,               // the time it was finished, or null
  steps: [
    { id: 'a1', text: 'Make the bed', done: false },
  ],
}
```

**Note:** data is saved only in this browser on this device. Accounts that sync
between phones need a backend, which is a later step.

**Try it:** add your own quick-start circle in `src/data/templates.js`.

---

## 6. Adding a new screen

1. Make `src/pages/Music.jsx`:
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
2. In `src/App.jsx`, import it and add a route:
   ```jsx
   import Music from './pages/Music'
   ...
   <Route path="/music" element={<Music />} />
   ```
3. Link to it from any screen: `<Link to="/music">Music</Link>`

---

## 7. Saving your work to GitHub

After a change works:

```
git add .
git commit -m "Say what you changed"
git push
```

Before you start working, get the newest code first:

```
git pull
```

Small commits are best: one change, one commit.

---

## 8. Putting it online (later)

`npm run build` makes a `dist/` folder with the finished app. Free hosts like
Vercel or GitHub Pages can put it online so anyone can open it with a link.
On a phone, open the link and choose **Add to Home Screen**: it opens like an app.

---

## 9. When something breaks

- **Red error in the browser or terminal?** Read the first line. It usually says the
  file and line number.
- **White screen?** Press `F12` in the browser, open **Console**, and read the red text.
- **Undo a change you haven't committed:** in VS Code, open the Source Control tab
  (the branch icon), right-click the file, **Discard Changes**.
- **Start completely fresh in the app:** Settings > Reset everything.
- Still stuck? Copy the error message and bring it to the next session.

---

## What's next (ideas)

- Swap the pink "steps" logo for the real logo when it's ready
- Bring over the Music and Calendar screens from `prototype.html`
- Real accounts and reminders (needs a backend)
- App Store / Google Play version (wraps this same code later)
