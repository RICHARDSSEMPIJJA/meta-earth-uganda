# Meta Earth Uganda Hub — corrected public app package

Independent community learning and onboarding initiative. This is not an official Meta Earth app, service, office or representative.

## Included
- Responsive learning hub with four beginner Web3 lessons and local-only progress tracking.
- ME Pass guide linking to official Meta Earth information and Developer Center.
- Uganda community WhatsApp channel link.
- Ambassador expression-of-interest form with residence and intended mobilisation geography.
- Privacy notice, thank-you page, PWA manifest, service worker and app icon.
- Netlify deployment configuration.

## Ambassador form fields
The form collects name, email, residence country/region/district/town, intended mobilisation region/district/town, contribution area and consent. The hidden honeypot field helps reduce automated spam. It does not ask for passwords, OTPs, seed phrases, private keys or identity documents.

## Deploy to Netlify
1. Extract this ZIP. The `index.html` file must be at the publish root.
2. In Netlify, open the existing site and deploy this folder (or connect the correct GitHub repository and set the publish directory to `.`).
3. Confirm the deployed page is served over HTTPS.
4. Open the site's Forms area and ensure form detection is enabled. Netlify detects static HTML forms during deploy when configured.
5. Check that `ambassador-interest` appears in the Forms dashboard.
6. Configure submission notifications for an authorised project mailbox.
7. Submit one clearly identified test application using a consenting test email address. Confirm it appears in Netlify Forms and that the thank-you page opens.
8. Delete the test submission after verification if it is not needed.
9. Do not advertise the form as live until steps 4–7 are complete.

## PWA verification
- Deploy on HTTPS.
- Open the site in Chrome/Edge on desktop and Android; use the browser install control.
- On iPhone/iPad Safari, use Share → Add to Home Screen.
- Test offline after the first online visit. Form submissions and external links require internet access.

## Privacy and operations
- Restrict Netlify dashboard access to authorised administrators.
- Review submissions periodically and delete/anonymise them when no longer needed.
- Do not collect sensitive account credentials or identity documents.
- The privacy notice explains the intended data use and Netlify processing. Confirm the project contact/response process before launch.

## Important limitations
This package is a prepared static-site build. It has not been deployed to your Netlify site, committed to GitHub, or tested against your Netlify dashboard. Netlify form receipt, notification delivery, production URL, and real-device PWA installation must be verified after deployment. No UBI, earnings, rewards, job, or official appointment is promised.
