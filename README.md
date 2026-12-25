# TIFI

The production site at https://www.tifiofficial.com is connected to the main branch of tifiofficial/tifi-website through the Vercel project tifi-website-ch2a.

## Local preview

Use Node.js 22 and run the following from the repository root.

    npm ci
    npm run build
    npm start

Open http://localhost:3000. Rebuild after editing server code.

## Editing and publishing

- Edit public/index.html and the linked styles, scripts and media in public/.
- The API route under app/api uses feed.mjs and fallback.json. Keep the fallback content current when updating the feeds.
- Keep credentials in Vercel environment variables or an ignored .env.local file.
- Push a branch for review. Merge or push to main to trigger a production build. Check the deployment in Vercel and verify the live domain.
