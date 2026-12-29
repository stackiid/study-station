# Application architecture

Study Station is a client-rendered React application. Vite packages the interface and catalog into static files. The browser handles routing, filtering and search. The contact form sends submissions directly to Formspree.

## From a URL to a page

1. [index.html](../index.html) supplies the root element, icons, font links and shared social metadata.
2. [main.tsx](../src/main.tsx) mounts React in strict mode and imports the global stylesheet.
3. [Root.tsx](../src/Root.tsx) configures `BrowserRouter` with Vite's base path, sets motion preferences and manages the initial loader.
4. [App.tsx](../src/App.tsx) matches a page inside [Layout](../src/components/layout/Layout.tsx). The header and footer surround the route outlet. Changes to the pathname trigger a transition when motion is enabled.

| Route relative to the base path        | Responsibility                                             |
| -------------------------------------- | ---------------------------------------------------------- |
| `/`                                    | Featured entries, category totals and links to collections |
| `/courses`, `/resources`, `/tutorials` | Collections with one shared category model                 |
| `/youtubers`                           | Channel directory with its own set of labels               |
| `/search`                              | All matches for the `q` parameter                          |
| `/contact`                             | Contact options and the submission form                    |
| `/privacy`, `/terms`, `/cookies`       | Site policies                                              |
| Other paths                            | The application's missing-page screen                      |

Keep [navigation links](../src/data/navigation.ts) and the route table in sync. A fresh request for a nested path also depends on the host's [fallback behavior](DEPLOYMENT.md#direct-links).

## How catalog records reach the interface

The [shared types](../src/types/index.ts) identify each record by its `type` field. Collection pages read their own arrays. [Site search](../src/utils/search.ts) combines all four arrays at module load. Display components in [cards](../src/components/cards) receive individual records as props.

[Home category counts](../src/utils/categoryCounts.ts) combine courses, resources and tutorials. Selecting a home category opens Courses, so its card count can exceed the number of courses shown. Channel counts are separate because a channel can have multiple labels.

## State ownership

| State                                     | Owner                                                               | Lifetime                                        |
| ----------------------------------------- | ------------------------------------------------------------------- | ----------------------------------------------- |
| Collection category                       | Router query parameter `category`                                   | Persists in the URL                             |
| Full results query                        | Search page initialized from `q`                                    | Included in the URL as the field changes        |
| Channel search, course level and sorting  | Collection components                                               | Current page                                    |
| Category menu text and highlighted option | [Channel selector](../src/components/ui/YoutuberCategoryFilter.tsx) | Reset when reopened                             |
| Recent search terms                       | [useRecentSearches](../src/hooks/useRecentSearches.ts)              | Up to six terms in local storage when available |

## Contact submissions

[Contact](../src/pages/Contact.tsx) validates the name, email and message before constructing `FormData`. It posts to the endpoint in [site.ts](../src/data/site.ts). The submit button is disabled while the request is pending. A successful response clears the values. On an error the form keeps the message for another attempt.

See [privacy](../PRIVACY.md) for external requests and [testing](TESTING.md) for a local check that avoids sending mail.
