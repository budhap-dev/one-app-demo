# Build prompt: one app shell in React Native

**How to use this file**

1. Copy it into an empty folder on the laptop you will build on.
2. Put your brand files in a folder called `brand-input/` next to it: logo, the four product icons (SVG if you have them), font files (`.ttf` or `.otf`), and any colour or design guide.
3. Fill in the table in section 1. Leave a row blank if you don't know it. The build still works, using the placeholder.
4. Open your coding assistant in that folder and say: "Read `react-native-shell.md` and build it, one stage at a time."

Everything below is written to the coding assistant.

---

## 1. Values to use

| Value | Yours | Placeholder if blank |
|---|---|---|
| App name | | Pellow |
| Tab 1, web: groceries | | Food |
| Tab 2, web: clothing | | Style |
| Tab 3, native: loyalty | | Perks |
| Tab 4, native: in-store scanning | | Scan |
| Web address for tab 1 | | The bundled page described in section 6 |
| Web address for tab 2 | | The bundled page described in section 6 |
| Main brand colour, and text on it | | `#2b1238`, `#ffffff` |
| Highlight colour, and text on it | | `#ffd43b`, `#2b1238` |
| Tab 1 colour, and text on it | | `#ff5a1f`, `#2b1238` |
| Tab 2 colour, and text on it | | `#d1106c`, `#ffffff` |
| Tab 3 colour, and text on it | | `#7b3fe4`, `#ffffff` |
| Tab 4 colour, and text on it | | `#0a74c4`, `#ffffff` |
| Heading font and body font | | The system font |
| Internal design system package, if there is one | | None |
| Is Expo allowed? | | Yes |
| Demo device | | Android emulator, or iOS simulator on a Mac |

For anything left blank:

- Look in `brand-input/` first.
- If it isn't there, use the placeholder and add a line to "Still to supply" in the README.
- Don't guess a brand colour from memory, and don't draw or download a company logo.

## 2. What we are building

A hackathon demo of one shopping app that brings four existing apps together. Customers have four separate apps today, which share only a login. The shell gives them one front door, one menu and one set of recommendations.

- **Two tabs are websites in web views:** Food and Style.
- **Two tabs are native React Native screens:** Perks and Scan. They are placeholders for the real apps, which would later move in as packages.
- **For you** is the opening screen. It shows mocked recommendations from across all four.
- **A hamburger menu** gathers the jobs the four apps have in common.
- **What's next** shows ideas for improvement, for us to present.

The audience is business sponsors and engineers, watching on a shared screen. It must look finished, feel quick, and never show a raw error.

Everything is mocked: no real customers, sign-in, payments, tracking or calls to internal services. The only network traffic allowed is the two web addresses, if they are filled in.

## 3. How to work

Work through these stages in order. The app must run at the end of every stage, so there is always something to demo.

| Stage | Result |
|---|---|
| 0 | Check the Node version, the package registry, and which emulators or devices are available. Report what you found in a few lines, then continue. |
| 1 | The app starts, with four tabs, the For you screen, the menu, and placeholder content everywhere |
| 2 | Theme, fonts and icons are in place |
| 3 | Mock data, the three customers and recommendations |
| 4 | Web views for Food and Style |
| 5 | Native Perks and Scan |
| 6 | What's next |
| 7 | Animation |
| 8 | Accessibility and layout pass, README and final check |

- After each stage, run the type check, lint and tests, and fix what fails. Then commit locally. Don't push or publish anything.
- Write each feature's tests in the same stage as the feature.
- If time runs short, finish and polish the demo journey in section 12 before anything else.
- Ask me only if you are blocked. Otherwise choose the simplest option and note it in the README.
- This is a work laptop. Use the package registry and proxy already set up. Never turn off certificate checks or change security settings to get an install working. If a package is blocked, tell me and suggest an alternative.

## 4. Technology

