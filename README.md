This branch is the vulnerable version for StaySafe

1. Install Node.js and MySQL.
2. Create a separate local test database for this branch. Do not use the same database as the secure branch because this version stores newly registered passwords in plain text.
3. Run `staysafe-backend/database/schema-insecure.sql` in MySQL to create the separate `staysafe_insecure` test database. Copy your accommodation test records into this database if needed.
4. In `staysafe-backend`, copy `.env.example` to `.env` and set your local MySQL details. Set `DB_NAME` to your insecure test database name and set a local `SESSION_SECRET` value.
5. Run `npm install` and then `npm run dev`.
6. In another terminal, enter `frontend`, run `npm install`, then run `npm run dev -- --port 5174`.

- `/dom-xss-demo#<img src=x onerror=alert(1)>` demonstrates DOM-based XSS. URL-encode the payload if the browser changes it.
- `/reflected-xss-demo?search=<img src=x onerror=alert(1)>` demonstrates reflected XSS. URL-encode the payload if needed.
- `/stored-xss-demo` displays booking reasons as HTML. Submit a harmless local test payload such as `<b>stored xss test</b>` in the reason field to show HTML interpretation.
- Search accommodations with `Dublin' OR '1'='1` to demonstrate SQL injection.
- Register a new test account and inspect its password field in the local `students` table to demonstrate plain-text password storage.
- Open `/api/bookings` without logging in to demonstrate missing access control and exposure of booking records.
