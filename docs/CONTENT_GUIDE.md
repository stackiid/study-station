# Maintaining the catalog

The catalog lives in [src/data](../src/data). Each file exports a typed array. Edit the appropriate record, run the [checks](TESTING.md) and rebuild the site. The collection page and site search read the same data.

## Before adding a listing

1. Search for the destination and creator to avoid duplicates. Edit an existing record in place if only its title or address changed.
2. Open the public destination without signing in. Check the title, author, access requirements and permission to share.
3. Choose a stable, unique `id`. A short lowercase identifier with hyphens works well in card anchors.
4. Write a description that names the subject and what the learner can do with it. Add relevant search terms that do not already appear in the title.

## Courses, resources and tutorials

Use a `category` identifier from [categories.ts](../src/data/categories.ts). Each entry also needs `id`, `type`, `title`, `description`, `url` and `tags`. The [type definitions](../src/types/index.ts) describe the complete records.

| File                                     | Additional fields                                   | Existing example                |
| ---------------------------------------- | --------------------------------------------------- | ------------------------------- |
| [courses.ts](../src/data/courses.ts)     | `level`, `provider`, `source`, `image` and `rating` | `master-dsa-cpp`                |
| [resources.ts](../src/data/resources.ts) | `kind`, a short label such as Documentation         | `mdn-web-docs`                  |
| [tutorials.ts](../src/data/tutorials.ts) | `channel` and `image`                               | `python-tutorial-for-beginners` |

Course levels are `beginner`, `intermediate`, `advanced` and `all-levels`. Ratings use a five-point scale. When `comingSoon` is true, the card hides the rating and uses the record's URL for **Notify me**. Verify that destination before publishing.

For a local thumbnail, place the file in `public/images/courses/` or `public/images/tutorials/`. Use [assetPath](../src/utils/assets.ts) to include the deployment path.

```ts
assetPath("/images/tutorials/python-tutorial.jpg")
```

## YouTube channels

Use [youtubers.ts](../src/data/youtubers.ts). Compare a new entry with `code-with-harry`. Set `type` to `"youtuber"` and supply the channel name, public handle with `@`, description, avatar, `channelUrl`, categories and tags. Use `knownFor` to describe a signature series or specialty. Omit subscriber and video counts if you cannot verify them. They are manual snapshots.

A channel accepts multiple display labels. The [category helper](../src/utils/youtuberCategories.ts) derives URL identifiers from these labels and counts each occurrence. Use each label only once per channel. Reuse the existing spelling and check for collisions when adding a label.

| Label           | URL identifier    |
| --------------- | ----------------- |
| Web Development | `web-development` |
| UI/UX           | `ui-ux`           |
| Node.js         | `node-js`         |

Renaming the last occurrence of a label can break a saved filter. Open the old and new URLs during review.

## Featured entries

The home page takes the first four featured courses, six featured resources and three featured tutorials in file order. Featured channels appear first in the directory. Set `featured` only when the listing belongs in that placement.

## Verify the edit

Check the card on a narrow screen, search by title and tag, and open the relevant category. Confirm that the destination belongs to the expected creator. For a new channel, also search by handle and reload a category link. Run `npm run lint` and `npm run build` before submitting.
