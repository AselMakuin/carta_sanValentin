let isOpen = false;

function toggleEnvelope() {
    const envelope = document.getElementById('envelope-wrapper');
    const btn = document.querySelector('.btn-open');
    
    envelope.classList.toggle('open');
    isOpen = !isOpen;

    if (isOpen) {
        btn.textContent = "Cerrar Carta";
    } else {
        btn.textContent = "Abrir Carta";
    }
}

function createHeart() {
    const container = document.getElementById('hearts-container');
    const heart = document.createElement('div');
    heart.classList.add('heart');
    
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 5 + 3 + 's';
    
    const size = Math.random() * 10 + 10;
    heart.style.width = size + 'px';
    heart.style.height = size + 'px';
    heart.style.opacity = Math.random() * 0.5 + 0.3;

    container.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}

setInterval(createHeart, 300);