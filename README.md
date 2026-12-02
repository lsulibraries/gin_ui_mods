# Gin UI Mods

Gin UI Mods is a custom Drupal 11 module for small interface tweaks in the Gin admin theme, including sidebar behavior, user-menu labeling, admin styling, login redirect behavior, user-form cleanup for Gin settings, a custom staff-form guidance message, and a sidebar dark-mode toggle that saves each user's preference.

## Features

- Opens the Gin sidebar by default on admin routes.
- Relabels user menu links for clearer account actions.
- Applies admin-side CSS tweaks for Gin toolbar, tables, markers, logo behavior, and the theme toggle UI.
- Adds a sidebar dark-mode toggle near logout.
- Persists the selected dark-mode setting per user through a custom POST route and controller.
- Redirects users to `/admin/mycontent` after login when no destination is provided.
- Limits Gin per-user settings on the user edit form to dark mode and accent-color options, while enabling user settings by default.
- Shows a staff profile best-practices warning on staff node add/edit forms.
- Shows each local video's first frame in the media library (the field widget and the selection dialog) instead of the generic file icon.

## File structure

```text
gin_ui_mods/
├── gin_ui_mods.info.yml
├── gin_ui_mods.libraries.yml
├── gin_ui_mods.module
├── gin_ui_mods.routing.yml
├── src/
│   ├── Controller/
│   │   └── GinThemeModeController.php
│   └── Plugin/
│       └── Action/
│           └── AddUserToAuthorizedEditors.php
├── js/
│   ├── gin-flag-review-icon.js
│   ├── gin-relabel-usermenu.js
│   ├── gin-sidebar-default-open.js
│   └── gin-sidebar-theme-toggle.js
└── css/
    ├── gin-admin.css
    ├── gin-flag-review-icon.css
    └── gin-media-video-frame.css
└── images/
    └── lsu-libraries-stacked.svg
```

## Libraries

The module defines these libraries:

- `sidebar_default_open`
- `gin_admin`
- `user_menu_labels`
- `sidebar_theme_toggle`

These libraries are attached on admin routes by `gin_ui_mods_page_attachments()`.

`media_video_frame` is attached only where a video preview is drawn, by `gin_ui_mods_media_view()`.

## Changelog

- **2026-12-02:** The collapsed sidebar’s stacked logo is now the official LSU Libraries vertical lockup, converted from the brand file `LSU_Libraries_vert_dark gry_RGB.ai` (paths copied exactly from its PDF content, cropped to the artwork). It is drawn as a CSS mask, so it takes Gin’s light text color in light and dark mode and the accent color on hover and focus, with `LinkText` in forced-colors mode. It is 40px wide, with 13px on each side in the 66px rail.
- **2026-12-02:** The collapsed Gin sidebar shows a stacked LSU Libraries logo instead of squeezing the horizontal one (Gin allows one logo) into the 66px rail at 65 x 12px. The stacked lockup (`images/lsu-libraries-stacked.svg`, LSU over Libraries, drawn from the same shapes and #999 gray) sits behind the same home link with 12px of side padding, and the two cross-fade as the sidebar opens and closes (no fade with reduced motion). The link gets a visible inset focus ring, and the logo alt reads "LSU Libraries home" instead of Gin’s "Home". In the mobile tray, the logo is no longer clipped at its foot and left edge.
- **2026-12-02:** Removed a leftover debug block from `gin_ui_mods_page_attachments()`. It loaded the current user on every admin page and printed the user ID, Gin `user.data` and the user entity's field names into `drupalSettings` in the page source. The library attachments are unchanged. Also corrected the SharePoint login link's comment and added the review-flag files and the `AddUserToAuthorizedEditors` action to the file tree.
- **2026-11-20:** Local video media show their first frame in the media library instead of the generic file icon, so editors can tell uploaded videos apart. The preview is a muted, paused `<video preload="metadata">` in the `media_library` view mode; the generic icon stays behind it for files the browser cannot decode.

## Theme mode route

The module provides a POST route at `/admin/gin-ui-mods/theme-mode/{mode}` where `mode` can be `0`, `1`, or `auto`. The route uses `GinThemeModeController::setMode()` to store the current user's Gin theme preference in `user.data`.

## Installation

1. Place the module in your Drupal codebase under `web/modules/custom/gin_ui_mods`.
2. Ensure the Gin admin theme is installed and used for the admin interface.
3. Install and configure the Drupal contrib module Gin Toolbar Custom Menu so the default Gin sidebar includes a logout link.
4. Enable the module:
   ```bash
   drush en gin_ui_mods
   ```
5. Clear caches:
   ```bash
   drush cr
   ```
6. Confirm the Gin sidebar shows the Dark mode link immediately before Logout.

## Notes

- This module assumes the Gin admin theme is active on admin pages.
- The CSS includes a logo override for `/sites/default/files/logohorigray.png` when the toolbar menu is open, so that asset path should exist if that branding behavior is desired.