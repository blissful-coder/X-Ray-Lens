document.addEventListener('DOMContentLoaded', function() {
    // Get the X-ray lens and info elements
    const xrayLens = document.getElementById('xray-lens');
    const xrayInfo = document.getElementById('xray-info');
    
    // Track if the lens is active
    let isLensActive = false;
    
    // Store the currently highlighted element
    let highlightedElement = null;
    
    // Function to toggle the lens on/off with keyboard shortcut (Alt+X)
    document.addEventListener('keydown', function(event) {
        if (event.altKey && event.key === 'x') {
            isLensActive = !isLensActive;
            
            if (isLensActive) {
                xrayLens.style.display = 'block';
                xrayInfo.style.display = 'block';
                document.body.style.cursor = 'none'; // Hide cursor when lens is active
            } else {
                xrayLens.style.display = 'none';
                xrayInfo.style.display = 'none';
                document.body.style.cursor = 'auto'; // Restore cursor
                
                // Remove highlight from any element
                if (highlightedElement) {
                    highlightedElement.classList.remove('xray-highlight');
                    highlightedElement = null;
                }
            }
        }
    });
    
    // Function to update the lens position based on mouse movement
    document.addEventListener('mousemove', function(event) {
        if (!isLensActive) return;
        
        // Get mouse position
        const mouseX = event.clientX;
        const mouseY = event.clientY;
        
        // Calculate lens position (centered on mouse)
        const lensWidth = xrayLens.offsetWidth;
        const lensHeight = xrayLens.offsetHeight;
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
        
        // If we found an element and it's not the lens or info box
        if (elementUnderMouse && 
            elementUnderMouse !== xrayLens && 
            elementUnderMouse !== xrayInfo) {
            
            // Remove highlight from previous element
            if (highlightedElement && highlightedElement !== elementUnderMouse) {
                highlightedElement.classList.remove('xray-highlight');
            }
            
            // Highlight the current element
            elementUnderMouse.classList.add('xray-highlight');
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
            <div class="element-type"><strong>Element:</strong> &lt;${tagName}&gt;</div>
            <div><strong>ID:</strong> ${id}</div>
            <div><strong>Classes:</strong> ${classList || 'none'}</div>
            <div><strong>Size:</strong> ${width}px × ${height}px</div>
            <div class="element-styles">
                <strong>Styles:</strong>
                <ul>
                    <li>Color: ${color}</li>
                    <li>Background: ${backgroundColor}</li>
                    <li>Font size: ${fontSize}</li>
                    <li>Font weight: ${fontWeight}</li>
                    <li>Font style: ${fontStyle}</li>
                    <li>Text decoration: ${textDecoration}</li>
                </ul>
            </div>
        `;
        
        // Add content preview if there is text content
        if (content) {
            infoHTML += `<div class="element-content"><strong>Content:</strong> "${content}"</div>`;
        }
        
        // Special handling for images
        if (tagName === 'img') {
            infoHTML += `
                <div><strong>Source:</strong> ${element.src}</div>
                <div><strong>Alt text:</strong> ${element.alt || 'none'}</div>
            `;
        }
        
        // Update the info box
        xrayInfo.innerHTML = infoHTML;
    }
    
    // Create a toggle button for the X-ray lens
    const toggleButton = document.createElement('button');
    toggleButton.id = 'xray-toggle';
    toggleButton.className = 'xray-toggle-button';
    toggleButton.innerHTML = '<span>Toggle X-Ray Lens</span>';
    toggleButton.style.position = 'fixed';
    toggleButton.style.bottom = '20px';
    toggleButton.style.right = '20px';
    toggleButton.style.backgroundColor = '#e74c3c';
    toggleButton.style.color = 'white';
    toggleButton.style.padding = '10px 15px';
    toggleButton.style.borderRadius = '5px';
    toggleButton.style.border = 'none';
    toggleButton.style.cursor = 'pointer';
    toggleButton.style.zIndex = '999';
    toggleButton.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.2)';
    toggleButton.style.transition = 'background-color 0.3s';
    
    // Add hover effect
    toggleButton.addEventListener('mouseover', function() {
        this.style.backgroundColor = '#c0392b';
    });
    
    toggleButton.addEventListener('mouseout', function() {
        this.style.backgroundColor = '#e74c3c';
    });
    
    // Add click event to toggle the lens
    toggleButton.addEventListener('click', function() {
        isLensActive = !isLensActive;
        
        if (isLensActive) {
            xrayLens.style.display = 'block';
            xrayInfo.style.display = 'block';
            document.body.style.cursor = 'none'; // Hide cursor when lens is active
            toggleButton.innerHTML = '<span>Disable X-Ray Lens</span>';
        } else {
            xrayLens.style.display = 'none';
            xrayInfo.style.display = 'none';
            document.body.style.cursor = 'auto'; // Restore cursor
            toggleButton.innerHTML = '<span>Enable X-Ray Lens</span>';
            
            // Remove highlight from any element
            if (highlightedElement) {
                highlightedElement.classList.remove('xray-highlight');
                highlightedElement = null;
            }
        }
    });
    
    document.body.appendChild(toggleButton);
});
