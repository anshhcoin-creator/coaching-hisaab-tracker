# Coaching Hisaab Tracker

Coaching ka income (Mila) aur kharch (Kharch) track karne ka simple app.
Top card me: Coaching se mila, Kul kharch, Bacha hua (Mila - Kharch).

## Chalane ka tarika
`index.html` ko browser me double-click karke kholo. Kisi install ya internet ki zaroorat nahi.

Phone pe: folder ko phone me copy karo aur `index.html` Chrome me kholo, ya kisi free hosting
(GitHub Pages / Netlify) pe upload karke link se kholo, phir "Add to Home Screen" karo.

## Data kahan save hota hai
Browser ke localStorage me (key: `coachingTracker`). Matlab data usi browser aur usi device pe rahega.
Browser ka data clear karoge to entries chali jayengi. Alag device pe data nahi dikhega.

## Files
- `index.html` - page
- `css/style.css` - design (dark mode support)
- `js/app.js` - saari logic (add, delete, month filter, totals)
