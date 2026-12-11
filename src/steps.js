// Everything the demo says. Edit the wording here.

/** The four mobile apps that exist today. */
export const APPS = [
  { id: 'food', name: 'Food', built: 'Flutter + web app', what: 'Grocery orders online', icon: 'M3 9h18l-2.2 11H5.2zM7.5 9 12 3.5 16.5 9M9 13v3.5M15 13v3.5' },
  { id: 'style', name: 'Style', built: 'React Native + web app', what: 'Clothing and home', icon: 'M12 7a2.5 2.5 0 1 1 2.5-2.5M12 7v3l9 6.5V19H3v-2.5L12 10' },
  { id: 'perks', name: 'Perks', built: 'React Native', what: 'Loyalty balance and offers', icon: 'M3 8h18v4a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4zM12 8v11' },
  { id: 'scan', name: 'Scan', built: 'React Native', what: 'Scan as you shop in store', icon: 'M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M8 9v6M12 9v6M16 9v6' },
];

export const ACTS = [
  { id: 'today', label: 'Today' },
  { id: 'merge', label: 'Bring them together' },
  { id: 'app', label: 'One app' },
  { id: 'better', label: 'Make it better' },
];

/** Problems the customer finds in act 1, in the order they are usually found. */
export const PAINS = [
  { id: 'signin', title: 'Signing in again and again', text: 'One login, but each app asks for it and keeps its own session.', hint: 'Open two apps' },
  { id: 'picks', title: 'Picks from one shop only', text: 'Each app suggests only its own products, from its own data.', hint: 'Open Food' },
  { id: 'perk', title: 'Perks out of sight', text: 'An offer activated in Perks shows in no other app: not in Food, Style or Scan.', hint: 'Activate a perk, then open Style or Scan' },
  { id: 'list', title: 'Past orders never reach the store', text: 'Food knows what she orders every week. Scan, in the store, can’t see it, so its list starts empty.', hint: 'Look at Order again in Food, then open Scan' },
];

export const BUSINESS_PAINS = [
  'Four apps to build, release, market and support',
  'Sign-in screens, search, basket, notifications and analytics, each built four times',
  'Four separate stores of customer data, so nobody sees the whole customer',
  'Four release schedules that have to be lined up for anything shared',
];

export const DESIGN = {
  sections: [
    { id: 'home', label: 'Home and plan' },
    { id: 'style', label: 'Style' },
    { id: 'perks', label: 'Perks' },
    { id: 'scan', label: 'Scan' },
  ],
  // Which of today's apps feeds each tab of the one app. Scan feeds Home too: what people buy in store shapes their picks and balance.
  links: [['food', 'home'], ['food', 'scan'], ['style', 'home'], ['style', 'style'], ['perks', 'home'], ['perks', 'perks'], ['perks', 'scan'], ['scan', 'home'], ['scan', 'scan']],
  note: 'Food has no tab of its own. It runs through Home, the plan and the list you take into Scan. Scan stays a tab because shopping in store is its own moment: camera first, quick, and with the list and perks in view.',
  principles: [
    { title: 'One design system', text: 'Shared colours, type and components, so screens from four teams feel like one app.' },
    { title: 'Tabs for moments, not teams', text: 'Home, Style, Perks and Scan. Food runs through Home, the plan and the list.' },
    { title: 'One list, one balance, two baskets', text: 'Food and Style keep their own checkouts at first. A shared basket can come later.' },
    { title: 'Changes with context', text: 'At home it leads with the plan. In a store it opens on Scan.' },
    { title: 'Nobody left behind', text: 'The old apps open the matching screen in the new app until they are retired.' },
    { title: 'Fits each customer', text: 'Someone who only buys clothes sees Style first. Nobody is pushed into services they don’t use.' },
  ],
};