- Expo with TypeScript in strict mode, on the latest stable SDK. Install native packages with `npx expo install`, so the versions match the SDK. If Expo isn't allowed, use the React Native CLI and keep the same structure.
- React Navigation: drawer, then tabs, then a native stack for detail screens.
- `react-native-webview`, `react-native-reanimated`, `react-native-gesture-handler`, `react-native-svg`, `react-native-safe-area-context`, `expo-font` and `expo-haptics`.
- Jest with `jest-expo` and React Native Testing Library. Read the docs for the version you installed, because recent versions changed `render` and `fireEvent` to be async.
- State: React context with a reducer. Add no state library, UI kit or animation library beyond these.

**Jest setup that is known to work.** This was checked on 15 December 2026 with Expo SDK 58, React Native 0.88, Reanimated 4.7, React Navigation 7 and React Native Testing Library 14. On other versions, follow their docs if it fails.

- Dev packages: `jest-expo`, `jest`, `@types/jest`, `@testing-library/react-native` and `test-renderer`.
- In `package.json`:

  ```json
  "jest": {
    "preset": "jest-expo",
    "resolver": "react-native-reanimated/jest/resolver.js",
    "setupFilesAfterEnv": ["<rootDir>/jest.setup.js"]
  }
  ```

- In `jest.setup.js`:

  ```js
  require('react-native-gesture-handler/jestSetup');
  jest.mock('react-native-worklets', () => require('react-native-worklets/lib/module/mock'));
  require('react-native-reanimated').setUpTests();
  ```

- In `tsconfig.json`, add `"types": ["jest"]` to `compilerOptions`.
- Animated properties don't update under Jest, so the open drawer still reads as hidden. Test that the menu opened through the menu button's `expanded` state, from `useDrawerStatus()`. Test the menu's contents by rendering that component on its own.

Suggested structure:

```
src/
  shell/        navigation, header, tab bar, side rail, menu
  miniapps/     food/ style/ perks/ scan/  and registry.ts
  foryou/       opening screen and recommendation cards
  next/         the What's next screens
  services/     recommendations.ts, perks.ts, scan.ts (mocked, async)
  mocks/        customers, products, offers, web pages
  state/        context and reducer
  theme/        tokens.ts, fonts, spacing, motion.ts
  ui/           Button, Card, Text, AppIcon, PlaceholderScreen, Skeleton
```

**The registry is the main design idea, so keep it clean.** Each mini app exports one manifest, and the shell builds the tabs, the menu and the colours from the list. Adding a fifth app should mean adding one folder and one line.

```ts
type MiniApp = {
  id: 'food' | 'style' | 'perks' | 'scan';
  title: string;
  kind: 'web' | 'native';
  icon: IconName;
  colour: { main: string; on: string };
  Screen: React.ComponentType;
  menuItems: MenuItem[];
};
```

Screens call the functions in `services/`, never the mock files. Swapping a mock for a real API should then change one file.

## 5. Shell, navigation and menu

**Header:** menu button, the logo (which opens For you), the customer's initials, and a shopping list button with a count.

**Tabs:** exactly four, in this order: Food, Style, Perks, Scan. Each has its product icon and a visible label. For you is not a fifth tab. It opens at launch, from the logo, and from the top of the menu. While it is open the tab bar stays visible with no tab selected.

**Switching tabs must keep each one's place.** A web view must not reload, and a half-scanned trolley must still be there.

**Hamburger menu:** a drawer from the left, with an icon placeholder, a label and a small caption saying which app each item comes from. Build it from the manifests.

| Group | Item | From | In this demo |
|---|---|---|---|
| Top | For you | Shell | Works |
| Shopping | Shopping list | Food, Scan | Works: view, add, tick off and remove |
| | Orders | Food, Style | Placeholder |
| | Saved items | Style | Placeholder |
| Rewards | Member card | Perks | Works: name, balance and a made-up barcode, shown large |
| | My offers | Perks | Opens the Perks tab |
| | Receipts | Scan | Placeholder |
| In store | Find a store | Shell | Placeholder |
| Account | Notifications | All | Placeholder |
| | Privacy and personalisation | Shell | Works: one switch that turns personal recommendations on or off |
| | Help | All | Placeholder |
| More | What's next | Shell | Works, see section 9 |
| Demo controls | Customer, web view failure, recommendation failure, start again | Shell | Works. Keep this group visually separate and label it as for the presenter |

