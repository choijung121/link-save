# link-save

A local-first link library built with React Native, Expo, and TypeScript.

## Run

```sh
nvm install
nvm use
npm install
npm start -- --clear
```

Use Node 22 LTS (`.nvmrc`). Expo SDK 55 uses React Native 0.83 and React 19.2. For iOS 26, use Xcode 26.2 or newer and an iOS 26 simulator with an SDK 55-compatible Expo Go app. Press Shift+I in Metro to choose the simulator; upgrading Expo does not switch the simulator OS automatically.

Press `i` for an installed iOS simulator or `a` for an Android emulator. Xcode is required for iOS. The app currently targets native mobile; web support is not configured or verified.

## Implemented

- Folders opens a scrollable adaptive grid with link counts. Selecting a folder opens its own page and keeps the Folders tab active.
- All links includes both filed and unfiled links.
- Search matches titles, URLs, tags, and folder names. Search within a folder stays scoped to it.
- Shared sort dropdowns offer date added/name for links and name/newest/link count for folders. Folder sort selection survives navigation and search during the session.
- Save and edit links with an optional title, tags, and folder. Bare domains receive `https://`; invalid URLs show an inline error without discarding input.
- Use the visible `⋯` action to edit, move, or delete a link. Long press opens the same menu. Deletion requires confirmation.
- Long-press a folder to delete it after confirmation; its links remain in All links.
- Create folders through a shared form. Folder IDs are independent of their names.
- Links and folders persist together in versioned AsyncStorage. Existing `link-save.links` records migrate automatically, including custom folder names; the old key is retained as a backup.
- Loading failures offer Retry without replacing stored data. Failed saves preserve form input, and repeated submissions are disabled while saving.
- Successful link opens record the last-visited date.
- Existing thumbnails remain supported, with a domain initial when absent or unavailable. Saved URLs are no longer automatically sent to a screenshot service.

## Design and code

The iOS UI follows system light/dark appearance, uses SF Symbols, native page/action sheets, safe-area-aware navigation, Dynamic Type, and reduced-motion/transparency preferences. Shared form controls and adaptive tokens live in `components/` and `theme/tokens.ts`. Android uses light colors and fallback icons. `Design.md` is the design specification. `App.tsx` composes navigation and screens. `hooks/useLibrary.ts` owns loading, retry, and persistent state. `lib/library.ts` contains validation, migration, search, and folder sorting; `lib/libraryMutations.ts` owns folder creation and link saves; `lib/storage.ts` serializes persistent changes. `components/SortDropdown.tsx` provides the shared sort control, and `utils/actionMenu.ts` adapts management actions to native menus.

## Checks

```sh
npm run typecheck
npm test
```

Regression tests cover migration, empty-folder persistence, reserved folder names, invalid storage, URL validation, scoped search, failed storage operations, and queued writes. Simulator screenshots and manual checks are documented in `QA.md` after a verification run.

## Planned

- Folder rename
- Notes, reminders, favorites, and richer metadata
- Native share-sheet integration
- Supabase authentication, sync, storage, PostgreSQL search, and optional server-side thumbnail generation
- Tablet layout refinements, web support, and additional accessibility testing

The current library is stored on the device; it does not sync across devices.