export const TECH = {
  options: [
    { id: 'a', title: 'Rebuild everything', text: 'Write one new app, then retire the four.', good: 'Cleanest code, one way of working', bad: 'Slowest and riskiest. Throws away working code.' },
    { id: 'b', title: 'One shell, four modules', text: 'Each app becomes a module inside one shell app. Every team keeps its own repo.', good: 'Reuses most of the code. Each team keeps its module.', bad: 'Shared parts must be agreed and kept in step.', pick: true },
    { id: 'c', title: 'Mini-apps loaded later', text: 'The shell downloads each team’s module on its own.', good: 'Teams release on their own', bad: 'The most complex. App store rules limit it.' },
  ],
  modules: [
    { app: 'food', today: 'Flutter, showing the Food web app', becomes: 'Web view', reused: 'The Food web app: search, past orders, basket and checkout', rebuilt: 'The Flutter wrapper, as a React Native screen, and its own login' },
    { app: 'style', today: 'React Native, showing the Style web app', becomes: 'Web view', reused: 'The Style web app: product pages, sizes, basket and checkout', rebuilt: 'Its own login and navigation' },
    { app: 'perks', today: 'React Native', becomes: 'Package', reused: 'Its screens, and the loyalty service behind them', rebuilt: 'Its own login and navigation' },
    { app: 'scan', today: 'React Native', becomes: 'Package', reused: 'Its screens, the scanner and the link to the tills', rebuilt: 'Its own list, replaced by the one shared list' },
  ],
  /** The Technology diagram: four store files become one. */
  builds: {
    apps: [
      { app: 'food', main: 'Food web app', sub: 'React', runtime: 'Flutter wrapper', becomes: 'Web view' },
      { app: 'style', main: 'Style web app', sub: 'React', runtime: 'React Native wrapper', becomes: 'Web view' },
      { app: 'perks', main: 'Perks screens', sub: 'React Native', runtime: 'React Native app', becomes: 'Package' },
      { app: 'scan', main: 'Scan screens', sub: 'and its scanner', runtime: 'React Native app', becomes: 'Package' },
    ],
    today: { file: 'Its own APK and IPA', id: 'Own app ID' },
    one: {
      title: 'One app: one APK, one IPA',
      shell: 'React Native shell',
      shellText: 'One login · messages · navigation · analytics · push',
      replaced: '✕ Flutter wrapper replaced',
      id: 'Busiest app’s ID kept · the other three point here, then retire',
    },
    note: 'The store files can’t be merged, but the code can. Each app takes its own route into one build.',
  },
  stack: 'Three of the four apps are React Native already, so the shell is React Native too. Food’s Flutter wrapper only shows a web page, so it is replaced rather than carried along: a second runtime would make the app bigger for no gain.',
  work: [
    { title: 'One session in every web view', text: 'The shell passes the customer’s session into the Food and Style web views, and each web app skips its own login.' },
    { title: 'One set of messages', text: 'Both web apps talk to the shell the same way: get the session, add to the list, open a screen, record an event. An adapter covers Food’s old Flutter messages until the web app is updated.' },
    { title: 'One list', text: 'Scan’s list moves to one service behind the app API. The plan and Food’s past orders fill it, and Scan ticks it off in store.' },
    { title: 'One React Native version', text: 'Style, Perks and Scan move to the same React Native version and the same libraries first.' },
    { title: 'Back goes back', text: 'The shell’s tabs, the Android back button and each web app’s own history work together, so back never throws a customer out.' },
    { title: 'Keep the busiest app', text: 'The app with the most customers becomes the one app, keeping its installs and ratings. Even Food can: the stores check the app ID and signing key, not how the app is built.' },
  ],
  login: [
    { who: 'Customer', text: 'Signs in once, with the login they already have' },
    { who: 'Shell', text: 'Keeps one token in the phone’s secure storage' },
    { who: 'Module', text: 'Asks the shell for a token for its own service. Food and Style get theirs passed into their web view. No module shows a login.' },
    { who: 'App API', text: 'Swaps the shell’s token for one that only that service accepts' },
  ],
  /** Every team keeps its repo: what each one ships, and how the shell repo builds the one app. */
  repos: {
    teams: [
      { app: 'food', repo: 'food-web', ships: 'Web app, deployed as today', out: 'food.shop.example', how: 'url' },
      { app: 'style', repo: 'style-web', ships: 'Web app, deployed as today', out: 'style.shop.example', how: 'url' },
      { app: 'perks', repo: 'perks-app', ships: 'Package, on the private npm registry', out: '@shop/perks 2.4.0', how: 'package' },
      { app: 'scan', repo: 'scan-app', ships: 'Package, on the private npm registry', out: '@shop/scan 1.9.0', how: 'package' },
    ],
    how: { url: 'Loaded at run time', package: 'Built in' },
    shell: {
      repo: 'shell-app',
      owner: 'Platform team',
      code: [
        '"dependencies": {',
        '  "@shop/shell-sdk": "1.6.0",',
        '  "@shop/perks": "2.4.0",',
        '  "@shop/scan": "1.9.0"',
        '}',
        '// web parts: remote config',
        'food:  https://food.shop.example',
        'style: https://style.shop.example',
      ],
      steps: ['Install the pinned packages', 'Bundle the JavaScript (Hermes)', 'Gradle → one .aab', 'Xcode → one .ipa', 'Sign with the kept app’s keys'],
      out: ['Google Play', 'App Store'],
    },
    note: 'A new package version opens a pull request in shell-app (Renovate), so the platform team sees exactly what changes in each release. Packages that are linked locally (yalc or npm link) can be tried in the shell before they are published.',
  },
  /** What goes into the one binary, and what doesn't. */
  binary: {
    inside: [
      { title: 'One JavaScript bundle', text: 'The shell, @shop/perks and @shop/scan, compiled together with Hermes' },
      { title: 'Native modules', text: 'Scan’s camera and barcode reader, web view, secure storage, push. Packages declare them as peer dependencies; autolinking adds them' },
      { title: 'One React Native', text: 'Every package builds against the shell’s version, so each native library is in the app once' },
      { title: 'One native project', text: 'One AndroidManifest and Info.plist: merged permissions and all four apps’ deep links. One app ID, one signing key' },
    ],
    outside: [
      { title: 'Food and Style web apps', text: 'From their own URLs, in a web view. They ship whenever their teams like' },
      { title: 'Content and prices', text: 'Every screen’s data comes from the app API' },
    ],
    gone: [
      { title: 'The Flutter engine', text: 'Food’s wrapper only showed a web page' },
      { title: 'Three app IDs', text: 'Their last update points customers to the one app' },
    ],
  },
  /** How the shell and its parts talk: one SDK, called directly or through the web view. */
  contract: {
    calls: [
      { call: 'token(service)', text: 'A token for one service' },
      { call: 'open(route, params)', text: 'Go to any screen, in any part' },
      { call: 'list.add(item)', text: 'Add to the one shared list' },
      { call: 'perks.active()', text: 'The perks she has turned on' },
      { call: 'track(event, props)', text: 'One event stream' },
    ],
    native: {
      title: 'Perks and Scan: packages',
      text: 'Called directly, in the same JavaScript runtime',
      code: [
        '// perks-app/src/index.ts',
        'export default definePart({',
        '  id: \'perks\',',
        '  tab: { title: \'Perks\', icon },',
        '  screens: { PerksHome, PerkDetail },',
        '});',
        '',
        '// inside a Perks screen',
        'const shell = useShell();',
        'await shell.token(\'loyalty\');',
        'shell.open(\'style/product\', { sku });',
      ],
    },
    web: {
      title: 'Food and Style: web views',
      text: 'The same calls, sent as messages across the web view',
      code: [
        '// shell-app: the Style tab',
        '<WebView',
        '  source={{ uri: STYLE_URL }}',
        '  injectedJavaScriptBeforeContentLoaded={',
        '    withSession(token)}',
        '  onMessage={bridge.handle} />',
        '',
        '// style-web: the web build of the SDK',
        'import { shell } from \'@shop/shell-sdk/web\';',
        'await shell.list.add({ sku, size });',
        '// → postMessage → shell → reply',
      ],
    },
    note: 'The SDK is versioned. Each package names the SDK versions it works with as a peer dependency, so a mismatch fails the install, not the app. An adapter turns Food’s old Flutter messages into SDK calls until its web app is updated.',
  },
};

