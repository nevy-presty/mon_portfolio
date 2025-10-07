// Variables globales
let currentSection = 'home';
let isScrolling = false;

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    startAnimations();
    initializeChatbot();
});

// Initialisation de l'application
function initializeApp() {
    // Afficher la section home par défaut
    showSection('home');
    
    // Ajouter le bouton menu mobile
    createMobileMenuToggle();
    
    // Initialiser les animations de la page d'accueil
    setTimeout(() => {
        animateHeroElements();
    }, 500);
}

// Créer le bouton menu mobile
function createMobileMenuToggle() {
    const toggle = document.getElementById('mobileMenuToggle');
    if (toggle) {
        toggle.addEventListener('click', toggleSidebar);
    }
}

// Configuration des écouteurs d'événements
function setupEventListeners() {
    // Navigation sidebar
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionId = link.getAttribute('href').substring(1);
            showSection(sectionId);
            closeSidebar();
        });
    });

    // Navigation barre d'icônes droite
    document.querySelectorAll('.icon-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionId = link.getAttribute('href').substring(1);
            showSection(sectionId);
        });
    });

    // Filtres portfolio
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const filter = e.target.getAttribute('data-filter');
            filterPortfolio(filter);
            updateActiveFilter(e.target);
        });
    });

    // Scroll pour animations
    window.addEventListener('scroll', handleScroll);
    
    // Bouton "More About Me"
    const moreAboutBtn = document.querySelector('.btn');
    if (moreAboutBtn) {
        moreAboutBtn.addEventListener('click', () => {
            showSection('about');
        });
    }

    // Effets de parallaxe sur l'image hero
    window.addEventListener('scroll', handleParallax);
}

// Gestion du scroll
function handleScroll() {
    if (isScrolling) return;
    
    isScrolling = true;
    requestAnimationFrame(() => {
        // Animation des éléments au scroll
        animateOnScroll();
        
        // Mise à jour de la navigation active
        updateActiveNavigation();
        
        isScrolling = false;
    });
}

// Afficher une section
function showSection(sectionId) {
    // Masquer toutes les sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Afficher la section demandée
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        currentSection = sectionId;
        
        // Mettre à jour la navigation active
        updateActiveNavigation();
        
        // Déclencher les animations spécifiques à la section
        triggerSectionAnimations(sectionId);
        
        // Scroll vers le haut
        window.scrollTo(0, 0);
    }
}

// Mettre à jour la navigation active
function updateActiveNavigation() {
    // Sidebar navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
    
    // Right icon bar
    document.querySelectorAll('.icon-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// Basculer la sidebar
function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.toggle('show');
}

// Fermer la sidebar
function closeSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.remove('show');
}

// Animation des éléments hero
function animateHeroElements() {
    const elements = document.querySelectorAll('.animate-fade-up, .animate-fade-left');
    elements.forEach((element, index) => {
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0) translateX(0)';
        }, index * 200);
    });
}

// Animation au scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.animate-on-scroll');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('animated');
        }
    });
}

// Déclencher les animations spécifiques à une section
function triggerSectionAnimations(sectionId) {
    setTimeout(() => {
        const section = document.getElementById(sectionId);
        if (!section) return;
        
        switch(sectionId) {
            case 'about':
                animateCounters();
                animateServiceItems();
                break;
            case 'portfolio':
                animatePortfolioItems();
                break;
            case 'testimonials':
                animateTestimonials();
                break;
            case 'contact':
                animateContactItems();
                break;
        }
    }, 300);
}

// Animation des compteurs
function animateCounters() {
    const counters = document.querySelectorAll('.fact-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            counter.textContent = Math.floor(current);
        }, 16);
    });
}

// Animation des éléments de service
function animateServiceItems() {
    const serviceItems = document.querySelectorAll('.service-item');
    serviceItems.forEach((item, index) => {
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, index * 200);
    });
}

// Animation des éléments du portfolio
function animatePortfolioItems() {
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    portfolioItems.forEach((item, index) => {
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Animation des témoignages
function animateTestimonials() {
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    testimonialCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 200);
    });
}

