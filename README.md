# A Little Something

A small, responsive romantic gift site built with React and Vite.

## Personalize it

- The memory gallery is populated with the photos in `public/images/`. Update the `memories` list near the top of `src/App.jsx` to change image paths, descriptive alt text, dates, captions, and notes. For example, add `public/images/photo1.jpg` and set an entry's `image` to `/images/photo1.jpg`.
- Replace `[her name]` and `[your name]` in the hero and letter.
- Edit the `storyMoments` list with your own milestones. The dates and text are intentionally placeholders; no relationship events are assumed.
- Change the appreciation cards in the `reasons` list and the revealed message in the interactive question section.

Images in `public/` are served from the site root, so a file at `public/images/our-photo.jpg` uses the path `/images/our-photo.jpg`.

## Lily photography

The decorative lily photographs are bundled locally as optimized WebP files in `public/images/`. They are used under the Unsplash License:

- Pink Stargazer lily by [Pawel Czerwinski](https://unsplash.com/photos/selective-focus-photography-of-pink-stargazer-lily-flower-in-bloom-U5Bl72Brlhs) — `lily-stargazer.webp`
- White lily by [Natalia Bennett](https://unsplash.com/photos/a-close-up-of-a-white-lily-with-green-accents-DJW_aLWWqbY) — `lily-white.webp`
- Lily arrangement by [P Kara](https://unsplash.com/photos/close-up-of-pink-and-white-lilies-blooming-in-a-garden-Py06dBwxTJg) — `lily-bouquet.webp`
- Pink lily on a dark studio background by [Maria Lupan](https://unsplash.com/photos/a-single-pink-lily-in-a-glass-against-black-background-N3zEbk_rp0s) — `lily-pink-cutout.png` (background removed for transparent decorative placement)

## Run locally

```sh
npm install
npm run dev
```

Check the production build with `npm run build` and code style with `npm run lint`.
