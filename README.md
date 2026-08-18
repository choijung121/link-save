# link-save

Link-saving and organization app for Instagram, TikTok, YouTube, Google Maps, and any web URL.

## Planned stack

- Mobile: React Native with Expo and TypeScript
- Backend: Supabase (Postgres, Auth, Storage, and Edge Functions)
- Search: PostgreSQL full-text search, with tags and folders as structured filters
- Reminders: Expo notifications on-device, with Supabase Edge Functions for server-side reminder scheduling when needed

## Planned capabilities

- Save a link with title, source, notes, tags, folder, and last-visited date
- Organize links into folders
- Search titles, tags, folders, notes, and URLs
- Remind users when saved links have not been visited for a configurable number of days
- Support links from social platforms, video services, maps, and arbitrary websites

## Prototype

The initial Expo prototype is now implemented in `App.tsx`. It supports:

- Adding and editing links through a save-link modal
- Titles, comma-separated tags, and folder selection
- Creating folder chips in the prototype
- Searching titles, URLs, tags, and folders
- Local persistence with AsyncStorage
- Link cards with remote thumbnails and a `thum.io` screenshot fallback URL

Run it with:

```sh
npm install
npm start
```

The native share-sheet target (“link-save” appearing in the OS share modal) needs the next platform integration pass. The production thumbnail pipeline should also move metadata fetching and page screenshots to a Supabase Edge Function, since arbitrary websites cannot be reliably fetched or screenshotted directly from the mobile client.
