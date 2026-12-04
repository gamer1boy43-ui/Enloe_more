# enloemore

A phone-first installable web app (PWA) for Enloe. It does not use the Apple App Store or Google Play.

## What's included
- Home, Lunch, Social, and Profile navigation
- Responsive phone-first layout
- PWA manifest, app icon, and offline cache
- Install prompt where supported
- Lunch screen clearly marked as awaiting official MealViewer integration
- Social preview only; shared student posting is not enabled

## Preview on your computer
You need Node.js installed. From this folder, run:

```bash
npx serve .
```

Then open the local address shown in your terminal. For PWA installation testing, use HTTPS hosting or localhost.

## Put it online for free with GitHub Pages
1. Sign in to GitHub and create a new **public** repository named `enloemore`.
2. Upload every file in this folder to the repository's root (not inside another nested folder).
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then Save.
6. Wait a few minutes. GitHub will show the website address, usually `https://YOUR-USERNAME.github.io/enloemore/`.
7. Open that address on your phone.

## Install on a phone
- Android: open the HTTPS link in Chrome, tap the browser's Install app prompt or menu → Install app / Add to Home screen.
- iPhone: open the HTTPS link in Safari → Share → Add to Home Screen.

A website cannot silently install itself. Each student must approve adding it to their home screen.

## Important before sharing with students
- This is a working front-end starter, not a fully connected school platform.
- Lunch data still needs a verified official Enloe MealViewer feed/key.
- Social posts, accounts, moderation, and reporting require a secure backend and school-appropriate privacy/safety planning. Do not collect sensitive student information in this static demo.
- This is an independent student project, not an official WCPSS app. Avoid using school logos or implying school endorsement without permission.
- GitHub Pages hosting is free for public repositories. A custom domain is optional and may cost money.
