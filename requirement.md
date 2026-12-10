# Requirements: one app demo

Read this first when starting a new session. It says what the project is for, what must not change, what is already built, and what is left. `README.md` covers running, deploying and presenting the demo.

Last updated: 10 December 2026

## 1. Ground rules

These come from the project owner and override anything else in this file.

1. **Do not commit, merge or push.** The owner checks the work first. Make changes in the local folder only, until they say otherwise.
2. **Use no company terms.** This covers code, comments, screen text, file names, commit messages and this file. It includes brand, product, loyalty scheme and people's names. If you are unsure whether a word counts, ask the owner, and don't write the list of banned words anywhere in this project.
3. **Mock everything.** No real customers, prices, sign-in, payments or calls to outside services.
4. **It must deploy to Vercel.**
5. **Keep it small.** This is a showcase, not a product.

## 2. Purpose

The owner is taking part in a hackathon about joining several shopping services into one phone app. The demo has to show two things side by side:

- **How it behaves:** a phone app that people can click through.
- **The technology behind it:** what runs when they click, and what a real version would use.

The audience is a mix of business sponsors and engineers, probably watching on a shared screen.

### Questions the demo must help answer

| # | Question | Where the demo answers it |
|---|---|---|
| Q1 | Could loyalty and in-store scanning live in one cross-platform app, such as React Native? What can be reused, and what must be rebuilt? | Perks and Scan |
| Q2 | How could customer data from several services build a profile and recommend what to show next? | Home and Plan |
| Q3 | How could key parts of the existing shopping sites appear inside the app, instead of linking out? | Style |

## 3. Names used in the demo

All invented. Use these in place of any real name.

| Name | What it stands for |
|---|---|
| Pellow | The retailer |
| Food | The grocery service |
| Style | The clothing website |
| Perks | The loyalty scheme |
| Scan | Scanning items in store |
| Plan | A themed set of products, such as "A week in the sun" |
| Maya, Owen, Leila | The three customers |

## 4. What each part must do

Everything in this section is built, unless section 9 says otherwise.

### Phone app

| Screen | It must |
|---|---|
| Home | Greet the customer, show their plan, four picked products, their Perks balance and one offer. All of it comes from one request. |
| Plan | List four products from Food and Style together, each with the reason it was picked. Food items go on a shopping list. Style items open the Style screen. |
| Style | Open a separate web page inside the app. With handoff on, the customer is already signed in and their saved size is chosen if the product comes in it. With handoff off, the page asks them to sign in again. Adding to the bag updates the count in the app. |
| Perks | Show the balance and the offers. An activated offer must take effect on Scan, and show on the matching Style product page. |
| Scan | Scan an item by tapping it, show its price and any offer, tick off the shopping list, then finish and add the money back to the balance. |

### Controls

| Control | It must |
|---|---|
| Customer | Switch customer and reset the journey. Maya gets the sun plan, Owen school, and Leila baby. |
| X-ray view | Colour and label each part of the phone by where it comes from. |
| Sign-in handoff | Turn the Style sign-in on or off. |
| Personalisation consent | When off, never call recommendations. Show popular products instead. |
| Recommendation service | When off, act as if it has failed. Show popular products, and never an error. |
| Start again | Reset the journey for the current customer. The switches stay as they are. |

### "Under the hood" panel

- Follow whichever screen the phone is on.
- Move between the five screens with numbered steps, a Next button and the left and right arrow keys.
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
| App screens | React 19 in the browser | React Native |
| App API | Vercel functions in `api/` | One API in front of the existing services |
| Recommendations | A points score in `shared/engine.js` | A recommendation service, used with consent |
| Style website | A separate page in an iframe, using `postMessage` | The existing website in a React Native WebView |
| Sign-in handoff | A random ticket that nothing checks | A one-time code the website swaps for a session |
| Scanning | Tapping a product | The phone camera, or the existing scanner as a native module |

- **Build:** esbuild, through `scripts/build.mjs`, into `dist/`. There is no framework.
- **Packages:** `react`, `react-dom` and `esbuild` only. Ask before adding another.
- **Language:** JavaScript with JSX, not TypeScript.
- **Node:** 20 or newer.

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
| `src/phone.jsx` | The phone app's screens |
| `src/panel.jsx` | The controls, panel, map and request list |
| `src/steps.js` | The panel's wording for each screen |
| `src/store-page.js`, `src/store-page.css` | The Style web page |
| `src/styles.css` | All other styling |
| `scripts/dev-server.mjs` | Runs the site and API locally |
| `scripts/engine.test.mjs` | Tests for the mock API |

