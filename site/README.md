# MyUI product site

The one page website for MyUI. It is built with MyUI itself: the components come from `src/` under the name `@rbbds/ui`, so the code reads like a real project.

## Run it

```bash
npm run site:dev      # local, with live reload
npm run site:build    # output in site/dist
npm run site:build:all  # the site plus Storybook in site/dist/docs (this is what Vercel runs)
npm run site:preview  # look at the build
```

## Where things live

| File | What |
| --- | --- |
| `src/content.ts` | All text, links, prices and the video. Change copy here. |
| `src/App.tsx` | The sections of the page. |
| `src/Showcase.tsx` | The live component examples. |
| `src/hooks.ts` | Theme, style, brand color and the motion helpers. |
| `src/site.css` | Layout and effects. Only MyUI tokens for color, radius, space and text. |

## Storybook on /docs

Vercel builds Storybook into `site/dist/docs`, so it lives on `www.myui.nl/docs/`. The links on the site point there (`LINKS.storybook` in `src/content.ts`). With `npm run site:dev` the folder `/docs` does not exist: run `npm run site:build:all` and `npm run site:preview` to see both.

`trailingSlash` in `vercel.json` sends `/docs` to `/docs/`. Storybook needs that slash to find its files.

## Add the product video

1. Put the MP4 and a poster image in `site/public`.
2. Fill in `VIDEO.src` and `VIDEO.poster` in `src/content.ts`.

With an empty `src` the page shows the "coming soon" frame.

The upright version for phones (4:5) goes in `VIDEO.mobile`. Screens up to 599 px wide show that one. With an empty `VIDEO.mobile.src` every screen gets the wide video.

The demo of the brand skill works the same way, with `SKILL_VIDEO` in `src/content.ts`. That video starts by itself without sound and plays in a loop.

## Motion on phones

With a mouse the hero follows the pointer (`usePointerVars`). Phones and tablets have no pointer, so `useDeviceMotionVars` in `src/hooks.ts` sets the same `--px` and `--py` from the scroll position, and from the tilt of the device when the browser gives it. iOS only gives the tilt after a press and a system question; the button text is `UI.tilt` in `src/content.ts`. You can only test the tilt on a real device over HTTPS, for example a Vercel preview.

## Deploy (Vercel, free)

Make a second Vercel project for the same GitHub repo:

1. Vercel: Add New, Project, import `rbbds/MyUI`.
2. Set **Root Directory** to `site`. Leave the rest as it is: `site/vercel.json` has the build settings.
3. Deploy. Every pull request gets its own preview link.

The Storybook project keeps using the `vercel.json` in the root.

## Rules

- Token first: no fixed colors, radius or spacing in `site.css`.
- Motion respects `prefers-reduced-motion`. Nothing moves by itself for more than a few seconds, except the component list, which has a pause button.
- Check with axe in Light and Dark and in Iris, Forest and Berry before you merge.
