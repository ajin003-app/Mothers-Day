// ========== INITIALIZE AOS ==========
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// ========== CANVAS CONFETTI SETUP ==========
const canvas = document.getElementById('confettiCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Confetti function using canvas-confetti library
function shootConfetti() {
    canvasConfetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        startVelocity: 20,
        colors: ['#ff6b6b', '#ffb347', '#ff8c5a', '#ffd5b5', '#e67e22']
    });
    canvasConfetti({
        particleCount: 100,
        spread: 100,
        origin: { y: 0.7, x: 0.3 },
        startVelocity: 25
    });
    canvasConfetti({
        particleCount: 100,
        spread: 100,
        origin: { y: 0.7, x: 0.7 },
        startVelocity: 25
    });
}

function rosePetalsConfetti() {
    canvasConfetti({
        particleCount: 200,
        spread: 120,
        origin: { y: 0.5 },
        startVelocity: 15,
        colors: ['#ff69b4', '#ffb6c1', '#ff9999', '#ffcccc'],
        shapes: ['circle']
    });
    for(let i = 0; i < 3; i++) {
        setTimeout(() => {
            canvasConfetti({
                particleCount: 80,
                spread: 80,
                origin: { y: 0.4, x: Math.random() },
                startVelocity: 18,
                colors: ['#ff6b6b', '#ffb347']
            });
        }, i * 200);
    }
}

// ========== EVENT LISTENERS FOR HERO BUTTONS ==========
document.getElementById('celebrateBtn')?.addEventListener('click', () => {
    shootConfetti();
    showFloatingMessage('🎉 Happy Mother\'s Day, Mom! 🎉', '#e67e22');
});

document.getElementById('hugOverloadBtn')?.addEventListener('click', () => {
    showFloatingMessage('🤗 Sending you infinite hugs, Mom! I love you! 🤗', '#ff6b6b');
    createFloatingHeart();
    createFloatingHeart();
    createFloatingHeart();
    shootConfetti();
});

document.getElementById('roseRainBtn')?.addEventListener('click', () => {
    rosePetalsConfetti();
    showFloatingMessage('🌹 Roses are falling for the most beautiful mom! 🌹', '#ff69b4');
});

// Forgive Me Button
document.getElementById('forgiveMeBtn')?.addEventListener('click', () => {
    showFloatingMessage('💖 Thank you, Mom! I love you and I promise to be better! 💖', '#27ae60');
    shootConfetti();
    for(let i = 0; i < 5; i++) {
        setTimeout(() => createFloatingHeart(), i * 300);
    }
});

// ========== MUSIC PLAYER ==========
const musicBtn = document.getElementById('musicBtn');
const bgMusic = document.getElementById('bgMusic');
let isPlaying = false;

musicBtn?.addEventListener('click', () => {
    if(isPlaying) {
        bgMusic.pause();
        musicBtn.innerHTML = '<i class="fas fa-music"></i><span>Play Love Song</span>';
        isPlaying = false;
    } else {
        bgMusic.play().catch(e => console.log('Audio play error:', e));
        musicBtn.innerHTML = '<i class="fas fa-pause"></i><span>Pause Song</span>';
        isPlaying = true;
    }
});

// ========== FLOATING HEARTS & MESSAGES ==========
function createFloatingHeart() {
    const heartsContainer = document.getElementById('floatingHearts');
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.innerHTML = ['❤️', '💖', '💗', '💓', '🌸', '🌹'][Math.floor(Math.random() * 6)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
    heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}

function showFloatingMessage(message, color) {
    const feedbackDiv = document.getElementById('memoryMessageFeedback');
    if(feedbackDiv) {
        const msgDiv = document.createElement('div');
        msgDiv.className = 'reveal-content';
        msgDiv.style.backgroundColor = color + '20';
        msgDiv.style.borderLeft = `4px solid ${color}`;
        msgDiv.innerHTML = `<i class="fas fa-heart" style="color:${color}"></i> ${message}`;
        feedbackDiv.appendChild(msgDiv);
        setTimeout(() => msgDiv.remove(), 4000);
    } else {
        alert(message);
    }
}

// ========== MEMORY GRID (Default Memories) ==========
const defaultMemories = [
    { icon: "🥞☕", title: "Kichen ays", desc: "Your kitchen, full of laughter and love" },
    { icon: "🌻🌿", title: "Garden Days", desc: "Planting flowers together, growing memories" },
    { icon: "🤗💞", title: "Endless Hugs", desc: "You always made everything better" },
    { icon: "📖✨", title: "Bedtime Stories", desc: "Magic in your voice every night" },
    { icon: "🏆❤️", title: "My Biggest Fan", desc: "You believed in me when I didn't" },
    { icon: "🎨🎭", title: "Art & Crafts", desc: "Our creative afternoons together" },
    { icon: "🍲🍜", title: "Family Recipes", desc: "Your cooking is pure love" },
    { icon: "🎄🎁", title: "Holiday Magic", desc: "You made every celebration special" }
];

const memoryGrid = document.getElementById('memoryGrid');
function renderMemories() {
    if(!memoryGrid) return;
    memoryGrid.innerHTML = '';
    defaultMemories.forEach((mem, index) => {
        const card = document.createElement('div');
        card.className = 'memory-card';
        card.setAttribute('data-aos', 'fade-up');
        card.setAttribute('data-aos-delay', (index * 50));
        card.innerHTML = `
            <div class="memory-icon">${mem.icon}</div>
            <div class="memory-title">${mem.title}</div>
            <div class="memory-desc">${mem.desc}</div>
        `;
        card.addEventListener('click', () => {
            showFloatingMessage(`💝 I remember ${mem.title} with so much joy! Thank you, Mom! 💝`, '#ff8c5a');
            createFloatingHeart();
            shootConfetti();
        });
        memoryGrid.appendChild(card);
    });
}
renderMemories();

// ========== PHOTO UPLOAD HANDLER ==========
const photoInput = document.getElementById('momPhotoInput');
const photoPreview = document.getElementById('photoPreview');

document.querySelector('.upload-label')?.addEventListener('click', () => {
    photoInput.click();
});

photoInput?.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if(file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = function(event) {
            photoPreview.innerHTML = `<img src="${event.target.result}" alt="Mom's Photo" style="width:100%; height:100%; object-fit:cover;">`;
            showFloatingMessage('📸 Beautiful photo, Mom! You shine like a star! 🌟', '#e67e22');
            shootConfetti();
        };
        reader.readAsDataURL(file);
    } else {
        showFloatingMessage('Please upload a valid image file, Mom!', '#ff6b6b');
    }
});

