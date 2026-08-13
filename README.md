# TruthLens 🔍

**A browser extension that helps you spot fake news and deepfakes — right where you're reading.**

📦 **Status:** In development — not yet published to the Chrome Web Store

---

## What it does

TruthLens is a browser extension built to help people quickly check the credibility of news articles and detect potential deepfakes, without leaving the page they're on. It was originally built as a hackathon project and has since been reworked into a fully client-side extension — no backend server required.

Key features:
- **Fake news detection** — analyzes article content and flags signs of misinformation
- **Deepfake detection** — checks images/media on a page for signs of manipulation
- **Runs entirely client-side** — fast, private, no server round-trip needed
- **Dark, cyberpunk-inspired UI** — clean and unobtrusive while browsing

## Tech stack

- **Frontend / Extension:** JavaScript, HTML, CSS (Chrome Extension APIs)
- **Architecture:** Fully client-side (migrated from an earlier Flask-based backend)

## How it works

1. Load the extension unpacked in Chrome (see instructions below) — not yet available on the Chrome Web Store.
2. Browse to a news article or page with images.
3. Click the TruthLens icon (or let it run automatically, depending on your settings) to get a credibility/deepfake assessment right in the browser.

## Installing locally (for development)

```bash
# 1. Clone the repo
git clone https://github.com/muntahatahreem1911-a11y/truthlens.git
cd truthlens

# 2. Load it into Chrome
# - Open chrome://extensions
# - Enable "Developer mode" (top right)
# - Click "Load unpacked"
# - Select the truthlens project folder
```

## Why client-side?

The project originally used a Flask backend to run detection logic server-side. It was rearchitected to run fully in the browser — removing the need to host and maintain a separate server, and keeping user data local rather than sending page content elsewhere.

## Notes

- Built during a hackathon — some detection logic may be a proof of concept rather than production-grade.
- Contributions and feedback welcome via GitHub issues.