export const ARCH = [
  { title: 'One front door', text: 'An app API built for the app. It calls each service and merges the replies, so a screen needs one request.' },
  { title: 'Services stay put', text: 'Food, Style, Perks and the tills keep their own systems. Each team owns its part of the app API.' },
  { title: 'Failures stay small', text: 'Every call has a timeout and a fallback, so one slow service never breaks a screen.' },
  { title: 'Events, not wiring', text: 'When a perk is activated, the tills hear about it from an event stream. No service calls another directly.' },
  { title: 'One data platform', text: 'Every event lands in one place, which feeds recommendations and analysis.' },
];

export const RECS = {
  ladder: [
    { title: 'Popular', text: 'The same best sellers for everyone. Also the fallback when anything fails.' },
    { title: 'Within one shop', text: '“People who bought this also bought that.” The most each app can do today.', tag: 'Today' },
    { title: 'Across all shops', text: 'Moments such as a holiday, school or a new baby, spotted from all four apps.', tag: 'This demo' },
    { title: 'In the moment', text: 'Adds time, weather and whether the customer is in a store.', tag: 'Next' },
  ],
  guardrails: [
    'Ask for consent once, and never call recommendations without it',
    'Explain every pick in plain words',
    'Take extra care with sensitive guesses, such as a new baby or health',
    'Test every change with A/B tests, and measure sales, not clicks',
  ],
};