A placeholder screen must look deliberate. Use one shared `PlaceholderScreen` with an icon, a title, one sentence on what it will do, which app supplies it, and two or three sample rows marked "Sample".

**Icons:** put every icon behind `<AppIcon name="…" />` with a single map file. Use the files in `brand-input/` where they exist. Otherwise use one outline icon set for menu items, and a simple rounded tile with a symbol for each product. The README must say which file to change to replace an icon.

**Layout**

| Window width | Navigation | Content |
|---|---|---|
| Under 600 | Tabs at the bottom | One column |
| 600 and over | Tabs become a rail on the left | Two or three columns, with a maximum content width |

The menu is a drawer at every size, at most 360 wide. Use the window size, not the device type, so rotation, split screen and foldables work. Respect safe areas.

## 6. Food and Style: web views

Write one `WebMiniApp` component and use it for both tabs.

- The address comes from a config file, or `EXPO_PUBLIC_FOOD_URL` and `EXPO_PUBLIC_STYLE_URL`. If it is empty, load a small bundled HTML page, so the demo works with no network.
- Each bundled page looks like a simple responsive shop: a heading, four products from the mock data, and an "Add to list" button on each. Style its colours and fonts from the theme.
- Show a skeleton while loading, then fade the page in. Show thin progress for later page loads.
- If loading fails, show a friendly native screen with **Try again**, and no browser error page.
- Android's back button goes back in the web page first, then leaves the tab. Support pull to refresh.
- Keep a list of allowed hosts. Open any other link in the phone's browser.
- **Messages from page to shell:** the page sends JSON through `window.ReactNativeWebView.postMessage`. Support `{ type: 'added-to-list', productId }` and `{ type: 'session-needed' }`. Check the sender's address, parse safely, and ignore anything unknown.
- **Messages from shell to page:** answer `session-needed` with the first name and the text `demo-session`. Never put a real token in a web view.
- A real website won't send these messages yet. The shell must work without them.

## 7. Perks and Scan: native placeholders

**Perks**

- The balance, which counts up when it changes.
- The customer's offers as tickets, each with **Activate**. An activated offer shows a tick and the word "Active".
- A short "How it works" section, and a link to the member card.

**Scan**

- A drawn viewfinder with a moving scan line. Don't use the camera.
- A **Scan an item** button that scans the next product, and a list to pick one from, so it works without the animation.
- Each scan adds a line with its name, price and any active offer. Scanning it again raises the count.
- If the item is on the shopping list, tick it off.
- **Finish** shows the total and the money earned, and adds that to the Perks balance. An offer counts once per shop. Then **New shop** clears the trolley.

This link between the two is the best moment in the demo: activate an offer in Perks, and it applies in Scan.

## 8. Recommendations and mock data

Use this data as it is. All of it is invented.

