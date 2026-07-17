**DISCLAIMER: This is just material I created while teaching English in Spain for the 2025/2026 school year. This is not accredited information or anything like that. Please use it as a reference in case it can help.**

![Teaching resources website homepage](assets/screenshots/homepage.png)

# To Do
- change levels from Spain (ex. 1st ESO, 2nd ESO, 1st Bachillerato, etc...) to universal (ex. lower intermediate, upper intermediate, advanced, etc...)
- Allow for two or more files to be included in a given activity since some have a website and a workbook, for example
- Standardize filter values (ex. "Interactive website" vs. "Interactive Website")
- Add website to my portfolio

# Teaching Materials

A browsable, searchable library of English language teaching materials
I've created for ESO and Bachillerato classrooms.

Includes worksheets, games, presentations, interactive websites and group
activities across grammar, vocabulary, culture, and skills work — spanning
1st ESO through 1st Bachillerato.

## Project structure

```
teaching-materials/
├── index.html                Main page structure
├── README.md                 You are here
├── assets/
│   ├── css/styles.css        All styling
│   └── js/app.js             Search, filtering, rendering logic
├── data/
│   └── materials.js          ← The only file edited to add new materials
└── materials/                The actual files (PDFs, slides, HTML, docs)
```

## Adding a new material

Open `data/materials.js` and add an entry to the `materials` list using the
template at the top of that file. New filter chips (levels, topics, types,
skills) appear automatically once you use them.

Drop the actual file into `materials/` under a sensibly-named subfolder,
and point the entry's `url` at its relative path. Use `"#"` as the `url`
for anything not linked yet — the card will show "Link coming soon."

## Making changes after publishing

Small edits (fix a typo, update a description): edit the file directly on
GitHub, commit, wait ~1 minute for the live site to update.

Bigger changes (add several materials, add new files): edit locally, then
either drag-and-drop the updated files through GitHub's "Add file →
Upload files" button, or use [GitHub Desktop](https://desktop.github.com)
for a smoother workflow once you're updating regularly.

## Running it locally

Open a terminal in the project root and run:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000. (Opening `index.html` directly with a
double-click doesn't work reliably because browsers block local file
loads for security.)

## Customising the look

Colours, fonts and spacing all live as CSS variables at the top of
`assets/css/styles.css` — change them in one place and the whole site
follows. Search the project for `EDIT` to find spots in `index.html`
you may want to personalise (portfolio link, title, intro, footer).
