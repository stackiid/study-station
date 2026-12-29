# Interface guide

[The global stylesheet](../src/index.css) defines the Tailwind theme, base typography, selection colors, focus styles and shared layout classes. Use the theme names in components so changes apply consistently across collections.

## Color and type

| Token       | Value     | Use                                   |
| ----------- | --------- | ------------------------------------- |
| `paper`     | `#faf7f0` | Page background beneath the gradients |
| `surface`   | `#ffffff` | Cards and menus                       |
| `teal-900`  | `#0a2e2c` | Headings and strong text              |
| `teal-700`  | `#0f4c4c` | Primary actions and category controls |
| `coral-500` | `#ff7a45` | Focus outlines and small accents      |
| `ink-500`   | `#5c6d66` | Supporting text                       |

Headings use Sora. Body copy and controls use Manrope. Both families have system fallbacks. Check long labels with the fonts loaded and with requests blocked. Font Awesome icons ship with the client bundle.

## Collection layout

[PageHero](../src/components/ui/PageHero.tsx) accepts a heading, introductory text and optional controls. The `container-page` class limits page width to 78rem. Collection grids move from one column to two at `sm` and three at `lg`.

Courses, Resources and Tutorials use [CategoryFilter](../src/components/ui/CategoryFilter.tsx) for a small list of shared categories. YouTubers uses [YoutuberCategoryFilter](../src/components/ui/YoutuberCategoryFilter.tsx) because channel labels change independently and the list is longer.

On narrow screens the channel search field sits above the category button. The menu opens over the grid, with its own scroll area. Keep the selected label visible on the button after the menu closes.

## Keyboard and focus

| Action                       | Expected behavior                                                    |
| ---------------------------- | -------------------------------------------------------------------- |
| Activate the category button | The menu opens and focus moves to its search field                   |
| Type in the menu             | Matching options replace the list and the first match becomes active |
| Press Up or Down             | The active option stays in view                                      |
| Press Enter                  | The active option becomes the filter and focus returns to the button |
| Press Escape                 | The menu closes and the original filter remains selected             |
| Press Tab                    | The menu closes and focus can leave the field                        |

The list uses `aria-selected` for the applied value and `aria-activedescendant` for keyboard navigation. The results count is a status message. Decorative icons stay out of the accessible name.

## Motion

[useReducedMotion](../src/hooks/useReducedMotion.ts) tracks the operating system preference. The stylesheet shortens transitions and disables smooth scrolling when reduced motion is requested. The home hero and [scroll reveals](../src/hooks/useScrollReveal.ts) use GSAP. [AnimatedGridItem](../src/components/ui/AnimatedGridItem.tsx) handles changes to the filtered grids.

When changing transitions, check that the first card, keyboard focus and empty-state action remain usable with motion reduced. See [browser checks](TESTING.md).
