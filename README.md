# Link to QR

[![Made with AI](https://img.shields.io/badge/Made%20with-AI-111827?style=for-the-badge)](https://github.com/kirodev2277-max/Link-to-qr)

Paste a link and instantly generate a clean QR code you can download.

## Features

- Paste any URL and generate a QR code
- Automatically adds `https://` if you forget it
- Customize foreground color, background color, and size
- Download the QR code as PNG
- Copy the normalized link
- Share generated links with `?link=https://example.com`
- Works as a static website: no build step

## Run locally

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

On Windows:

```powershell
python -m http.server 8000
```

## Deploy

This is plain HTML/CSS/JS, so you can deploy it on GitHub Pages, Netlify, Vercel, Cloudflare Pages, or any static host.

## Ideas

- Add logo-in-the-middle QR codes
- Add batch generation from CSV
- Add SVG export
- Add Wi-Fi QR code mode
- Add QR history saved in browser storage
