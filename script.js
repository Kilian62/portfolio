document.addEventListener("DOMContentLoaded", function() {
    
    // 1. ANIMATION AU SCROLL (Apparition des textes)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

    // 2. SYSTÈME DE FLEURS (Avec images)
    const container = document.getElementById('flower-container');
    const flowerCount = 6; // Moins de fleurs, mais plus grandes, comme sur la vidéo
    
    
    const flowerImages = [
        'url("assets/basse.png")',
        'url("assets/balle.png")',
        'url("assets/tyler.png")'  
        
    ];

    function createFlower() {
        const flower = document.createElement('div');
        flower.className = 'flower';
        
        // Choisir une image au hasard dans le tableau
        const randomImage = flowerImages[Math.floor(Math.random() * flowerImages.length)];
        flower.style.backgroundImage = randomImage;
        
        // Taille aléatoire (plus grandes que les simples pétales)
        const size = Math.random() * 80 + 50; // Entre 50px et 130px
        flower.style.width = `${size}px`;
        flower.style.height = `${size}px`;
        
        // Position de départ aléatoire (sur toute la largeur de l'écran)
        flower.style.left = Math.random() * 100 + 'vw';
        flower.style.top = -150 + 'px'; // Commence bien au-dessus de l'écran
        
        // Profondeur aléatoire (certaines fleurs sont plus floues car "plus loin")
        const depth = Math.random();
        if (depth > 0.7) {
            flower.style.filter = 'blur(5px) opacity(0.4)';
            flower.style.zIndex = '1';
        } else {
            flower.style.filter = 'blur(1px) opacity(0.9)';
            flower.style.zIndex = '6';
        }

        container.appendChild(flower);

        // Animation de chute
        const duration = Math.random() * 8000 + 7000; // Tombe lentement (7 à 15 secondes)
        const lateralMove = Math.random() * 300 - 150; // Balancement de gauche à droite
        const rotation = Math.random() * 360 + 180; // Tourne sur elle-même

        const animation = flower.animate([
            { transform: `translate(0, 0) rotate(0deg)` },
            { transform: `translate(${lateralMove/2}px, 60vh) rotate(${rotation/2}deg)`, offset: 0.5 },
            { transform: `translate(${lateralMove}px, 120vh) rotate(${rotation}deg)` }
        ], {
            duration: duration,
            easing: 'linear'
        });

        // Supprimer la fleur quand elle arrive en bas, et en créer une nouvelle en haut
        animation.onfinish = () => {
            flower.remove();
            createFlower();
        };
    }

    // Initialisation : on crée les fleurs avec un léger décalage dans le temps pour ne pas qu'elles tombent toutes en même temps
    for (let i = 0; i < flowerCount; i++) {
        setTimeout(createFlower, Math.random() * 5000);
    }
});