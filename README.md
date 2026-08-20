# Global Novel — React/Vite Prototype

A high-fidelity functional starter inspired by the Global Novel Figma specification.

## Included flows

- Home / recommendations
- Discover
- Search and filters
- World Library / external novels
- Novel details
- Distraction-free reading
- Chapter completion + rating + review
- Chapter discussion and spoiler protection concept
- Personal library
- Community
- Profile
- Achievements
- Premium subscription
- Notifications
- Settings
- Light/dark theme

## Run locally

```bash
npm install
npm run dev
```

Open the local URL shown by Vite.

## Build

```bash
npm run build
npm run preview
```

## GitHub Pages

This project is configured for the repository:

`global-novel-reading-app`

If you use a different repository name, change the `base` value in `vite.config.js` to:

`/<YOUR-REPOSITORY-NAME>/`

Then push to `main`. GitHub Actions will build and deploy the `dist` folder.

## Important

This is a frontend prototype. Real authentication, database storage, subscriptions, advertisements, translation APIs, moderation, DRM/offline access and recommendation models require a backend and/or external services.

External novel links are examples only. Replace them with sources you are legally authorized to integrate.
