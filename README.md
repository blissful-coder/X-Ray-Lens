# X-Ray Lens Chrome Extension

A Chrome extension that adds an X-ray lens to any webpage, allowing you to inspect HTML elements and see their details.

## Features

- Hover over any element to see its details (tag name, ID, classes, styles, etc.)
- Toggle the lens on/off with a button or Alt+X keyboard shortcut
- Works on any webpage
- Shows element dimensions, styles, and content
- Special handling for images (shows source URL and alt text)

## Installation for Testing

Since this is a local extension that hasn't been published to the Chrome Web Store, you'll need to load it as an "unpacked extension" in developer mode:

1. First, make sure you have all the necessary files:
   - manifest.json
   - content.js
   - content.css
   - popup.html
   - popup.js
   - icons folder with icon16.png, icon48.png, and icon128.png

2. Create the icons:
   - Open create-icons.html in your browser
   - Follow the instructions to save the icons
   - Create an "icons" folder in your extension directory
   - Save the icons as icon16.png, icon48.png, and icon128.png in the icons folder

3. Load the extension in Chrome:
   - Open Chrome and go to `chrome://extensions/`
   - Enable "Developer mode" by toggling the switch in the top-right corner
   - Click "Load unpacked" button
   - Select the folder containing your extension files
   - The extension should now appear in your extensions list

4. Pin the extension to your toolbar:
   - Click the puzzle piece icon in the Chrome toolbar
   - Find "X-Ray Lens" in the dropdown
   - Click the pin icon to pin it to your toolbar

## How to Use

1. Click the X-Ray Lens icon in your toolbar to open the popup
2. Click the "Enable X-Ray Lens" button in the popup
3. Move your mouse over elements on the webpage to see their details
4. The lens will follow your cursor and display information about the element under it
5. Click the button again to disable the lens
6. You can also use Alt+X as a keyboard shortcut to toggle the lens

## Customization

If you want to customize the extension:

- Edit content.js to change the lens behavior or appearance
- Edit content.css to modify the styling
- Edit popup.html and popup.js to change the popup interface

## Troubleshooting

If the extension doesn't work:

1. Make sure all files are in the correct location
2. Check the Chrome DevTools console for any errors
3. Try reloading the extension from the chrome://extensions/ page
4. Ensure the extension has permission to run on the current website

## Future Improvements

Potential features for future versions:

- Option to change lens size
- Ability to select elements by clicking
- Copy element selector to clipboard
- Show element hierarchy/DOM path
- Customize highlight colors
