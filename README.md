# Silk Road Kitchen

An Expo React Native restaurant booking app for Android and iPhone. Browse illustrated dishes, reserve a table, optionally pre-order, and review or cancel local bookings.

## Install

Install Node.js 24 LTS and Git. In the project directory run

```sh
npm ci
npm run typecheck
npm test
```

## Start with Expo Go

```sh
npx expo start
```

Install Expo Go on your phone. Connect the phone and computer to the same Wi-Fi network. Scan the QR code in Expo Go on Android or with the Camera app on iPhone. Use an Expo Go version compatible with the project's Expo SDK. If the LAN connection fails, try `npx expo start --tunnel` and follow the CLI prompts. Press `w` for the web version.

## Try the assignment scenario

1. Open Home and tap **Book a table**.
2. Select the next Friday, 19:00 and 4 guests. Enter a sample name and phone number.
3. Tap **Check availability**. The pre-order screen shows the available table.
4. Tap **Add another dish**, open Plov and tap **Add to pre-order**. Repeat for Achichuk Salad, then use **+** to make the salad quantity 2.
5. Check the total. Plov is 45 000 UZS and two salads are 40 000 UZS, for **85 000 UZS**.
6. Tap **Confirm booking**. The confirmation shows the booking number, table and kitchen receipt. Open **My bookings** to view details.

Choose the next Friday far enough in the future for the two-hour pre-order requirement. For the unavailable case, choose that Friday at **21:00** for 4 guests. Sample reservations occupy every table at that time. Check availability and select the suggested alternative. Cancelling a real booking from its details releases its table.

## How it works

- `src/app/` contains Expo Router screens and tabs. `src/ui.tsx` contains shared controls.
- `src/domain/menu.ts` contains menu data and UZS formatting. `src/domain/booking.ts` contains the booking models, table availability, pricing, cooking time and kitchen simulation.
- A customer can have many bookings. Each booking reserves one table and owns zero or one pre-order. A pre-order contains order items referencing menu items.
- Reservations last 90 minutes. Adjacent intervals are allowed. Cancelled bookings do not occupy tables. The service rechecks availability at confirmation.
- Pre-orders require at least two hours of notice. A table-only booking can be made closer to the visit. The kitchen simulation receives item quantities and cooking start time and returns a local receipt.
- Dates use the device's local time. AsyncStorage saves bookings on that device. There is no server, real kitchen notification, shared inventory or payment. Sample bookings for the next Friday at 21:00 are generated on startup and do not appear in My bookings.
- `docs/wireframes/` and `docs/uml/` contain rendered pages from the supplied design PDF. `docs/design.pdf` preserves the original. Artwork in `assets/` is original stylized illustration. The supplied archive contained no dish photos.
- `specs/` contains the mission, stack, roadmap and phase plans, requirements and validation criteria. `tests/` covers availability, overlap, pricing, confirmation and notice rules.

## Validation

Run `npm run typecheck` and `npm test`. To build bundles without deploying, run `npx expo export --platform android` or `npx expo export --platform ios`. The tests use Node.js 24's TypeScript support.

TypeScript, six automated tests and Android, iOS and web bundle exports passed in the development environment. The booking flow, unavailable slot, history and cancellation were also checked in a browser. A physical device was not tested. Use the steps above on a phone to verify Expo Go and capture the screenshot required for submission.

## Upload to GitHub

Create an empty repository on GitHub. The workspace project has a local Git repository. The downloadable ZIP contains source files without Git history. If you extracted the ZIP, run the following first.

```sh
git init -b main
git add .
git commit -m "Add Silk Road Kitchen"
```

From the project directory, replace the URL below with your repository URL.

```sh
git status
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

If `origin` already exists, inspect it with `git remote -v` and use the intended repository. Submit the repository link and an app screenshot to eClass as described in the lab.

## GitHub Pages

The public web build uses static Expo Router pages. To rebuild for this repository in PowerShell, set the environment variable before exporting.

```powershell
$env:GITHUB_PAGES = "1"
npx expo export --platform web
Remove-Item Env:GITHUB_PAGES
```

Publish the contents of `dist/` to the `gh-pages` branch with a `.nojekyll` file at its root. GitHub Pages serves that branch from the repository root. Bookings remain local to each browser.