```ts
// src/mocks/products.ts: prices in pounds
export const products = {
  suncream:  { id: 'suncream',  app: 'food',  name: 'Sun cream SPF 50',      detail: '200 ml',    price: 6.5 },
  lollies:   { id: 'lollies',   app: 'food',  name: 'Mango ice lollies',     detail: '6 pack',    price: 2.4 },
  towel:     { id: 'towel',     app: 'style', name: 'Striped beach towel',   detail: 'Cotton',    price: 12 },
  swim:      { id: 'swim',      app: 'style', name: 'Kids’ swim shorts',     detail: 'Quick dry', price: 9 },
  crackers:  { id: 'crackers',  app: 'food',  name: 'Mini cheese crackers',  detail: '6 pack',    price: 1.8 },
  juice:     { id: 'juice',     app: 'food',  name: 'Apple juice cartons',   detail: '3 pack',    price: 1.35 },
  polo:      { id: 'polo',      app: 'style', name: 'School polo shirts',    detail: '2 pack',    price: 8 },
  trousers:  { id: 'trousers',  app: 'style', name: 'School trousers',       detail: 'Regular',   price: 11 },
  nappies:   { id: 'nappies',   app: 'food',  name: 'Newborn nappies',       detail: '48 pack',   price: 5.75 },
  wipes:     { id: 'wipes',     app: 'food',  name: 'Water baby wipes',      detail: '60 pack',   price: 1.1 },
  sleepsuit: { id: 'sleepsuit', app: 'style', name: 'Cotton sleepsuits',     detail: '3 pack',    price: 13 },
  muslin:    { id: 'muslin',    app: 'style', name: 'Muslin squares',        detail: '4 pack',    price: 8 },
  milk:      { id: 'milk',      app: 'food',  name: 'Semi-skimmed milk',     detail: '2 litres',  price: 1.45 },
  bananas:   { id: 'bananas',   app: 'food',  name: 'Bananas',               detail: '5 pack',    price: 0.95 },
};

// src/mocks/offers.ts: `back` is the money added to the Perks balance
export const offers = {
  'o-suncream': { id: 'o-suncream', product: 'suncream',  back: 2,   title: 'back on sun cream' },
  'o-towel':    { id: 'o-towel',    product: 'towel',     back: 3,   title: 'back on a beach towel' },
  'o-crackers': { id: 'o-crackers', product: 'crackers',  back: 0.6, title: 'back on cheese crackers' },
  'o-polo':     { id: 'o-polo',     product: 'polo',      back: 2,   title: 'back on polo shirts' },
  'o-nappies':  { id: 'o-nappies',  product: 'nappies',   back: 1.5, title: 'back on nappies' },
  'o-sleep':    { id: 'o-sleep',    product: 'sleepsuit', back: 3,   title: 'back on sleepsuits' },
  'o-bananas':  { id: 'o-bananas',  product: 'bananas',   back: 0.3, title: 'back on bananas' },
};

// src/mocks/customers.ts
export const customers = {
  maya: {
    id: 'maya', firstName: 'Maya', about: 'Going away soon', balance: 4.2,
    plan: 'A week in the sun',
    because: [
      { from: 'food',  text: 'Searched for sun cream twice this week' },
      { from: 'style', text: 'Saved two pairs of swim shorts' },
      { from: 'perks', text: 'Used a travel offer last year' },
    ],
    picks: [
      { product: 'suncream', score: 0.94, reason: 'You searched for this twice this week' },
      { product: 'swim',     score: 0.88, reason: 'Like the pairs you saved' },
      { product: 'towel',    score: 0.81, reason: 'Goes with your saved swimwear' },
      { product: 'lollies',  score: 0.67, reason: 'Popular with families going away' },
    ],
    offers: ['o-suncream', 'o-towel', 'o-bananas'],
  },
  owen: {
    id: 'owen', firstName: 'Owen', about: 'Two children at school', balance: 11.75,
    plan: 'Back to school',
    because: [
      { from: 'style', text: 'Viewed school trousers on Monday' },
      { from: 'food',  text: 'Buys lunchbox snacks every week' },
    ],
    picks: [
      { product: 'trousers', score: 0.92, reason: 'You viewed these on Monday' },
      { product: 'crackers', score: 0.89, reason: 'You buy these most weeks' },
      { product: 'polo',     score: 0.78, reason: 'Last bought a year ago' },
      { product: 'juice',    score: 0.71, reason: 'Goes with your lunchbox shop' },
    ],
    offers: ['o-crackers', 'o-polo', 'o-bananas'],
  },
  leila: {
    id: 'leila', firstName: 'Leila', about: 'New parent', balance: 1.6,
    plan: 'A new arrival',
    because: [
      { from: 'perks', text: 'Told us about a new baby' },
      { from: 'food',  text: 'Bought newborn nappies last week' },
    ],
    picks: [
      { product: 'nappies',   score: 0.96, reason: 'You bought these last week' },
      { product: 'sleepsuit', score: 0.87, reason: 'In newborn size' },
      { product: 'wipes',     score: 0.83, reason: 'Often bought with nappies' },
      { product: 'muslin',    score: 0.74, reason: 'Popular with new parents' },
    ],
    offers: ['o-nappies', 'o-sleep', 'o-bananas'],
  },
};

// Shown when personalisation is off, or the service fails
export const popular = {
  plan: 'Popular this week',
  picks: ['bananas', 'towel', 'milk', 'polo'].map((product) => ({ product, reason: 'Popular this week' })),
};
```

