document.addEventListener('DOMContentLoaded', () => {
    const resultElement = document.querySelector('.js-detection-result');
    const deviceType = getDeviceType();
    resultElement.textContent = `JavaScript detected: ${deviceType}`;
});

/**
 * Detects the device type based on screen width.
 * This is a simple, modern alternative to user-agent sniffing.
 */
function getDeviceType() {
    const width = window.innerWidth;
    if (width <= 767) {
        return "Mobile";
    } else if (width >= 768 && width <= 1023) {
        return "Tablet";
    } else {
        return "Desktop";
    }
}

// Optional: Add a resize listener to update the text in real-time
window.addEventListener('resize', () => {
    const resultElement = document.querySelector('.js-detection-result');
    const deviceType = getDeviceType();
    resultElement.textContent = `JavaScript detected: ${deviceType}`;
});