# Requirements: one app demo

Read this first when starting a new session. It says what the project is for, what must not change, what is already built, and what is left. `README.md` covers running, deploying and presenting the demo.

Last updated: 15 December 2026

## 1. Ground rules

These come from the project owner and override anything else in this file.

1. **Ship each finished change.** Since 10 December 2026 the owner wants changes committed, pushed, raised as a pull request and merged without asking each time. Run `npm test` and `npm run build` first, and report what was merged.
2. **Use no company terms.** This covers code, comments, screen text, file names, commit messages and this file. It includes brand, product, loyalty scheme and people's names. If you are unsure whether a word counts, ask the owner, and don't write the list of banned words anywhere in this project.
3. **Mock everything.** No real customers, prices, sign-in, payments or calls to outside services.
4. **It must deploy to Vercel.**
5. **Keep it small.** This is a showcase, not a product.

## 2. Purpose

The owner is taking part in a hackathon about joining several shopping services into one phone app.

**Starting point, set by the owner:** today there are four separate mobile apps: Food, Style, Perks and Scan. Each is hosted and released separately. Only the login is shared: one login works in all four. Food and Style also have websites, but those are out of scope. Only the mobile apps are being merged.

**How the real apps are built, confirmed by the owner on 10 December 2026:** all four are built in house, the company has their source code, and they call several vendors' APIs.

| App | Built with | In the one app |
|---|---|---|
| Food | A Flutter app whose main screen is a web view showing the Food website, written in React | A web view in the shell, showing the same website. The Flutter app is replaced, not embedded. |
| Style | A React Native app whose main screen is a web view showing the Style website, written in React | A package in the shell: its own app, with its web view showing the same website. The owner chose this on 11 December 2026, in place of a web view in the shell |
| Perks | React Native | A package in the shell, with its own screens |
| Scan | React Native | A package in the shell, with its own screens and scanner |

The demo tells this as a story in four acts, with two things side by side:

- **How it behaves:** a phone that people can click through.
- **The thinking behind it:** design, technology, architecture, recommendations, data and maintainability.

The audience is a mix of business sponsors and engineers, probably watching on a shared screen.

### Questions the demo must help answer

| # | Question | Where the demo answers it |
|---|---|---|
| Q1 | Could loyalty and in-store scanning live in one cross-platform app, such as React Native? What can be reused, and what must be rebuilt? | Perks and Scan |
| Q2 | How could customer data from several services build a profile and recommend what to show next? | Home and Plan |
| Q3 | How could the existing apps’ screens be reused inside one app, instead of being rebuilt? | Technology, Food and Style |
| Q4 | What makes one app worth having, and how is it kept healthy over time? | Act 4 |

## 3. Names used in the demo

All invented. Use these in place of any real name.

| Name | What it stands for |
|---|---|
| Pellow | The retailer, and the name of the one app. It doesn't appear in act 1. |
| Food | The grocery app |
| Style | The clothing app |
| Perks | The loyalty app |
| Scan | The app for scanning items in store |
| Shell | The new React Native app that holds the four: Style, Perks and Scan as packages, and Food's website in its web view |
| Plan | A themed set of products, such as "A week in the sun" |
| Maya, Owen, Leila | The three customers |

## 4. What each part must do

Everything in this section is built, unless section 9 says otherwise.

### Presentation and Explore

The demo has two modes.

- **Presentation** is what a laptop opens on. It shows one point at a time, full screen, in 35 beats across the four acts, for an audience of both technical and non-technical people. Each beat has a short title, a few lines, and one picture: a diagram, a set of cards, or the live phone. Hand-drawn circles, underlines, braces, arrows and notes in red marker, and a highlighter on a key word in a title, then draw onto the points that matter, one after another. Beats slide between each other, and an act opens with a large numbered card. In act 3 the phone is live, so the presenter can tap it.
- **Explore** is the full page described in the rest of this section: phone, story panel and controls. The Explore button, the E key or a link to a step (such as `#plan`) opens it, on the step that matches the beat. "Back to the presentation" returns to the same beat. A phone opens on Explore.

