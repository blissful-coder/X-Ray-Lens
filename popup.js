// Popup script for X-Ray Lens extension

document.addEventListener('DOMContentLoaded', function() {
    const toggleButton = document.getElementById('toggleButton');
    const statusText = document.getElementById('status');
    let isActive = false;
    
    // Function to update the UI based on the lens state
    function updateUI() {
        if (isActive) {
            toggleButton.textContent = 'Disable X-Ray Lens';
            toggleButton.style.backgroundColor = '#c0392b';
            statusText.textContent = 'Status: Active';
        } else {
            toggleButton.textContent = 'Enable X-Ray Lens';
            toggleButton.style.backgroundColor = '#e74c3c';
            statusText.textContent = 'Status: Inactive';
        }
    }
    
    // Check the current state when popup opens
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
        // We can't directly access the content script's variables,
        // so we'll just initialize with our default state
        updateUI();
    });
    
    // Toggle button click handler
    toggleButton.addEventListener('click', function() {
        chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
            chrome.tabs.sendMessage(
                tabs[0].id,
                {action: 'toggleLens'},
                function(response) {
                    if (response && response.status === 'success') {
                        isActive = response.isActive;
                        updateUI();
                    }
                }
            );
        });
    });
});
