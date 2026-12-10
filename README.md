# The Rulebook AI

Describe a play, get the ruling and the rules behind it. A standalone version of the Rulebook AI from The Sports Hub.

- `public/` is the app (served as-is). `public/rules/` holds each sport's rule summaries, `public/sports.js` lists the sports.
- `src/worker.js` is the Cloudflare Worker: sign-in check, free-ruling count, the AI call, Stripe subscriptions.
- `src/sports/` builds the AI question for each sport.
- Rulings and accounts are stored in the D1 database `rulebook-ai` (tables are created automatically).

## Deploy (Cloudflare, from a phone)

1. Cloudflare dashboard → **Workers & Pages → Create → Import a repository** → pick `keubanks16/RulebookAI` → **Deploy**. Every push to `main` redeploys.
2. Open the Worker → **Settings → Variables and Secrets** → add `ANTHROPIC_API_KEY` (Secret).
3. Optional: `COMP_EMAILS` (Text) = your sign-in email, for unlimited free rulings on your own account. Create your account in the app first, since emails aren't verified at sign-up.

The app then works at the Worker's `workers.dev` address. Add a custom domain under **Settings → Domains & Routes**.

## Accounts

The app has its own accounts (email and password), stored in the D1 database. Nothing is shared with The Sports Hub.

Password reset by email is off until you add `RESEND_API_KEY` (Secret, from resend.com) and `MAIL_FROM` (Text, a sender on a domain verified in Resend). Until then, "Forgot password" tells people to contact support; set `SUPPORT_EMAIL` in `public/config.js` to show an address.

## Subscriptions (Stripe)

Until these are set, the app says subscriptions open soon.

1. In Stripe, create a product with a monthly price (and a yearly one if you want it).
2. Add to the Worker: `STRIPE_SECRET_KEY` (Secret), `STRIPE_PRICE_MONTH`, optional `STRIPE_PRICE_YEAR`, `PRICE_LABEL_MONTH` (e.g. `$4.99 / month`), `PRICE_LABEL_YEAR`.
3. Stripe → Developers → Webhooks → add endpoint `https://<your-site>/api/stripe-webhook` with events `checkout.session.completed`, `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`. Add its signing secret as `STRIPE_WEBHOOK_SECRET` (Secret).
4. Turn on the Stripe customer portal (Settings → Billing → Customer portal) so "Manage subscription" works.

Other settings (`FREE_RULINGS`, `DAILY_CAP`, `MODEL`) are listed at the top of `src/worker.js`.

## iPhone app

See `APP_STORE.md`. The app is built from `public/` by `.github/workflows/ios-testflight.yml` and sells the subscription with Apple in-app purchases.

## Rule suggestions and Suggestions / Need help

Signed-in users can suggest a tournament's rules from the Library tab, and send a suggestion or ask for help from the Account tab. Everything shows in the inbox on the Account tab for the emails in `ADMIN_EMAILS` (or `COMP_EMAILS` if that isn't set). If `RESEND_API_KEY` and `MAIL_FROM` are set, Suggestions / Need help messages are also emailed to those addresses.

## Rules by state

A rules entry with `state: 'TX'` (in `public/rules/<sport>.js`) shows under that state in the State picker; entries without a state are national and always show. States are listed in `STATES` in `public/sports.js`. An entry with `parent: '<id>'` is an event that plays under another entry's rules (a USSSA event, say): the parent's rules show with it and go to the AI with it.

Softball (`public/rules/softball.js`, `src/sports/softball.js`) only ever uses softball rule books.

## therulebookai.app

The domain only sends people to the app on the App Store (302 redirect, `appStoreRedirect` in `src/worker.js`; attached as custom domains in `wrangler.jsonc`). Set `APP_STORE_ID` to the app's Apple ID to skip the lookup; until the app is live it shows a short "coming soon to the App Store" page. The app, website and API stay on rulebookai.kollinmeubanks.workers.dev.

## Live updates (the whole iPhone app, like The Sports Hub)

The iPhone app updates its own screens and code from the website, so most changes don't need a new App Store build. Every push to `main` redeploys the Worker, which serves the app's files as a zip (`/api/app/latest.json` and `/api/app/bundle-<version>.zip`, built from `APP_FILES` in `src/app-files.js`). When the app opens or comes back it asks for `latest.json` (a few bytes); only if the version differs from the one it's running does it download the zip in the background, and it switches to it when it's put away or next opened. A bundle that fails to start is rolled back automatically. Account → App version shows what's running and has a Check for updates button.

- Needs an app build with the updater (`@capgo/capacitor-updater`), 1.0.2 or later; older installs keep the code they shipped with.
- A new App Store build is still needed for native changes: a new plugin, permissions, icons or the app version. When web code starts needing one, raise `MIN_NATIVE` in `src/app-files.js` in the same change so older apps wait for the store update.
- New files in `public/` must be added to `APP_FILES` (the tests check).

## Updating rules without a new app build

When the iPhone app opens (or comes back after 30 minutes) it asks the Worker for a tiny version stamp (`/api/version`). If nothing changed, it downloads nothing. If something did, it downloads the sports list (`/api/catalog`), and a sport's rules (`/api/rules/<sport>`) only when that sport's rules changed and only when someone opens that sport. Downloads are kept for offline use; the build itself carries the rules and their stamps (`www/bundle.js`, written by `scripts/build-www.mjs`), so a fresh install downloads nothing until rules change. To change rules, add a tournament, or turn on a new sport: edit `public/rules/<sport>.js` or `public/sports.js` and push to `main`. Rulings always use the server's rules, so they're current right away.

A new App Store build is only needed for changes to the app's screens or code (`public/index.html`), not for rules. Apps from before this was added (1.0) need one update to get it.

## Talk to text

Each box on the Ask screen has a mic button: tap it, describe the play out loud, and the words fill in as you talk (it stops after a short pause or when you tap the red mic again). The iPhone app uses Apple's speech recognizer through the app's own small Capacitor plugin in `native/dictation-plugin` (installed from `package.json` like any plugin, so the app registers it at launch; `scripts/ios-setup.sh` adds the microphone and speech-recognition permission messages). On the website it uses the browser's speech recognition where there is one (Chrome, Edge, Safari); the mic is hidden where there isn't.

## Verified rule citations

Every reference rule line the AI is sent is tagged (`[R12]`), and the AI cites the tag of the line it used. The Worker checks each tag against the lines it actually sent (`src/sports/cite.js`): a match is shown as **✓ Verified** with the rules-library line and its official source link (the entry's `src` links, or the sport's `NFHS_LINK` / `OBR_LINK`). A rule from the AI's own knowledge is labeled as not verified, with a link to the book it names when there is one. Keep every entry's `src` pointing at the organization's own rules page.

## Adding a sport

1. Add `public/rules/<sport>.js` (same shape as `baseball.js`).
2. Add `src/sports/<sport>.js` exporting `clean`, `division`, `orgName`, `buildPrompt`, and register it in `src/sports/index.js`.
3. Add its entry to `ASK` in `public/sports.js` and set `live: true`. Optional labels: `official` ('referee'), `callLabel`, `callPlaceholder`, `searchHint`, `nfhsChip`, `nfhsWord`, `fallbackText`.

Basketball (`public/rules/basketball.js`, `src/sports/basketball.js`) covers NFHS, NCAA, AAU boys and girls, Nike EYBL and Jr. EYBL, USSSA North Carolina and GHSA (Georgia).

Run `node --no-warnings test/test.mjs` to check.
