# Deployment to GitHub Pages

Here is the easiest way to deploy this Birthday Bash React App to GitHub pages.

### Step 1: Update `vite.config.ts`
Vite needs to know your repository name to resolve asset paths correctly on GitHub Pages.
Open `vite.config.ts` and add a `base` property that matches your GitHub repository name.

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/YOUR_REPO_NAME/', // <-- add this line (replace with your actual repo name)
})
```

*Note: If you are deploying to a user site (e.g. `yourusername.github.io`), the `base` should be `'/'` or just omitted.*

### Step 2: Push your code to GitHub
Initialize Git, commit your files, and push to a new GitHub repository:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

### Step 3: Install `gh-pages` package
We'll use the `gh-pages` package to automate the deployment process:
```bash
yarn add -D gh-pages
```

### Step 4: Add deploy scripts to `package.json`
Open your `package.json` file and add the following two scripts under `"scripts"`:

```json
"scripts": {
  "predeploy": "yarn build",
  "deploy": "gh-pages -d dist",
  // ... other scripts
}
```

### Step 5: Deploy!
Run the deploy script:
```bash
yarn deploy
```
This will build the Vite app and push the `dist/` folder to a new branch called `gh-pages` in your repository.

### Step 6: Configure GitHub Pages Settings
1. Go to your repository on GitHub.
2. Click on **Settings** > **Pages** (on the left sidebar).
3. Under **Source**, ensure it says "Deploy from a branch".
4. Under **Branch**, select the `gh-pages` branch and `/ (root)`.
5. Click **Save**.

Your site should now be live at `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`!
