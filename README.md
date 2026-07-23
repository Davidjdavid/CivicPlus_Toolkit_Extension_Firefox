# CivicPlus Toolkit Extension (Firefox)

A Firefox extension (Manifest V2) that bundles dozens of automation and quality-of-life scripts for working in the CivicPlus Central CMS admin. It's a rework of an older Chrome-only [CivicPlus Toolkit](https://github.com/Davidjdavid/CivicPlus_Toolkit), rebuilt for Firefox with several new scripts not in the original.

## How it works

The toolkit is split into two categories of scripts:

- **`scripts/on-load/`**: injected automatically into every page (`matches: ["*://*/*"]`) via `manifest.json`'s content scripts. These run passively in the background: things like session-timeout prevention, keyboard shortcuts, auto-dismissing help popups, and site status checks.
- **`scripts/on-demand/`**: *not* auto-injected. Each one is registered as a right-click context menu item in `background.js` (e.g. "Generate Sitemap," "Copy containers to another layout"). Clicking the menu item injects jQuery plus that specific script into the current tab on demand.

### On-load scripts (run automatically on every page)

| Script | What it does |
|---|---|
| `adfs.js` | ADFS/SSO-related handling |
| `allow-open-in-new-tab.js` | Lets links that normally can't be opened in a new tab do so |
| `auto-dismiss-help-welcome.js` | Auto-dismisses the CivicPlus help/welcome popup |
| `cp-ImportFancyButton.js` | Adds a button/import enhancement to the CMS UI |
| `cp-MultipleCategoryUpload.js` | Enhances bulk category upload workflows |
| `cp-MultipleItemUpload.js` | Enhances bulk item upload workflows |
| `cp-MultipleQuickLinks.js` | Enhances bulk quick-link creation |
| `cp-tools-status.js` | Pings `uitools.civicplus.com` to check the current site's CP Tools status/site ID and surfaces it |
| `download-xml-css.js` | Adds an option to download a site's XML/CSS |
| `enforce-advanced-styles-text-limits.js` | Enforces character limits in the advanced styles editor |
| `graphic-link-advanced-style-helper.js` / `graphic-link-autofill.js` | Helpers for graphic link widget setup |
| `input-focus.js` | Input focus quality-of-life fix |
| `keyboard-shortcuts.js` | Adds keyboard shortcuts to the CMS |
| `mavenlink-quick-add.js` | Quick-add integration for Mavenlink |
| `module-icons.js` | Adds/fixes module icons in the admin UI |
| `prevent-timeout.js` | Prevents the CMS session from timing out |
| `quick-link-autofill.js` | Autofills quick link fields |
| `remember-image-picker-state.js` | Remembers image picker state between uses |
| `theme-manager-enhancer.js` | Enhancements to the theme manager |
| `title-changer.js` | Changes/customizes page titles |
| `widget-skin-advanced-style-helper.js` / `widget-skin-default-override.js` | Widget skin styling helpers |
| `xml-change-alerts.js` | Alerts on XML changes |

### On-demand scripts (triggered via right-click context menu)

| Script | What it does |
|---|---|
| `createSitemap.js` | Generates a sitemap for the current site |
| `addMigrationLayouts.js` | Adds layouts used during site migrations |
| `Convert HEX color to RGBA.js` | Converts a HEX color value to RGBA |
| `Copy containers to another layout.js` | Copies page containers to a different layout |
| `Copy main navigation dropdown to secondary navigation.js` | Duplicates main nav dropdown into secondary nav |
| `Copy secondary nav main item font styles to all secondary nav.js` | Propagates font styles across secondary nav |
| `Copy widget skin component to another widget skin.js` | Copies a widget skin component to another skin |
| `Expand all items in task tracker.js` | Expands all items in the task tracker view |
| `Export current theme.js` / `Import theme.js` | Exports/imports a site theme |
| `Generate client pdf.js` / `Generate client timeline.js` | Generates client-facing PDF/timeline documents |
| `Insert color palette code.js` | Inserts color palette code into the theme |
| `Open all pages.js` | Opens all pages of a site in new tabs |
| `Prepend text to widget skins.js` | Prepends text across widget skins |
| `Set inheritance on containers with widgets.js` | Sets container inheritance where widgets exist |
| `Setup Share and Site Tools widget skin.js` / `Setup calendar widget skin.js` / `Setup default widget skin.js` / `Setup graphic links skin.js` | Widget skin setup helpers for specific components |
| `Setup default theme options.js` / `Setup default widget option sets.js` / `setupDefaultsV2.js` | Applies default theme/widget configuration |
| `setupMegaMenu.js` | Sets up a mega menu |
| `setupPopularQuickLinks.js` | Sets up popular quick links |
| `sortStaffDirectory.js` | Sorts entries in the staff directory |
| `copyGoogleTranslate.js` | Copies Google Translate widget setup |
| `copyLinks.js` / `importLinks.js` | Copies/imports links |
| `cp-FixBadJavaScript.js` | Fixes malformed JavaScript on a page |
| `createExampleNewsItems.js` | Creates example news items |
| `insertPoweredByHTML.js` | Inserts "Powered by CivicPlus" HTML |
| `setupDefaultQuickLinks.js` | Sets up default quick links |

## Installing for development

1. Clone this repo.
2. Go to `about:debugging#/runtime/this-firefox` in Firefox.
3. Click **Load Temporary Add-on** and select `manifest.json`.
4. Navigate to a CivicPlus Central admin page, on-load scripts run automatically; on-demand tools are available via right-click.

## Notes

- Uses Manifest V2 with broad `*://*/*` permissions since the on-load scripts need to run across all CivicPlus admin pages.
- Ships its own bundled copies of jQuery 3.3.1, Bootstrap, and Popper under `scripts/external/`.
- Several on-demand scripts (e.g. `sortStaffDirectory.js`) contain commented-out reference code documenting the underlying CMS form fields they interact with, useful context if extending them.
