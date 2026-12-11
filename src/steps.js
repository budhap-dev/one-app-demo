// Everything the demo says. Edit the wording here.

/** What each of today's apps becomes inside the one app. */
export const PART = { food: 'Food website', style: 'Style package', perks: 'Perks package', scan: 'Scan package' };

/** The four mobile apps that exist today. */
export const APPS = [
  { id: 'food', name: 'Food', built: 'Flutter + website', what: 'Grocery orders online', icon: 'M3 9h18l-2.2 11H5.2zM7.5 9 12 3.5 16.5 9M9 13v3.5M15 13v3.5' },
  { id: 'style', name: 'Style', built: 'React Native + website', what: 'Clothing and home', icon: 'M12 7a2.5 2.5 0 1 1 2.5-2.5M12 7v3l9 6.5V19H3v-2.5L12 10' },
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
  { id: 'list', title: 'Past orders never reach the store', text: 'Food knows what is ordered every week. Scan, in the store, can’t see it, so its list starts empty.', hint: 'Look at Order again in Food, then open Scan' },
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
  note: 'Food has no tab of its own. It runs through Home, the plan and the list you take into Scan, and its website opens from there in the shell’s web view. Scan stays a tab because shopping in store is its own moment: camera first, quick, and with the list and perks in view.',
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
    { id: 'b', title: 'One shell, four apps inside', text: 'Style, Perks and Scan move in as packages. Food’s website loads in the shell’s web view. Every team keeps its own repo.', good: 'Reuses most of the code. Each team keeps its own part.', bad: 'Shared parts must be agreed and kept in step.', pick: true },
    { id: 'c', title: 'Mini-apps loaded later', text: 'The shell downloads each team’s part on its own.', good: 'Teams release on their own', bad: 'The most complex. App store rules limit it.' },
  ],
  modules: [
    { app: 'food', today: 'Flutter app, showing the Food website', becomes: 'Web view', reused: 'The Food website: search, past orders, basket and checkout', removed: 'Its Flutter app and its own login' },
    { app: 'style', today: 'React Native app, showing the Style website', becomes: 'Package', reused: 'Its app, with its web view and its messages to the website, and the Style website: product pages, sizes, basket and checkout', removed: 'Its own login and start screen' },
    { app: 'perks', today: 'React Native', becomes: 'Package', reused: 'Its screens, and the loyalty service behind them', removed: 'Its own login and tabs' },
    { app: 'scan', today: 'React Native', becomes: 'Package', reused: 'Its screens, the scanner and the link to the tills', removed: 'Its own login, and its own list: the one shared list takes over' },
  ],
  /** The Technology diagram, in five stages: what is kept and removed, the new shell, how each part plugs in, and the one app in the stores. */
  build: {
    stages: [
      { id: 'today', label: 'Today', text: 'Four apps, each with its own store builds and app ID. In each, what customers use sits inside an app around it.' },
      { id: 'strip', label: 'Keep and remove', text: 'Keep what customers use: the Food website, and the Style, Perks and Scan apps. Remove what the one app will do once for all of them: each app’s own login and start screen. Food’s Flutter app only frames its website, so it goes completely.' },
      { id: 'shell', label: 'Build the shell', text: 'A new React Native app, shell-app, owned by a platform team and on Perks’ React Native version. It holds what every part shares, with tabs ready for Style, Perks and Scan. Food’s website will open from Home and the plan.' },
      { id: 'plug', label: 'Plug them in', text: 'Style, Perks and Scan are built in as npm packages. Style’s package keeps its own web view, which loads the Style website. Food’s website loads into the shell’s web view. Both websites stay on the web, signed in by the shell, so they still ship any day.' },
      { id: 'ship', label: 'Ship one app', text: 'The shell builds one .aab and one .ipa under the busiest app’s ID, so its customers just update. The other three apps send customers to it in a last update, then close.' },
    ],
    apps: [
      { app: 'food', keep: 'Food website', keepSub: 'React', wrap: 'Flutter app', wrapSub: 'a frame, and its own login', how: 'web', url: 'food.shop.example', slot: 'Web view, from Home' },
      { app: 'style', keep: 'Style app', keepSub: 'React Native + web view', wrap: 'Its own login', wrapSub: 'and its start screen', how: 'package', pkg: '@shop/style', site: 'Style website', url: 'style.shop.example' },
      { app: 'perks', keep: 'Perks screens', keepSub: 'React Native', wrap: 'Its own login', wrapSub: 'and its own tabs', how: 'package', pkg: '@shop/perks' },
      { app: 'scan', keep: 'Scan screens', keepSub: 'and its scanner', wrap: 'Its own login', wrapSub: 'and its own list', how: 'package', pkg: '@shop/scan' },
    ],
    today: 'Own app ID and store listing',
    shell: { name: 'shell-app', about: 'new repo · React Native · platform team', parts: ['One login', 'Tabs and back', '@shop/shell-sdk', 'Design system', 'Analytics · push'] },
    web: 'Stays on the web: ships any day, no store release',
    webview: 'in the shell’s web view',
    runtime: 'loaded at run time',
    builtIn: 'built in',
    ship: [
      { text: 'One .aab → Google Play' },
      { text: 'One .ipa → App Store' },
      { text: 'One app ID: the busiest app’s' },
      { text: '✕ Three app IDs retire', gone: true },
    ],
  },
  stack: 'Three of the four apps are React Native already, so the shell is React Native too, and those three move in as packages: Style keeps its app, web view and all. Food’s Flutter app mainly shows its website, so it is removed and the website is kept. Carrying Flutter along would make the app bigger for no gain.',
  work: [
    { title: 'One session in every web view', text: 'The shell passes the customer’s session into Food’s web view, and Style’s package passes it into its own. Each website skips its own login.' },
    { title: 'One set of messages', text: 'Both websites talk to the shell the same way: get the session, add to the list, open a screen, record an event. Style’s package passes its website’s messages on. An adapter covers Food’s old Flutter messages until the website is updated.' },
    { title: 'One list', text: 'Scan’s list moves to one service behind the app API. The plan and Food’s past orders fill it, and Scan ticks it off in store.' },
    { title: 'One React Native version', text: 'Style, Perks and Scan move to the same React Native version and the same libraries first.' },
    { title: 'Back goes back', text: 'The shell’s tabs, the Android back button and each website’s own history work together, so back never throws a customer out.' },
    { title: 'Keep the busiest app', text: 'The app with the most customers becomes the one app, keeping its installs and ratings. Even Food can: the stores check the app ID and signing key, not how the app is built.' },
  ],
  login: [
    { who: 'Customer', text: 'Signs in once, with the login they already have' },
    { who: 'Shell', text: 'Keeps one token in the phone’s secure storage' },
    { who: 'Each app', text: 'Asks the shell for a token for its own service. Style passes its token into its own web view, and the shell passes Food’s into Food’s website. None of them shows a login.' },
    { who: 'App API', text: 'Swaps the shell’s token for one that only that service accepts' },
  ],
  /** Every team keeps its repo: what each one ships, and how the shell repo builds the one app. */
  repos: {
    teams: [
      { app: 'food', repo: 'food-website', ships: 'Website, deployed as today', out: 'food.shop.example', how: 'url' },
      { app: 'style', repo: 'style-app', ships: 'Package. Its website deploys as today', out: '@shop/style 3.2.0', how: 'package' },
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
        '  "@shop/style": "3.2.0",',
        '  "@shop/perks": "2.4.0",',
        '  "@shop/scan": "1.9.0"',
        '}',
        '// Food’s website: remote config',
        'food: https://food.shop.example',
      ],
      steps: ['Install the pinned packages', 'Bundle the JavaScript (Hermes)', 'Gradle → one .aab', 'Xcode → one .ipa', 'Sign with the kept app’s keys'],
      out: ['Google Play', 'App Store'],
    },
    note: 'A new package version opens a pull request in shell-app (Renovate), so the platform team sees exactly what changes in each release. Packages that are linked locally (yalc or npm link) can be tried in the shell before they are published.',
  },
  /** What goes into the one binary, and what doesn't. */
  binary: {
    inside: [
      { title: 'One JavaScript bundle', text: 'The shell, @shop/style, @shop/perks and @shop/scan, compiled together with Hermes' },
      { title: 'Native modules', text: 'Scan’s camera and barcode reader, web view, secure storage, push. Packages declare them as peer dependencies; autolinking adds them' },
      { title: 'One React Native', text: 'Every package builds against the shell’s version, so each native library is in the app once' },
      { title: 'One native project', text: 'One AndroidManifest and Info.plist: merged permissions and all four apps’ deep links. One app ID, one signing key' },
    ],
    outside: [
      { title: 'Food and Style websites', text: 'From their own URLs: Food’s in the shell’s web view, Style’s in its package’s. They ship whenever their teams like' },
      { title: 'Content and prices', text: 'Every screen’s data comes from the app API' },
    ],
    gone: [
      { title: 'The Flutter engine', text: 'Food’s app mainly showed its website' },
      { title: 'Three app IDs', text: 'Their last update points customers to the one app' },
    ],
  },
  /** How the shell and its parts talk: one SDK, called directly or through the web view. */
  contract: {
    calls: [
      { call: 'token(service)', text: 'A token for one service' },
      { call: 'open(route, params)', text: 'Go to any screen, in any part' },
      { call: 'list.add(item)', text: 'Add to the one shared list' },
      { call: 'perks.active()', text: 'The perks the customer has turned on' },
      { call: 'track(event, props)', text: 'One event stream' },
    ],
    native: {
      title: 'Style, Perks and Scan: packages',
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
      title: 'Food: the shell’s web view',
      text: 'The same calls, sent as messages across the web view',
      code: [
        '// shell-app: the Food screen',
        '<WebView',
        '  source={{ uri: FOOD_URL }}',
        '  injectedJavaScriptBeforeContentLoaded={',
        '    withSession(token)}',
        '  onMessage={bridge.handle} />',
        '',
        '// food-website: the web build of the SDK',
        'import { shell } from \'@shop/shell-sdk/web\';',
        'await shell.list.add({ sku });',
        '// → postMessage → shell → reply',
      ],
    },
    note: 'The SDK is versioned. Each package names the SDK versions it works with as a peer dependency, so a mismatch fails the install, not the app. The Style website uses the same web build of the SDK inside its package’s web view, and the package passes its messages to the shell. An adapter turns Food’s old Flutter messages into SDK calls until its website is updated.',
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
    { title: 'Contract tests', text: 'Every request and event between the shell, the packages, the websites and the app API is tested, so one team can’t quietly break another.' },
    { title: 'Release often, safely', text: 'Feature flags and over-the-air updates let a team ship screen and logic changes any day. Native changes ride a shared app release, rolled out to a few customers first.' },
    { title: 'Plumbing built once', text: 'Networking, analytics, crash reports and notifications, built once instead of four times.' },
    { title: 'See every request', text: 'Tracing follows each request from the phone, through the app API, to each service.' },
    { title: 'Keep the app small and fast', text: 'Each package has a size and start-up budget, checked on every build. Libraries the four apps each brought in are removed.' },
  ],
  /** How business, development and QA work on one app without waiting for each other. */
  roles: [
    {
      id: 'business', who: 'Business', lead: 'A product owner for each shop',
      points: ['Keeps their own roadmap, budget and targets', 'Chooses the day a feature goes live, with a flag', 'Agrees the shared parts, such as Home, in one planning'],
    },
    {
      id: 'dev', who: 'Development', lead: 'Each team in its own package or website',
      points: ['Runs its package or website alone in a dev shell, already signed in', 'Food and Style change their websites any day', 'Native changes join the weekly app release'],
    },
    {
      id: 'qa', who: 'QA', lead: 'Testing at three levels',
      points: ['Each team tests its own part', 'Contract tests stop one team breaking another', 'Every merge builds the whole app and runs the main journeys'],
    },
  ],
  rhythm: [
    { when: 'Any day', what: 'Website changes, and flags switched on' },
    { when: 'Every week', what: 'One app release, to a few customers first' },
    { when: 'Every two weeks', what: 'One planning for the shared parts' },
  ],
  /** How a change reaches customers: it depends on what the change touches. */
  releases: {
    lanes: [
      { id: 'web', what: 'Website change', who: 'Food, Style', path: ['Merge in its own repo', 'Deploy to its URL', 'Live at next open'], when: 'Same day', undo: 'Redeploy the last build' },
      { id: 'js', what: 'Screen or logic change', who: 'Style, Perks, Scan, the shell', path: ['Publish the package', 'Bump it in shell-app', 'Over-the-air update'], when: 'Next day', undo: 'Roll the update back' },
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
  { title: 'Food and Style move in', text: 'Style’s app moves in as a package, with its web view. Food’s website opens in the shell’s web view, and its Flutter app is retired. Both use the shell’s session and messages.' },
  { title: 'Picks for everyone', text: 'The shared profile, consent and recommendations on Home.' },
  { title: 'Retire the old apps', text: 'The four apps point to the new one, then close.' },
];

/** What could go wrong, and what we do about it. Shown on the Roadmap step. */
export const RISKS = [
  { risk: 'Customers don’t move', plan: 'Grow the most used app into the one app, so its installs, ratings and sign-ins carry over. A welcome perk for moving.' },
  { risk: 'One bad release hits all four', plan: 'Feature flags, staged rollouts and crash alerts for each part, so a fault is switched off in minutes.' },
  { risk: 'A bigger, slower app', plan: 'A size and start-up budget for each package, checked on every build.' },
  { risk: 'Teams slow each other down', plan: 'Clear owners, a platform team for shared parts, and contract tests between them.' },
  { risk: 'Customers lose trust', plan: 'Consent asked once, data protection sign-off before any profiling, and picks that explain themselves.' },
];

/** A two-day hackathon that proves the approach on real phones. Shown on the Roadmap step. */
export const HACKATHON = {
  /** Hidden while the hackathon is planned separately. Set to true to show it in Explore again; for the presentation, see hidden in beats.js. */
  show: false,
  demo: [
    { title: 'Install one build', text: 'An Android test build. The iPhone runs it from Xcode' },
    { title: 'Sign in once', text: 'With the login customers already have' },
    { title: 'Activate a perk', text: 'In the real Perks screens, inside the shell' },
    { title: 'Open Style', text: 'Its own app inside the shell, already signed in, the perk on the product' },
    { title: 'Order again in Food', text: 'Last week’s order goes onto the shell’s list' },
  ],
  build: ['A React Native shell, tabs, one login', 'Perks’ offer screens and Style’s app, linked in', 'Food’s website in the shell’s web view', 'A bridge: token, perks.active, list.add', 'An Android test build from CI'],
  /** If access isn't ready in time, each part has a way round it, so the demo still runs. */
  fallbacks: [
    'No login for the shell yet: reuse Perks’ settings',
    'No Perks test service: a stub for Activate',
    'A website can’t take a session: set its cookie',
    'No CI runner: build on a laptop',
  ],
  skip: ['Scan: the same route as Perks, later', 'Publishing packages: linked locally', 'The app API: the list stays on the phone', 'iOS from CI, store release, polish'],
  slots: ['Before day 1', 'Day 1 morning', 'Day 1 afternoon', 'Day 2 morning', 'Day 2 afternoon'],
  /** One developer on each part. cells: the headline for each slot. tasks: the detail behind it, opened by clicking the developer. */
  squads: [
    {
      id: 'shell', who: 'Dev 1', role: 'Shell', app: 'shell',
      cells: ['Login setup, test accounts', 'React Native app, tabs', 'Sign-in, token kept safe', 'Tokens to every part', 'Join up, rehearse demo'],
      tasks: [
        ['Register the shell with the login service', 'Test accounts with offers and past orders', 'Compare perks-app’s and style-app’s React Native versions'],
        ['Create shell-app on that version', 'Tabs: Home, Perks, Style, Food, List', 'Shared colours and type'],
        ['Sign in through the existing login page', 'Keep the token in Keychain and Keystore', 'Refresh it when it expires'],
        ['token(service) for Perks and Style', 'Session for Food’s web view', 'Links between tabs'],
        ['Join the five demo steps', 'Rehearse twice, on both phones', 'Write down what was hard'],
      ],
    },
    {
      id: 'perks', who: 'Dev 2', role: 'Perks', app: 'perks',
      cells: ['perks-app runs locally', 'Export offer screens', 'Link in, drop its login', 'Activate a perk', 'Measure size, start-up'],
      tasks: [
        ['Read access to perks-app', 'Run it against the test service', 'A test account with offers'],
        ['Find the offer list and detail screens', 'Export them from one index file', 'Take out their own navigation'],
        ['Link into shell-app with yalc', 'Swap Perks’ login for the shell’s token', 'Line up shared libraries'],
        ['Activate an offer on the test service', 'perks.active() for the other parts', 'Use the stub if the service is down'],
        ['App size and start-up, before and after', 'List the native libraries that clashed', 'Write down what was hard'],
      ],
    },
    {
      id: 'style', who: 'Dev 3', role: 'Style', app: 'style',
      cells: ['style-app runs locally', 'Export it as a package', 'Link in, drop its login', 'Active perk on a product', 'Back button and history'],
      tasks: [
        ['Read access to style-app and style-website', 'Run both where a phone can reach them', 'Find out how the website keeps its session'],
        ['Export its web view screen from one index file', 'Take out its own start screen and navigation', 'The website accepts a session handed over'],
        ['Link into shell-app with yalc', 'Swap its login for the shell’s token, passed into its web view', 'Line up React Native and shared libraries'],
        ['Ask the shell for perks.active()', 'Show the active perk on the product page', 'Hide Style’s own header in the app'],
        ['Android back goes back in the web view', 'Keep its history across tab switches', 'Write down what was hard'],
      ],
    },
    {
      id: 'food', who: 'Dev 4', role: 'Food, bridge', app: 'food',
      cells: ['Food website runs, stubs', 'Message contract, CI build', 'Bridge in the shell', 'Food tab: a web view', 'Order again → the list'],
      tasks: [
        ['Read access to food-website, run it locally', 'Stubs for the login and Perks, in case access is late', 'A CI runner and the Android signing key'],
        ['Messages: token, perks.active, list.add', 'Android build of shell-app in CI', 'Share test builds with the team'],
        ['The shell answers web view messages', 'A small script that both websites load', 'A test for each message'],
        ['Food tab: a web view in the shell', 'Session cookie, so Food skips its login', 'Map Food’s old Flutter messages'],
        ['Order again sends list.add', 'A list tab in the shell', 'Write down what was hard'],
      ],
    },
  ],
  checkpoints: ['Every part runs', 'Contract agreed', 'Sign in once, tabs open', 'Whole journey on Android', 'Freeze 3pm, demo at 4'],
  learn: [
    { title: 'Session handoff', text: 'Do Style and Food skip their login?' },
    { title: 'Packaging', text: 'How hard is it to lift screens out of an app?' },
    { title: 'Cost', text: 'The size and start-up time the shell adds' },
    { title: 'Clashes', text: 'Native libraries that don’t fit together' },
  ],
  note: 'Four developers, Dev 1 to Dev 4, one on each part. None of them works on these apps today, so access is sorted the week before: repo access, test accounts, a login set up for the shell, and every part running on a laptop. While the others get their apps running, Dev 4 builds the stubs, so a late access never blocks anyone. Each owning team gives a one-hour walkthrough on day 1 morning and stays on call. The shell uses Perks’ React Native version, so Perks’ screens drop in without upgrades. Style may need an upgrade to match, which day 1 shows. Food comes in on day 2 through the shell’s own web view, using the session handover Style proved on day 1. If time is left: an iOS build from CI, or a Scan tab that shows the list.',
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
    title: 'One shell, four apps inside',
    text: 'Don’t throw away four working apps. Style, Perks and Scan are already React Native, so each moves into one React Native shell as a package. Food’s Flutter app only shows its website, so the shell shows that website itself. The shell does once what all four need: login, navigation, design system, networking and analytics.',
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
    title: 'Food and clothing in one plan',
    text: 'The customer sees one plan, even though two separate services sell the products. Each product says why it was picked.',
    demo: 'A simple points score over mock shopping history',
    real: 'A recommendation service using real history, with the customer’s consent',
    uses: ['api', 'recs', 'food', 'style'],
    merge: [
      { name: 'Food', now: 'Suggests only its own products.', together: 'Its products sit in one plan with Style’s, and open its website in the shell’s web view.' },
      { name: 'Style', now: 'Suggests only its own products.', together: 'Its products sit in the same plan, and open its own package.' },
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
    id: 'food', act: 'app', label: 'Food',
    title: 'The Food website, in the shell’s web view',
    text: 'Food’s Flutter app only framed its website, so it is gone. The same website now opens inside the one app, in the shell’s web view, already signed in. When something goes on the list, the website tells the shell, so the one list is shared across the app. Turn off “Shared sign-in” to see the website ask for its own login again.',
    demo: 'A React component that gets a token from the mock API and sends the shell a message',
    real: 'Food’s own website, loaded from food.shop.example in the shell’s web view. The shell hands it the session, and it talks to the shell through @shop/shell-sdk over postMessage',
    uses: ['bus', 'webview', 'api', 'identity'],
    merge: [
      { name: 'Food', now: 'A Flutter app that frames its website, with its own login.', together: 'The same website, in the shell’s web view. The Flutter app is removed.' },
      { name: 'List', now: 'Food’s list stays in Food. The store never sees it.', together: 'The website adds to the shell’s one list, which Scan takes into the store.' },
      { name: 'Releases', now: 'The website ships any day, but its app frame needs store releases.', together: 'The website still ships any day, with no store release at all.' },
    ],
    needs: [
      'The Food website fitted to a phone screen in the shell, without its own header and login',
      'The shell’s session handed to the web view, so the website is already signed in',
      'One agreed set of messages between the website and the shell, through @shop/shell-sdk',
      'Only food.shop.example allowed to load in the shell’s web view',
    ],
  },
  {
    id: 'style', act: 'app', label: 'Style',
    title: 'The Style app, moved in as a package',
    text: 'This is the Style app, inside the one app as a package. Its web view still shows the Style website’s own product page. It gets its sign-in from the shell, and tells the shell when something goes in the bag. Turn off “Shared sign-in” to see what happens if the apps are just bundled together.',
    demo: 'A React component that gets a token from the mock API',
    real: 'Style’s React Native app as a package in the shell. Its web view shows the Style website, given the shell’s session, and passes the website’s messages to the shell',
    uses: ['bus', 'modules', 'api', 'identity'],
    merge: [
      { name: 'Style', now: 'Its own app. Uses the shared login, but keeps its own session.', together: 'Its screens run inside the one app, already signed in.' },
      { name: 'Bag', now: 'Only the Style app knows what is in it.', together: 'The package tells the shell, so the count shows across the app.' },
      { name: 'Perks', now: 'Offers are kept apart from the Style app.', together: 'An activated offer shows on the matching product page.' },
    ],
    needs: [
      'Style’s app published as a package, without its own login and start screen, on the shell’s React Native version',
      'The shell’s design system used, so its pages look like the rest of the app',
      'One agreed set of messages between the websites and the shell',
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
      { name: 'Food, Style', now: 'Offers are handled apart from both shops.', together: 'The same offer shows on the matching product page.' },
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
      { name: 'Food', now: 'Its past orders stay in the Food app. The store never sees them.', together: 'What is ordered often, and the plan, go on the list taken into the store.' },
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
    text: 'Today each app tracks customers its own way, in its own store. In one app, every part sends the same kind of event, tied to the same customer ID. Journeys across services can be seen for the first time.',
  },
  {
    id: 'upkeep', act: 'better', label: 'Maintainability',
    title: 'Four teams, one app, no traffic jams',
    text: 'One app must not mean one giant team. A platform team owns the shell. Each service team keeps its own part and service, and ships changes behind its own flags without waiting for the others.',
  },
  {
    id: 'roadmap', act: 'better', label: 'Roadmap',
    title: 'Get there one step at a time',
    text: 'Each phase ships something customers can use, and the old apps keep working until the last one. The main risks are known, and each has a plan.',
  },
];

export const stepFor = (id) => STEPS.find((s) => s.id === id) || STEPS[0];
export const APP_SCREENS = new Set(['home', 'plan', 'food', 'style', 'perks', 'scan']);
