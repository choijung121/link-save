# App Design Rules

## Folder Screen Reference (iPhone Files)

- The Folder tab follows the iPhone Files browse screen in the supplied reference image.
- Use a black background, white title text, and a dark rounded search field.
- Display folders as a three-column grid of blue folder icons. Each tile shows the folder name and saved-link count beneath the icon.
- The Folders tab is a browse surface only; selecting a folder opens its saved links in the All Links list.
- Keep the page visually sparse, with generous vertical spacing between rows of folder tiles.
- Use a circular action button in the header for manually saving a link. Keep the action visually quiet so it does not compete with folders.
- All Links remains a light, list-focused view with sort and search controls.

## All Links Screen Reference (iPhone Files Recents)

- The All Links tab follows the supplied iPhone Files Recents reference: black background, large white title, dark rounded search field, and compact list rows.
- Each row uses a small preview on the left, a white link title, muted source-domain metadata, and a subtle divider. Hide tags and folder pills in this view to preserve the Files-style density.
- Keep the sort control small and secondary. It should use muted gray labels with a blue active value.
- The dark floating bottom navigation remains visible on both primary tabs and clearly marks the active destination.

## Product Principles

- The interface should make saving, organizing, and finding links feel effortless.
- Favor clarity and speed over decorative UI.
- Keep the primary workflow obvious: **Save → Organize → Find → Open**.
- Treat folders as the primary organizational model while keeping room for search, tags, and filters.
- Preserve context when navigating between folders, search results, and saved links.
- Prefer progressive disclosure: show the most important information first and reveal secondary actions when needed.

## General

- Prefer clean, modern interfaces.
- Minimize visual clutter.
- Use an 8px spacing system.
- Use rounded cards sparingly.
- Prioritize mobile-first layouts.
- Use consistent page structure across the app.
- Prefer generous whitespace and clear visual hierarchy.
- Avoid excessive borders, shadows, gradients, or decorative elements.
- Use subtle borders and elevation only when they improve grouping or interaction clarity.
- Keep interactive elements visually distinct from static content.
- Maintain consistent alignment across navigation, content, and action areas.
- Prefer one primary action per view or section.
- Support keyboard navigation and visible focus states.
- Do not rely on color alone to communicate state or meaning.

## Layout

- Use a responsive layout that works well on mobile, tablet, and desktop.
- On mobile, prioritize the link list and primary save action.
- On desktop, use a sidebar for folder navigation when appropriate.
- The main content area should remain readable and avoid overly wide text or card layouts.
- Keep persistent navigation visually stable while content changes.
- Use sticky navigation or action bars only when they provide clear utility.
- Maintain consistent content gutters at each breakpoint.

## Colors

- Background: Use a neutral, low-contrast surface that supports long browsing sessions.
- Surface: Use a slightly elevated or contrasting neutral for cards, panels, and inputs.
- Primary: Use one strong accent color for primary actions and active states.
- Secondary: Use a muted accent or neutral tone for secondary actions.
- Text Primary: High-contrast color for headings and important content.
- Text Secondary: Muted color for metadata, descriptions, and supporting information.
- Border: Subtle neutral color with enough contrast to define boundaries.
- Success: Use for successful saves, confirmations, and completed states.
- Warning: Use for recoverable issues that need attention.
- Error: Use for destructive, failed, or invalid states.
- Avoid introducing new colors for individual folders unless the color has a functional purpose.
- Maintain accessible contrast for text and interactive controls.

## Typography

- Heading: Geist.
- Body: Geist.
- Use 3–4 typography levels maximum.
- Use font weight to establish hierarchy before increasing font size.
- Keep metadata smaller and visually quieter than primary content.
- Do not use overly large headings for utility-focused screens.
- Link titles should be prominent enough to scan quickly.
- URLs and technical metadata may use a slightly smaller or monospaced style when useful, but do not overuse monospace.

## Iconography

- Use one consistent icon set throughout the application.
- Icons should communicate familiar actions such as save, search, folder, edit, delete, share, and open.
- Prefer icons with text labels for unfamiliar or destructive actions.
- Do not use icons purely for decoration when they compete with content.
- Maintain consistent icon size and alignment across buttons and navigation.

