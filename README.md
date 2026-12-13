# My Astro Site 🚀

A website built with [Astro](https://docs.astro.build) and [Tailwind](https://tailwindcss.com/docs).

## 1. Start it up

Open a terminal in this folder (press Command + 5) and run:

```sh
nvm use
npm install
npm run dev
```

Now open **http://localhost:4321** in your browser.

Leave the terminal running. Every time you save a file, the page updates by itself.
To stop it, click in the terminal and press `Ctrl + C`.

## 2. Where things live

| File or folder            | What it does                                             |
| ------------------------- | -------------------------------------------------------- |
| `src/pages/`              | Every file here is a page. `about.astro` → `/about`      |
| `src/layouts/Layout.astro`| The bit every page shares: the menu bar and page title   |
| `src/components/`         | Reusable bits you can drop into any page, like `Card`    |
| `public/`                 | Pictures and files that are copied as they are           |

## 3. Make a new page

1. Make a file called `src/pages/about.astro`
2. Paste this in:

   ```astro
   ---
   import Layout from '../layouts/Layout.astro';
   ---

   <Layout title="About me">
     <p class="text-xl text-pink-600">Hello! This is my page.</p>
   </Layout>
   ```

3. Go to **http://localhost:4321/about**
4. Add it to the menu in `src/layouts/Layout.astro`

## 4. How an `.astro` file works

```astro
---
// TOP PART: JavaScript. Runs when the site is BUILT.
// Fetch data, make variables, import things.
const name = 'Sam';
---

<!-- BOTTOM PART: HTML. Use {curly brackets} to show your variables. -->
<h1 class="text-4xl font-bold">Hi {name}!</h1>
```

## 5. Styling with Tailwind

Add classes to change how things look:

- Colour: `text-red-500`, `bg-blue-200`
- Size: `text-sm`, `text-xl`, `text-4xl`
- Space: `p-4` (inside), `m-4` (outside)
- Round corners: `rounded-xl`
- Shadow: `shadow-lg`

Look up anything else at https://tailwindcss.com/docs

## 6. The example pages

Each one gets data from the internet in a different way:

| Page                            | Where the data comes from | When it gets fetched                       |
| ------------------------------- | ------------------------- | ------------------------------------------ |
| `src/pages/flights.astro`       | adsb.lol (live planes)    | When the site is built                     |
| `src/pages/pokemon/[name].astro`| PokeAPI                   | When built – makes **151 pages** from 1 file |
| `src/pages/postcode.astro`      | postcodes.io              | In the browser, when you click the button  |

Try: change the latitude and longitude in `flights.astro` to look at a different airport.

## 7. Put it on the internet

Save your work and send it to GitHub:

```sh
git add .
git commit -m "What I changed"
git push
```

A couple of minutes later your site is live at
**https://YOUR-GITHUB-NAME.github.io/REPO-NAME/**

Watch it happen in the **Actions** tab on GitHub. If there's a red ❌, click it to see what went wrong.

### Linking to your own pages

Because the site lives in a sub-folder on GitHub, write links like this:

```astro
<a href={`${import.meta.env.BASE_URL}about`}>About</a>
```

not `href="/about"`. Same for pictures in `public/`.

## Stuck?

- Error in the terminal? Read the last few lines – it usually says which file and line.
- Page blank? Check the terminal running `npm run dev` for red text.
- Everything weird? Stop the server (`Ctrl + C`) and run `npm run dev` again.

## One-time setup (for a grown-up)

1. Create a repo on GitHub and push this project to the `main` branch.
2. In the repo go to **Settings → Pages → Build and deployment → Source** and pick **GitHub Actions**.
3. Done. Every push to `main` deploys, and the site also rebuilds every 6 hours so the flights page stays fresh (see `.github/workflows/deploy.yml`).
