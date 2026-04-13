/* ============================================================================
   PORTFOLIO JAVASCRIPT - Demonstrating DOM manipulation, events, and interactivity
   ============================================================================ */

// ============================================================================
// PROJECT DATA - Structured data demonstrating data management
// ============================================================================

const projectsData = [
    {
        id: 1,
        title: "Business Analytics Dashboard",
        description: "End-to-end BI solution translating operational KPIs into interactive Tableau dashboards. Built automated MySQL data pipelines and optimized SQL queries, reducing report generation time by 70%.",
        technologies: ["Python", "MySQL", "Tableau", "Data Pipelines", "SQL"],
        image: "📊",
        links: {
            github: "https://github.com/Shreyaskuntay",
            demo: "#"
        },
        featured: true
    },
    {
        id: 2,
        title: "Car Price Prediction App",
        description: "Interactive web application built with Streamlit featuring machine learning models (Linear Regression & Random Forest). Includes live API-style user input, edge-case handling, and comprehensive documentation. Achieved R² = 0.92.",
        technologies: ["Python", "Streamlit", "Machine Learning", "scikit-learn", "Frontend"],
        image: "🚗",
        links: {
            github: "https://github.com/Shreyaskuntay",
            demo: "#"
        },
        featured: true
    },
    {
        id: 3,
        title: "Breast Cancer Classifier",
        description: "Developed a KNN classification pipeline with rigorous cross-validation (5-fold/10-fold), achieving 97.86% accuracy and ROC-AUC ≈ 1.0. Documented all modeling decisions for non-technical stakeholders.",
        technologies: ["Python", "scikit-learn", "Machine Learning", "Data Science"],
        image: "🔬",
        links: {
            github: "https://github.com/Shreyaskuntay",
            demo: "#"
        }
    },
    {
        id: 4,
        title: "Speech Emotion Recognition",
        description: "Engineered a CNN + MFCC feature extraction pipeline for multi-class classification at 85% accuracy. Handled complex data preprocessing and model evaluation workflows for audio data.",
        technologies: ["TensorFlow", "CNN", "Deep Learning", "Audio Processing", "Python"],
        image: "🎤",
        links: {
            github: "https://github.com/Shreyaskuntay",
            demo: "#"
        }
    },
    {
        id: 5,
        title: "REST API Development (Wipro Training)",
        description: "Built end-to-end REST APIs covering HTTP design patterns, CRUD operations, error handling, and middleware. Demonstrates backend fundamentals with Java and database integration.",
        technologies: ["Java", "REST APIs", "Spring Boot", "CRUD", "Database"],
        image: "🔌",
        links: {
            github: "https://github.com/Shreyaskuntay",
            demo: "#"
        }
    },
    {
        id: 6,
        title: "Portfolio Website (This Project!)",
        description: "Modern, responsive portfolio showcasing advanced HTML, CSS, and vanilla JavaScript. Features smooth scrolling, dynamic content loading, form validation, and dark mode support.",
        technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "Accessibility"],
        image: "💼",
        links: {
            github: "https://github.com/Shreyaskuntay",
            demo: "https://shreyaskuntay.com"
        }
    }
];

// ============================================================================
// INITIALIZATION - DOM Content Loaded
// ============================================================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('Portfolio website loaded successfully!');
    
    // Initialize all modules
    initNavigation();
    initProjects();
    initScrollAnimations();
    initFormValidation();
    initActiveNavigation();
    initSmoothScroll();
});

// ============================================================================
// NAVIGATION - Hamburger menu and navigation handling
// ============================================================================

function initNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle hamburger menu
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        const isClickInsideNav = navMenu.contains(event.target);
        const isClickOnHamburger = hamburger.contains(event.target);
        
        if (!isClickInsideNav && !isClickOnHamburger && navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// ============================================================================
// PROJECTS - Dynamic project card generation
// ============================================================================

function initProjects() {
    const projectsGrid = document.getElementById('projectsGrid');
    
    if (!projectsGrid) return;

    // Create project cards from data
    projectsData.forEach((project, index) => {
        const card = createProjectCard(project);
        projectsGrid.appendChild(card);
        
        // Stagger animation
        setTimeout(() => {
            card.classList.add('visible');
        }, index * 100);
    });
}

function createProjectCard(project) {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.innerHTML = `
        <div class="project-image">${project.image}</div>
        <div class="project-content">
            <h3 class="project-title">${project.title}</h3>
            <p class="project-description">${project.description}</p>
            <div class="project-tech">
                ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
            </div>
            <div class="project-links">
                <a href="${project.links.github}" target="_blank" class="project-link">GitHub</a>
                ${project.links.demo !== '#' ? `<a href="${project.links.demo}" target="_blank" class="project-link">Live Demo</a>` : ''}
            </div>
        </div>
    `;
    return card;
}

// ============================================================================
// SCROLL ANIMATIONS - Fade in elements on scroll
// ============================================================================

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections and cards
    const elements = document.querySelectorAll(
        '.section, .project-card, .timeline-item, .skill-category, .about-text'
    );
    
    elements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// Add fade-in animation style
const style = document.createElement('style');
style.textContent = `
    .fade-in {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .fade-in.visible {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);

// ============================================================================
// FORM VALIDATION - Contact form handling
// ============================================================================

function initFormValidation() {
    const form = document.getElementById('contactForm');
    
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();

        // Validation
        const errors = [];

        if (!name) errors.push('Name is required');
        if (!email) {
            errors.push('Email is required');
        } else if (!isValidEmail(email)) {
            errors.push('Please enter a valid email address');
        }
        if (!subject) errors.push('Subject is required');
        if (!message || message.length < 10) {
            errors.push('Message must be at least 10 characters long');
        }

        // Show errors or success
        if (errors.length > 0) {
            showNotification(errors.join('\n'), 'error');
        } else {
            // Success message (in real app, would send to server)
            showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
            form.reset();
            
            // Simulate sending email
            console.log('Form submitted:', { name, email, subject, message });
        }
    });
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: ${type === 'success' ? '#27ae60' : '#e74c3c'};
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 9999;
        font-weight: 500;
        animation: slideIn 0.3s ease;
        max-width: 400px;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);

    // Remove after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// Add notification animations
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(420px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(420px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(notificationStyle);

// ============================================================================
// ACTIVE NAVIGATION - Highlight current section
// ============================================================================

function initActiveNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section, header');

    window.addEventListener('scroll', function() {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// ============================================================================
// SMOOTH SCROLL - Enhanced smooth scrolling behavior
// ============================================================================

function initSmoothScroll() {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if no hash or empty
            if (href === '#' || !href) return;
            
            const target = document.querySelector(href);
            if (!target) return;

            e.preventDefault();

            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });
}

// ============================================================================
// SCROLL PROGRESS - Show scroll progress indicator
// ============================================================================

function initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 4px;
        background: linear-gradient(90deg, #0047ab 0%, #ff6b35 100%);
        width: 0%;
        z-index: 999;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', function() {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// Initialize scroll progress
initScrollProgress();

// ============================================================================
// SKILL BARS ANIMATION - Animate skill bars on scroll
// ============================================================================

function initSkillBarsAnimation() {
    const skillFills = document.querySelectorAll('.skill-fill');
    const skillSection = document.getElementById('skills');

    if (!skillSection) return;

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Trigger animation by re-applying it
                skillFills.forEach(fill => {
                    fill.style.animation = 'none';
                    setTimeout(() => {
                        fill.style.animation = '';
                    }, 10);
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    observer.observe(skillSection);
}

// Initialize skill bars animation
document.addEventListener('DOMContentLoaded', initSkillBarsAnimation);

// ============================================================================
// KEYBOARD SHORTCUTS - Add accessibility features
// ============================================================================

document.addEventListener('keydown', function(event) {
    // Skip if user is typing in an input
    if (event.target.matches('input, textarea')) return;

    // Keyboard shortcuts
    if (event.ctrlKey || event.metaKey) {
        switch(event.key) {
            case '/':
                event.preventDefault();
                // Open search or command palette (can be extended)
                console.log('Search/Command palette would open here');
                break;
        }
    }
});

// ============================================================================
// DARK MODE TOGGLE (Optional enhancement)
// ============================================================================

function initDarkModeToggle() {
    // Check system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDarkMode = localStorage.getItem('darkMode') !== null ? 
                       JSON.parse(localStorage.getItem('darkMode')) : 
                       prefersDark;

    if (isDarkMode) {
        document.documentElement.style.colorScheme = 'dark';
    }

    // Listen for system preference changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
        if (e.matches) {
            document.documentElement.style.colorScheme = 'dark';
            localStorage.setItem('darkMode', JSON.stringify(true));
        } else {
            document.documentElement.style.colorScheme = 'light';
            localStorage.setItem('darkMode', JSON.stringify(false));
        }
    });
}

// Initialize dark mode
initDarkModeToggle();

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Debounce function to prevent multiple executions
 * @param {Function} func - The function to debounce
 * @param {number} delay - The delay in milliseconds
 * @returns {Function} - The debounced function
 */
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

/**
 * Throttle function to limit execution frequency
 * @param {Function} func - The function to throttle
 * @param {number} limit - The time limit in milliseconds
 * @returns {Function} - The throttled function
 */
function throttle(func, limit) {
    let lastFunc;
    let lastRan;
    return function(...args) {
        if (!lastRan) {
            func.apply(this, args);
            lastRan = Date.now();
        } else {
            clearTimeout(lastFunc);
            lastFunc = setTimeout(() => {
                if (Date.now() - lastRan >= limit) {
                    func.apply(this, args);
                    lastRan = Date.now();
                }
            }, limit - (Date.now() - lastRan));
        }
    };
}

/**
 * Log analytics event (for future integration)
 * @param {string} eventName - The event name
 * @param {Object} eventData - Additional event data
 */
function logAnalytics(eventName, eventData = {}) {
    console.log(`Analytics: ${eventName}`, eventData);
    // In production, would send to analytics service (Google Analytics, etc.)
}

// ============================================================================
// PAGE PERFORMANCE - Log performance metrics
// ============================================================================

window.addEventListener('load', function() {
    if (window.performance && window.performance.timing) {
        const timing = window.performance.timing;
        const loadTime = timing.loadEventEnd - timing.navigationStart;
        console.log(`Page load time: ${loadTime}ms`);
    }
});

// Log when user leaves the page
window.addEventListener('beforeunload', function() {
    logAnalytics('pageExit', { timestamp: new Date().toISOString() });
});

console.log('Portfolio JavaScript loaded successfully!');
