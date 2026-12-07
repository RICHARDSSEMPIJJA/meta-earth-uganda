# Meta Earth Uganda Hub — Public MVP

Independent community learning project. Not an official Meta Earth app, service or representative.

## Deploy
Upload the contents of this folder to the Netlify site. Keep `index.html` at the publish root. The site requires HTTPS for PWA features.

## Ambassador form setup
The static HTML includes a Netlify Forms form named `ambassador-interest`. In Netlify, open the site’s **Forms** area and enable **form detection** before or immediately after deploying this version. Netlify scans the deployed HTML and lists submissions in the site dashboard. Configure an email notification under **Forms → Submission notifications** and send it to an authorised project mailbox. Test with a real, consenting email address after deployment. Until form detection is enabled and a test submission is confirmed in the dashboard, do not advertise the form as receiving applications.

Submissions contain personal information. Restrict dashboard access to authorised administrators, review submissions periodically, and delete or anonymise records when no longer needed. The privacy notice is in `privacy.html`.

## Public launch notes
The page copy is designed to welcome beginners without promising earnings, guaranteed outcomes or official Meta Earth affiliation. Keep the independent-project disclaimer visible. Do not add claims about rewards, jobs, investment returns or official status unless independently verified and authorised.

## PWA
`manifest.webmanifest`, `sw.js` and `assets/icon.svg` support installation and caching on compatible browsers. Users can install from the visible Install app control or browser menu. HTTPS is required.

## Learning progress
Lesson progress is stored locally in the visitor’s browser using localStorage. It is not centrally synced and is not visible to the project team. Visitors can reset their progress.

## Files
- `index.html` — home and app sections
- `styles.css` — responsive design
- `app.js` — lesson interactions, local progress, install handling
- `manifest.webmanifest` — PWA metadata
- `sw.js` — service worker cache
- `privacy.html` — privacy notice
- `thank-you.html` — form success page
- `assets/icon.svg` — app icon


## Meta Earth invitation registration

The Hub includes a community invitation panel linking to `https://i.mec.me/?c=5l7fqt4p`. Visitors complete registration and email verification directly on Meta Earth's website. The Hub does not collect registration credentials or verification codes. Visitors should confirm the referral code is displayed on the official registration page before proceeding. This is an independent community education initiative, not an official Meta Earth app or service.

Deploy the contents of this folder with `index.html` at the site root.
