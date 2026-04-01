/* 
  Prabha Agencies - Main Script (V2 - Carousel)
*/

document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const projectsContainer = document.getElementById('projects-container');

    // 1. Sticky Navbar
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Smooth Scrolling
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

    // 3. Project Management
    const defaultProjects = [
        {
            id: 1,
            title: "Villa, Madampakkam",
            description: "Elegant 3BHK completed with premium building materials and luxury finishes.",
            images: ["assets/villa.png", "assets/hero.png"], // Multi-image by default
            status: "Completed"
        },
        {
            id: 2,
            title: "Residential Complex",
            description: "Modern multi-story steel frame structure with a sophisticated facade.",
            images: ["assets/residential.png"],
            status: "Completed"
        },
        {
            id: 3,
            title: "New Housing Units",
            description: "High-quality housing units. Foundations and plumbing currently in progress.",
            images: ["assets/housing.png"],
            status: "Ongoing"
        }
    ];

    function loadProjects() {
        let projects = JSON.parse(localStorage.getItem('prabha_projects_v2'));
        if (!projects || projects.length === 0) {
            localStorage.setItem('prabha_projects_v2', JSON.stringify(defaultProjects));
            projects = defaultProjects;
        }
        renderProjects(projects);
    }

    function renderProjects(projects) {
        projectsContainer.innerHTML = '';
        
        projects.forEach((project) => {
            const projectImages = project.images || [project.image || 'assets/hero.png'];
            const hasMultiple = projectImages.length > 1;
            
            let sliderHtml = '';
            if (hasMultiple) {
                sliderHtml = `
                    <div class="project-img-container" id="slider-${project.id}">
                        <div class="carousel-track">
                            ${projectImages.map(img => `<div class="calendar-slide"><img src="${img}" alt="Project"></div>`).join('')}
                        </div>
                        <button class="slider-btn prev-btn" onclick="changeSlide(${project.id}, -1)"><i class="fas fa-chevron-left"></i></button>
                        <button class="slider-btn next-btn" onclick="changeSlide(${project.id}, 1)"><i class="fas fa-chevron-right"></i></button>
                        <div class="slider-dots">
                            ${projectImages.map((_, i) => `<div class="dot ${i === 0 ? 'active' : ''}" onclick="goToSlide(${project.id}, ${i})"></div>`).join('')}
                        </div>
                    </div>
                `;
            } else {
                sliderHtml = `
                    <div class="project-img-container">
                        <img src="${projectImages[0]}" alt="${project.title}" style="width: 100%; height: 100%; object-fit: cover;">
                    </div>
                `;
            }

            const projectCard = `
                <div class="project-card">
                    ${sliderHtml}
                    <div class="project-info">
                        <span class="project-tag">${project.status}</span>
                        <h3>${project.title}</h3>
                        <p>${project.description}</p>
                    </div>
                </div>
            `;
            projectsContainer.innerHTML += projectCard;
        });
    }

    // Global Functions for Carousel Control
    window.projectSlides = {}; // Store current slide index for each project

    window.changeSlide = function(projectId, direction) {
        if (!window.projectSlides[projectId]) window.projectSlides[projectId] = 0;
        
        const slider = document.getElementById(`slider-${projectId}`);
        const track = slider.querySelector('.carousel-track');
        const slides = track.querySelectorAll('.calendar-slide');
        const totalSlides = slides.length;

        window.projectSlides[projectId] += direction;
        
        if (window.projectSlides[projectId] >= totalSlides) window.projectSlides[projectId] = 0;
        if (window.projectSlides[projectId] < 0) window.projectSlides[projectId] = totalSlides - 1;

        updateSliderUI(projectId);
    };

    window.goToSlide = function(projectId, index) {
        window.projectSlides[projectId] = index;
        updateSliderUI(projectId);
    };

    function updateSliderUI(projectId) {
        const index = window.projectSlides[projectId] || 0;
        const slider = document.getElementById(`slider-${projectId}`);
        const track = slider.querySelector('.carousel-track');
        const dots = slider.querySelectorAll('.dot');

        track.style.transform = `translateX(-${index * 100}%)`;
        
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
    }

    loadProjects();

    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for reaching out! We will contact you soon.');
            contactForm.reset();
        });
    }

    // --- Scroll Reveal Logic ---
    const revealOptions = {
        threshold: 0.05, // More sensitive for mobile
        rootMargin: "0px 0px -20px 0px"
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, revealOptions);

    // Function to observe elements
    const observeElements = () => {
        const elements = document.querySelectorAll('.scroll-reveal');
        elements.forEach(el => revealObserver.observe(el));
    };

    // Observe static elements
    observeElements();

    // Wrap renderProjects to observe new project cards
    const originalRenderProjects = renderProjects;
    renderProjects = function(projects) {
        originalRenderProjects(projects);
        const cards = projectsContainer.querySelectorAll('.project-card');
        cards.forEach((card, index) => {
            card.classList.add('scroll-reveal');
            // Add a small stagger delay for projects
            card.style.transitionDelay = `${(index % 3) * 0.1}s`;
            revealObserver.observe(card);
        });
    };

    // Re-render once to apply observer to initially loaded projects
    renderProjects(JSON.parse(localStorage.getItem('prabha_projects_v2')) || defaultProjects);

    // Final safety check: if everything is still hidden after 2 seconds, force reveal
    setTimeout(() => {
        document.querySelectorAll('.scroll-reveal').forEach(el => {
            if (el.getBoundingClientRect().top < window.innerHeight) {
                el.classList.add('active');
            }
        });
    }, 1500);
});
