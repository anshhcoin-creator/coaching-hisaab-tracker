# Coaching Hisaab Tracker

Teen alag khata: **Coaching**, **Ghar**, **Personal** (salary). Har khate me Mila aur Kharch alag track hota hai.
Graphs: mahine-wise Mila vs Kharch, khata-wise comparison, aur category-wise kharch.

Live: https://anshhcoin-creator.github.io/coaching-hisaab-tracker/

## Data kahan save hota hai
Supabase database me (project: coaching-hisaab-tracker, table: entries).
App me email/password se login karna hota hai; har user ko sirf apni entries dikhti hain
(Row Level Security). Wahi login har device par chalega aur data sync rahega.
Purani localStorage entries pehle login par apne aap database me chali jati hain.
Khata (acct) entries table ke acct column me save hota hai; column na ho to
category me encode ho jata hai (jaise "home::Ration / Kirana") aur display par saaf dikhta hai.
Purani entries bina khate ke Coaching me dikhti hain.

## Files
- `index.html` - page (login + app)
- `css/style.css` - design (dark mode support)
- `js/app.js` - logic (login, khata, entries, graphs, month filter, Supabase sync)
