// Function to update current time
function updateCurrentTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString();
    const dateString = now.toLocaleDateString();
    document.getElementById('currentTime').textContent = `Current Time: ${timeString} | Date: ${dateString}`;
}

// Update time every second
setInterval(updateCurrentTime, 1000);
updateCurrentTime(); // Initial call

// Rest of your greeting logic
document.getElementById('greetingForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const mood = document.getElementById('mood').value;
    const messageDiv = document.getElementById('greetingMessage');

    // Get time of day
    const hour = new Date().getHours();
    let timeOfDay;
    if (hour < 12) {
        timeOfDay = 'morning';
    } else if (hour < 18) {
        timeOfDay = 'afternoon';
    } else {
        timeOfDay = 'evening';
    }

    // Generate message based on mood and time
    let greeting;
    if (mood === 'happy') {
        greeting = `Good ${timeOfDay}, ${name}! Have a wonderful day!`;
    } else if (mood === 'sad') {
        greeting = `Good ${timeOfDay}, ${name}. I hope your day gets better!`;
    } else {
        greeting = `Good ${timeOfDay}, ${name}. Have a peaceful day.`;
    }

    // Update message and trigger animation
    messageDiv.textContent = greeting;
    messageDiv.classList.remove('show', 'animate');
    setTimeout(() => {
        messageDiv.classList.add('show', 'animate');
    }, 10);
});
