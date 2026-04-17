document.addEventListener('DOMContentLoaded', () => {
    const timeElement = document.querySelector('[data-testid="test-user-time"]');

    function updateTime() {
        if (timeElement) {
            timeElement.textContent = Date.now();
        }
    }

    // Initialize time immediately on render
    updateTime();

    // Update time continuously every 1000ms
    // We use 1000ms to reduce unneeded browser repaints while still keeping the milliseconds readable since last second tick. 
    // Wait, the requirement says "The component should show the current epoch time in milliseconds... e.g. refresh every 500-1000ms"
    setInterval(updateTime, 500);
});
