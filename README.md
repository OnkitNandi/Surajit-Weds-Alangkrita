# Surajit & Alangkrita — Digital Wedding Invitation

A mobile-first, responsive Bengali & English digital wedding invitation web application built with pure HTML5, CSS3, and Vanilla JavaScript. Designed with a traditional royal crimson, ivory, and antique gold theme, featuring custom SVG wedding motifs, an interactive envelope reveal, and a live countdown timer.

**Live Demo:** [https://surajit-weds-alangkrita.vercel.app/](https://surajit-weds-alangkrita.vercel.app/)

---

## Features

- **Interactive Envelope Screen:** Animated royal crimson background with rotating mandala SVGs, floating golden particles, a wax-seal stamp (*শুভ পরিণয়*), and a click-to-open flap transition.
- **Mobile-First Responsive Layout:** Optimized for smartphone viewing (especially WhatsApp shares) while remaining neatly centered on desktop screens.
- **Alternating Color Sections:** Balanced mix of Royal Crimson, Warm Ivory Cream, Soft Blush, and Antique Gold for comfortable reading.
- **Custom Wedding SVG Motifs:** Built-in vector artwork (Topor & Mukut, Kalka corners, Lotus badges, Mangal Ghat, and Alpana dividers) with zero reliance on emojis or heavy image assets.
- **Live Countdown Timer:** Real-time countdown displaying remaining Days, Hours, Minutes, and Seconds until the wedding day.
- **Bride, Groom & Family Profiles:** Framed individual portraits with animated dashed borders, paired with a side-by-side layout for *বর পক্ষ* (Pal Family) and *কনে পক্ষ* (Koley Family).
- **Event Schedule & Google Maps Integration:** Dedicated cards for *শুভ বিবাহ* (19.02.2027) and *প্রীতিভোজ* (20.02.2027) with direct location links for **Shikha Palace, Hooghly** and **Shakti Kunjo, Hooghly**.
- **Social Sharing Ready (Open Graph):** Configured `og:title`, `og:description`, and `og:image` meta tags for rich link previews on WhatsApp and social media.
- **Scroll Reveal Animations:** Smooth fade-and-slide entrance animations powered by the `IntersectionObserver` API.

---

## Project Structure

```text
Wedding-Card/
├── assets/
│   ├── alangkrita.jpeg    # Bride portrait
│   ├── couple.jpeg        # Couple portrait & Open Graph preview image
│   └── surajit.jpeg       # Groom portrait
├── index.html             # Main markup, Open Graph tags & inline SVGs
├── style.css              # Royal Bengali theme, layout & animations
├── script.js              # Envelope logic, live countdown & scroll reveals
└── README.md              # Project documentation