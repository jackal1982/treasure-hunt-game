Deploy this project to Vercel as a static frontend site.

**Important**: Vercel free tier hosts static/serverless sites. The Express backend (auth, scores API) will NOT be deployed with this approach. The game itself will still be playable, but login/register and score saving will be unavailable.

Follow these steps in order:

1. **Check prerequisites**:
   - Verify `vercel` CLI is installed (`vercel --version`). If not installed, install it globally with `npm install -g vercel`
   - Verify the user is logged in (`vercel whoami`). If not, run `vercel login` and guide the user through authentication

2. **Build the project first**:
   - Run `npm run build` to ensure the project compiles successfully
   - The output will be in the `build/` directory

3. **Deploy to Vercel**:
   - Run `vercel deploy --prod` from the project root
   - If this is the first deployment (no `.vercel/` directory), Vercel will ask setup questions:
     - Set up and deploy? **Yes**
     - Which scope? (select the user's account)
     - Link to existing project? **No** (create new)
     - Project name: suggest `treasure-hunt-game` or accept default
     - Framework preset: **Vite**
     - Build command: `npm run build`
     - Output directory: `build`
   - For non-interactive deployment, use: `vercel deploy --prod --yes` if `.vercel/` already exists

4. **Verify deployment**:
   - The CLI will output the production URL after successful deployment
   - Report the production URL back to the user
   - Note: The site should be live immediately

5. **Report the deployment URL** to the user in a clear format.
