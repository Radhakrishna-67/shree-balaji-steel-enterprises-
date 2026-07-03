document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // STICKY HEADER
    // ==========================================================================
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
    });

    // ==========================================================================
    // MOBILE NAVIGATION & MEGA MENU
    // ==========================================================================
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('open');
            navMenu.classList.toggle('open');
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !hamburger.contains(e.target) && navMenu.classList.contains('open')) {
                hamburger.classList.remove('open');
                navMenu.classList.remove('open');
            }
        });
    }

    // Toggle mega menu on mobile
    const dropdownItems = document.querySelectorAll('.nav-item');
    dropdownItems.forEach(item => {
        const link = item.querySelector('.nav-link');
        if (link && item.querySelector('.mega-menu')) {
            link.addEventListener('click', (e) => {
                if (window.innerWidth <= 992) {
                    e.preventDefault();
                    item.classList.toggle('open-mobile');
                }
            });
        }
    });

    // ==========================================================================
    // DARK MODE TOGGLE
    // ==========================================================================
    const themeToggle = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme');

    if (currentTheme === 'dark') {
        document.body.classList.add('dark-mode');
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            let theme = 'light';
            if (document.body.classList.contains('dark-mode')) {
                theme = 'dark';
            }
            localStorage.setItem('theme', theme);
        });
    }

    // ==========================================================================
    // REQUEST QUOTE MODAL
    // ==========================================================================
    const modalOverlay = document.getElementById('quote-modal');
    const openModalBtns = document.querySelectorAll('[data-open-quote]');
    const closeModalBtn = document.querySelector('.modal-close');
    const quoteForm = document.getElementById('modal-quote-form');

    const openModal = (productName = '') => {
        if (modalOverlay) {
            modalOverlay.classList.add('open');
            document.body.style.overflow = 'hidden';
            if (productName && quoteForm) {
                const productSelect = quoteForm.querySelector('#modal-product');
                if (productSelect) {
                    productSelect.value = productName;
                }
            }
        }
    };

    const closeModal = () => {
        if (modalOverlay) {
            modalOverlay.classList.remove('open');
            document.body.style.overflow = '';
        }
    };

    openModalBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const product = btn.getAttribute('data-product') || '';
            openModal(product);
        });
    });

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }

    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });
    }

    // Handle ESC key for modal & lightbox
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
            closeLightbox();
        }
    });

    // Form Submissions
    const handleFormSubmit = (form, successMsg) => {
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                // Simple feedback toast/alert
                alert(successMsg);
                form.reset();
                closeModal();
            });
        }
    };

    handleFormSubmit(quoteForm, 'Thank you! Your quote request has been sent. Our team will contact you shortly.');
    handleFormSubmit(document.getElementById('contact-form'), 'Thank you! Your message has been sent successfully. We will get back to you soon.');
    
    // Newsletter signup
    const newsletterForms = document.querySelectorAll('.newsletter-form');
    newsletterForms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for subscribing to our newsletter!');
            form.reset();
        });
    });

    // ==========================================================================
    // PRODUCTS FILTER & SEARCH (PRODUCTS PAGE)
    // ==========================================================================
    const searchInput = document.getElementById('product-search');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-grid-item');

    const filterProducts = () => {
        const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
        const activeFilter = document.querySelector('.filter-btn.active');
        const category = activeFilter ? activeFilter.getAttribute('data-filter') : 'all';

        productCards.forEach(card => {
            const cardName = card.querySelector('.product-title').textContent.toLowerCase();
            const cardDesc = card.querySelector('.product-desc').textContent.toLowerCase();
            const cardCats = card.getAttribute('data-category').split(' ');

            const matchesSearch = cardName.includes(query) || cardDesc.includes(query);
            const matchesCategory = category === 'all' || cardCats.includes(category);

            if (matchesSearch && matchesCategory) {
                card.style.display = '';
            } else {
                card.style.display = 'none';
            }
        });
    };

    if (searchInput) {
        searchInput.addEventListener('input', filterProducts);
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterProducts();
        });
    });

    // ==========================================================================
    // FAQ ACCORDION (FAQ PAGE & HOME FAQ PREVIEW)
    // ==========================================================================
    const faqHeaders = document.querySelectorAll('.faq-header');
    faqHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const faqItem = header.parentElement;
            const content = faqItem.querySelector('.faq-content');
            
            // Toggle current
            faqItem.classList.toggle('active');
            
            if (faqItem.classList.contains('active')) {
                content.style.maxHeight = content.scrollHeight + 'px';
            } else {
                content.style.maxHeight = '0';
            }

            // Close other accordions
            const siblings = Array.from(faqItem.parentElement.children).filter(child => child !== faqItem);
            siblings.forEach(sibling => {
                if (sibling.classList.contains('active')) {
                    sibling.classList.remove('active');
                    sibling.querySelector('.faq-content').style.maxHeight = '0';
                }
            });
        });
    });

    // ==========================================================================
    // LIGHTBOX GALLERY (GALLERY PAGE)
    // ==========================================================================
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');
    const galleryTriggers = document.querySelectorAll('[data-lightbox]');
    
    let currentGalleryIndex = 0;
    let galleryImagesArray = [];

    // Initialize gallery arrays
    if (galleryTriggers.length > 0) {
        galleryImagesArray = Array.from(galleryTriggers).map(trigger => trigger.getAttribute('href') || trigger.getAttribute('data-image'));
        
        galleryTriggers.forEach((trigger, index) => {
            trigger.addEventListener('click', (e) => {
                e.preventDefault();
                currentGalleryIndex = index;
                openLightbox(galleryImagesArray[currentGalleryIndex]);
            });
        });
    }

    const openLightbox = (src) => {
        if (lightbox && lightboxImg) {
            lightboxImg.src = src;
            lightbox.classList.add('open');
            document.body.style.overflow = 'hidden';
        }
    };

    const closeLightbox = () => {
        if (lightbox) {
            lightbox.classList.remove('open');
            document.body.style.overflow = '';
        }
    };

    const navigateLightbox = (direction) => {
        if (galleryImagesArray.length === 0) return;
        currentGalleryIndex += direction;
        
        if (currentGalleryIndex < 0) {
            currentGalleryIndex = galleryImagesArray.length - 1;
        } else if (currentGalleryIndex >= galleryImagesArray.length) {
            currentGalleryIndex = 0;
        }
        
        if (lightboxImg) {
            lightboxImg.src = galleryImagesArray[currentGalleryIndex];
        }
    };

    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }
    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
    }
    if (lightboxNext) {
        lightboxNext.addEventListener('click', () => navigateLightbox(1));
    }
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }

    // Keyboard navigation for lightbox
    document.addEventListener('keydown', (e) => {
        if (lightbox && lightbox.classList.contains('open')) {
            if (e.key === 'ArrowLeft') {
                navigateLightbox(-1);
            } else if (e.key === 'ArrowRight') {
                navigateLightbox(1);
            }
        }
    });

    // ==========================================================================
    // BACK TO TOP BUTTON
    // ==========================================================================
    const totopBtn = document.getElementById('back-to-top');
    if (totopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                totopBtn.classList.add('visible');
            } else {
                totopBtn.classList.remove('visible');
            }
        });

        totopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ==========================================================================
    // SCROLL ANIMATIONS (INTERSECTION OBSERVER)
    // ==========================================================================
    const animatedElements = document.querySelectorAll('.scroll-animate, .reveal-up, .reveal-left, .reveal-right, .reveal-scale');
    if ('IntersectionObserver' in window && animatedElements.length > 0) {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.12
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    observer.unobserve(entry.target); // Trigger only once
                }
            });
        }, observerOptions);

        animatedElements.forEach(element => {
            observer.observe(element);
        });
    } else {
        // Fallback for browsers that don't support IntersectionObserver
        animatedElements.forEach(element => {
            element.classList.add('animated');
        });
    }

    // ==========================================================================
    // DYNAMIC STATS ANIMATION (COUNTER)
    // ==========================================================================
    const statsSection = document.querySelector('.stats');
    const statNumbers = document.querySelectorAll('.stat-number');
    
    if (statsSection && statNumbers.length > 0 && 'IntersectionObserver' in window) {
        let animated = false;
        
        const countUp = () => {
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                const duration = 2000; // 2 seconds
                const stepTime = 30;
                const steps = duration / stepTime;
                const increment = target / steps;
                let current = 0;
                
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        stat.textContent = target + (stat.getAttribute('data-suffix') || '');
                        clearInterval(timer);
                    } else {
                        stat.textContent = Math.floor(current) + (stat.getAttribute('data-suffix') || '');
                    }
                }, stepTime);
            });
        };

        const statsObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !animated) {
                countUp();
                animated = true;
                statsObserver.unobserve(entries[0].target);
            }
        }, { threshold: 0.5 });

        statsObserver.observe(statsSection);
    }
});
