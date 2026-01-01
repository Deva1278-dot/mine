let currentScene = 1;
let poppedBalloons = 0;
let totalBalloons = 5;
let photoStack = null;
let isDragging = false;
let startX = 0;
let currentX = 0;
let currentPhotoIndex = 0;

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeScenes();
    initializePhotoSwipe();
    initializeGiftBox();
    initializeMessageCard();
    initializeBalloons();
});

function initializeScenes() {
    // Show first scene
    showScene(1);
}

function showScene(sceneNumber) {
    // Hide all scenes
    document.querySelectorAll('.scene').forEach(scene => {
        scene.classList.remove('active');
    });
    
    // Show current scene
    const scene = document.getElementById(`scene${sceneNumber}`);
    if (scene) {
        scene.classList.add('active');
        currentScene = sceneNumber;
        
        // Scene-specific initializations
        if (sceneNumber === 3) {
            setTimeout(() => {
                resetBalloonGame();
                initializeBalloons();
            }, 100);
        } else if (sceneNumber === 4) {
            setTimeout(() => {
                openGiftBox();
            }, 500);
        } else if (sceneNumber === 6) {
            setTimeout(() => {
                openMessageCard();
            }, 500);
        }
    }
}

function nextScene() {
    if (currentScene < 8) {
        showScene(currentScene + 1);
    } else {
        // Loop back to beginning
        showScene(1);
    }
}

// Balloon Popping Game
function initializeBalloons() {
    const balloons = document.querySelectorAll('.balloon');
    
    balloons.forEach((balloon, index) => {
        // Remove old event listeners by cloning
        const balloonParent = balloon.parentNode;
        const newBalloon = balloon.cloneNode(true);
        balloonParent.replaceChild(newBalloon, balloon);
        
        // Function to handle balloon pop
        const handlePop = function(e) {
            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();
            if (!newBalloon.classList.contains('popped')) {
                window.popBalloon(newBalloon);
            }
            return false;
        };
        
        // Add multiple event types to ensure it works
        newBalloon.addEventListener('click', handlePop, {capture: true, passive: false});
        newBalloon.addEventListener('touchstart', handlePop, {capture: true, passive: false});
        newBalloon.addEventListener('mousedown', handlePop, {capture: true, passive: false});
        newBalloon.addEventListener('pointerdown', handlePop, {capture: true, passive: false});
        
        // Also keep the onclick as backup
        newBalloon.setAttribute('onclick', 'window.popBalloon(this); return false;');
    });
}

function resetBalloonGame() {
    poppedBalloons = 0;
    const balloons = document.querySelectorAll('.balloon');
    balloons.forEach(balloon => {
        balloon.classList.remove('popped');
        balloon.style.display = 'block';
        balloon.style.opacity = '1';
        balloon.style.transform = 'scale(1)';
    });
    document.getElementById('balloonMessage').textContent = '';
    // Re-initialize event listeners
    initializeBalloons();
}

// Make popBalloon globally accessible
window.popBalloon = function(balloon) {
    if (!balloon || balloon.classList.contains('popped')) return;
    
    // Add popped class immediately
    balloon.classList.add('popped');
    poppedBalloons++;
    
    const message = balloon.getAttribute('data-message');
    const messageDisplay = document.getElementById('balloonMessage');
    if (messageDisplay) {
        messageDisplay.textContent = message;
        messageDisplay.style.animation = 'none';
        setTimeout(() => {
            messageDisplay.style.animation = 'fadeIn 0.5s';
        }, 10);
    }
    
    // Create confetti effect
    createConfetti(balloon);
    
    // Check if all balloons are popped
    if (poppedBalloons >= totalBalloons) {
        setTimeout(() => {
            if (messageDisplay) {
                messageDisplay.textContent = 'All balloons popped! 🎉';
            }
            setTimeout(() => {
                nextScene();
            }, 2000);
        }, 1000);
    }
};

function createConfetti(element) {
    const container = document.getElementById('confettiContainer');
    const rect = element.getBoundingClientRect();
    const colors = ['#ff1493', '#ff69b4', '#ff6b9d', '#ff9ec4', '#ffb6c1'];
    
    for (let i = 0; i < 20; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = rect.left + rect.width / 2 + 'px';
        confetti.style.top = rect.top + rect.height / 2 + 'px';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.width = Math.random() * 10 + 5 + 'px';
        confetti.style.height = Math.random() * 10 + 5 + 'px';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0%';
        confetti.style.animationDelay = Math.random() * 0.5 + 's';
        confetti.style.animationDuration = (Math.random() * 1 + 1.5) + 's';
        confetti.style.transform = `translate(${(Math.random() - 0.5) * 200}px, 0) rotate(${Math.random() * 360}deg)`;
        
        container.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 3000);
    }
}

