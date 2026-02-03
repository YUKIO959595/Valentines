const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const celebration = document.getElementById('celebration');
const confetti = document.querySelector('.confetti');

// Yes button click - shows celebration
yesBtn.addEventListener('click', () => {
    const buttonsContainer = document.querySelector('.button-container');
    buttonsContainer.style.display = 'none';
    celebration.classList.remove('hidden');
    
    // Create confetti
    createConfetti();
    
    // Play a fun sound effect (optional - using Web Audio API)
    playHeartSound();
});

// No button click - fun evasive behavior
let clickCount = 0;
noBtn.addEventListener('mouseover', () => {
    clickCount++;
    
    if (clickCount < 5) {
        // Move the button away
        const randomX = Math.random() * 200 - 100;
        const randomY = Math.random() * 200 - 100;
        
        noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
        noBtn.style.transition = 'transform 0.3s ease-out';
    } else {
        // After 5 attempts, make it bigger and more playful
        noBtn.style.display = 'none';
        yesBtn.click();
    }
});

// Create confetti pieces
function createConfetti() {
    for (let i = 0; i < 50; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.left = Math.random() * 100 + '%';
        piece.style.top = '-10px';
        
        const colors = ['#ff69b4', '#ff1493', '#ffd700', '#ff6b9d', '#c44569'];
        piece.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        piece.style.animation = `confettiFall ${2 + Math.random() * 1}s ease-out forwards`;
        piece.style.animationDelay = Math.random() * 0.3 + 's';
        
        confetti.appendChild(piece);
        
        // Remove piece after animation
        setTimeout(() => piece.remove(), 3000);
    }
}

// Fun sound effect using Web Audio API
function playHeartSound() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    
    // Create a fun "ding" sound
    oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5 note
    oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1); // E5 note
    
    gain.gain.setValueAtTime(0.3, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
}
