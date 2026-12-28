# Coaching Hisaab Tracker

Coaching ka income (Mila) aur kharch (Kharch) track karne ka simple app.
Top card me: Coaching se mila, Kul kharch, Bacha hua (Mila - Kharch).

Live: https://anshhcoin-creator.github.io/coaching-hisaab-tracker/

## Data kahan save hota hai
Supabase database me (project: coaching-hisaab-tracker, table: entries).
App me email/password se login karna hota hai; har user ko sirf apni entries dikhti hain
(Row Level Security). Wahi login har device par chalega aur data sync rahega.
Purani localStorage entries pehle login par apne aap database me chali jati hain.

## Files
- `index.html` - page
- `css/style.css` - design (dark mode support)
- `js/app.js` - saari logic (login, add, delete, month filter, totals, Supabase sync)
