# 💬 Public Feedback Wall

A clean and interactive feedback board where users can submit public feedback for well-known companies using hashtags. Feedback items can be upvoted, expanded, and filtered by company hashtag.

![App Screenshot](./assets/images/screenshot1.png)

---

## ✨ Features

- **Submit Feedback** — Write a message and tag a company with `#CompanyName` to post it publicly
- **Live Character Counter** — Shows remaining characters (max 150) as you type
- **Upvote System** — Like any feedback item; the heart icon fills and the count increases
- **Expand / Collapse** — Click any feedback item to read the full text
- **Hashtag Filter** — Click a hashtag on the sidebar to filter feedbacks by company; click again to reset
- **JSON Data Loading** — Initial feedback items are loaded from a local JSON file with a loading spinner
- **Responsive Design** — Fully usable on desktop, tablet, and mobile screens

---

## 📸 Screenshots

```md
![Default View](./assets/images/screenshot1.png)
```

---

## 🗂 Project Structure

```
project-3/
├── index.html
├── .gitignore
├── README.MD
└── assets/
    ├── css/
    │   └── style.css        # All styles with BEM methodology
    ├── js/
    │   └── script.js        # App logic: rendering, filtering, upvoting
    ├── icons/
    │   ├── heart.svg        # Upvote icon (empty)
    │   └── heart2.svg       # Upvote icon (liked state)
    ├── data/
    │   └── data.json        # Initial feedback items
    └── images/
        └── screenshot1.png  # (add your screenshots here)
```

---

## 🚀 Getting Started

This is a **pure frontend project** — no build tools, no dependencies, no installation needed.

### Run Locally

Since the app fetches `data.json` via the Fetch API, you need a local server (opening `index.html` directly in a browser will cause a CORS error on the JSON file).

**Option 1 — VS Code Live Server (recommended)**

1. Install the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension
2. Right-click `index.html` → **Open with Live Server**

---

## 🧑‍💻 Usage

1. **Post a feedback** — Type in the textarea and include a `#hashtag` for the company (e.g. `Great service! #Nike`). Click **Submit**.
2. **Upvote** — Click the heart icon on any feedback card. It turns filled and the count goes up (one vote per item).
3. **Read full text** — Click anywhere on a feedback card to expand it.
4. **Filter by company** — Click one of the hashtag buttons on the right sidebar. Click it again to show all feedbacks.

---

## 🛠 Built With

- **HTML5** — Semantic markup
- **CSS3** — BEM methodology, CSS custom animations, responsive media queries
- **Vanilla JavaScript (ES6+)** — DOM manipulation, Fetch API, event delegation

---

## 📌 Notes

- Submitted feedbacks are not persisted — refreshing the page resets to the original `data.json` items
- The upvote state is also in-memory only and resets on refresh
- To add more initial feedback items, edit `assets/data/data.json`