// Gift Box Animation
function initializeGiftBox() {
    const giftBox = document.getElementById('giftBox');
    if (giftBox) {
        giftBox.addEventListener('click', openGiftBox);
    }
}

function openGiftBox() {
    const giftBox = document.getElementById('giftBox');
    if (giftBox) {
        if (!giftBox.classList.contains('opened')) {
            giftBox.classList.add('opened');
            setTimeout(() => {
                createHeartsExplosion();
            }, 300);
        }
    }
}

function createHeartsExplosion() {
    const container = document.getElementById('heartsExplosion');
    const hearts = ['♥', '💕', '💖', '💗', '💓', '💝', '💘'];
    
    for (let i = 0; i < 30; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart-particle';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.top = '50%';
        heart.style.animationDelay = Math.random() * 0.5 + 's';
        heart.style.animationDuration = (Math.random() * 1 + 1.5) + 's';
        heart.style.transform = `translateX(${(Math.random() - 0.5) * 200}px)`;
        
        container.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 3000);
    }
}

// Photo Swipe Functionality
function initializePhotoSwipe() {
    photoStack = document.getElementById('photoStack');
    if (!photoStack) return;
    
    const photoCards = photoStack.querySelectorAll('.photo-card');
    
    photoCards.forEach((card, index) => {
        card.addEventListener('mousedown', startDrag);
        card.addEventListener('touchstart', startDrag);
        card.addEventListener('mouseup', endDrag);
        card.addEventListener('touchend', endDrag);
        card.addEventListener('mousemove', drag);
        card.addEventListener('touchmove', drag);
    });
}

function startDrag(e) {
    isDragging = true;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    startX = clientX;
    currentX = clientX;
    e.preventDefault();
}

function drag(e) {
    if (!isDragging) return;
    
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    currentX = clientX;
    
    const photoCards = document.querySelectorAll('.photo-card');
    const topCard = photoCards[0];
    
    if (topCard) {
        const deltaX = currentX - startX;
        topCard.style.transform = `translateX(${deltaX}px) rotate(${-2 + deltaX * 0.1}deg)`;
        topCard.style.opacity = 1 - Math.abs(deltaX) / 300;
    }
}

function endDrag(e) {
    if (!isDragging) return;
    isDragging = false;
    
    const photoCards = document.querySelectorAll('.photo-card');
    const topCard = photoCards[0];
    
    if (topCard) {
        const deltaX = currentX - startX;
        
        if (Math.abs(deltaX) > 100) {
            // Swipe detected - move card out
            topCard.style.transition = 'transform 0.3s, opacity 0.3s';
            topCard.style.transform = `translateX(${deltaX > 0 ? 500 : -500}px) rotate(${deltaX > 0 ? 30 : -30}deg)`;
            topCard.style.opacity = '0';
            
            setTimeout(() => {
                photoStack.appendChild(topCard);
                topCard.style.transition = '';
                topCard.style.transform = '';
                topCard.style.opacity = '';
            }, 300);
        } else {
            // Return to original position
            topCard.style.transition = 'transform 0.3s, opacity 0.3s';
            topCard.style.transform = '';
            topCard.style.opacity = '';
            
            setTimeout(() => {
                topCard.style.transition = '';
            }, 300);
        }
    }
}

// Message Card
function initializeMessageCard() {
    const card = document.getElementById('greetingCard');
    if (card) {
        card.addEventListener('click', openMessageCard);
    }
}

function openMessageCard() {
    const card = document.getElementById('greetingCard');
    if (card && !card.classList.contains('opened')) {
        card.classList.add('opened');
    }
}

// Add some extra animations and effects
function addSparkleEffect() {
    const sparkles = document.createElement('div');
    sparkles.style.position = 'fixed';
    sparkles.style.top = '0';
    sparkles.style.left = '0';
    sparkles.style.width = '100%';
    sparkles.style.height = '100%';
    sparkles.style.pointerEvents = 'none';
    sparkles.style.zIndex = '1000';
    document.body.appendChild(sparkles);
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.textContent = '✨';
            sparkle.style.position = 'absolute';
            sparkle.style.left = Math.random() * 100 + '%';
            sparkle.style.top = Math.random() * 100 + '%';
            sparkle.style.fontSize = Math.random() * 20 + 10 + 'px';
            sparkle.style.animation = 'fadeIn 0.5s, fadeOut 2s 0.5s forwards';
            sparkles.appendChild(sparkle);
            
            setTimeout(() => sparkle.remove(), 3000);
        }, i * 100);
    }
}

// Add fade animations
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        to { opacity: 0; transform: scale(0); }
    }
`;
document.head.appendChild(style);

