# Study Station

[Open Study Station](https://stackiid.github.io/study-station/) · [User guide](docs/USER_GUIDE.md) · [Suggest a resource](SUPPORT.md#suggest-a-resource) · [Contribute](CONTRIBUTING.md) · [MIT license](LICENSE)

Study Station brings courses, developer resources, video tutorials and YouTube channels into one searchable directory. Search for a topic across the catalog or use a collection's filters to narrow your choices. Open a result to study on the creator's site.

Browsing is free and requires no account. Providers control access to the materials they host.

[Browse the catalog](#browse-the-catalog) · [Search](#search) · [Channel filters](#channel-filters) · [Run locally](#run-locally) · [How it works](#how-it-works) · [Deployment](#deployment) · [Documentation](#documentation)

## Browse the catalog

| Collection                                                      | Contents                             | Useful filters                               |
| --------------------------------------------------------------- | ------------------------------------ | -------------------------------------------- |
| [Courses](https://stackiid.github.io/study-station/courses)     | 9 courses and 1 upcoming listing     | Category, level, provider search and sorting |
| [Resources](https://stackiid.github.io/study-station/resources) | 65 references, tools and communities | Category, name, tags and resource type       |
| [Tutorials](https://stackiid.github.io/study-station/tutorials) | 4 video walkthroughs                 | Category, title, tags and channel            |
| [YouTubers](https://stackiid.github.io/study-station/youtubers) | 82 channels across 80 categories     | Category, name, handle and topic             |

The first three collections share eight categories. Each channel can cover several subjects, so its categories come from the labels on its own card.

```mermaid
flowchart TD
  A{"Choose a format"} -->|Reference| B["Resources"]
  A -->|Lessons| C["Courses by level"]
  A -->|Video| D{"Choose by creator?"}
  D -->|Yes| E["Channels"]
  D -->|No| F["Tutorials"]
  B --> G["Open the provider"]
  C --> G
  E --> G
  F --> G
```

## Search

Press `/` outside a text field or select search in the header. Try [Python](https://stackiid.github.io/study-station/search?q=Python) to compare tutorials, tools and channels. The overlay lists up to eight results. Use the arrow keys to highlight one, or press Enter without a selection to see all matches.

```mermaid
flowchart LR
  A["Enter a phrase"] --> B{"Matches?"}
  B -->|No| C["Refine search"]
  C --> A
  B -->|Yes| D["Top eight"]
  D -->|Select| E["Open listing"]
  D -->|See all| F["Full results"]
```

A title match ranks above a tag or description match. Search treats the query as one phrase, so shortening it can help when a full sentence returns nothing. See [search behavior](docs/SEARCH.md) for fields, weights and examples.

## Channel filters

Open [Web Development](https://stackiid.github.io/study-station/youtubers?category=web-development) and enter `CodeWithHarry` in the channel search. Clear the text to see the full category again. Copy the page address to share that category.

```mermaid
flowchart TD
  A["Category selection"] --> C["Filter the directory"]
  B["Channel search"] --> C
  C --> D{"Matches?"}
  D -->|Yes| E["Show featured channels first"]
  D -->|No| F["Change or reset filters"]
  F --> C
```

The category menu shows totals for the entire directory. The count above the cards reflects both filters. The text you type inside the menu only narrows the list of categories.

## Run locally

Use Node.js 24 and npm. The locked Vite package also accepts Node.js 20.19 or later in the 20.x line, or 22.12 and above.

```sh
git clone https://github.com/stackiid/study-station.git
cd study-station
npm ci
npm run dev
```

If you downloaded a ZIP, open the extracted folder containing [package.json](package.json) and start with `npm ci`. Open the address printed by Vite. Local browsing requires no credentials or environment file.

| Command           | Purpose                                                      |
| ----------------- | ------------------------------------------------------------ |
| `npm run dev`     | Start the development server                                 |
| `npm run lint`    | Check the source with Oxlint                                 |
| `npm run build`   | Run TypeScript checks and produce the static site in `dist/` |
| `npm run preview` | Serve the most recent build locally                          |

The contact form sends real submissions to Formspree. Use the [local testing procedure](docs/TESTING.md#contact-form) to check the form without sending a message.

## How it works

The React application reads typed records from [src/data](src/data). Vite packages those records with the client. Each browser searches its own copy, so editing a listing requires a new build. Only recent searches use browser storage.

| Area              | Implementation                                                                                        |
| ----------------- | ----------------------------------------------------------------------------------------------------- |
| Routes and layout | [React Router route table](src/App.tsx) and [shared layout](src/components/layout/Layout.tsx)         |
| Catalog           | [TypeScript interfaces](src/types/index.ts), [data files](src/data) and [cards](src/components/cards) |
| Discovery         | [Search scoring](src/utils/search.ts) and [channel category counts](src/utils/youtuberCategories.ts)  |
| Presentation      | [Tailwind CSS theme](src/index.css), Sora, Manrope and Font Awesome                                   |
| Motion            | GSAP for page elements and Framer Motion for filtered grids                                           |

## Deployment

[GitHub Actions](.github/workflows/deploy.yml) publishes the project at [stackiid.github.io/study-station](https://stackiid.github.io/study-station/). The workflow sets the project path during the build and supplies a fallback page for direct links.

```mermaid
flowchart LR
  A["Push to main"] --> C["Install and lint"]
  B["Manual run"] --> C
  C -->|Pass| D["Build"]
  C -->|Fail| E["Stop"]
  D -->|Fail| E
  D -->|Pass| F["Add fallback"]
  F --> G["Publish"]
```

The repository also includes [Netlify](netlify.toml) and [Vercel](vercel.json) configuration for domain-root hosting. See [deployment](docs/DEPLOYMENT.md) for base paths, social previews and direct-link checks.

## Documentation

| Guide                                  | Use it to                                                          |
| -------------------------------------- | ------------------------------------------------------------------ |
| [User guide](docs/USER_GUIDE.md)       | Find a course, save a filtered link or clear recent searches       |
| [Content guide](docs/CONTENT_GUIDE.md) | Add a listing and check its links, tags and category               |
| [Architecture](docs/ARCHITECTURE.md)   | Trace a route from the entry point to a card                       |
| [Search](docs/SEARCH.md)               | Explain why an entry appears or ranks higher                       |
| [Interface](docs/INTERFACE.md)         | Work with shared styles, responsive controls and keyboard behavior |
| [Testing](docs/TESTING.md)             | Check the catalog, filters and built site                          |
| [Deployment](docs/DEPLOYMENT.md)       | Publish under a project path or at a domain root                   |

[Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Privacy](PRIVACY.md) · [Security reports](SECURITY.md)

## License

The [MIT license](LICENSE) covers the Study Station code, original design and site content. Linked materials remain the property of their creators and providers.
