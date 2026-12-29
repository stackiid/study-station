# Testing Study Station

Run the checks from the project root. The repository provides lint and build scripts. The browser checks below cover interactions that those scripts cannot verify.

```sh
npm ci
npm run lint
npm run build
npm run preview
```

Open the address printed by Vite. Repeat the main interactions at a phone width and a desktop width. Check both ordinary and reduced motion.

## Channel filters

| Action                                 | Expected result                                                                         |
| -------------------------------------- | --------------------------------------------------------------------------------------- |
| Open `/youtubers`                      | The channel search and a single category button appear above the cards                  |
| Open **All categories** and type `web` | The menu narrows without changing the cards                                             |
| Choose **Web Development**             | The address contains `?category=web-development`. The card count matches the menu total |
| Search for `@CodeWithHarry`            | The channel remains visible and the category stays selected                             |
| Clear the channel search               | The full category returns                                                               |
| Search for `zz-no-channel-zz`          | The empty state offers a reset                                                          |
| Select **Reset all filters**           | Both filters clear and the full directory returns                                       |
| Go back, go forward and reload         | The category follows the address                                                        |

Use the keyboard to select an option near the end of the list. Reopen the menu and check that the selected row is visible. Type an unmatched category name, press Enter, then Escape. The previous selection should remain intact. On a phone, check that the search field and options stay reachable with the keyboard open.

## Site search

1. Press `/` outside a text field and enter `MDN Web Docs`. Check that the exact title ranks first.
2. Press Enter without highlighting a result. The full results address should contain the query.
3. Search for `Python` and check that multiple collections appear. Use Escape to dismiss the overlay.
4. Reopen the empty overlay and clear recent searches. Reload and confirm that the cleared list stays empty.
5. Disable browser storage and repeat a search. Results should still appear.

## Catalog cards

Check the course level filter and all three sort orders. Search Resources for `Documentation` and Tutorials for `SuperSimpleDev`. Inspect the displayed names, destination addresses and local images. For an upcoming course, check the **Notify me** label and the absence of a rating.

## Contact form

Test validation with a blank form. Name requires at least two characters and the message requires ten after trimming. Email must have a valid shape. Subject is optional.

For response handling, intercept the Formspree request in a local browser test before submitting any values. Simulate a successful response and verify that the confirmation replaces the form. Simulate a failed response and check that the message is still editable. Keep the live endpoint out of automated tests.

## Hosting and previews

Follow the [project path build](DEPLOYMENT.md#test-the-project-path). Load a nested URL directly, refresh it and inspect asset requests for the repository prefix. Open the social image as a separate file and compare its dimensions with the Open Graph metadata. Check that an unknown route displays **Page not found**.