// Animation des éléments de contact
function animateContactItems() {
    const contactItems = document.querySelectorAll('.contact-item');
    contactItems.forEach((item, index) => {
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
        }, index * 200);
    });
}

// Filtrer le portfolio
function filterPortfolio(filter) {
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    portfolioItems.forEach(item => {
        const category = item.getAttribute('data-category');
        
        if (filter === 'all' || category === filter) {
            item.style.display = 'block';
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, 100);
        } else {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            setTimeout(() => {
                item.style.display = 'none';
            }, 300);
        }
    });
}

// Mettre à jour le filtre actif
function updateActiveFilter(activeBtn) {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    activeBtn.classList.add('active');
}

// Effet parallaxe
function handleParallax() {
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector('.hero-image img');
    
    if (heroImage) {
        const rate = scrolled * -0.5;
        heroImage.style.transform = `translateY(${rate}px)`;
    }
}

// Démarrer les animations
function startAnimations() {
    // Animation des icônes de la barre droite
    animateRightIcons();
    
    // Animation des points de la barre droite
    animateIconDots();
    
    // Animation des éléments de la sidebar
    animateSidebarElements();
}

// Animation des icônes de la barre droite
function animateRightIcons() {
    const icons = document.querySelectorAll('.icon-link');
    icons.forEach((icon, index) => {
        setTimeout(() => {
            icon.style.animation = `fadeInRight 0.5s ease forwards`;
        }, index * 100);
    });
}

// Animation des points de la barre droite
function animateIconDots() {
    const dots = document.querySelector('.icon-dots');
    if (dots) {
        dots.style.animation = 'pulse 2s infinite';
    }
}

// Animation des éléments de la sidebar
function animateSidebarElements() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach((link, index) => {
        setTimeout(() => {
            link.style.animation = `fadeInLeft 0.5s ease forwards`;
        }, index * 100);
    });
}

// Initialisation du chatbot
function initializeChatbot() {
    const chatbotToggle = document.getElementById('chatbotToggle');
    const chatbotWindow = document.getElementById('chatbotWindow');
    const chatbotClose = document.getElementById('chatbotClose');
    const chatbotSend = document.getElementById('chatbotSend');
    const chatbotInput = document.getElementById('chatbotInput');
    const chatbotMessages = document.getElementById('chatbotMessages');
    
    let isOpen = false;
    
    // Ouvrir/fermer le chatbot
    chatbotToggle.addEventListener('click', () => {
        isOpen = !isOpen;
        if (isOpen) {
            chatbotWindow.classList.add('show');
            chatbotInput.focus();
        } else {
            chatbotWindow.classList.remove('show');
        }
    });
    
    chatbotClose.addEventListener('click', () => {
        isOpen = false;
        chatbotWindow.classList.remove('show');
    });
    
    // Envoyer un message
    function sendMessage() {
        const message = chatbotInput.value.trim();
        if (!message) return;
        
        // Ajouter le message utilisateur
        addMessage(message, 'user');
        chatbotInput.value = '';
        
        // Simuler une réponse de l'IA
        setTimeout(() => {
            const botResponse = generateBotResponse(message);
            addMessage(botResponse, 'bot');
        }, 1000);
    }
    
    chatbotSend.addEventListener('click', sendMessage);
    chatbotInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    // Ajouter un message au chat
    function addMessage(content, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const messageContent = document.createElement('div');
        messageContent.className = 'message-content';
        
        if (sender === 'bot') {
            messageContent.innerHTML = `<div class="loading"></div>`;
            setTimeout(() => {
                messageContent.innerHTML = `<p>${content}</p>`;
            }, 500);
        } else {
            messageContent.innerHTML = `<p>${content}</p>`;
        }
        
        messageDiv.appendChild(messageContent);
        chatbotMessages.appendChild(messageDiv);
        
        // Scroll vers le bas
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }
    
    // Générer une réponse de l'IA
    function generateBotResponse(userMessage) {
        const responses = {
            'salut': 'Bonjour ! Comment puis-je vous aider aujourd\'hui ?',
            'bonjour': 'Bonjour ! Je suis ravie de vous accueillir sur mon portfolio. Que souhaitez-vous savoir ?',
            'portfolio': 'Mon portfolio contient mes meilleures créations en design graphique, web design et photographie. Explorez les différentes catégories !',
            'contact': 'Vous pouvez me contacter par email, téléphone ou via les réseaux sociaux. Toutes mes coordonnées sont dans la section contact.',
            'prix': 'Mes tarifs varient selon le type de projet. Contactez-moi pour un devis personnalisé adapté à vos besoins.',
            'expérience': 'J\'ai plus de 5 ans d\'expérience dans le design et enseignement, avec plus de 5 projets réalisés.',
            'service': 'Je propose du design graphique, web design et encadrement professionnelle. Découvrez mes services dans la section "About Me".',
            'congo': 'Je suis basée au congo brazzaville et je travaille avec des clients du monde entier, en présentiel et à distance.',
            'deadline': 'Les délais dépendent de la complexité du projet. Contactez-moi pour discuter de vos besoins et de vos contraintes temporelles.'
        };
        
        const message = userMessage.toLowerCase();
        
        for (const [key, response] of Object.entries(responses)) {
            if (message.includes(key)) {
                return response;
            }
        }
        
        // Réponses génériques
        const genericResponses = [
            'Merci pour votre message ! Je suis là pour vous aider. Pouvez-vous me donner plus de détails ?',
            'C\'est une excellente question ! Je serais ravie de discuter de votre projet avec vous.',
            'Je comprends votre demande. N\'hésitez pas à me contacter directement pour une réponse plus personnalisée.',
            'Parfait ! Je peux vous aider avec cela. Voulez-vous planifier un appel pour discuter de votre projet ?',
            'Excellente idée ! Je suis disponible pour vous accompagner dans la réalisation de votre projet.'
        ];
        
        return genericResponses[Math.floor(Math.random() * genericResponses.length)];
    }
}

