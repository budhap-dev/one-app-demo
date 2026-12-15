# One app demo

A small web app that tells one story in four acts: four separate shopping apps today, how to bring them together, the one app itself, and how to make it better. On a laptop it opens as a presentation, one point at a time, with hand-drawn marks on what matters. **Explore** opens the full page: a clickable phone next to a live view of the design and technology behind it.

Everything is made up: the shops, customers, prices and offers. Nothing is stored and nobody is charged.

## Run it on your computer

You need Node 20.19 or newer.

```
npm install
npm run dev
```

Open http://localhost:3000. Changes show as soon as you save:

- Changes to styles and screens appear straight away, and the demo keeps its place.
- Changes to wording in `src/steps.js` reload the page, but it stays on the same step.

Each beat and step has its own address, such as http://localhost:3000/#present/12 or http://localhost:3000/#arch, which is handy for jumping straight to one.

Other commands:

- `npm test` checks the mock API.
- `npm run preview` builds the site and serves it as it will be on Vercel.

## Deploy to Vercel

1. Put this folder in a GitHub repository.
2. In Vercel, choose **Add New**, then **Project**, and import the repository.
3. Choose **Deploy**. `vercel.json` already holds the build settings: Vite builds the site into `dist/`, and Vercel runs the files in `api/` as functions.

## Present it

Open the site on the laptop and press **F** for full screen. There are 35 beats in four acts. Each one shows a single point, then circles, underlines and notes draw onto what matters, so wait a moment before moving on.

| Key | Does |
|---|---|
| Right arrow, Page Down or Space | Next beat. A clicker usually sends Page Down |
| Left arrow or Page Up | Back |
| Home, End | First or last beat |
| F | Full screen |
| E | Explore, on the matching step |
| R | Draw this beat's marks again |

In act 3 the phone is live: tap it while you talk. Use **Light**, **Dark** or **Auto** at the top to match the room. Dark suits a dim room or a projector.

To take questions, press **Explore** on the last beat. **Back to the presentation** returns to where you were.

To change what a beat says or where its marks go, edit `src/beats.js`.

## Explore it in ten minutes

Use **Next** or the left and right arrow keys to move through the 13 steps.

| Act | Step | Do this | Say this |
|---|---|---|---|
| 1 Today | Four apps | Open Food and add to the basket. Open Perks and activate an offer. Then open Style and Scan. | Four apps, one login, and nothing else shared. Watch the problems light up. |
| 2 Bring them together | Design | Let the four icons merge | Organise around what customers do, not around the four teams. |
| | Technology | Let the diagram play its five stages: keep and remove, build the shell, plug them in, ship. Press a stage to go back to it. Point at the recommended option | Keep what customers use. Only Food’s Flutter app goes, and its website stays. A new React Native shell holds what all four share. Style, Perks and Scan are built in as packages, Style with its own web view, and Food’s website loads into the shell’s web view. |
| | Architecture | Press **Today**, then **One app** | One front door, services unchanged, events instead of wiring. |
| 3 One app | Home | Switch from Maya to Owen, then back | One request decides the whole home screen. |
| | Plan | Point at the reason under each pick | Food and Style products in one plan, each with a reason. Food items open Food’s website; Style items open the Style package. |
| | Food | Add the sun cream to the list, then turn off **Shared sign-in** | No Flutter app any more: Food’s own website, in the shell’s web view, signed in by the shell. It tells the shell what goes on the one list. |
| | Style | Choose a size and add to bag, then turn off **Shared sign-in** | Style’s own app moves in as a package. Its web view shows the Style website, signed in through the shell. |
| | Perks | Activate the sun cream perk | The Perks app’s own screens move in as they are. |
| | Scan | Scan the sun cream and milk, then finish | The list and the perk follow the customer into the store. |
| 4 Make it better | Recommendations, Data, Maintainability, Roadmap | Let each step animate | Picks across all shops, one stream of events, teams that ship behind their own flags, and five phases to get there, with a plan for each risk. |

The theme buttons are at the top of the controls too.

Two strong extras in act 3. Each switch shows only on the steps where it changes something:

- **X-ray view** colours each part of the phone by the app it comes from.
- **Recommendation service** pretends that service has failed. Customers see popular products, not an error.

## What is real and what is mocked

| Part | In this demo | In a real app |
|---|---|---|
| App screens | React in a browser | A React Native shell. Style, Perks and Scan move in as packages, and the Food website opens in the shell’s web view |
| App API | Vercel functions in `api/` | One API in front of the existing services |
| Recommendations | A points score in `shared/engine.js` | A recommendation service, used with consent |
| Food website | A React component inside the phone that sends the shell messages | Food’s own website at food.shop.example, in the shell’s web view, talking to the shell through `@shop/shell-sdk` |
| Style package | A React component inside the phone | Style’s React Native app as a package, showing the Style website in its own web view |
| Shared sign-in | A random token that nothing checks | The shell’s login, swapped by the app API for a token only one service accepts |
| Scanning | Tapping a product | The Scan app’s own scanner, moved into the shell |
| Data | `shared/data.js` | The live services |

If the network drops, the app runs the same mock API inside the browser, so the demo keeps going.

## Where things are

| Folder | What it holds |
|---|---|
| `api/` | One Vercel function per request |
| `shared/` | Mock data, the mock API and the illustrations |
| `src/` | The phone, the panel and the story around them |
| `index.html` | The page that loads the app |
| `public/` | Fonts (Fira Sans, and Caveat for the marker notes, both under the Open Font License) |
| `scripts/` | Tests |
| `prompts/` | A prompt for building the React Native shell with a coding assistant |
| `vite.config.js` | Build settings, and the mock API for local running |

To change any wording in Explore, edit `src/steps.js`. For the presentation, edit `src/beats.js`.
