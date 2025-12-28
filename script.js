// ===== INITIALISER AOS (Animate On Scroll) =====
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// ===== HAMBURGER MENU TOGGLE =====
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Fermer le menu quand on clique sur un lien
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ===== ACTIVER LE LIEN NAV ACTUEL =====
function activateNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentPage || 
            (currentPage === '' && link.getAttribute('href') === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// Appeler au chargement
document.addEventListener('DOMContentLoaded', activateNavLink);

// ===== FORMULAIRE DE CONTACT =====
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Récupérer les données du formulaire
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        
        // Validation basique
        if (!name || !email || !subject || !message) {
            alert('Veuillez remplir tous les champs obligatoires!');
            return;
        }
        
        // Validation email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Veuillez entrer une adresse email valide!');
            return;
        }
        
        // Afficher un message de succès
        alert(`Merci ${name}! Votre message a été reçu avec succès.\n\nNous vous répondrons sous peu à l'adresse ${email}`);
        
        // Réinitialiser le formulaire
        contactForm.reset();
        
        // Ici, vous pouvez ajouter du code pour envoyer réellement le formulaire
        // Par exemple, avec fetch() vers un serveur backend
    });
}

// ===== ANIMATION AU SCROLL =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observer tous les cartes de service
document.querySelectorAll('.service-card, .product-card, .team-member, .value-card, .faq-item').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'all 0.6s ease';
    observer.observe(card);
});

// ===== COMPTEUR POUR LES STATISTIQUES =====
function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 30);
}

// Animer les compteurs quand ils sont visibles
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.hasAttribute('data-animated')) {
            const statItems = entry.target.querySelectorAll('.stat-item h3');
            statItems.forEach(item => {
                const value = parseInt(item.textContent);
                if (!isNaN(value)) {
                    animateCounter(item, value);
                    entry.target.setAttribute('data-animated', 'true');
                }
            });
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// ===== BOUTON "DÉCOUVRIR PLUS" =====
const discoverBtn = document.querySelector('.hero .btn-primary');
if (discoverBtn) {
    discoverBtn.addEventListener('click', () => {
        const servicesSection = document.querySelector('.services');
        if (servicesSection) {
            servicesSection.scrollIntoView({ behavior: 'smooth' });
        } else {
            // Si on n'est pas sur la page d'accueil, aller vers les produits
            window.location.href = 'products.html';
        }
    });
}

// ===== BOUTONS "EN SAVOIR PLUS" DES PRODUITS =====
document.querySelectorAll('.product-card .btn-secondary').forEach(btn => {
    btn.addEventListener('click', function() {
        const productTitle = this.parentElement.querySelector('h3').textContent;
        const productPrice = this.parentElement.querySelector('.price').textContent;
        alert(`Produit: ${productTitle}\n${productPrice}\n\nContactez-nous pour plus de détails!`);
    });
});

// ===== EFFET DE PARALLAX POUR LE HERO =====
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrollPosition = window.scrollY;
        hero.style.backgroundPosition = `0 ${scrollPosition * 0.5}px`;
    }
});

// ===== GESTION DE LA CLASSE ACTIVE POUR LA NAVBAR =====
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.2)';
    }
});

// ===== INITIALISER LES ÉVÉNEMENTS AU CHARGEMENT =====
document.addEventListener('DOMContentLoaded', () => {
    // Code d'initialisation si nécessaire
    console.log('TechHub Website Loaded Successfully!');
});

// ===== FONCTION UTILITAIRE POUR COPIER LE CONTENU =====
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('Copié dans le presse-papiers!');
    }).catch(() => {
        alert('Erreur lors de la copie');
    });
}

// ===== AFFICHAGE DE MESSAGES D'ERREUR PERSONNALISÉS =====
document.querySelectorAll('input, textarea').forEach(field => {
    field.addEventListener('invalid', (e) => {
        e.preventDefault();
        field.style.borderColor = '#ff0000';
        field.style.boxShadow = '0 0 10px rgba(255, 0, 0, 0.2)';
    });
    
    field.addEventListener('input', () => {
        field.style.borderColor = '';
        field.style.boxShadow = '';
    });
});