export const DATA = {
  questions: [
    'How many customers shop in more than one service?',
    'Does buying from Style change what people buy from Food?',
    'Which perks are used in store, and which are never used?',
    'Where do customers drop out between plan, list and scan?',
  ],
  // Example targets to show the kind of measure. Not real figures.
  measures: [
    { label: 'Customers using two or more services', from: 18, to: 40, unit: '%' },
    { label: 'Store shops that start from a list', from: 6, to: 35, unit: '%' },
    { label: 'Perks activated before shopping', from: 22, to: 50, unit: '%' },
    { label: 'Apps in the app stores', from: 4, to: 1, unit: '' },
  ],
};

export const UPKEEP = {
  practices: [
    { title: 'Separate repos, clear borders', text: 'Each team keeps its own repo and owners. Shared code, such as the shell SDK, goes through the platform team.' },
    { title: 'Contract tests', text: 'Every request and event between shell, modules and app API is tested, so one team can’t quietly break another.' },
    { title: 'Release often, safely', text: 'Feature flags and over-the-air updates let a team ship screen and logic changes any day. Native changes ride a shared app release, rolled out to a few customers first.' },
    { title: 'Plumbing built once', text: 'Networking, analytics, crash reports and notifications, built once instead of four times.' },
    { title: 'See every request', text: 'Tracing follows each request from the phone, through the app API, to each service.' },
    { title: 'Keep the app small and fast', text: 'Each module has a size and start-up budget, checked on every build. Libraries the four apps each brought in are removed.' },
  ],
  /** How business, development and QA work on one app without waiting for each other. */
  roles: [
    {
      id: 'business', who: 'Business', lead: 'A product owner for each shop',
      points: ['Keeps their own roadmap, budget and targets', 'Chooses the day a feature goes live, with a flag', 'Agrees the shared parts, such as Home, in one planning'],
    },
    {
      id: 'dev', who: 'Development', lead: 'Each team in its own module',
      points: ['Runs its module alone in a dev shell, already signed in', 'Food and Style change their web apps any day', 'Native changes join the weekly app release'],
    },
    {
      id: 'qa', who: 'QA', lead: 'Testing at three levels',
      points: ['Each team tests its own module', 'Contract tests stop one team breaking another', 'Every merge builds the whole app and runs the main journeys'],
    },
  ],
  rhythm: [
    { when: 'Any day', what: 'Web app changes, and flags switched on' },
    { when: 'Every week', what: 'One app release, to a few customers first' },
    { when: 'Every two weeks', what: 'One planning for the shared parts' },
  ],
  /** How a change reaches customers: it depends on what the change touches. */
  releases: {
    lanes: [
      { id: 'web', what: 'Web app change', who: 'Food, Style', path: ['Merge in its own repo', 'Deploy to its URL', 'Live at next open'], when: 'Same day', undo: 'Redeploy the last build' },
      { id: 'js', what: 'Screen or logic change', who: 'Perks, Scan, the shell', path: ['Publish the package', 'Bump it in shell-app', 'Over-the-air update'], when: 'Next day', undo: 'Roll the update back' },
      { id: 'native', what: 'Native change', who: 'A new library, permission or React Native', path: ['Weekly train', 'Store review', 'Staged rollout'], when: '1 to 2 weeks', undo: 'Halt the rollout' },
    ],
    train: [
      { day: 'Mon to Wed', what: 'Teams merge package bumps into shell-app' },
      { day: 'Wednesday', what: 'Release branch cut. A late part rides next week’s train' },
      { day: 'Thursday', what: 'Whole app tested. Each team signs off its part' },
      { day: 'Friday', what: 'Submitted to Google Play and the App Store' },
      { day: 'Next week', what: '1%, 10%, then everyone. Stopped if crashes rise' },
    ],
    note: 'Every change ships behind a feature flag, so the product owner chooses the day it goes live, and any part can be switched off without a release. Over-the-air updates only carry JavaScript built for the native version already installed, as both stores allow. An urgent native fix is cherry-picked onto the release branch and goes out on its own.',
  },
};