// ========== LOVE GIFTS SYSTEM ==========
const giftMessages = {
    hug: "🤗 *Virtual Hug Received* 🤗<br>I'm wrapping my arms around you with love. You are my safe place, Mom. I'm sorry and I love you so much!",
    flowers: "🌹 *Eternal Flowers* 🌹<br>A garden of roses that will never wilt, just like my endless love for you. You deserve all the beauty in the world!",
    letter: "✉️ *A Letter From My Heart* ✉️<br>Dear Mom, I wrote this with tears of regret and love. You are my everything. Please forgive me. Love, Your child 💌",
    star: "⭐ *Star Promise* ⭐<br>I promise to make you proud every single day. You are my guiding star, always.",
    cake: "🎂 *Sweet Memories Cake* 🎂<br>A slice of all our sweet moments together. Every birthday, every celebration — you made them magical!",
    heartbeat: "💖 *Heartfelt Promise* 💖<br>I promise to never let pride come between us again. Your love is my greatest treasure."
};

document.querySelectorAll('.openGiftBtn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const giftCard = e.target.closest('.gift-card');
        const giftType = giftCard?.getAttribute('data-gift');
        const revealArea = document.getElementById('giftReveal');
        if(giftType && giftMessages[giftType]) {
            revealArea.innerHTML = `<div class="reveal-content">${giftMessages[giftType]}</div>`;
            shootConfetti();
            createFloatingHeart();
            setTimeout(() => {
                if(revealArea.firstChild) {
                    setTimeout(() => {
                        revealArea.innerHTML = '';
                    }, 8000);
                }
            }, 500);
        } else {
            revealArea.innerHTML = `<div class="reveal-content">💝 A special gift of love for the best mom ever! I love you! 💝</div>`;
        }
    });
});

// ========== SIGN LOVE BUTTON ==========
document.getElementById('signLoveBtn')?.addEventListener('click', () => {
    showFloatingMessage('💋 A kiss for my wonderful mother! Signed with all my love! 💋', '#e75480');
    shootConfetti();
    for(let i = 0; i < 10; i++) {
        setTimeout(() => createFloatingHeart(), i * 200);
    }
});

// ========== HAMBURGER MENU (Mobile) ==========
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
if(hamburger) {
    hamburger.addEventListener('click', () => {
        if(navLinks.style.display === 'flex') {
            navLinks.style.display = 'none';
        } else {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '70px';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.backgroundColor = 'white';
            navLinks.style.padding = '2rem';
            navLinks.style.gap = '1rem';
            navLinks.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
        }
    });
}

// ========== AUTO GENERATE FLOATING HEARTS EVERY FEW SECONDS ==========
setInterval(() => {
    if(Math.random() > 0.7) {
        createFloatingHeart();
    }
}, 4000);

// ========== SMOOTH SCROLLING FOR NAV LINKS ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if(target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        if(navLinks && window.innerWidth <= 992) {
            navLinks.style.display = 'none';
        }
    });
});

// ========== RESIZE CANVAS ==========
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// Welcome message on load
window.addEventListener('load', () => {
    setTimeout(() => {
        showFloatingMessage('🌷 Happy Mother\'s Day, Mom! This website is made with all my love. I hope you forgive me. 🌷', '#e67e22');
        shootConfetti();
    }, 1000);
    
    // Start floating hearts background
    for(let i = 0; i < 5; i++) {
        setTimeout(() => createFloatingHeart(), i * 500);
    }
});