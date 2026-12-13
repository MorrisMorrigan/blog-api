const link = document.getElementById('soundButton');
const sound = document.getElementById('clickSound');

link.addEventListener('click', (event) => {
    // Pause immediate page redirect so the sound can play
    event.preventDefault();

    // Reset and play the squeak
    sound.currentTime = 0;
    sound.play().then(() => {
        // Go to thirdpage.html as soon as the audio finishes
        sound.onended = () => {
            window.location.href = link.href;
        };
    }).catch(() => {
        // Fallback: redirect immediately if the browser blocks audio
        window.location.href = link.href;
    });
});
