# Search and filtering

Study Station has two search paths. The header and full results page rank entries across the catalog. A collection search narrows the cards already on that page.

## Site search

[search.ts](../src/utils/search.ts) combines courses, resources, tutorials and channels in that order. It lowercases the query, applies Unicode normalization, removes combining accents, collapses whitespace and trims the ends. It applies the same treatment to searchable fields.

The whole phrase must occur within a field. A match takes the score of the first matching rule. Scores from different fields do not add up.

| Match                                              | Score |
| -------------------------------------------------- | ----: |
| Exact title or channel name                        |   100 |
| Title or channel name starts with the query        |    80 |
| Title or channel name contains the query elsewhere |    70 |
| Tags                                               |    50 |
| Category label, resource kind or channel handle    |    35 |
| Course provider or tutorial channel                |    25 |
| Description                                        |    12 |

For example, `MDN Web Docs` gives the resource with that exact title 100 points. `MDN` gives it 80 and `Web Docs` gives it 70. A tag match cannot increase any of those scores. Ties retain the original catalog order.

The [header overlay](../src/components/search/GlobalSearch.tsx) shows up to eight matches. The [results page](../src/pages/SearchResultsPage.tsx) shows the full list. A selected result normally opens an external destination. An upcoming course links back to its card on the Courses page.

## Collection search

| Collection | Text fields                                            | Ordering                                          |
| ---------- | ------------------------------------------------------ | ------------------------------------------------- |
| Courses    | Title, tags, provider                                  | Featured first, highest rating or title           |
| Resources  | Title, tags, kind                                      | File order                                        |
| Tutorials  | Title, tags, channel                                   | File order                                        |
| YouTubers  | Name, handle, description, specialty, categories, tags | Featured first, then file order within each group |

Category and level controls act as additional requirements. An entry may appear in site search through its description and disappear when you repeat the same query on Courses.

## Channel categories

[YouTubers](../src/pages/Youtubers.tsx) prepares the normalized text and featured order once when the page mounts. It recomputes category membership when the selected category changes. Typing in the channel search filters this subset.

The [selector](../src/components/ui/YoutuberCategoryFilter.tsx) lists categories by descending count, with alphabetical ties. Editing the menu search only changes the options shown. Selecting one writes its identifier to `?category=`. A missing or unrecognized identifier shows all categories.

Each option's count covers the whole directory. A channel can appear under multiple labels, so adding those counts will overstate the number of channels.

## Recent searches

Choosing a result in the overlay or submitting a query records the trimmed term if it contains at least two characters. Repeating a term moves it to the front, ignoring case. The [history hook](../src/hooks/useRecentSearches.ts) keeps six terms and uses local storage when available.

See [privacy](../PRIVACY.md) for clearing history and [testing](TESTING.md) for sample queries.
