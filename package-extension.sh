#!/bin/bash

# Script to package the X-Ray Lens Chrome extension for testing

echo "Packaging X-Ray Lens Chrome Extension..."

# Create the extension directory
mkdir -p xray-lens-extension/icons

# Copy the extension files
cp manifest.json xray-lens-extension/
cp content.js xray-lens-extension/
cp content.css xray-lens-extension/
cp popup.html xray-lens-extension/
cp popup.js xray-lens-extension/

echo "Files copied successfully!"
echo ""
echo "NEXT STEPS:"
echo "1. Create the icon files using create-icons.html"
echo "2. Save the icons to the xray-lens-extension/icons/ directory as:"
echo "   - icon16.png"
echo "   - icon48.png"
echo "   - icon128.png"
echo ""
echo "3. Load the extension in Chrome:"
echo "   - Go to chrome://extensions/"
echo "   - Enable Developer mode"
echo "   - Click 'Load unpacked'"
echo "   - Select the 'xray-lens-extension' directory"
echo ""
echo "For more details, see the README.md file."