The service:

```ts
type Recommendations = {
  mode: 'personal' | 'no-consent' | 'unavailable';
  plan: string;
  because: { from: string; text: string }[];
  picks: { product: string; reason: string; score?: number }[];
};
function getRecommendations(customerId: string, opts: { consent: boolean }): Promise<Recommendations>;
```

- Wait about 600 ms, so the loading skeleton is seen. Tests must not really wait.
- With personalisation off, return the popular picks with mode `no-consent`, and don't read the customer's data.
- If the service fails, return the popular picks with mode `unavailable`. Customers never see an error.

**The For you screen shows:**

- A greeting and the plan's title.
- The four picks. Each has an image placeholder, name, price, reason, the app it comes from, and **Add to list**. Tapping a card opens its tab.
- One offer, which opens Perks, and the Perks balance.
- **Why am I seeing this?**, which opens a sheet with the `because` list and a link to the personalisation switch. Don't show scores to customers.

Changing customer resets the list, trolley, offers and balance.

## 9. What's next: improvements to present

A screen of cards, each with an icon, a title, the customer problem in one line, and a "Concept" label. Tapping one opens a detail screen. Keep the content in one data file, so we can change it on the day.

| Idea | Problem it solves | In this demo |
|---|---|---|
| One search | Customers search each app separately | Interactive: searches the mock products from both shops |
| Store mode | The app looks the same at home and in store | Interactive: a switch that puts Scan, the list and the member card at the top of For you |
| Usual shop in one tap | Rebuilding the same shop each week | Picture and text |
| Offers that activate themselves | Customers forget to activate offers | Picture and text |
| Works offline in store | Poor signal in store | Picture and text |
| Smarter picks | Picks don't learn from what happens next | Picture and text: popular, then personal, then in the moment |

## 10. Look and motion

**Look**

- Modern, calm and generous with space. Let the brand colour lead on the header and main buttons, and use each app's own colour as an accent in its tab.
- All colours, type sizes, spacing and corner sizes come from `theme/tokens.ts`, named by role, such as `surface`, `textMuted` and `action`. No colour codes anywhere else.
- If a brand colour fails the contrast check, keep the colour and change how it is used: pair it with darker text, or use it as a block and not for text. Tell me about any you had to handle this way.
- Build the light theme only. Naming by role leaves room for a dark one later.
- Load fonts before the first screen shows, and fall back to the system font if one fails.
- Plain British English, short sentences, sentence case. Format prices as pounds.

**Motion**

| Moment | Effect |
|---|---|
| Launch | Four product tiles slide together and become the logo. At most 1.5 seconds, once per launch, and a tap skips it |
| Changing tab | The marker slides to the new tab, its icon gives a small spring, and the accent colour fades across |
| Menu | The drawer slides in, the page behind dims and shrinks slightly, and items follow each other in |
| For you | The skeleton fades into cards that rise in one after another |
| Add to list | The button becomes a tick and the count in the header bumps |
| Activate an offer | The ticket gets a stamp, with a light vibration |
| Scan | The line sweeps, the frame flashes, and the item drops into the trolley |
| Balance | Counts up to the new amount |

