// The presentation, one focused point ("beat") at a time. All of its wording is here.
//
// layout: title, act, phone, visual or finale.
// visual: which picture the beat shows (see VISUALS in present.jsx).
// phone:  the screen the live phone shows, for phone beats.
// step:   the matching step in Explore, opened by the Explore button.
// marks:  marker circles, underlines and arrows, drawn in order once the beat has settled.
//         target is an element's data-mark. note is handwritten next to it, on side, nudged by dx and dy.
// wait:   how long to let the beat animate before marking it, in milliseconds.
// hidden: true leaves the beat out of the presentation, keeping it here to bring back later.
// {name} is replaced by the current customer's first name.

export const PRESENT_ACTS = [
  { id: 'intro', label: 'Start' },
  { id: 'today', label: 'Today' },
  { id: 'merge', label: 'Bring them together' },
  { id: 'app', label: 'One app' },
  { id: 'better', label: 'Make it better' },
];

const ALL_BEATS = [
  {
    id: 'title', act: 'intro', layout: 'title', visual: 'merge-icons', step: 'today', wait: 2300,
    kicker: 'A demo with made-up shops, customers and prices',
    title: ['Four apps,', 'one app'],
    text: 'How Food, Style, Perks and Scan become one app that customers love, and that our teams can keep building.',
    marks: [{ target: 'title-one', shape: 'underline' }, { target: 'one-tile', shape: 'circle', note: 'where we’re\ngoing', side: 'left' }],
  },

  // Act 1: today
  {
    id: 'act-today', act: 'today', layout: 'act', number: '01', step: 'today',
    title: 'Today', text: 'Four apps that share only a login. Let’s look through a customer’s eyes first.',
  },
  {
    id: 'four-apps', act: 'today', layout: 'phone', phone: 'today', step: 'today', wait: 900,
    kicker: 'Today',
    title: '{name} has four of our apps on one phone',
    points: ['Food, for grocery orders online', 'Style, for clothes and home', 'Perks, for the balance and offers', 'Scan, for shopping in store'],
    marks: [{ target: 'sb-foot', shape: 'circle', note: '4 apps to find\nand keep updated', side: 'right' }],
  },
  {
    id: 'sign-in', act: 'today', layout: 'visual', visual: 'signins', step: 'today', wait: 1100,
    kicker: 'Today',
    title: 'One login, typed in four times',
    text: 'Each app asks for the same email and password, then keeps its own session.',
    marks: [
      { target: 'si-0', shape: 'circle' },
      { target: 'si-1', shape: 'circle' },
      { target: 'si-2', shape: 'circle' },
      { target: 'si-3', shape: 'circle', note: 'same login, 4 times!', side: 'bottom', dx: -90 },
    ],
  },
  {
    id: 'pains', act: 'today', layout: 'visual', visual: 'pains', step: 'today', wait: 1000,
    kicker: 'Today',
    title: 'Each app only knows about itself',
    text: 'So the customer does the joining up, and often gives up.',
    marks: [{ target: 'pain-list', shape: 'circle', note: 'the usual shop never reaches the store', side: 'bottom' }],
  },
  {
    id: 'stacks', act: 'today', layout: 'visual', visual: 'today-map', step: 'today', wait: 900,
    kicker: 'Behind the scenes',
    title: 'Four separate stacks',
    text: 'Different technology, different APIs, different data. A shared login is all they have in common.',
    marks: [
      { target: 'pair-web', shape: 'brace', note: 'mobile apps that show a website' },
      { target: 'pair-native', shape: 'brace', note: 'React Native, all the way' },
      { target: 'login', shape: 'circle', note: 'the only shared part', side: 'bottom' },
    ],
  },
  {
    id: 'business', act: 'today', layout: 'visual', visual: 'business', step: 'today', wait: 1000,
    kicker: 'For the business',
    title: 'Everything happens four times',
    text: 'Four of everything to build, run and pay for, and still no single view of the customer.',
    marks: [{ target: 'x4', shape: 'underline', note: '4× the cost', side: 'right' }],
  },

  // Act 2: bring them together
  {
    id: 'act-merge', act: 'merge', layout: 'act', number: '02', step: 'design',
    title: 'Bring them together', text: 'One app, built from the four we already have.',
  },
  {
    id: 'design', act: 'merge', layout: 'phone', phone: 'design', step: 'design', wait: 3300,
    kicker: 'Design',
    title: 'Design around *moments*, not teams',
    points: ['Home and the plan: picks from every shop', 'Style, Perks and Scan keep their own tabs', 'Food runs through Home, the plan and the list'],
    marks: [
      { target: 'design-plan', shape: 'circle', note: 'one plan,\nevery shop', side: 'right' },
      { target: 'design-tabs', shape: 'circle', note: 'a tab for each app.\nFood lives in Home', side: 'right', dy: -10 },
    ],
  },
  {
    id: 'options', act: 'merge', layout: 'visual', visual: 'options', step: 'tech', wait: 900,
    kicker: 'Technology',
    title: 'Don’t rebuild. Reuse.',
    text: 'Three ways to get to one app. The middle one keeps what already works.',
    marks: [{ target: 'option-pick', shape: 'circle', note: 'reuse most of the code', side: 'bottom' }],
  },
  {
    id: 'strip', act: 'merge', layout: 'visual', visual: 'build-strip', step: 'tech', wait: 3500, // shows today for 2.2s, then strips
    kicker: 'Technology · 1 of 4',
    title: 'Keep what customers use. *Remove* the rest.',
    text: 'Food’s Flutter app only frames its website, so it goes. Style, Perks and Scan keep their apps, and lose only their own login.',
    marks: [
      { target: 'sb-card-food', shape: 'underline', note: 'only the Flutter app goes', side: 'bottom' },
      { target: 'sb-cards-rn', shape: 'underline', note: 'three React Native apps, kept', side: 'bottom' },
    ],
  },
  {
    id: 'shell', act: 'merge', layout: 'visual', visual: 'build-shell', step: 'tech', wait: 2900,
    kicker: 'Technology · 2 of 4',
    title: 'Build one new *shell*',
    text: 'A new React Native app, owned by a platform team. It holds what every part shares, with tabs ready for Style, Perks and Scan.',
    marks: [{ target: 'sb-chips', shape: 'underline', note: 'built once, shared by all four', side: 'bottom' }],
  },
  {
    id: 'plug', act: 'merge', layout: 'visual', visual: 'build-plug', step: 'tech', wait: 2800,
    kicker: 'Technology · 3 of 4',
    title: 'Plug them in, *two ways*',
    text: 'Style, Perks and Scan are built in as packages. Food’s website loads into the shell’s web view. Both websites still ship without a store release.',
    marks: [
      { target: 'sb-web-food', shape: 'circle', note: '1. the shell’s web view', side: 'bottom', dy: 50 },
      { target: 'sb-slots-pkg', shape: 'underline', note: '2. three packages, built in', side: 'bottom', dy: 50 },
    ],
  },
  {
    id: 'ship', act: 'merge', layout: 'visual', visual: 'build-ship', step: 'tech', wait: 2400,
    kicker: 'Technology · 4 of 4',
    title: 'One app in the *stores*',
    text: 'The shell builds one .aab for Google Play and one .ipa for the App Store, under the busiest app’s ID. The other three apps send customers to it in a last update, then close.',
    marks: [
      { target: 'sb-ship-2', shape: 'circle', note: 'customers just update', side: 'bottom', dx: -150 },
      { target: 'sb-ship-3', shape: 'underline', note: 'then close', side: 'bottom' },
    ],
  },
  {
    id: 'repos', act: 'merge', layout: 'visual', visual: 'repos', step: 'tech', wait: 1600,
    kicker: 'Technology',
    title: 'Every team keeps its *repo*',
    text: 'Style, Perks and Scan publish versioned packages. Food and Style keep deploying their websites. A new shell repo pins the packages and builds the app.',
    marks: [
      { target: 'repo-out', shape: 'circle', note: 'one build, one signing key', side: 'bottom' },
      { target: 'repo-scan', shape: 'none', note: 'pinned versions, not copied code', side: 'bottom' },
    ],
  },
  {
    id: 'binary', act: 'merge', layout: 'visual', visual: 'binary', step: 'tech', wait: 1500,
    kicker: 'Technology',
    title: 'Inside the one app build',
    text: 'Native code and the shell’s JavaScript go into the build. The Food and Style websites stay on the web, so they still ship without a store release.',
    marks: [{ target: 'bin-outside', shape: 'underline', note: 'ships any day, no store release', side: 'bottom' }],
  },
  {
    id: 'contract', act: 'merge', layout: 'visual', visual: 'contract', step: 'tech', wait: 1500,
    kicker: 'Technology',
    title: 'One SDK, two ways in',
    text: 'The shell offers a small set of calls. Style, Perks and Scan make them directly. Food’s website makes the same calls from its web view.',
    marks: [{ target: 'ct-sdk', shape: 'underline', note: 'the only thing every team shares', side: 'bottom' }],
  },
  {
    id: 'login', act: 'merge', layout: 'visual', visual: 'login', step: 'tech', wait: 1200,
    kicker: 'Technology',
    title: 'Sign in once. Every part knows it’s you.',
    text: 'The shell keeps one secure token, and hands each part the access it needs.',
    marks: [{ target: 'login-module', shape: 'circle', note: 'no second login, ever', side: 'bottom' }],
  },
  {
    id: 'arch', act: 'merge', layout: 'visual', visual: 'arch', step: 'arch', wait: 1400,
    kicker: 'Architecture',
    title: 'One front door for every screen',
    text: 'The app talks to one app API. The services behind it stay where they are.',
    marks: [{ target: 'api', shape: 'circle', note: 'one request per screen', side: 'right' }],
  },

  // Act 3: the one app, live
  {
    id: 'act-app', act: 'app', layout: 'act', number: '03', step: 'home',
    title: 'One app', text: 'Live from here on. Everything on the phone can be tapped.',
  },
  {
    id: 'home', act: 'app', layout: 'phone', phone: 'home', step: 'home', wait: 900,
    kicker: 'Home',
    title: 'A home screen chosen for {name}',
    points: ['A plan picked from all four shops', 'The Perks balance, always in view', 'One request builds the whole screen'],
    marks: [
      { target: 'hero', shape: 'circle', note: 'picked\njust for {name}', side: 'right', dy: 30 },
      { target: 'balance', shape: 'circle', note: 'from Perks', side: 'right' },
    ],
  },
  {
    id: 'plan', act: 'app', layout: 'phone', phone: 'plan', step: 'plan', wait: 900,
    kicker: 'Plan',
    title: 'Food and Style, in one plan',
    points: ['Every pick says why it was chosen', 'Food items open Food’s website', 'Style items open the Style package'],
    marks: [{ target: 'reason', shape: 'underline', note: 'why it was picked', side: 'right' }],
  },
  {
    id: 'food', act: 'app', layout: 'phone', phone: 'food', step: 'food', wait: 1300,
    kicker: 'Food',
    title: 'Food’s own website, in the shell’s *web view*',
    points: ['No Flutter app: the website, loaded at run time', 'Signed in by the shell, with no second login', 'Add to my list puts it on the one shared list'],
    marks: [
      { target: 'food-signed-in', shape: 'underline', note: 'signed in\nby the shell', side: 'right' },
      { target: 'food-add', shape: 'circle', note: 'tap to add', side: 'right' },
    ],
  },
  {
    id: 'style', act: 'app', layout: 'phone', phone: 'style', step: 'style', wait: 1300,
    kicker: 'Style',
    title: 'The Style shop, already signed in',
    points: ['Style’s own app, moved in as a package', 'Its web view is signed in by the shell', 'The saved size is already chosen'],
    marks: [{ target: 'signed-in', shape: 'circle', note: 'no second login', side: 'right' }],
  },
  {
    id: 'perks', act: 'app', layout: 'phone', phone: 'perks', step: 'perks', wait: 900,
    kicker: 'Perks',
    title: 'Activate a perk once. It works everywhere.',
    points: ['It shows on the matching Food or Style product', 'It counts at the till on the next scan', 'Money back lands as soon as the shop is finished'],
    marks: [{ target: 'activate', shape: 'circle', note: 'tap Activate', side: 'right' }],
  },
  {
    id: 'scan', act: 'app', layout: 'phone', phone: 'scan', step: 'scan', wait: 900,
    kicker: 'Scan',
    title: 'The list comes into the store',
    points: ['Scan ticks off the list made at home', 'Perks apply as each item is scanned', 'The server sets every price, never the phone'],
    marks: [{ target: 'aisle', shape: 'circle', note: 'tap to scan', side: 'right' }],
  },

  // Act 4: make it better
  {
    id: 'act-better', act: 'better', layout: 'act', number: '04', step: 'recs',
    title: 'Make it better', text: 'One app is where the real value starts.',
  },
  {
    id: 'recs', act: 'better', layout: 'visual', visual: 'ladder', step: 'recs', wait: 1200,
    kicker: 'Recommendations',
    title: 'Picks that see the whole customer',
    text: 'One customer ID across every shop, used with consent. Start simple, and add more as it proves itself.',
    marks: [{ target: 'rung-here', shape: 'circle', note: 'from one shop to all shops', side: 'bottom' }],
  },
  {
    id: 'data', act: 'better', layout: 'visual', visual: 'data', step: 'data', wait: 1700,
    kicker: 'Data',
    title: 'One stream of events, one view of the customer',
    text: 'Every part of the app sends the same kind of event, so journeys across shops can be seen for the first time.',
    marks: [{ target: 'platform', shape: 'circle', note: 'all data in one place', side: 'top' }],
  },
  {
    id: 'teams', act: 'better', layout: 'visual', visual: 'teams', step: 'upkeep', wait: 1200,
    kicker: 'Maintainability',
    title: 'Four teams, one app, no traffic jams',
    text: 'A platform team owns the shell. Each service team keeps its own part and ships it on its own.',
    marks: [
      { target: 'team-row', shape: 'underline', note: 'each team ships on its own schedule', side: 'bottom' },
    ],
  },
  {
    id: 'roles', act: 'better', layout: 'visual', visual: 'roles', step: 'upkeep', wait: 1200,
    kicker: 'Ways of working',
    title: 'Business, dev and QA keep their own pace',
    text: 'Each shop keeps its own people. They meet only where the app is shared, on a steady rhythm.',
    marks: [
      { target: 'rhythm-0', shape: 'underline', note: 'no app store wait', side: 'bottom', dy: -24 },
      { target: 'rhythm-1', shape: 'underline', note: 'one release train for all', side: 'bottom', dy: -24 },
    ],
  },
  {
    id: 'releases', act: 'better', layout: 'visual', visual: 'releases', step: 'upkeep', wait: 1600,
    kicker: 'Releases',
    title: 'Three ways to ship, one weekly *train*',
    text: 'How fast a change reaches customers depends on what it touches. Only native changes wait for the stores.',
    marks: [
      { target: 'when-web', shape: 'circle', note: 'no store, no train', side: 'top', dx: 60 },
      { target: 'train-1', shape: 'underline', note: 'the train never waits for a late team', side: 'bottom', dy: -28 },
    ],
  },
  {
    id: 'roadmap', act: 'better', layout: 'visual', visual: 'roadmap', step: 'roadmap', wait: 1800,
    kicker: 'Roadmap',
    title: 'Get there one step at a time',
    text: 'Each phase ships something customers can use. The old apps keep working until the last one.',
    marks: [{ target: 'phase-1', shape: 'underline', note: 'start here', side: 'bottom' }],
  },
  {
    id: 'risks', act: 'better', layout: 'visual', visual: 'risks', step: 'roadmap', wait: 1000,
    kicker: 'Roadmap',
    title: 'The risks are known, and each has a plan',
    text: 'None of them is new. Each has been solved before, with tools we can use from day one.',
    marks: [{ target: 'risk-0', shape: 'circle', note: 'the one to watch', side: 'bottom' }],
  },
  {
    // Hidden while the hackathon is planned separately. Remove hidden to show it again.
    id: 'hackathon', hidden: true, act: 'better', layout: 'visual', visual: 'hackathon', step: 'roadmap', wait: 1600,
    kicker: 'Hackathon',
    title: 'Two days to *prove* it',
    text: 'Four developers, a thin slice of the one app, on real phones, from the code we already have. Enough to find out what is easy and what is hard.',
    marks: [
      { target: 'hk-demo-3', shape: 'circle', note: 'the moment that sells it', side: 'top' },
      { target: 'hk-skip', shape: 'underline', note: 'day 3 and later', side: 'bottom', dy: -20 },
    ],
  },
  {
    id: 'hackathon-plan', hidden: true, act: 'better', layout: 'visual', visual: 'hackathon-plan', step: 'roadmap', wait: 1600,
    kicker: 'Hackathon',
    title: 'Four developers, four half-days',
    text: 'One developer on each part. Access is sorted the week before, and a checkpoint every half-day keeps the demo safe.',
    marks: [
      { target: 'hp-learn', shape: 'underline', note: 'this shapes the roadmap', side: 'bottom', dy: -34 },
    ],
  },
  {
    id: 'finale', act: 'better', layout: 'finale', step: 'roadmap', wait: 1600,
    title: 'Four apps become one',
    chips: ['One download', 'One login', 'One list', 'One balance', 'One view of the customer'],
    text: 'Questions? Open Explore to try every part of it.',
    marks: [{ target: 'chip-last', shape: 'circle', note: 'the real prize', side: 'right' }],
  },
];

export const BEATS = ALL_BEATS.filter((b) => !b.hidden);
