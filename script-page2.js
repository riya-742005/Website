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

// Make "No" button run away
function makeNoButtonRun() {
    const noBtn = document.getElementById('noBtn');
    
    if (!noBtn) return;
    
    noBtn.addEventListener('mouseover', () => {
        // Random position
        const randomX = Math.random() * (window.innerWidth - noBtn.offsetWidth);
        const randomY = Math.random() * (window.innerHeight - noBtn.offsetHeight);
        
        noBtn.style.position = 'fixed';
        noBtn.style.left = randomX + 'px';
        noBtn.style.top = randomY + 'px';
    });
    
    // Prevent clicking the No button
    noBtn.addEventListener('click', (e) => {
        e.preventDefault();
        return false;
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    createHearts();
    makeNoButtonRun();
});
