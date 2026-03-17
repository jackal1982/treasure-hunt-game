Deploy this project to GitHub Pages as a static frontend site.

**Important**: GitHub Pages only hosts static files. The Express backend (auth, scores API) will NOT work on GitHub Pages. The game itself will still be playable, but login/register and score saving will be unavailable.

Follow these steps in order:

1. **Check prerequisites**:
   - Verify `gh` CLI is installed and authenticated (`gh auth status`)
   - Verify `git` is available

2. **Initialize git repo** (if not already):
   - `git init`
   - Create initial commit with all current files (respect .gitignore)

3. **Create GitHub repo** (if no remote exists):
   - Ask the user for the desired repo name (suggest: `treasure-hunt-game`)
   - Ask if the repo should be public or private
   - Create with `gh repo create <name> --source=. --push`

4. **Configure Vite for GitHub Pages**:
   - Read the current `vite.config.ts`
   - Add `base: '/<repo-name>/'` to the Vite config (required for GitHub Pages subpath)
   - This ensures assets load correctly from `https://<user>.github.io/<repo-name>/`

5. **Install gh-pages and add deploy script**:
   - `npm install -D gh-pages`
   - Add to package.json scripts: `"deploy": "npm run build && gh-pages -d build"`

6. **Build and deploy**:
   - Run `npm run deploy`
   - This builds the project and pushes the `build/` output to a `gh-pages` branch

7. **Enable GitHub Pages**:
   - Run `gh api repos/{owner}/{repo}/pages -X POST -f build_type=legacy -f source.branch=gh-pages -f source.path=/` or verify it's already enabled
   - If the API call fails (pages may auto-enable), check with `gh api repos/{owner}/{repo}/pages`

8. **Verify deployment**:
   - Get the Pages URL: `gh api repos/{owner}/{repo}/pages --jq '.html_url'`
   - Tell the user the URL and note that it may take 1-2 minutes for the first deploy to go live

9. **Commit the config changes**:
   - Commit the `vite.config.ts` and `package.json` changes with a descriptive message
   - Push to main branch
