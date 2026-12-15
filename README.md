# Tanzanian UAV Technology & Engineering Initiative — Website

Static one-page bilingual (EN/RU) responsive site for GitHub Pages. No build step.

## Files
- index.html      — content (text in EN + RU via data-en / data-ru)
- styles.css      — responsive design system
- script.js       — language switcher, mobile menu, scroll reveal, year
- proposal-en.pdf — English proposal (2–3 pages)
- proposal-ru.pdf — Russian proposal (2–3 pages)
- assets/team/    — ndomele.jpg, member2.jpg, member3.jpg, member4.jpg

## Team
- Ndomele Buhilya — Initiative Coordinator — Samara
- Salmin Msimbe — Technical & Engineering Lead — Moscow
- Clarence Myanga — Business Development & Market Research Lead — Moscow
- Lucia Richard — External Relations & Company Liaison — Moscow

## Still to fill before publishing
- [insert VK community link]
- [insert MAX channel link]
- [optional link] (Telegram, or delete that line)

## Photos
- assets/team/ndomele.jpg → Ndomele Buhilya
- assets/team/member2.jpg → Salmin Msimbe
- assets/team/member3.jpg → Clarence Myanga
- assets/team/member4.jpg → Lucia Richard
If a photo is missing, initials (NB / SM / CM / LR) are shown instead.

## Launch (GitHub Pages)
1. Create public repo: tz-uav-site
2. Upload all files + assets folder
3. Settings → Pages → Deploy from a branch → main → / (root) → Save
4. Live at https://<username>.github.io/tz-uav-site/
5. Optional: custom domain in Settings → Pages

## Notes
- EN/RU toggle is saved in localStorage and auto-detects browser language.
- The proposal button opens proposal-en.pdf in English mode and
  proposal-ru.pdf in Russian mode (handled by data-href-en / data-href-ru).
- Keep the disclaimer; do not claim partnership or authorization.