// Effets de hover avancés
document.addEventListener('DOMContentLoaded', function() {
    // Effet hover sur les cartes de portfolio
    document.querySelectorAll('.portfolio-item').forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Effet hover sur les boutons
    document.querySelectorAll('.btn, .filter-btn').forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Effet hover sur les cartes de témoignage
    document.querySelectorAll('.testimonial-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) rotate(1deg)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotate(0deg)';
        });
    });
    
    // Effet hover sur les éléments de service
    document.querySelectorAll('.service-item').forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(10px)';
            this.style.boxShadow = '0 20px 50px rgba(0,0,0,0.2)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
            this.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
        });
    });
});

// Animation de chargement de la page
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Gestion de la responsivité
function handleResize() {
    const isMobile = window.innerWidth <= 992;
    const sidebar = document.querySelector('.sidebar');
    
    if (isMobile) {
        sidebar.classList.remove('show');
    }
}

window.addEventListener('resize', handleResize);

// Smooth scroll pour les ancres
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Animation de typing pour le nom
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Lancer l'animation de typing au chargement
document.addEventListener('DOMContentLoaded', function() {
    const heroName = document.querySelector('.hero-name');
    if (heroName) {
        const originalText = heroName.textContent;
        setTimeout(() => {
            typeWriter(heroName, originalText, 150);
        }, 1000);
    }
});

// Effet de particules flottantes (optionnel)
function createFloatingParticles() {
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'floating-particles';
    particlesContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
    `;
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: var(--primary-color);
            border-radius: 50%;
            opacity: 0.3;
            animation: float ${5 + Math.random() * 10}s infinite linear;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
        `;
        
        particlesContainer.appendChild(particle);
    }
    
    document.body.appendChild(particlesContainer);
    
    // CSS pour l'animation des particules
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
            10% { opacity: 0.3; }
            90% { opacity: 0.3; }
            100% { transform: translateY(-100px) rotate(360deg); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}

// Activer les particules flottantes (décommentez pour activer)
// createFloatingParticles();

console.log('Portfolio Sarita Smith - Chargé avec succès! 🎨✨');
