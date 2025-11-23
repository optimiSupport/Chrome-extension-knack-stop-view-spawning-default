# Knack Stop View Spawning Chrome Extension

A Chrome extension that automatically unchecks the "edit each record with a form" and "a details page with..." checkboxes on Knack's "Add a Grid" page at builder.knack.com.

## Installation

1. Open Chrome and navigate to `chrome://extensions/`

2. Enable "Developer mode" (toggle in the top-right corner)

3. Click "Load unpacked"

4. Select the directory containing this extension (the folder with `manifest.json`)

5. The extension is now installed and will automatically run on builder.knack.com

## How It Works

- The extension runs a content script on all pages at builder.knack.com
- It watches for the checkboxes with IDs `multiform` and `multiDetails`
- When found, it automatically unchecks them
- Uses a MutationObserver to handle dynamically loaded Vue.js content
- Non-intrusive: you can still manually check the boxes if needed

## Files

- `manifest.json` - Extension configuration (Manifest V3)
- `content.js` - Script that finds and unchecks the checkboxes
- `README.md` - This file

## Development

To modify the extension:

1. Edit the files as needed
2. Go to `chrome://extensions/`
3. Click the refresh icon on the extension card
4. Reload the Knack page to test changes