## 6. Mock API

Every successful response includes `trace`, a list of the services involved. The map uses it to decide what to light up.

| Endpoint | Send | Get back |
|---|---|---|
| `GET /api/home` | `customerId`, `consent`, `recommendations` | `customer`, `plan`, `products`, `offers`, `why`, `failed` |
| `POST /api/session` | `customerId` | `ticket`, `expiresInSeconds`, `firstName`, `savedSize` |
| `POST /api/offer` | `customerId`, `offerId` | `offerId`, `active` |
| `POST /api/scan` | `customerId`, `barcode`, `activeOffers` | `id`, `name`, `price`, `perk` |
| `POST /api/finish` | `customerId`, `items`, `activeOffers` | `total`, `earned`, `balance` |

- An unknown customer, offer or barcode returns 404 with `error`.
- `why.mode` is `personal`, `no-consent` or `unavailable`.
- The server works out the total itself in `/api/finish`. The app never sends a price.
- The server keeps nothing between requests, so the browser holds the list, bag, trolley and balance.

### Messages between the app and the Style page

| Direction | Message | Meaning |
|---|---|---|
| Page to app | `ready` | The page has loaded |
| App to page | `session` | Sign-in handoff: ticket, first name, saved size and any active offer |
| App to page | `no-session` | Handoff is off, so ask the customer to sign in |
| Page to app | `added-to-bag` | A product and size were added |
| Page to app | `signed-in-again` | The customer signed in by hand |

Both sides must keep checking where a message came from before acting on it.

## 7. Look and wording

These were design choices, so the owner can change them.

- **Colours:** lemon `#ffd43b` and aubergine `#2b1238`, with white and pale lilac. Avoid green, so the demo doesn't look like a real brand.
- **Source colours:** blue for app screens, magenta for recommendations, orange for web pages, purple for other services. The X-ray view and the map must match.
- **Font:** Fira Sans, stored in `public/fonts`, so it needs no outside service.
- **Offers** look like shelf-edge price tickets.
- **Wording:** plain British English, short sentences, sentence case.

## 8. What has been checked

| Check | Result |
|---|---|
| Mock API tests (`npm test`) | All 5 pass |
| Full journey in Chrome, all five screens and all four switches | Works, with no console errors |
| Laptop, tablet and phone sizes | Laid out correctly |
| API unreachable | Falls back to the browser copy |
| `npm install` on the owner's computer | Works with Node 24 and npm 11. npm skips esbuild's install script, which does no harm |
| Vercel deployment | **Not checked** |
| Safari, Firefox and a real phone | **Not checked** |

## 9. Known gaps

- Scanning doesn't use the camera.
- An offer on a Style product shows on its page but never adds to the balance, because Style has no checkout.
- After finishing a shop, Scan stays on the "All done" screen until you choose Start again.
- In X-ray view, the top label partly covers the Perks balance on Home.

### Deliberately left out

Real payments, real sign-in, a combined basket for Food and Style, a database and a React Native build.

## 10. Next steps

1. The owner runs it locally and checks it.
2. Make any changes they ask for.
3. The owner creates an empty GitHub repository. Private is suggested, because the idea comes from work.
4. Once the owner agrees, commit and push, then deploy to Vercel.
5. Check the deployed site on the laptop that will be used to present.

### Ideas, not agreed

Ask the owner before starting any of these.

- Scan a real barcode with the phone camera.
- A React Native version of one screen.
- A findings page that answers Q1 to Q3: is it possible, what blocks it, and how much effort it would take.

## 11. Before saying a change is done

- [ ] `npm test` passes.
- [ ] `npm run build` passes.
- [ ] The full journey still works: Home, Plan, Perks, Style, Scan.
- [ ] Each of the four switches still does what section 4 says.
- [ ] No company terms were added.
- [ ] This file is updated if behaviour changed.
- [ ] Nothing was committed, merged or pushed without the owner's say-so.
