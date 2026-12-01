# Program 12 – Deploy a Production-Ready Frontend Application

This is a React + Vite weather dashboard based on the supplied DOCX. It uses Open-Meteo geocoding and forecast APIs, React state, loading/error handling, responsive CSS, and production build scripts.

## Run locally

```bash
npm install
npm run dev
```

## Test and build

1. Search for Bengaluru or another city.
2. Test an invalid city name.
3. Check desktop and mobile layouts.
4. Check the browser console.
5. Run `npm run build`.

## GitHub

```bash
git init
git add .
git commit -m "Create React weather dashboard"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/weather-app.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

## Deploy on Vercel

1. Push the project to GitHub.
2. Sign in to Vercel using GitHub.
3. Import the `weather-app` repository.
4. Keep the Vite framework defaults.
5. Click Deploy.
6. Open the generated URL and test city search.

Netlify can also be used. Fill in your actual deployed URL and GitHub repository URL after deployment; these are not generated automatically by this source folder.

## Example AI prompt improvements
1. Create a React weather dashboard.
2. Integrate a weather API to display temperature, humidity, and wind speed.
3. Make the UI responsive with modern styling.
4. Add loading indicators and error handling for failed requests.
5. Check accessibility, responsiveness, and production build errors.