| Key | Does |
|---|---|
| Right arrow, Page Down, Space | Next beat. Most clickers send Page Down |
| Left arrow, Page Up | Previous beat |
| Home, End | First or last beat |
| F | Full screen |
| E | Explore |
| R | Draw the beat's marks again |

- The address holds the beat, such as `#present/12`, so a reload or a link returns to it.
- The wording and marks for every beat are in `src/beats.js`. Marks are scripted. There is no live pen.
- The marks are redrawn if the window changes size. On a phone only the circles and underlines show, as there is no room for the notes.
- Marks draw once and do not loop, so they don't pull eyes away from the presenter. R draws them again, in the same order, when the presenter points back at them.
- With reduced motion, beats change without sliding and the marks appear at once.

### The story

14 steps in four acts. The panel shows the act and its steps, a progress bar and a Next button. The left and right arrow keys move through all 14.

| Act | Steps | Phone | Panel |
|---|---|---|---|
| 1 Today | Four apps | A home screen with four app icons. Each app asks for the same login again, and shows one problem. | Four separate stacks joined only by the login, each labelled with what it is built with. Four problems, which light up as they are found: signing in again, picks from one shop, perks out of sight, past orders that never reach the store. What the business runs into. |
| 2 Bring them together | Design, Technology, Architecture | The four icons merge, then the home screen builds from coloured blocks. Then the four parts drop onto the shell, and in Architecture the app API appears above them. | Today's apps mapped to the parts of the one app, and design principles. A diagram in five stages, which plays in turn and can be replayed stage by stage: today's four apps, each with its own store builds and app ID; what is kept (the Food website, and the Style, Perks and Scan apps) and what is removed (Food's Flutter app, and each React Native app's own login and start screen); the new React Native shell, with tabs for Style, Perks and Scan, a web view opened from Home for Food, and what they all share; Style, Perks and Scan moving in as packages, Style with its own web view loading the Style website, while Food's website loads into the shell's web view; and one .aab and one .ipa under one app ID, with the other three retiring. The presentation gives each of the last four stages its own beat. Three ways to build it, with “One shell, four apps inside” recommended. What each app is built with today and what it becomes. What makes it work. How one login works. An architecture diagram that animates from today to one app. |
| 3 One app | Home, Plan, Food, Style, Perks, Scan | The one app, as described below | As described below |
| 4 Make it better | Recommendations, Data, Maintainability, Roadmap | The one app's Home | A ladder from popular picks to picks in the moment, with guardrails. An animated event flow, example measures that count up, and the events this demo produced. A platform team and four service teams, and how business, development and QA each work, with the rhythm they share. Five phases, and five risks with a plan for each. |

The wording for every step is in `src/steps.js`. The example measures in Data are made up, and each tile is marked “Example”. Events in Data use a coded customer ID, never a name.

### Phone app, in act 3

| Screen | It must |
|---|---|
| Home | Greet the customer, show their plan, four picked products, their Perks balance and one offer. All of it comes from one request. |
| Plan | List four products from Food and Style together, each with the reason it was picked. Food items open the Food screen. Style items open the Style screen. |
| Food | Show the Food website's product page in the shell's web view, with its address. With shared sign-in on, the website gets the session through the shell and the customer is already signed in. With it off, the website asks them to sign in again. Adding to the list sends the shell a message, and the item goes on the one list that Scan takes into the store. |
| Style | Show the Style app as a package inside the one app, with its web view showing the Style website's product page. With shared sign-in on, the package gets a token through the shell, the customer is already signed in, and their saved size is chosen if the product comes in it. With it off, the package asks them to sign in again. Adding to the bag updates the count in the app. |
| Perks | Show the balance and the offers. An activated offer must take effect on Scan, and show on the matching Style product page. |
| Scan | Scan an item by tapping it, show its price and any offer, tick off the shopping list, then finish and add the money back to the balance. Scanning the same item again shows one line with its count and line total, and its perk once, as the server pays it. |

### Controls

