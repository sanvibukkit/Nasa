
// ======================================
// ASTRA NOVA - MISSION LAUNCH COUNTDOWN
// ======================================

// Fictional ASTRA NOVA launch date
const launchDate = new Date("January 10, 2032 00:00:00").getTime();

// Find countdown element
const countdown = document.getElementById("countdown");

// Only run countdown on pages containing the countdown
if (countdown) {

    function updateCountdown() {

        const now = new Date().getTime();

        const distance = launchDate - now;

        // If launch date has arrived
        if (distance <= 0) {

            countdown.innerHTML =
                "ASTRA NOVA Launch Day Has Arrived!";

            clearInterval(countdownInterval);

            return;
        }

        // Calculate remaining time
        const days =
            Math.floor(distance / (1000 * 60 * 60 * 24));

        const hours =
            Math.floor(
                (distance % (1000 * 60 * 60 * 24)) /
                (1000 * 60 * 60)
            );

        const minutes =
            Math.floor(
                (distance % (1000 * 60 * 60)) /
                (1000 * 60)
            );

        const seconds =
            Math.floor(
                (distance % (1000 * 60)) / 1000
            );

        // Display countdown
        countdown.innerHTML =
            `Launch Countdown:<br>
            ${days}d ${hours}h ${minutes}m ${seconds}s`;

    }

    // Update immediately
    updateCountdown();

    // Refresh every second
    const countdownInterval = setInterval(updateCountdown, 1000);

}
