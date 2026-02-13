// Create floating hearts
function createHearts() {
    const heartsContainer = document.querySelector('.hearts-container');
    const hearts = ['❤️', '💕', '💖', '💗', '💝', '💜', '💞', '💓'];
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        
        // Random position
        heart.style.left = Math.random() * 100 + '%';
        heart.style.top = '-10px';
        
        // Random animation duration
        const duration = Math.random() * 3 + 3;
        heart.style.animationDuration = duration + 's';
        
        // Random delay
        heart.style.animationDelay = Math.random() * 2 + 's';
        
        heartsContainer.appendChild(heart);
        
        // Remove heart after animation
        setTimeout(() => {
            heart.remove();
        }, (duration + 2) * 1000);
    }, 300);
}

// Create confetti effect
function createConfetti() {
    const confettiBurst = document.querySelector('.confetti-burst');
    const colors = ['#ff1493', '#ff69b4', '#667eea', '#764ba2', '#ffd700'];
    const emojis = ['💕', '💖', '💗', '💝', '⭐', '✨'];
    
    for (let i = 0; i < 60; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        
        const angle = (Math.PI * 2 * i) / 60;
        const velocity = 5 + Math.random() * 10;
        const tx = Math.cos(angle) * velocity * 20;
        const ty = Math.sin(angle) * velocity * 20;
        
        confetti.style.left = Math.random() * 20 - 10 + 'px';
        confetti.style.top = Math.random() * 20 - 10 + 'px';
        confetti.style.fontSize = (1 + Math.random() * 1.5) + 'rem';
        confetti.style.color = colors[Math.floor(Math.random() * colors.length)];
        
        const duration = 2 + Math.random() * 1;
        confetti.style.setProperty('--duration', duration + 's');
        confetti.style.animationDuration = duration + 's';
        confetti.style.setProperty('--tx', tx + 'px');
        confetti.style.setProperty('--ty', ty + 'px');
        
        confettiBurst.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), duration * 1000);
    }
}

// Trigger confetti on page load
document.addEventListener('DOMContentLoaded', () => {
    createHearts();
    
    // Create confetti multiple times for extended effect
    createConfetti();
    setTimeout(createConfetti, 800);
    setTimeout(createConfetti, 1600);
    setTimeout(createConfetti, 2400);
});
