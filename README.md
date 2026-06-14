# My Recipe Box

A small, interactive web app for keeping your recipes — add, edit, search, and
delete recipe cards. Everything is saved in your browser, so your recipes stay
on your device.

## Files

- `index.html` – the page structure
- `styles.css` – the look and feel (recipe-card / index-card style)
- `app.js` – all the app logic (search, add, edit, delete, saving)

## Running it locally

Just open `index.html` in your browser — no installation needed. Double-click
the file, or drag it into a browser window.

## Putting it on GitHub (with free hosting via GitHub Pages)

1. **Create a new repository**
   - Go to [github.com](https://github.com) and log in (or sign up if you
     don't have an account yet).
   - Click the **+** icon in the top right → **New repository**.
   - Name it something like `recipe-box`.
   - Choose **Public** (required for free GitHub Pages).
   - Click **Create repository**.

2. **Upload these files**
   - On your new repository page, click **Add file → Upload files**.
   - Drag in `index.html`, `styles.css`, and `app.js`.
   - Click **Commit changes**.

3. **Turn on GitHub Pages**
   - In your repository, go to **Settings → Pages** (in the left sidebar).
   - Under **Build and deployment → Source**, choose **Deploy from a branch**.
   - Under **Branch**, choose `main` and folder `/ (root)`, then **Save**.
   - Wait a minute or two, then refresh the page — GitHub will show you a
     link like `https://yourusername.github.io/recipe-box/`.

4. **Open your app**
   - Visit that link from any device. Your recipe box is live!

## A note on saving recipes

Recipes are stored in your browser's local storage. That means:

- Recipes you add will still be there next time you visit **on the same
  browser and device**.
- If you open the app on a different browser or device, you'll see the two
  starter recipes again, not the ones you added elsewhere.
- Clearing your browser data will also clear your saved recipes.

If down the road you'd like your recipes to sync across devices (e.g. stored
in the GitHub repo itself, or in a small database), that's a natural next
step — just ask and we can build that in.

## Customizing

- **Starter recipes**: edit the `SAMPLE_RECIPES` array near the top of
  `app.js`.
- **Colors**: edit the `:root` section at the top of `styles.css`.
- **Fonts**: the app uses Fraunces (headings), Source Sans 3 (body), and
  Space Mono (ingredients/labels) from Google Fonts.