export const ROADMAP = [
  { title: 'Shell and login', text: 'The React Native shell, the design system and one login, with Perks moved inside it.' },
  { title: 'Scan and the list', text: 'Scan moves in with its scanner, and one list from home to store.' },
  { title: 'Food and Style move in', text: 'Both web apps open in web views, using the shell’s session and messages. Food’s Flutter wrapper is retired.' },
  { title: 'Picks for everyone', text: 'The shared profile, consent and recommendations on Home.' },
  { title: 'Retire the old apps', text: 'The four apps point to the new one, then close.' },
];

/** What could go wrong, and what we do about it. Shown on the Roadmap step. */
export const RISKS = [
  { risk: 'Customers don’t move', plan: 'Grow the most used app into the one app, so its installs, ratings and sign-ins carry over. A welcome perk for moving.' },
  { risk: 'One bad release hits all four', plan: 'Feature flags, staged rollouts and crash alerts for each module, so a fault is switched off in minutes.' },
  { risk: 'A bigger, slower app', plan: 'A size and start-up budget for each module, checked on every build.' },
  { risk: 'Teams slow each other down', plan: 'Clear owners, a platform team for shared parts, and contract tests between them.' },
  { risk: 'Customers lose trust', plan: 'Consent asked once, data protection sign-off before any profiling, and picks that explain themselves.' },
];

/** A two-day hackathon that proves the approach on real phones. Shown on the Roadmap step. */
export const HACKATHON = {
  demo: [
    { title: 'Install one build', text: 'On an Android phone and an iPhone' },
    { title: 'Sign in once', text: 'With the login customers already have' },
    { title: 'Activate a perk', text: 'In the real Perks screens, now a package' },
    { title: 'Open Style', text: 'Its web app, already signed in, the perk on the product' },
    { title: 'Add to the list', text: 'One shared list, through the shell SDK' },
  ],
  build: ['A React Native shell with tabs and one login', 'Perks screens as @shop/perks, from their own repo', 'The Style web app in a web view, given the session', 'Shell SDK v0: token, open, list.add', 'One Android and one iOS build, from CI'],
  skip: ['Food and Scan: they follow the same two routes', 'The app API: the shell calls the services directly', 'Store release and moving the app ID', 'Design polish and recommendations'],
  slots: ['Day 1 morning', 'Day 1 afternoon', 'Day 2 morning', 'Day 2 afternoon'],
  squads: [
    { id: 'shell', who: 'Platform', from: 'The shell', app: 'shell', cells: ['React Native app, tabs, sign-in', 'Secure token store, SDK v0', 'Shared list, links between parts', 'Join it up, rehearse the demo'] },
    { id: 'perks', who: 'Perks', from: 'Perks team', app: 'perks', cells: ['Turn perks-app into a package', 'Load it in the shell, drop its login', 'Activate a perk, send the event', 'Fix what broke, log the effort'] },
    { id: 'style', who: 'Style', from: 'Style team', app: 'style', cells: ['Web view tab, session before load', 'Web build of the SDK, skip its login', 'Perk on the product, add to list', 'Back button and history'] },
    { id: 'build', who: 'Build and QA', from: 'QA and DevOps', app: null, cells: ['CI: one .aab and one .ipa', 'Test builds on real phones', 'Run the journey on both platforms', 'Measure size and start-up'] },
  ],
  learn: [
    { title: 'Session handoff', text: 'Does Style skip its login on both?' },
    { title: 'Packaging', text: 'How long to turn an app into a package?' },
    { title: 'Cost', text: 'The size and start-up time the shell adds' },
    { title: 'Clashes', text: 'Native libraries that don’t fit together' },
  ],
  note: 'About ten people: two or three from each of Platform, Perks, Style, and QA and DevOps. Everything is built in branches of the real repos, so the useful parts carry straight into phase 1 of the roadmap.',
};

