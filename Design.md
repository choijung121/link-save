# App Design Rules

## Product and navigation

Make the primary workflow clear: **Save → Organize → Find → Open**.

- Primary tabs: Folders and All links. Both follow the iOS system appearance.
- Folders is a scrollable adaptive browse grid (three columns at a typical phone size) with names and saved-link counts.
- Selecting a folder opens a dedicated folder page with its name and a back button. It does not switch to All links.
- All links includes filed and unfiled links.
- Search and the bottom save action remain available on library pages. Search is global on the primary tabs and scoped on a folder page.
- Switching tabs clears search. Returning from a folder restores the folder grid.
- Place Save beside the bottom navigation at standard text sizes. At accessibility sizes, give tabs the full bottom width and move Save into the header.

## Visual foundation

- Use semantic light/dark colors on iOS: white/black canvas, grouped control surfaces, primary/secondary text, and an accessible blue accent. Increase Contrast has stronger color variants.
- Folder glyphs use blue; primary actions and selected form choices use the same blue accent.
- Use compact divider-led link rows. Show the title, source hostname, thumbnail or domain initial, and an accessible overflow action.
- Keep tags and folder selection in the editor to preserve list density. Folder choices wrap and show a checkmark as well as a selected color.
- Use native system typography. A custom font is a future design decision.
- Shared raw values belong in `theme/tokens.ts`: color, spacing, radius, typography, layout, and interaction opacity.
- Use semantic token names for component styling. Keep structural percentages and flex values local where they describe layout.
- The current layout styles remain centralized in `styles.ts`; move component-specific rules alongside components as their APIs stabilize.
- Use adaptive tokens rather than separate light/dark component overrides. The current automatic appearance implementation is iOS-specific; Android uses a light fallback.

## Components

- `Header`: route title, labeled back action, and an accessible-size Save action. Compact the heading hierarchy when text is very large.
- `SearchBar`: labeled search field with clear action.
- `FolderGrid`: scrolling folder tiles and create action; receives sorted data from its parent.
- `SortDropdown`: shared controlled selection for folder and link sorting, with local expansion state and native chevrons.
- `LinkRow`: compact link preview with a visible management menu.
- `FolderNavigation`: safe-area-aware persistent tabs with native blurred material. Use an opaque surface for Reduce Transparency or Increase Contrast. This is a custom tab control, not UIKit UITabBar or Liquid Glass.
- `FormSheet`, `Field`, and `Button`: shared save-link and create-folder forms.
- Empty states explain what is missing and offer the relevant next action.
- As additional variants are introduced, add a component demo screen before expanding the design system.

## Forms and interactions

- Saving accepts HTTP/HTTPS website URLs. Add HTTPS to a bare domain, trim surrounding whitespace, and preserve the remaining submitted URL.
- Require a valid URL; title, tags, and folder are optional.
- Folder IDs must remain independent from display names, including names such as “All links” and “No folder”.
- Deduplicate tags when saving.
- Keep input visible after validation or storage errors. Allow retry.
- Disable repeated submissions and closing while a save is pending.
- Use a native iOS page sheet with a persistent Cancel action and scrolling, keyboard-aware content. Android uses a full-screen modal. Use no slide transition when Reduce Motion is enabled.
- Show edits in the current folder immediately after successful persistence.
- The primary row action opens the external URL. The native iOS action sheet exposes Edit or move and Delete; Android retains an alert menu.
- Confirm link deletion. Future reversible deletion should offer undo where practical.
- A successful save closes the sheet only after storage succeeds.

## Data and state

- Persist folders and links together under a versioned schema.
- Validate stored data before rendering. Never overwrite unreadable data with an empty library.
- Retain the legacy storage key after migration.
- Serialize writes so concurrent actions cannot silently overwrite each other.
- Distinguish loading, empty, failed, and saved states.
- Update last-visited only after the external URL opens successfully.
- New libraries start empty instead of including a nonfunctional demo link.

## Accessibility and responsive behavior

- Use explicit accessible names for form inputs and icon actions.
- Expose selected tab and folder-choice state.
- Keep interactive controls at least 44 points tall/wide where applicable.
- Allow long titles to wrap without displacing controls. Scale input heights with their text and remeasure labels on live Dynamic Type changes.
- Let folder grids and forms scroll; reserve list space above persistent bottom controls.
- Use text as well as color for error messages and actions.
- Verify narrow screens, keyboard visibility, large text, screen-reader behavior, and tablet layouts as the UI evolves.

## Deferred capabilities

Folder rename, notes, reminders, favorites, cloud sync, native share-sheet capture, desktop navigation, and richer previews are planned rather than implemented requirements. Add their loading, error, empty, and success states when implementing each feature.

## Apple alignment references

Applied the local [Apple design skill](.agents/skills/apple-design/SKILL.md) and the platform-default/no-animation gate in [Animate Expo](.agents/skills/animate-expo/SKILL.md). Frequent tab changes stay immediate; press feedback begins on touch-down. The sheet uses platform presentation, with no custom gesture or spring implementation.

Reference pages: [Apple HIG](https://developer.apple.com/design/human-interface-guidelines), [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility), [Typography](https://developer.apple.com/design/human-interface-guidelines/typography), [Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets), and [Materials](https://developer.apple.com/design/human-interface-guidelines/materials).

Use SF Symbols on iOS, with Ionicons as the non-iOS fallback. Do not approximate icons with Unicode glyphs. Simulator checks support layout verification; they do not certify HIG compliance or establish release-device motion performance.