- Keep timings and springs in `theme/motion.ts`. Most effects take 150 to 300 ms.
- Animate position, scale and opacity only, with Reanimated, so it stays smooth.
- Motion never delays a tap.
- With the phone's reduce motion setting on, remove movement and use a short fade or nothing.

## 11. Accessibility, usability and tests

Meet WCAG 2.2 level AA.

- Every control has a role, a clear label, and its state: selected, disabled, checked or expanded. Include counts, such as "Shopping list, 3 items".
- Touch areas are at least 48 by 48.
- Text contrast is at least 4.5 to 1, or 3 to 1 for large text, icons and control edges.
- Text grows with the phone's setting. At 200% nothing is cut off and everything can still be reached.
- Colour is never the only sign of anything.
- When the menu or a sheet opens, the screen reader stays inside it. When it closes, focus returns to the button that opened it. Android's back button closes it.
- Announce changes that happen away from the user's focus: item added, offer activated, item scanned with its price, and the new balance.
- Screen titles are marked as headings. Decorative icons and pictures are hidden from screen readers.
- Every gesture has a button that does the same thing.
- Loading, empty and error states all say what is happening and what to do next.

**Jest tests.** Test what the customer sees and does. Find elements by role and label. No large snapshots.

1. The four tabs show in order, and each opens its screen.
2. The menu opens, lists items from every mini app, opens a placeholder, and closes.
3. Adding a fifth fake manifest to the registry adds a tab and its menu items.
4. Each of the three customers gets their own plan, picks and offers.
5. Personalisation off, and a failed service, both show popular picks and no error.
6. A web view failure shows **Try again**, and that reloads it.
7. An `added-to-list` message from an allowed page adds the product. A malformed message, an unknown type, or a message from another address changes nothing.
8. Activating an offer, scanning the product twice and finishing gives the right total, and adds the offer once.
9. Changing customer resets the journey.
10. Bottom tabs show at a width of 390, and the side rail at 820.
11. With reduce motion on, the launch animation is skipped.
12. Every text and background pair in `theme/tokens.ts` meets its contrast minimum. This protects us when real brand colours go in.

Mock the web view in tests. Add scripts for `test`, `lint` and `typecheck`.

## 12. The demo journey

Make this work perfectly, in about three minutes:

1. Launch. The four tiles become one app, and For you greets Maya with "A week in the sun".
2. Open **Why am I seeing this?**
3. Add the sun cream to the list. The count goes up.
4. Open the menu. Point out that items come from all four apps, and open the member card.
5. Open Food, then Style. Both are websites inside the shell. Add something from the Food page, and the same list grows. This needs the bundled Food page. If a real address is set, add an item from For you instead.
6. Open Perks and activate the sun cream offer.
7. Open Scan and scan the sun cream. It is ticked off the list and the offer applies. Finish, and go back to Perks to see £2.00 added.
8. Switch to Owen, then Leila. The whole For you screen changes.
9. Make recommendations fail. Popular picks show, with no error.
10. Finish on **What's next**, and try One search and Store mode.

## 13. Before you say it is finished

- [ ] Type check, lint and all tests pass.
- [ ] You ran the whole journey in section 12 on an emulator or device. If you couldn't, say so plainly.
- [ ] It works at phone and tablet sizes, upright and sideways, and with text at 200%.
- [ ] It works in flight mode with the bundled pages.
- [ ] No colour codes sit outside the theme, and no secrets or real customer data are in the code.
- [ ] The README covers how to run it, where to change brand colours, fonts, icons and web addresses, how to add a mini app, the demo journey, what is mocked, and "Still to supply".

Finish with a short summary: what works, what is a placeholder, what you could not check, and which brand values are still missing. List the screen reader checks (VoiceOver and TalkBack) that a person still needs to do by hand.
