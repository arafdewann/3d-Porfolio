# 3D portfolio example

An example portfolio you can make your own. Every personal detail is an X, so you can see where yours goes.

![The home page with a 3D computer, and the last page with Thor calling lightning](docs/preview.webp)

## How to use it

You need Node 22.

```bash
npm install
npm run dev
```

Then open `src/content.ts` and replace each X. That one file has all the text, links and projects. TypeScript tells you if something is missing.

- **Your pictures:** put them in `public` and add `image: { src: "/project-1.webp", alt: "What it shows" }` to a project.
- **Your colours:** change them at the top of `src/style.css`.
- **Your 3D model:** replace `public/pc.glb` with your own `.glb` file.
- **Page title and Google text:** change them in `index.html`.

## What's on it

- A 3D computer you can turn
- About, projects, journey and blog
- A last page with a storm. Press the button and Thor lifts his hammer and calls the lightning. There's thunder too, if you turn the sound on.

It works on phones, with a keyboard, and it stays calm for people who turn off animations.

## What's inside

| Folder | What it does |
|---|---|
| `src/content.ts` | All the words |
| `src/sections` | The parts of the page |
| `src/three` | The 3D computer |
| `src/storm` | Sky, rain, lightning, thunder and Thor |

It's made with TypeScript, three.js and Vite, with no framework.

```bash
npm test        # check the code and the content
npm run build   # make the finished site in dist
```

## Credits

- 3D computer: [Gaming Desktop PC](https://sketchfab.com/3d-models/gaming-desktop-pc-d1d8282c9916438091f11aeb28787b66) by [Yolala1232](https://sketchfab.com/Yolala1232), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). I made the file smaller. Please keep this credit if you use the model.
- Thor is drawn in code from the old Norse stories: red beard, iron gloves and a hammer shaped like the ones people wore in the Viking age.
- Fonts: Playfair Display and Lora, both under the SIL Open Font License.
