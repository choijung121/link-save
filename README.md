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





# UI/UX 

## User opens app and sees these components
### Top screen 
- Search bar
    - able to search based on title, links, tags
### Main middle screen
- Folders
    - Opens folder with the list of links added
    - Does not show links that are not added to the folder
    - Clicking on folder does not take the user to the All Links page. This opens a new folder page
    - User is able to add new folders
- All Links
    - Shows all the links that the user have saved 
    - Includes links not saved in the folder

### Bottom screen
- Nav bar
    - Folders
    - All Links
- Add button

## Universal component where it shows in all pages
- Nav bar
- Search bar
- Add button for links
    - opens a modal to include
        - link
        - title
        - folder to add
        - tags
        - save button