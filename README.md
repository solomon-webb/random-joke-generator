# Joke Generator

A simple web app that fetches random jokes from the JokeAPI and lets users choose a joke category.

Created by SoloDev.

## Features

- Random joke generator
- Category filter: Any, Programming, Misc, Dark, Christmas, Pun, and Spooky
- Copy joke to clipboard on click
- Feedback form that opens WhatsApp with the user's message
- Responsive white-themed UI for desktop and mobile devices

## Project files

- `index.html` – page structure
- `style.css` – styling and responsive layout
- `index.js` – API logic and UI interactions

## Run locally

1. Open the project folder in a browser.
2. Double-click `index.html` or serve the folder with a local web server.

Example using Python:

```bash
cd "c:\Users\HP\OneDrive\Desktop\my projects\joke generator"
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Notes

- The app uses the public JokeAPI service.
- Internet access is required for fetching jokes.
- The feedback button opens WhatsApp with a prefilled message.