export const STEPS = [
  {
    id: 'today', act: 'today', label: 'Four apps',
    title: 'Today: four apps that share only a login',
    text: 'Food, Style, Perks and Scan are separate mobile apps, each built, hosted and released by its own team. One login works in all of them, but nothing else is shared. Open each app on the phone and see what breaks.',
  },
  {
    id: 'design', act: 'merge', label: 'Design',
    title: 'Design around what customers do, not around the teams',
    text: 'The one app is organised around moments: planning at home, shopping, rewards and the store. Each moment draws on several of today’s apps, and the customer never needs to know which team built which part.',
  },
  {
    id: 'tech', act: 'merge', label: 'Technology',
    title: 'One shell, four modules',
    text: 'Don’t throw away four working apps. Three are already React Native, and Food and Style are web apps inside a wrapper. So each becomes a module inside one React Native shell, which does once what all four need: login, navigation, design system, networking and analytics.',
  },
  {
    id: 'arch', act: 'merge', label: 'Architecture',
    title: 'From four stacks to one front door',
    text: 'The services stay where they are. One app API sits in front of them, so each screen needs one request. Events let the services react to each other without being wired together.',
  },
  {
    id: 'home', act: 'app', label: 'Home',
    title: 'A home screen chosen for each customer',
    text: 'One request brings back a plan, products and offers from every service. The app only draws what it receives, so the home screen can change without a new app release.',
    demo: 'React web app calling a Vercel function',
    real: 'React Native shell calling one app API, which calls each service',
    uses: ['api', 'identity', 'recs', 'food', 'style', 'perks'],
    merge: [
      { name: 'Food', now: 'Its own app. Knows only its own orders and searches.', together: 'Shares orders and searches with one customer profile.' },
      { name: 'Style', now: 'Its own app. Knows only its own orders and saved items.', together: 'Shares orders and saved items with the same profile.' },
      { name: 'Perks', now: 'Its own app. The balance is only seen there.', together: 'The balance and an offer sit on the home screen.' },
    ],
    needs: [
      'The shared login’s customer ID used as the key in every service',
      'One app API that gathers what each service knows into one reply',
      'Consent asked once, and checked before any data is combined',
      'A fallback for each service, so one failure never breaks the screen',
    ],
  },
  {
    id: 'plan', act: 'app', label: 'Plan',
    title: 'Food and clothing in one list',
    text: 'The customer sees one plan, even though two separate services sell the products. Each product says why it was picked.',
    demo: 'A simple points score over mock shopping history',
    real: 'A recommendation service using real history, with the customer’s consent',
    uses: ['api', 'recs', 'food', 'style'],
    merge: [
      { name: 'Food', now: 'Suggests only its own products.', together: 'Its products sit in one plan with Style’s, and go on one list.' },
      { name: 'Style', now: 'Suggests only its own products.', together: 'Its products sit in the same plan, and open its own module.' },
      { name: 'Perks', now: 'Offers are chosen on their own.', together: 'Offers are matched to the customer’s plan.' },
    ],
    needs: [
      'Each service’s shopping history joined under the same customer',
      'A recommendation service that can explain every pick',
      'Rules for sensitive guesses, such as a new baby or health',
      'Sign-off from the data protection team before any profiling starts',
      'A place where customers can see and turn off tailored picks',
    ],
  },
  {
    id: 'style', act: 'app', label: 'Style',
    title: 'The Style app, reused as a module',
    text: 'This is the Style app’s own product page, running inside the one app. It gets its sign-in from the shell, and tells the shell when something goes in the bag. Turn off “Shared sign-in” to see what happens if the apps are just bundled together.',
    demo: 'A React component that gets a token from the mock API',
    real: 'The Style web app in a web view in the React Native shell, given the shell’s session and talking to it through one set of messages',
    uses: ['bus', 'modules', 'api', 'identity'],
    merge: [
      { name: 'Style', now: 'Its own app. Uses the shared login, but keeps its own session.', together: 'Its screens run inside the one app, already signed in.' },
      { name: 'Bag', now: 'Only the Style app knows what is in it.', together: 'The module tells the shell, so the count shows across the app.' },
      { name: 'Perks', now: 'Offers are kept apart from the Style app.', together: 'An activated offer shows on the matching product page.' },
    ],
    needs: [
      'The Style web app shown in the shell’s web view, without its own login and navigation',
      'The shell’s design system used, so its pages look like the rest of the app',
      'One agreed set of messages between the web apps and the shell',
      'Tokens that only the Style service accepts, given out by the app API',
    ],
  },
  {
    id: 'perks', act: 'app', label: 'Perks',
    title: 'Loyalty, moved into the one app',
    text: 'The Perks app is already React Native, so its screens move into the shell as they are, over the same loyalty service. An activated perk works in store straight away.',
    demo: 'A Vercel function that accepts the activation',
    real: 'The Perks app’s own React Native screens, as a package in the shell, over the existing loyalty service',
    uses: ['api', 'identity', 'perks'],
    merge: [
      { name: 'Perks', now: 'Its own app, opened only to check the balance.', together: 'Its screens move into the one app, over the same loyalty service.' },
      { name: 'Scan', now: 'Offers and shopping in store are handled apart.', together: 'An offer activated here counts on the next scan.' },
      { name: 'Style', now: 'Offers and the Style app are handled apart.', together: 'The same offer shows on the matching product page.' },
    ],
    needs: [
      'An API over the existing loyalty service for balance, offers and activation',
      'Activations that reach the tills within seconds',
      'One balance, the same in the app, in store and online',
    ],
  },
  {
    id: 'scan', act: 'app', label: 'Scan',
    title: 'Scanning on the phone, pricing on the server',
    text: 'The list made at home comes into the store. The phone reads the barcode and the API sends back the price and any perk. The server works out the total again at the end, so the app can never set a price.',
    demo: 'Tapping an item stands in for the camera',
    real: 'The Scan app’s own React Native screens and scanner, as a package in the shell',
    uses: ['api', 'food', 'till', 'perks'],
    merge: [
      { name: 'Scan', now: 'A separate app with its own list, not linked to Food’s orders or to Perks.', together: 'Part of the one app. It ticks off the list as you scan.' },
      { name: 'Food', now: 'Its past orders stay in the Food app. The store never sees them.', together: 'What she orders often, and the plan, go on the list she takes into the store.' },
      { name: 'Perks', now: 'Money back is shown in its own app.', together: 'Money back is added as soon as you finish.' },
    ],
    needs: [
      'The existing scanner moved in, with its licence moved to the one app’s ID',
      'Prices and offers from the server, never from the phone',
      'A link to the tills, so a scanned trolley can be paid for',
      'Scanning that copes with weak signal in store',
    ],
  },
  {
    id: 'recs', act: 'better', label: 'Recommendations',
    title: 'Recommendations that see the whole customer',
    text: 'The shared login already gives every customer one ID. Join each service’s history to it, with consent, and picks can span food, clothing and rewards. Start simple, and add more as the results prove themselves.',
  },
  {
    id: 'data', act: 'better', label: 'Data',
    title: 'One stream of events, one view of the customer',
    text: 'Today each app tracks customers its own way, in its own store. In one app, every module sends the same kind of event, tied to the same customer ID. Journeys across services can be seen for the first time.',
  },
  {
    id: 'upkeep', act: 'better', label: 'Maintainability',
    title: 'Four teams, one app, no traffic jams',
    text: 'One app must not mean one giant team. A platform team owns the shell. Each service team keeps its own module and service, and ships changes behind its own flags without waiting for the others.',
  },
  {
    id: 'roadmap', act: 'better', label: 'Roadmap',
    title: 'Get there one step at a time',
    text: 'Each phase ships something customers can use, and the old apps keep working until the last one. The main risks are known, and each has a plan.',
  },
];

export const stepFor = (id) => STEPS.find((s) => s.id === id) || STEPS[0];
export const APP_SCREENS = new Set(['home', 'plan', 'style', 'perks', 'scan']);
