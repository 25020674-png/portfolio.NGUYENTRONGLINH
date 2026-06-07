/**
 * Main JavaScript for Digital Learning Journey Portfolio
 */

document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================================================
       1. Theme Toggle (Dark/Light Mode)
       ========================================================================== */
    const themeToggleBtn = document.getElementById('themeToggle');
    const root = document.documentElement;
    
    // Check saved theme or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        root.setAttribute('data-theme', 'dark');
    } else {
        root.setAttribute('data-theme', 'light');
    }

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = root.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    /* ==========================================================================
       2. Mobile Menu & Sticky Header
       ========================================================================== */
    const header = document.getElementById('header');
    const menuToggle = document.getElementById('menuToggle');
    const nav = document.querySelector('.nav');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky Header
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        nav.classList.toggle('active');
    });

    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            nav.classList.remove('active');
        });
    });

    /* ==========================================================================
       3. Scroll Progress Bar
       ========================================================================== */
    const scrollProgressBar = document.getElementById('scrollProgressBar');
    
    window.addEventListener('scroll', () => {
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollPercentage = (scrollTop / scrollHeight) * 100;
        scrollProgressBar.style.width = scrollPercentage + '%';
    });

    /* ==========================================================================
       4. Typing Animation
       ========================================================================== */
    const typingTextElement = document.getElementById('typingText');
    const words = [
        "Digital Literacy",
        "AI Literacy",
        "Research Skills",
        "Future Technology Professional"
    ];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeDelay = 100;

    function typeEffect() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typingTextElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typeDelay = 50;
        } else {
            typingTextElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typeDelay = 100;
        }

        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typeDelay = 1500; // Pause at end of word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeDelay = 500; // Pause before typing next word
        }

        setTimeout(typeEffect, typeDelay);
    }

    if (typingTextElement) {
        setTimeout(typeEffect, 1000);
    }

    /* ==========================================================================
       5. Scroll Reveal & Active Nav Links
       ========================================================================== */
    const reveals = document.querySelectorAll('.reveal');
    const sections = document.querySelectorAll('section');

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Reveal only once
            }
        });
    }, revealOptions);

    reveals.forEach(reveal => revealObserver.observe(reveal));

    // Active Nav Links based on scroll position
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 200)) {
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

    /* ==========================================================================
       6. Accordion
       ========================================================================== */
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const isActive = item.classList.contains('active');
            
            // Close all items in the same accordion group
            const parentAccordion = item.closest('.accordion');
            parentAccordion.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('active'));
            
            // Toggle clicked item
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    /* ==========================================================================
       7. Skill Bars Animation
       ========================================================================== */
    const skillBars = document.querySelectorAll('.progress-bar');
    const skillsSection = document.getElementById('skills');

    const skillsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                skillBars.forEach(bar => {
                    const width = bar.getAttribute('data-width');
                    bar.style.width = width;
                });
                skillsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    if (skillsSection) {
        skillsObserver.observe(skillsSection);
    }

    /* ==========================================================================
       8. Modals (PDF & Gallery)
       ========================================================================== */
    const pdfModal = document.getElementById('pdfModal');
    const galleryModal = document.getElementById('galleryModal');
    const pdfViewer = document.getElementById('pdfViewer');
    const pdfModalTitle = document.getElementById('pdfModalTitle');
    const pdfDownloadBtn = document.getElementById('pdfDownloadBtn');
    const pdfNewTabBtn = document.getElementById('pdfNewTabBtn');
    const pdfFullscreenBtn = document.getElementById('pdfFullscreenBtn');
    
    const galleryImage = document.getElementById('galleryImage');

    // Open PDF
    document.querySelectorAll('.open-pdf-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const pdfSrc = btn.getAttribute('data-pdf');
            const pdfTitle = btn.getAttribute('data-title');
            
            pdfViewer.src = pdfSrc;
            pdfModalTitle.textContent = pdfTitle;
            pdfDownloadBtn.href = pdfSrc;
            pdfNewTabBtn.href = pdfSrc;
            
            pdfModal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scroll
        });
    });

    // Open Gallery
    document.querySelectorAll('.gallery-img').forEach(img => {
        img.addEventListener('click', () => {
            galleryImage.src = img.src;
            galleryImage.alt = img.alt;
            galleryModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    // Close Modals
    document.querySelectorAll('[data-close="true"]').forEach(el => {
        el.addEventListener('click', (e) => {
            // Ensure clicking inside modal content doesn't close it if it bubbled up
            if(e.target === el) {
                pdfModal.classList.remove('active');
                galleryModal.classList.remove('active');
                setTimeout(() => { pdfViewer.src = ''; }, 300); // Clear src after fade out
                document.body.style.overflow = '';
            }
        });
    });

    // PDF Fullscreen toggle
    pdfFullscreenBtn.addEventListener('click', () => {
        if (!document.fullscreenElement) {
            pdfViewer.requestFullscreen().catch(err => {
                alert(`Error attempting to enable fullscreen mode: ${err.message} (${err.name})`);
            });
        } else {
            document.exitFullscreen();
        }
    });

    /* ==========================================================================
       9. Resource Filtering (Search)
       ========================================================================== */
    const resourceSearch = document.getElementById('resourceSearch');
    const resourceItems = document.querySelectorAll('.resource-item');

    if (resourceSearch) {
        resourceSearch.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            
            resourceItems.forEach(item => {
                const text = item.textContent.toLowerCase();
                if (text.includes(searchTerm)) {
                    item.style.display = 'flex';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    }

    /* ==========================================================================
       10. Back to Top Button
       ========================================================================== */
    const backToTopBtn = document.getElementById('backToTop');
    
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});
