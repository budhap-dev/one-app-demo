# One app demo

A small web app that shows how several shopping services could live in one phone app, next to a live view of the technology behind it.

Everything is made up: the shops, customers, prices and offers. Nothing is stored and nobody is charged.

## Run it on your computer

You need Node 20 or newer.

```
npm install
npm run dev
```

Open http://localhost:3000. Run `npm test` to check the mock API.

## Deploy to Vercel

1. Put this folder in a GitHub repository.
2. In Vercel, choose **Add New**, then **Project**, and import the repository.
3. Choose **Deploy**. `vercel.json` already holds the build settings.

## Show it in five minutes

Use **Next** or the left and right arrow keys to move between screens.

| Screen | Do this | Say this |
|---|---|---|
| Home | Switch from Maya to Owen, then back | One API call decides the whole home screen, so it changes without an app release. |
| Plan | Add the sun cream to the list | Two services sell these products, but the customer sees one list and knows why each item is there. |
| Perks | Activate the sun cream perk | Loyalty screens are simple, so they are quick to rebuild in the app. |
| Style | Show “Signed in as Maya”, then turn off **Sign-in handoff** | We can reuse the existing website, but only if sign-in carries across. |
| Scan | Scan the sun cream and milk, then finish | The perk follows the customer into the store, and the server sets every price. |

Two strong extras:

- **X-ray view** colours each part of the phone by where it comes from.
- **Recommendation service** pretends that service has failed. Customers see popular products, not an error.

## What is real and what is mocked

| Part | In this demo | In a real app |
|---|---|---|
| App screens | React in a browser | React Native |
| App API | Vercel functions in `api/` | One API in front of the existing services |
| Recommendations | A points score in `shared/engine.js` | A recommendation service, used with consent |
| Style website | A separate page in an iframe, using `postMessage` | The existing website in a React Native WebView |
| Sign-in handoff | A random ticket that nothing checks | A one-time code the website swaps for a session |
| Scanning | Tapping a product | The phone camera |
| Data | `shared/data.js` | The live services |

If the network drops, the app runs the same mock API inside the browser, so the demo keeps going.

## Where things are

| Folder | What it holds |
|---|---|
| `api/` | One Vercel function per request |
| `shared/` | Mock data, the mock API and the illustrations |
| `src/` | The phone app, the panel and the Style web page |
| `public/` | HTML pages and fonts (Fira Sans, under the Open Font License) |
| `scripts/` | Build, local server and tests |

To change the wording in the panel, edit `src/steps.js`.