## Components

- Buttons must use the `Button` component.
- Inputs must use the `Input` component.
- Cards must use the `Card` component.
- Dialogs/modals must use the `Dialog` component.
- Menus/popovers must use the shared menu/popover components.
- Form controls must use shared components rather than one-off implementations.
- Never create one-off variants unless necessary.
- Prefer composable components over large page-specific components.
- Components should have predictable states: default, hover, focus, active, disabled, loading, and error where applicable.
- Keep component APIs simple and semantic.

## Link Item Design

- Every saved link should have a clear primary title.
- Display the source domain prominently enough to identify where the link came from.
- Show the destination URL only when useful; avoid visually overwhelming users with long URLs.
- Support optional metadata such as description, tags, notes, and date saved.
- Prefer a compact list layout for browsing many links.
- Use cards only when additional metadata or grouping benefits from stronger visual separation.
- The primary link action should open the saved URL.
- Secondary actions should include organization and management actions such as move, edit, share, or delete.
- Avoid placing too many actions directly on every link item; use an overflow menu for secondary actions.
- Preserve the original URL exactly when saving it.
- Clearly distinguish external links from internal navigation.

## Folder Design

- Folders are the primary organizational structure.
- Folder names should be easy to scan and distinguish.
- Show the number of saved links in a folder when useful.
- Support creating, renaming, moving, and deleting folders.
- Avoid deeply nested folder structures unless the product explicitly requires them.
- Prefer a shallow hierarchy that remains understandable on mobile.
- Make the current folder obvious through an active state.
- Do not require users to leave the current view just to move a link between folders.
- Consider allowing a link to exist in only one primary folder unless multi-folder organization is an intentional product requirement.

## Save Link Flow

- Saving a link should be one of the fastest actions in the application.
- Provide a clearly visible primary `Save Link` action.
- When possible, automatically detect and populate the page title and source domain from the URL.
- Always allow users to edit the title before saving.
- Require a folder only if folder organization is mandatory; otherwise provide a sensible default such as `Uncategorized`.
- Preserve the submitted URL after validation errors.
- Show immediate feedback after a successful save.
- Prevent accidental duplicate submissions when the user repeatedly presses the save button.
- Make cancellation safe and obvious.

## Search & Discovery

- Search should be accessible from the primary navigation or top-level header.
- Search should prioritize link titles, domains, folder names, tags, and notes.
- Results should update quickly and clearly communicate the current query.
- Provide useful empty search states with suggested next actions.
- Allow users to filter results by folder when appropriate.
- Support sorting by recently saved and other useful criteria without making sorting feel required.
- Keep search and filtering state visible when results are displayed.
- Do not hide important search controls behind multiple layers of menus.

## Navigation

- Keep the main navigation predictable and stable.
- Recommended primary destinations: `All Links`, `Folders`, `Favorites` or another core collection if the product includes it.
- The current location should always be visually apparent.
- Use breadcrumbs only when hierarchy becomes difficult to understand without them.
- Avoid navigation patterns that require excessive backtracking.
- On mobile, favor bottom navigation, a compact header, or a drawer depending on the number of primary destinations.

## UX

- Every destructive action requires confirmation.
- Empty states must provide an actionable next step.
- Loading states must be designed.
- Error states must be designed.
- Success states should provide clear confirmation without interrupting the workflow unnecessarily.
- Preserve user input when an operation fails.
- Prefer inline validation for form errors.
- Avoid unnecessary confirmation dialogs for reversible actions.
- Show clear feedback when a link has been copied, moved, saved, or deleted.
- Confirm potentially destructive bulk actions with additional context.
- Never leave users guessing whether an action succeeded.

## Empty States

- Empty folder: Explain that no links are saved here yet and provide `Save Link` as the primary action.
- No search results: Explain that nothing matched and suggest changing the query or clearing filters.
- No folders: Explain the folder concept and provide `Create Folder` as the primary action.
- Empty app: Guide the user through saving their first link rather than showing a blank screen.
- Keep empty-state illustrations subtle and optional; the action should remain the focus.

## Loading & Error States