| Control | It must |
|---|---|
| Customer | Switch customer and reset the journey. Maya gets the sun plan, Owen school, and Leila baby. |
| Switches | Show each switch only on the steps where flipping it changes what is seen, under "Try changing, on this screen". A switch that was changed stays in view while the one app is shown, so its effect is never hidden. In acts 1 and 2 none show. |
| X-ray view | Colour and label each part of the phone by the app it comes from, and say how it gets there: new in the shell, a website in a web view, or a React Native package. Shown in act 3 and on Maintainability. |
| Shared sign-in | Turn the Food and Style websites' use of the shell's login on or off. Shown on Food and Style. |
| Personalisation consent | When off, never call recommendations. Show popular products instead. Shown on Home, Plan, Recommendations and Data. |
| Recommendation service | When off, act as if it has failed. Show popular products, and never an error. Shown on Home, Plan and Recommendations. |
| Start again | Reset the journey and the four apps in act 1, for the current customer. The switches stay as they are. |
| Theme | Light, Dark or Auto, which follows the computer. It sits at the top of the controls, and the choice is kept between visits. The new theme grows as a circle from the button pressed, except with reduced motion. The phone's screens look the same in both themes. |

### "Under the hood" panel, in act 3

- Follow whichever screen the phone is on.
- Say what the screen shows, what the demo uses, and what a real app would use.
- Show a map of the services, which lights up as each request or message happens.
- List every request and message, newest first. Each one opens to show its data.
- On Home and Plan, show the points that decided the customer's plan.
- For each screen, show a table of what each service does on its own today and what it does in one app, then a list headed "What a real version needs to achieve this". The wording is in `src/steps.js`, under `merge` and `needs`.

### Everywhere

- Work at laptop, tablet and phone sizes. On a phone, the panel opens from "Under the hood".
- Work by keyboard, show visible focus, and respect reduced motion.
- Keep working if the API can't be reached, by running the same mock code in the browser.

## 5. How it is built

| Layer | In this demo | In a real app |
|---|---|---|
| App screens | React 19 in the browser | A React Native shell. Style, Perks and Scan move in as packages, and the Food website opens in the shell's web view |
| App API | Vercel functions in `api/` | One API in front of the existing services |
| Recommendations | A points score in `shared/engine.js` | A recommendation service, used with consent |
| Food website | A React component inside the phone that sends the shell messages | Food's own website, in the shell's web view, talking to the shell through `@shop/shell-sdk` |
| Style package | A React component inside the phone | Style's React Native app as a package, showing the Style website in its own web view |
| Shared sign-in | A random token that nothing checks | The shell's login, swapped by the app API for a token only one service accepts |
| Scanning | Tapping a product | The Scan app's own scanner, moved into the shell |

- **Build:** Vite, into `dist/`, with `@vitejs/plugin-react` for hot reload. There is no app framework. The owner asked for Vite on 10 December 2026.
- **Packages:** `react` and `react-dom`, plus `vite` and `@vitejs/plugin-react` for development. Ask before adding another.
- **Language:** JavaScript with JSX, not TypeScript.
- **Node:** 20.19 or newer, which Vite needs.
- **Local running:** `npm run dev` gives hot reload. Changes to `src/steps.js` reload the page, which returns to the same step because the address holds it, such as `#plan`.

### Where things are

