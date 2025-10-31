// X-Ray Lens Content Script
(function() {
    // Create the X-ray lens element
    const xrayLens = document.createElement('div');
    xrayLens.id = 'xray-lens-extension';
    xrayLens.style.position = 'fixed';
    xrayLens.style.width = '150px';
    xrayLens.style.height = '150px';
    xrayLens.style.border = '2px solid #e74c3c';
    xrayLens.style.borderRadius = '5px';
    xrayLens.style.backgroundColor = 'rgba(231, 76, 60, 0.1)';
    xrayLens.style.pointerEvents = 'none'; // Allow clicks to pass through
    xrayLens.style.zIndex = '2147483647'; // Maximum z-index
    xrayLens.style.display = 'none'; // Initially hidden
    document.body.appendChild(xrayLens);
    
    // Create the info box element
    const xrayInfo = document.createElement('div');
    xrayInfo.id = 'xray-info-extension';
    xrayInfo.style.position = 'fixed';
    xrayInfo.style.backgroundColor = '#2c3e50';
    xrayInfo.style.color = 'white';
    xrayInfo.style.padding = '10px';
    xrayInfo.style.borderRadius = '4px';
    xrayInfo.style.fontSize = '14px';
    xrayInfo.style.maxWidth = '250px';
    xrayInfo.style.zIndex = '2147483647'; // Maximum z-index
    xrayInfo.style.pointerEvents = 'none'; // Allow clicks to pass through
    xrayInfo.style.display = 'none'; // Initially hidden
    xrayInfo.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.2)';
    document.body.appendChild(xrayInfo);
    
    // Create a toggle button
    const toggleButton = document.createElement('button');
    toggleButton.id = 'xray-toggle-extension';
    toggleButton.textContent = 'Enable X-Ray Lens';
    toggleButton.style.position = 'fixed';
    toggleButton.style.bottom = '20px';
    toggleButton.style.right = '20px';
    toggleButton.style.backgroundColor = '#e74c3c';
    toggleButton.style.color = 'white';
    toggleButton.style.padding = '10px 15px';
    toggleButton.style.borderRadius = '5px';
    toggleButton.style.border = 'none';
    toggleButton.style.cursor = 'pointer';
    toggleButton.style.zIndex = '2147483646'; // One less than maximum
    toggleButton.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.2)';
    toggleButton.style.transition = 'background-color 0.3s';
    toggleButton.style.fontFamily = 'Arial, sans-serif';
    toggleButton.style.fontSize = '14px';
    document.body.appendChild(toggleButton);
    
    // Track if the lens is active
    let isLensActive = false;
    
    // Store the currently highlighted element
    let highlightedElement = null;
    
    // Function to toggle the lens on/off
    function toggleLens() {
        isLensActive = !isLensActive;
        
        if (isLensActive) {
            xrayLens.style.display = 'block';
            xrayInfo.style.display = 'block';
            document.body.style.cursor = 'none'; // Hide cursor when lens is active
            toggleButton.textContent = 'Disable X-Ray Lens';
            toggleButton.style.backgroundColor = '#c0392b';
        } else {
            xrayLens.style.display = 'none';
            xrayInfo.style.display = 'none';
            document.body.style.cursor = 'auto'; // Restore cursor
            toggleButton.textContent = 'Enable X-Ray Lens';
            toggleButton.style.backgroundColor = '#e74c3c';
            
            // Remove highlight from any element
            if (highlightedElement) {
                highlightedElement.style.outline = '';
                highlightedElement.style.backgroundColor = '';
                highlightedElement = null;
            }
        }
    }
    
    // Add click event to toggle button
    toggleButton.addEventListener('click', toggleLens);
    
    // Add keyboard shortcut (Alt+X) as an alternative way to toggle
    document.addEventListener('keydown', function(event) {
        if (event.altKey && event.key === 'x') {
            toggleLens();
        }
    });
    
    // Function to update the lens position based on mouse movement
    document.addEventListener('mousemove', function(event) {
        if (!isLensActive) return;
        
        // Get mouse position
        const mouseX = event.clientX;
        const mouseY = event.clientY;
        
        // Calculate lens position (centered on mouse)
        const lensWidth = 150; // Fixed width
        const lensHeight = 150; // Fixed height
        const lensLeft = mouseX - lensWidth / 2;
        const lensTop = mouseY - lensHeight / 2;
        
        // Position the lens
        xrayLens.style.left = lensLeft + 'px';
        xrayLens.style.top = lensTop + 'px';
        
        // Position the info box (offset from the lens)
        xrayInfo.style.left = (mouseX + 20) + 'px';
        xrayInfo.style.top = (mouseY + 20) + 'px';
        
        // Get the element under the mouse
        const elementUnderMouse = document.elementFromPoint(mouseX, mouseY);
        
        // If we found an element and it's not one of our extension elements
        if (elementUnderMouse && 
            elementUnderMouse !== xrayLens && 
            elementUnderMouse !== xrayInfo &&
            elementUnderMouse !== toggleButton) {
            
            // Remove highlight from previous element
            if (highlightedElement && highlightedElement !== elementUnderMouse) {
                highlightedElement.style.outline = '';
                highlightedElement.style.backgroundColor = '';
            }
            
            // Highlight the current element
            const originalOutline = elementUnderMouse.style.outline;
            const originalBg = elementUnderMouse.style.backgroundColor;
            
            elementUnderMouse.style.outline = '2px dashed #e74c3c';
            elementUnderMouse.style.backgroundColor = 'rgba(231, 76, 60, 0.05)';
            
            highlightedElement = elementUnderMouse;
            
            // Update the info box with element details
            updateElementInfo(elementUnderMouse);
        }
    });
    
    // Function to update the element info display
    function updateElementInfo(element) {
        // Get element tag name
        const tagName = element.tagName.toLowerCase();
        
        // Get element classes
        const classList = Array.from(element.classList).join(', ');
        
        // Get element ID
        const id = element.id ? element.id : 'none';
        
        // Get element content summary (truncated)
        let content = element.textContent.trim();
        if (content.length > 50) {
            content = content.substring(0, 47) + '...';
        }
        
        // Get element dimensions
        const rect = element.getBoundingClientRect();
        const width = Math.round(rect.width);
        const height = Math.round(rect.height);
        
        // Get element styles (selected properties)
        const computedStyle = window.getComputedStyle(element);
        const color = computedStyle.color;
        const backgroundColor = computedStyle.backgroundColor;
        const fontSize = computedStyle.fontSize;
        const fontWeight = computedStyle.fontWeight;
        const fontStyle = computedStyle.fontStyle;
        const textDecoration = computedStyle.textDecoration;
        
        // Build the info HTML
        let infoHTML = `
            <div style="margin-bottom: 5px;"><strong>Element:</strong> &lt;${tagName}&gt;</div>
            <div style="margin-bottom: 5px;"><strong>ID:</strong> ${id}</div>
            <div style="margin-bottom: 5px;"><strong>Classes:</strong> ${classList || 'none'}</div>
            <div style="margin-bottom: 5px;"><strong>Size:</strong> ${width}px × ${height}px</div>
            <div style="margin-bottom: 5px;">
                <strong>Styles:</strong>
                <ul style="margin: 5px 0 0 15px; padding: 0;">
                    <li style="margin-bottom: 3px;">Color: ${color}</li>
                    <li style="margin-bottom: 3px;">Background: ${backgroundColor}</li>
                    <li style="margin-bottom: 3px;">Font size: ${fontSize}</li>
                    <li style="margin-bottom: 3px;">Font weight: ${fontWeight}</li>
                    <li style="margin-bottom: 3px;">Font style: ${fontStyle}</li>
                    <li style="margin-bottom: 3px;">Text decoration: ${textDecoration}</li>
                </ul>
            </div>
        `;
        
        // Add content preview if there is text content
        if (content) {
            infoHTML += `<div style="margin-top: 5px;"><strong>Content:</strong> "${content}"</div>`;
        }
        
        // Special handling for images
        if (tagName === 'img') {
            infoHTML += `
                <div style="margin-top: 5px;"><strong>Source:</strong> ${element.src}</div>
                <div style="margin-top: 5px;"><strong>Alt text:</strong> ${element.alt || 'none'}</div>
            `;
        }
        
        // Update the info box
        xrayInfo.innerHTML = infoHTML;
    }
    
    // Listen for messages from the popup
    chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
        if (request.action === 'toggleLens') {
            toggleLens();
            sendResponse({status: 'success', isActive: isLensActive});
        }
    });
})();