- Use skeletons when the layout is predictable and content is loading.
- Use spinners for short, localized operations such as saving or moving a link.
- Do not block the entire application for small background operations.
- Error messages should explain what happened and what the user can do next.
- Avoid technical error messages unless the user needs the technical detail.
- Provide retry actions for recoverable failures.
- Distinguish between validation errors, network errors, and unavailable resources.

## Destructive Actions

- Delete actions must use clear labels such as `Delete` rather than ambiguous icons alone.
- Confirmation dialogs should state exactly what will be deleted.
- For deleting a folder, clearly explain what happens to the links inside it.
- Prefer undo for reversible actions when practical.
- Never make destructive actions the visually dominant button in a dialog.

## Accessibility

- All interactive elements must be keyboard accessible.
- Use semantic HTML whenever possible.
- Every form control must have an accessible label.
- Maintain visible focus indicators.
- Ensure sufficient color contrast.
- Do not rely on hover as the only way to reveal important actions.
- Tooltips should supplement, not replace, accessible labels.
- Support reduced-motion preferences.

## Responsive Behavior

- Design mobile-first, then progressively enhance for larger screens.
- On small screens, prioritize browsing links and the primary save action.
- Convert dense desktop tables or multi-column layouts into stacked list items on mobile.
- Keep tap targets large enough for comfortable touch interaction.
- Avoid horizontal scrolling for primary application content.
- Use full-screen dialogs or bottom sheets on mobile when they provide a better interaction model.
- Preserve important actions within easy reach of the user's thumb.

## Motion

- Motion should reinforce hierarchy, state changes, and continuity.
- Keep transitions subtle and fast for utility interactions.
- Use motion for actions such as saving, moving, expanding, or opening contextual menus only when it improves feedback.
- Avoid decorative animation that slows down repetitive workflows.
- Respect `prefers-reduced-motion`.

## Data & State Presentation

- Always distinguish clearly between saved, unsaved, loading, and failed states.
- Use optimistic updates only when rollback behavior is well-defined.
- Keep the UI synchronized with the current folder and search state.
- When a link is moved, immediately reflect the new folder in the interface.
- Avoid stale counts or folder contents after mutations.
- Preserve scroll position when appropriate during navigation and updates.

## Interaction Patterns

- Single-click/tap should perform the most common action for a link.
- Use secondary menus for less frequent actions.
- Support keyboard shortcuts only for high-frequency actions and document them clearly.
- Prefer inline editing for simple changes such as folder names or link titles.
- Use dialogs for focused multi-field tasks rather than entire-page transitions.
- Avoid nested dialogs.

## Content Guidelines

- Use concise, action-oriented labels.
- Prefer `Save Link`, `Create Folder`, `Move`, `Rename`, `Delete`, `Search`, and `Open Link` over vague labels.
- Keep microcopy friendly and straightforward.
- Avoid unnecessary technical language.
- URLs should be normalized for display when possible while preserving the original stored value.
- Domain names should be easier to scan than full query-heavy URLs.

## Visual Hierarchy Rules

- The saved link title is the primary content.
- The source/domain is secondary.
- Folder, tags, save date, and notes are tertiary metadata.
- Primary actions should be visually stronger than secondary actions.
- Destructive actions should be visually distinct but not prominent.
- Active navigation and selected filters should have a clear visual state.

## Design Tokens

- Spacing: 8px base system.
- Border radius: Use a small set of consistent values rather than arbitrary radii.
- Shadows: Use sparingly and consistently.
- Breakpoints: Use a small, intentional set of responsive breakpoints.
- Z-index: Maintain a documented layering scale for navigation, dialogs, popovers, and notifications.
- Motion: Use a small set of consistent durations and easing curves.

## Implementation Rules

- Reuse existing design-system components before creating new ones.
- Check for an existing component or pattern before introducing a new UI pattern.
- Keep visual decisions centralized in design tokens where possible.
- Avoid hard-coded values when a shared token exists.
- Keep UI state and visual state aligned.
- When adding a feature, update the relevant empty, loading, error, and success states.
- Prefer maintainable, reusable patterns over visually unique implementations.
- Do not introduce a new design pattern without a clear product reason.