| File | What it holds |
|---|---|
| `shared/data.js` | All mock data: products, plans, offers, customers and reasons |
| `shared/engine.js` | The mock API's logic, used by both the server and the browser |
| `shared/respond.js` | Turns an engine function into a Vercel function |
| `shared/art.js` | Illustrations, as SVG text |
| `api/*.js` | One small Vercel function per endpoint |
| `src/use-demo.js` | All state and actions |
| `src/api.js` | Sends requests, with the offline fallback |
| `src/phone.jsx` | The one app's screens, including the Food website and the Style package |
| `src/story-phone.jsx` | The phone in acts 1 and 2: the four apps, then the merge |
| `src/panel.jsx` | The controls, story navigation, map and request list |
| `src/story-panel.jsx` | The panel in acts 1, 2 and 4: maps, diagrams, cards and animations |
| `src/steps.js` | All the wording, for every step |
| `src/present.jsx` | The presentation: the beats, keys, and the diagrams and cards each beat shows |
| `src/beats.js` | The wording and marks for every beat |
| `src/marks.jsx` | Draws the hand-drawn circles, underlines, arrows and notes onto anything with a matching `data-mark` |
| `src/present.css` | The presentation's styling, slides between beats and marker animation |
| `src/theme.js` | The light and dark themes, and the saved choice. `index.html` applies it before the first paint |
| `src/styles.css` | All styling and animation |
| `index.html` | The page that loads `src/main.jsx` |
| `vite.config.js` | Build settings, and `mockApi()`, which runs `api/*.js` during `npm run dev` and `npm run preview` |
| `scripts/engine.test.mjs` | Tests for the mock API |
| `prompts/react-native-shell.md` | A prompt for building the React Native shell elsewhere. Not used by this demo |

## 6. Mock API

Every successful response includes `trace`, a list of the services involved. The map uses it to decide what to light up.

| Endpoint | Send | Get back |
|---|---|---|
| `GET /api/home` | `customerId`, `consent`, `recommendations` | `customer`, `plan`, `products`, `offers`, `why`, `failed` |
| `POST /api/token` | `customerId`, `service` | `token`, `service`, `expiresInSeconds`, `firstName`, `savedSize` |
| `POST /api/offer` | `customerId`, `offerId` | `offerId`, `active` |
| `POST /api/scan` | `customerId`, `barcode`, `activeOffers` | `id`, `name`, `price`, `perk` |
| `POST /api/finish` | `customerId`, `items`, `activeOffers` | `total`, `earned`, `balance` |

- An unknown customer, offer, service or barcode returns 404 with `error`.
- `why.mode` is `personal`, `no-consent` or `unavailable`.
- The server works out the total itself in `/api/finish`. The app never sends a price.
- The server keeps nothing between requests, so the browser holds the list, bag, trolley and balance.

### Events from the websites to the shell

These show in the request list as "Event". In the demo they are only logged. In a real app the Food website would send them through `@shop/shell-sdk` over postMessage, and the Style package would pass its website's on.

| Event | From | Meaning |
|---|---|---|
| `session-needed` | Food website | The website asks the shell for the customer's session |
| `added-to-list` | Food website | A product went on the one shared list |
| `token-needed` | Style package | The package asks the shell for a Style token |
| `added-to-bag` | Style package | A product and size were added |
| `signed-in-again` | Either | Shared sign-in is off, and the customer signed in by hand |

## 7. Look and wording

These were design choices, so the owner can change them.

- **Colours:** lemon `#ffd43b` and aubergine `#2b1238`, with white and pale lilac. Avoid green, so the demo doesn't look like a real brand.
- **App colours:** Food orange `#ff5a1f` with aubergine text, Style pink `#d1106c`, Perks violet `#7b3fe4` and Scan blue `#0a74c4`, all with white text. Recommendations are gold `#ffb800` with aubergine text, and the shell is aubergine with lemon. Act 1, the diagrams, the X-ray view and the map all use them. Text on each colour was checked for contrast.
- **The one app** uses lemon and aubergine. The background behind the phone is four colours in act 1, glows lemon in act 2, and is lemon from act 3.
- **Themes:** everything around the phone uses the theme colours at the top of `src/styles.css`. In light, the controls are a pale lilac panel and the story panel is white. In dark, both are deep aubergine, the background behind the phone is dark with a lemon glow, and the main buttons turn lemon. The phone's screens keep their light colours in both, as a real app would look the same whatever the presenter's laptop uses.
- **Animation:** steps reveal in sequence, the apps open and merge, diagrams draw themselves and measures count up. All of it is switched off for reduced motion.
- **Font:** Fira Sans, stored in `public/fonts`, so it needs no outside service. The marker notes use Caveat Bold, stored there too, under the SIL Open Font Licence in `OFL-caveat.txt`.
- **Marker:** red, `#dd2d17` in light and `#ff6b4f` in dark, so it reads as a pen on top of the slide and not as part of it.
- **Offers** look like shelf-edge price tickets.
- **Wording:** plain British English, short sentences, sentence case.

