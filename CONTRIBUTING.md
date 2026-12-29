# Contributing to Study Station

For a broken link or a suggested resource, [send the listing details](SUPPORT.md). A code change is optional. Report security concerns [privately](SECURITY.md).

## Work locally

Follow the [setup instructions](README.md#run-locally). Create a branch for one change and keep generated files such as `dist/` and `node_modules/` out of the commit.

| Change                       | Start here                                                | Check before submitting                                              |
| ---------------------------- | --------------------------------------------------------- | -------------------------------------------------------------------- |
| Course, resource or tutorial | [Content guide](docs/CONTENT_GUIDE.md)                    | The listing opens the intended content and uses an existing category |
| Channel or topic             | [Channel records](docs/CONTENT_GUIDE.md#youtube-channels) | The handle, category totals and filtered link agree                  |
| Ranking or matching          | [Search](docs/SEARCH.md)                                  | A query that should match and one that should miss                   |
| Layout or controls           | [Interface](docs/INTERFACE.md)                            | Keyboard operation and a narrow viewport                             |
| Hosting                      | [Deployment](docs/DEPLOYMENT.md)                          | Both a direct route and a local image load under the project path    |

## Submit a change

1. Run `npm run lint` and `npm run build`.
2. Run `npm run preview` and repeat the relevant [browser checks](docs/TESTING.md).
3. In the pull request, describe the issue, the changed behavior and how to reproduce the result. For catalog edits, include the creator's public source link.

Keep IDs stable when correcting titles. Check whether a category label already exists before adding a spelling variant. Include only assets you have permission to distribute. The [project license](LICENSE) describes which material belongs to Study Station.
