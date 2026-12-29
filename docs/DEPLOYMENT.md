# Deployment

The public site is [Study Station on GitHub Pages](https://stackiid.github.io/study-station/). The production output is the contents of `dist/`. The application reads its catalog from the built JavaScript, so changes to records take effect after publishing a new build.

## GitHub Pages

The [deployment workflow](../.github/workflows/deploy.yml) runs on pushes to `main` and manual dispatch. It installs dependencies with `npm ci`, runs Oxlint and builds with `VITE_BASE_PATH` set to the repository name between slashes. For this repository the path is `/study-station/`.

The build job copies `dist/index.html` to `dist/404.html` before uploading the Pages artifact. The deployment job runs only after the build succeeds. Select GitHub Actions as the Pages source for a new repository using this workflow.

## Test the project path

After [installing dependencies](../README.md#run-locally), use a POSIX shell to reproduce the path used by the workflow.

```sh
VITE_BASE_PATH=/study-station/ npm run build
cp dist/index.html dist/404.html
VITE_BASE_PATH=/study-station/ npm run preview
```

In PowerShell, set the variable for the current session.

```powershell
$env:VITE_BASE_PATH = "/study-station/"
npm run build
Copy-Item dist/index.html dist/404.html
npm run preview
```

After stopping the PowerShell preview, run `Remove-Item Env:VITE_BASE_PATH` to restore the default root path for subsequent commands.

Open the printed server address under `/study-station/`. Check `/study-station/youtubers?category=web-development` and a local course thumbnail. Vite's preview server helps catch bad asset paths. Check actual fallback responses on the host after deployment.

## Direct links

| Host                       | Base path         | Direct request for a route                                                               |
| -------------------------- | ----------------- | ---------------------------------------------------------------------------------------- |
| GitHub Pages               | `/study-station/` | The copied `404.html` loads React Router. The HTTP response can still carry a 404 status |
| [Netlify](../netlify.toml) | `/`               | A redirect rule serves `index.html` with status 200                                      |
| [Vercel](../vercel.json)   | `/`               | A rewrite serves `index.html`                                                            |

[Vite](../vite.config.ts) uses `/` when `VITE_BASE_PATH` is unset. Both [the router](../src/Root.tsx) and [local image paths](../src/utils/assets.ts) use the resulting base. If the home page opens but styles or thumbnails fail, inspect the requested paths before changing the route table.

## Social previews

[The HTML shell](../index.html) supplies the canonical address, Open Graph tags and a large Twitter Card. Every route uses the same metadata. The JPEG in `public/social-preview.jpg` is 2400 by 1260 pixels. Vite copies it to the root of the build output.

When changing the public host, update the canonical address, `og:url`, `og:image` and `twitter:image` together. The image addresses must include the public origin and project path. Check that the deployed image returns a JPEG, since a fallback can return HTML for a missing file.

The GitHub repository preview is a separate setting. Upload the 1280 by 640 artwork under **Settings** > **General** > **Social preview**. Updating the website image alone leaves that setting unchanged.

## Before publishing a fork

Review the contact address, Formspree endpoint and community link in [site.ts](../src/data/site.ts). Check the policies, public links and licensing terms for your own deployment. Run the [browser checks](TESTING.md) on the built site.
