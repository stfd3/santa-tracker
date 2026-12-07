# STFD3 Lacombe Santa Tracker | GitHub Pages edition

No command prompt, Node.js, Firebase CLI, or paid web host required. GitHub Pages hosts the website; Firebase handles staff sign-in and shared live GPS and schedules. These are separate services. Use a new department-owned Firebase project dedicated to this tracker.

## 1. Publish the website on GitHub

1. Sign in to https://github.com/new. Create a **public** repository named `santa-tracker` under your department's GitHub account. Select **Add README** so the main branch exists.
2. Unzip the downloaded package. In the repository, click **Add file > Upload files**. Upload the contents of the ZIP directly to the repository root (not the ZIP and not an enclosing folder). Commit changes to `main`. Replace the generated README if prompted. The important files are `index.html`, `app.js`, `config.js`, `style.css`, `firestore.rules` and this guide. `.nojekyll` is optional if your file picker hides it; these plain static files work without it.
3. Click **Settings > Pages**. Under Build and deployment choose **Deploy from a branch**, `main`, `/(root)`, then **Save**. GitHub publishes at `https://YOUR-USERNAME.github.io/santa-tracker/`. Keep HTTPS enabled. The Pages settings shows the actual URL once published.
4. The public page initially says coming soon. To preview the design with clearly marked local samples, add `?demo=1` to the URL (staff preview: `?demo=1#admin`). This is only a local demo with GPS disabled and works only before Firebase is configured. No sample routes appear on the normal public URL.

GitHub instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## 2. Connect Firebase (one-time, in your browser)

1. Open https://console.firebase.google.com/ and create a new project named STFD3 Santa Tracker. Analytics is optional; you can turn it off. In Project overview, click the Web app icon (`</>`), name it Santa Tracker, and register it. Do not select Firebase Hosting. In the SDK setup choose the Config option if available, or locate `const firebaseConfig = { ... };` in the snippet. Copy the entire object, including the opening and closing curly braces, but not the `const firebaseConfig =` or the final semicolon.
2. Back in the GitHub repository, open `config.js`, click the pencil icon, and replace the `{}` on the last line `window.SANTA_CONFIG.firebase = {};` with the object you copied from Firebase. Leave the semicolon in place. Commit changes to main. Firebase web config is intended for client-side use. Never commit a password, private API credential, or service account JSON.
3. In Firebase, open Authentication, click Get started, then Sign-in method. Enable **Email/Password** (not email link). In Users, click Add user and create your staff account with a strong password. Copy its User UID. Under Authentication > Settings > Authorized domains, add `YOUR-USERNAME.github.io` (hostname only, no https or path).
4. Open Firestore Database, choose Create database, select the default database (Standard edition if asked), a US region, and **production mode**. In Firestore's **Rules** tab, replace the starter rules with the entire content of `firestore.rules` from this package, then click **Publish**. Do not use test mode or rules that allow everyone to write. The rules only allow authorized staff to write public schedules and the live location.
5. In Firestore's **Data** tab, click Start collection. Set Collection ID to `admins`. Use the staff User UID copied in step 3 as the exact Document ID (not auto-ID). Add field `enabled`, type boolean, value true, then Save. Repeat the user and document steps for each additional staff member. Delete an admin document to revoke staff access; the rules check document existence, not the enabled field. No other collections or indexes need to be created by hand.

Firebase help: https://firebase.google.com/docs/web/setup and https://firebase.google.com/docs/firestore/security/get-started

## 3. Use the tracker

- Public: `https://YOUR-USERNAME.github.io/santa-tracker/`
- Staff: `https://YOUR-USERNAME.github.io/santa-tracker/#admin` (or tap Staff access on the public page).
- Add a neighborhood, date, start/end time, and optional public notice. Draw the route by clicking each turn on the map; add intermediate points on curves. The route connects points directly, not automatic road routing. Alternatively import a KML or GeoJSON containing a single LineString, or paste coordinates. Press Publish visit. Once connected, changes are shared across devices automatically; no GitHub edits needed for events.
- On the tracking phone, open the staff page over HTTPS, choose the visit, tap Go live, and grant precise location. Keep the browser open and phone awake. A passenger should operate the phone, not the driver. Updates occur approximately every 15 seconds with good GPS and connectivity. Tap Stop broadcast or Stop & mark completed while still on the route. Stop clears the public coordinate. Only one broadcast at a time.
- If the tracking phone loses service, the UI hides the marker after 60 seconds, but the last location remains in the public database until staff stop the broadcast. Another authorized staff member can stop it. Never broadcast from a private home or outside the public event. Browser GPS may pause on locked phones; background GPS is not guaranteed.
- Cancel or delay visits through the edit form. Times are manual Central time estimates, not predicted ETAs. There is no draft mode; saved visits are public.

## 4. Test and forward STFD3.com

Before sharing with residents, test on two devices, one signed in as staff and the other viewing the public page. Confirm live updates and stopping, editing and deleting visits, map routes, GPS permission, stale location, and sign-in. Check that anonymous users and non-admin accounts cannot write data (use the Firebase Rules Playground). Verify that you can sign out and that the public page never requests location. The supplied rules have not been deployed or emulator-tested here.

Once verified, forward your STFD3.com Santa page to the actual GitHub Pages HTTPS URL. Use a normal redirect or link, not an iframe or masked forwarding, so the GPS phone can grant permissions. You do not need to change your main website's hosting. The admin link can be bookmarked separately.

## Costs and operating notes

GitHub Pages is free for public repos. Firebase has no-cost quotas, but heavily viewed events can exceed them. Every GPS update can generate a Firestore read per connected viewer; 200 viewers at 15-second updates for one hour is about 48,000 reads, before other reads. Review quotas and plan for traffic; if billing is enabled, set budget alerts (not a hard cap). The OpenStreetMap tiles are best-effort and subject to https://operations.osmfoundation.org/policies/tiles/; use a suitable tile provider for high traffic. No map API key is included.

All public routes, notes and current GPS are public data. Do not store private personnel info or credentials in GitHub or public Firestore documents. No GPS history is stored by the app. The existing text STFD3 wordmark is retained; an official logo was not supplied in this turn.
