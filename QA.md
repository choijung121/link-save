# Verification — September 11, 2026

## Automated

- `npm run typecheck`: passed.
- `npm test`: all 9 regression tests passed.
- `git diff --check`: passed.
- Expo successfully bundled and ran the iOS app after clearing Metro's cache following dependency alignment.

The tests cover legacy migration, custom and empty folder persistence, display-name collisions, corrupt storage, URL validation, scoped search, failed writes, queued writes, and failed reads.

## iOS simulator

Device: iPhone 16 Pro, iOS 18.3, Expo Go.

Verified manually:

- Existing simulator links migrated and remained visible.
- A custom folder was created and appeared with a zero count.
- Selecting it opened its own named folder page with the Folders tab selected.
- Invalid URL input showed an inline error and remained editable.
- Correcting the URL and saving added the link to the selected folder.
- The visible overflow menu exposed Edit or move, Delete, and Cancel.
- Editing the link and choosing No folder removed it from the folder while retaining it in All links.
- Terminating Expo Go and reopening the app preserved the empty custom folder and moved link.
- Searching the link title narrowed the list; switching tabs cleared search.
- Delete opened a confirmation; Cancel left the link intact.
- Final folders and All links screens were inspected without development overlays.

Test-only simulator records retained: folder `QA Rea` and link `A guide worth keeping` (`https://example.com/guide`). Pre-existing links were preserved. These records are local simulator data and are not seeded by the app.

## Screenshots

- [Folders](artifacts/screenshots/folders.png)
- [All links](artifacts/screenshots/all-links.png)
- [URL validation](artifacts/screenshots/validation.png)

Screenshots are local artifacts excluded from Git.

## Remaining coverage

Android, tablet/narrow-screen layouts, large text, software-keyboard layouts, full VoiceOver flows, large-folder scrolling, and external-browser opening were not manually tested. Actual deletion was not performed; confirmation and cancellation were checked. Storage failures were tested with an injected storage implementation rather than forced on the simulator.

## Apple design pass

Implemented system appearance colors with high-contrast variants, SF Symbols, native iOS page/action sheets, safe-area-aware blurred navigation, immediate press feedback, Reduce Motion handling, and adaptive text layouts.

Verified on iPhone 16 Pro / iOS 18.3 / Expo Go:

- Light and dark colors and icons switch live with simulator appearance.
- The native link action sheet opens the editor with saved data intact.
- Cancel dismisses the page sheet without saving.
- URL validation appears when leaving an invalid URL field.
- The largest accessibility text category reflows folders into one column, moves Save into the header, and keeps full-width tab labels readable.
- Editor labels and field heights respond live to text-size changes; the URL and title remain visible.
- Increased Contrast was enabled during the large-text check, then restored to disabled. Content size was restored to `large`.
- TypeScript and the existing 9 regression tests passed.

Screenshots: [light folders](artifacts/screenshots/apple/folders-light.png), [dark folders](artifacts/screenshots/apple/folders-dark.png), [light links](artifacts/screenshots/apple/all-links-light.png), [editor](artifacts/screenshots/apple/editor-light.png), [largest editor text](artifacts/screenshots/apple/editor-accessibility.png).

Not verified: full VoiceOver navigation, software-keyboard behavior, Reduce Motion/Transparency toggles on-device, release-build animation performance, Android, and iPad. Large-text scrolling to the final form action was not confirmed through simulator automation. The sheet contains a native ScrollView, but this flow still needs a physical-device check.

## Final check — September 12, 2026

TypeScript, all 9 regression tests, and `git diff --check` pass. The final light-mode library screen was recaptured. The editor was closed without saving changes. Simulator content size is restored to `large`, Increase Contrast is disabled, and appearance is light. Large-text scrolling remains unverified by automation; the other coverage limits above still apply.


## Code review and shared controls — September 12, 2026

Reviewed application components, hooks, persistence, domain logic, styles, and configuration. Extracted shared sorting controls and native action menus; moved storage lifecycle into `useLibrary` and creation/save rules into `libraryMutations`. Folder sorting now survives navigation during the session. Fixed Android modal top safe-area padding, duplicate-ID migration, and stale editor snapshots overwriting newer visit metadata.

Validation: `npm run typecheck`, all 14 regression tests, and `git diff --check` pass. The three added regression tests cover rejected legacy duplicates without storage writes, normalized folder creation, and link edits preserving current visit metadata while rejecting missing records/folders. No new dependencies.

This review did not rerun simulator or physical-device UI verification. Shared dropdown interaction, VoiceOver, Android modal insets, and large-text layouts still require device verification. Sort preferences are session-only.

## Expo SDK 55 upgrade — September 12, 2026

The initial SDK 55 edit left React Native, React, and Expo modules on SDK 53 versions; Node 20.18.3 was also unsupported. Aligned all packages using Expo's SDK 55 recommendations, including React Native 0.83.10, React 19.2.0, React types, and TypeScript. Added `.nvmrc` for Node 22 and an engines requirement; installed Node 22.23.2 locally through nvm. Renamed the formatting script to `format` to resolve an Expo Doctor script-name conflict.

Validated under Node 22: dependency check, all 18 Expo Doctor checks, TypeScript, all 14 regression tests, and production iOS Hermes export. Development bundle also compiled. Xcode 26.3 and iOS 26.3.1 runtime are installed. Existing library storage and schema were not changed. Reverting this upgrade requires restoring package.json/package-lock.json together and reinstalling dependencies; no saved-data migration is necessary.

The SDK upgrade enables iOS 26 compatibility but does not replace the current BlurView-based custom surfaces with native Liquid Glass views. Native release builds and physical devices remain unverified.

Installed SDK 55 Expo Go on the iPhone 17 Pro / iOS 26.3 simulator. App launch timed out; a retry through localhost failed with `NSMachErrorDomain, code=-308` (`server died`). Runtime UI verification on iOS 26 is therefore blocked by the simulator service failure, despite successful bundling and static checks. Metro remains available on port 8082.