## 8. What has been checked

| Check | Result |
|---|---|
| Mock API tests (`npm test`) | All 6 pass |
| All 14 steps in headless Chromium, the four apps in act 1, the Food website and Style package with shared sign-in on and off, and X-ray view | Works, with no console errors |
| Laptop, tablet and phone sizes | Laid out correctly. On a phone the diagrams scroll sideways. |
| API unreachable | Falls back to the browser copy |
| `npm install` on the owner's computer | Works with Node 24 and npm 11. npm skips esbuild's install script, which does no harm |
| Vite: `npm run dev`, hot reload and `npm run preview` | Works. Style and screen edits keep the demo's place, wording edits return to the same step, and the mock API answers in both modes |
| Vercel deployment | Deployed from `main` with the Vercel CLI on 11 December 2026, to https://one-app-demo.vercel.app. The page, fonts and the functions in `api/` answer, and the presentation and the Style screen work there with no console errors |
| Light and dark themes, at laptop and phone sizes, in headless Chromium | Works, with no console errors. The Technology diagram animates in both |
| All 35 beats of the presentation, at 1440×900 and 1280×720, in light and dark, in headless Chromium | Works, with no console errors. Every mark draws and no note covers content. Keys, Explore and back, tapping the live phone, and links to a beat all work |
| Text contrast on all 14 steps and 35 beats, in light and dark, and on the callouts in act 1 | All text meets WCAG AA (4.5 to 1, or 3 to 1 for large text), except the disabled arrow at the start and end of the presentation |
| The presentation at phone size | Fits with no sideways scrolling. Notes are hidden |
| Safari, Firefox and a real phone | **Not checked** |

## 9. Known gaps

- Scanning doesn't use the camera.
- An offer on a Style product shows on its page but never adds to the balance, because Style has no checkout.
- After finishing a shop, Scan stays on the "All done" screen until you choose Start again.
- In X-ray view, the top label partly covers the Perks balance on Home.
- Not known yet: which React Native version Style, Perks and Scan each use, and what Food's Flutter app does besides showing its website. Both decide how much work the merge is.
- In act 4 the phone shows Home only.
- The measures in Data are example targets, not real figures.
- In the presentation, each of the four Technology build beats plays its stage once. Replaying a stage is only in Explore.

### Assumptions the story relies on

The story relies on these. The owner confirmed them on 10 December 2026.

- Each app asks for the shared login on its own, so a customer signs in up to four times.
- Perks is fully separate: no other app shows its offers.
- Food is for online orders and has no shopping list. Its past orders show what a customer buys often, but Scan can't see them. Scan has its own list, which starts empty. The owner corrected this on 10 December 2026.
- Each app suggests only its own products today.
- The apps are built as section 2 says, and the company has all their source code.

### Deliberately left out

Real payments, real sign-in, a combined basket for Food and Style, a database, a React Native build and the Food and Style websites.

## 10. Next steps

1. Done: the owner ran it locally and asked for one change.
2. Done: the panel now shows each service today and in one app, and what a real version needs.
2a. Done, not yet reviewed: the demo was rebuilt as a four-act story. It starts from four separate mobile apps that share only a login, and Style is now a module instead of a website.
2b. Done, not yet reviewed: Technology now uses the real apps' stacks. Perks and Scan are no longer shown as rebuilt or wrapped: they move in as packages, and Food and Style open in web views. The Style, Perks, Scan and Roadmap steps, the X-ray labels and the README were changed to match.
2c. Done, not yet reviewed: light and dark themes, the Technology diagram of four store files becoming one, what each app is built with in act 1, and X-ray labels that say how each part arrives.
2d. Done, not yet reviewed: the presentation. A laptop now opens on focused beats with hand-drawn marks and slides between them, and the full page became Explore.
2e. Done, not yet reviewed, after the owner's review on 10 December 2026: Food is shown as online orders with past orders, not a shopping list. The stacks beat notes all four apps, the design phone shows real tabs, "moments" is highlighted, all four teams are underlined, a new beat and Explore section show how business, development and QA work, and the theme change is animated.
2f. Done, not yet reviewed, after the owner asked on 11 December 2026 for the packaging to be clear: the Technology diagram now shows, stage by stage, what is kept and removed from each app, how the shell is built, how each part plugs in, and the one app in the stores. On the same day the owner chose to keep Style's React Native app as a package, like Perks and Scan, so only Food's Flutter app is removed. Technology, the Style step and beat, X-ray labels, the roadmap and the hackathon plan were changed to match.
2g. Done, not yet reviewed, after the owner asked on 11 December 2026 for the live demo to match the new approach: act 3 now shows both ways of plugging in. Food products open Food's website in the shell's web view (a new Food screen, Explore step and beat), signed in by the shell, and adding to the list there sends the shell a message. The Explore map now shows the packages and the web view apart. Everywhere else, "module" was changed to say what each app becomes: the Food website or a package (the options, sign-in, data, teams, roles and risks), and the data step's events now name the app each one came from.
2h. Done, not yet reviewed, after the owner asked on 11 December 2026: the switches in Explore show only on the steps where they change something, and none show in acts 1 and 2. A changed switch stays in view in the one app.
2i. Done, not yet reviewed, after the owner asked on 11 December 2026: scanning the same item again adds to its line in the trolley, with a count, instead of adding a new line.
2j. Done, not yet reviewed, after the owner asked on 11 December 2026 for everything to be checked: the act 1 callouts had purple text on a dark background, and are now white. Faded boxes in the Explore map, and a few slightly faded labels, are now readable. Wording that was left from before the package approach was corrected: .aab instead of APK, tabs for Style, Perks and Scan only, Food's website opening from Home, and no fixed "she" or "her" for a customer who can be changed. Opening a second app in act 1 now counts as finding the sign-in problem, as its hint says.
2k. Done, not yet reviewed, after the owner asked on 15 December 2026: a prompt for building the React Native shell on another laptop, in `prompts/react-native-shell.md`. It follows the owner's request for four tabs, two web views (Food and Style) and two native (Perks and Scan), so Food is a tab there, while this demo opens it from Home. Brand values are blank in the prompt, and must be filled in only on the other laptop, never in this repository.
3. Done: the repository is at https://github.com/budhap-dev/one-app-demo. It is **public**, because that lets the owner protect `main` without a paid plan. Anyone can read it, so ground rule 2 matters even more.
4. Done: pull request 1 was merged into `main` on 10 December 2026.
5. Done: the owner asked for it, and `main` was deployed to https://one-app-demo.vercel.app on 11 December 2026. On the same day the Vercel project was connected to the GitHub repository, so every merge to `main` now deploys to production, and every pull request gets its own preview link.
6. Check the deployed site on the laptop that will be used to present.

### How changes reach `main`

- `main` is protected. Every change goes through a pull request, including the owner's.
- No approval is needed, because GitHub doesn't let the owner approve their own pull request.
- Comment threads must be resolved before merging. Force-pushing to `main` and deleting it are blocked.
- A branch is deleted automatically once its pull request is merged.
- Claude merges its own pull requests, as ground rule 1 says.

### Ideas, not agreed

Ask the owner before starting any of these.

- Scan a real barcode with the phone camera.
- A React Native version of one screen.
- A findings page that answers Q1 to Q3: is it possible, what blocks it, and how much effort it would take.

## 11. Before saying a change is done

- [ ] `npm test` passes.
- [ ] `npm run build` passes.
- [ ] The full journey still works: Home, Plan, Food, Style, Perks, Scan.
- [ ] Each of the four switches still does what section 4 says.
- [ ] No company terms were added.
- [ ] This file is updated if behaviour changed.
- [ ] The change is merged through a pull request, and local `main` is up to date.
