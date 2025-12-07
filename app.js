// app.js - Main JavaScript file for CIS Club Website

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initMobileMenu();
    initHeroSlider();
    initScrollToTop();
    initEventFiltering();
    initGalleryLightbox();
    initFormValidation();
    initResourcesTabs();
    initFAQAccordion();
    
    // Load dynamic content
    loadEvents();
    loadGalleryImages();
});

// Mobile Menu Toggle
function initMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    
    if (mobileMenuToggle && mainNav) {
        mobileMenuToggle.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', !isExpanded);
            mainNav.classList.toggle('active');
            
            // Update icon
            const icon = this.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        // Close menu when clicking on a link
        const navLinks = mainNav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuToggle.setAttribute('aria-expanded', 'false');
                mainNav.classList.remove('active');
                const icon = mobileMenuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });
    }
}

// Hero Image Slider/Carousel
function initHeroSlider() {
    const sliderContainer = document.querySelector('.slider-container');
    if (!sliderContainer) return;
    
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.slider-control.prev');
    const nextBtn = document.querySelector('.slider-control.next');
    const indicators = document.querySelectorAll('.indicator');
    
    let currentSlide = 0;
    const totalSlides = slides.length;
    let slideInterval;
    
    // Function to show a specific slide
    function showSlide(index) {
        // Remove active class from all slides and indicators
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(indicator => indicator.classList.remove('active'));
        
        // Handle index boundaries
        if (index >= totalSlides) currentSlide = 0;
        else if (index < 0) currentSlide = totalSlides - 1;
        else currentSlide = index;
        
        // Add active class to current slide and indicator
        slides[currentSlide].classList.add('active');
        indicators[currentSlide].classList.add('active');
    }
    
    // Function to go to next slide
    function nextSlide() {
        showSlide(currentSlide + 1);
    }
    
    // Function to go to previous slide
    function prevSlide() {
        showSlide(currentSlide - 1);
    }
    
    // Start auto slide
    function startAutoSlide() {
        slideInterval = setInterval(nextSlide, 5000);
    }
    
    // Stop auto slide
    function stopAutoSlide() {
        clearInterval(slideInterval);
    }
    
    // Event listeners for buttons
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            stopAutoSlide();
            startAutoSlide();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            stopAutoSlide();
            startAutoSlide();
        });
    }
    
    // Event listeners for indicators
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            showSlide(index);
            stopAutoSlide();
            startAutoSlide();
        });
    });
    
    // Pause auto slide on hover
    sliderContainer.addEventListener('mouseenter', stopAutoSlide);
    sliderContainer.addEventListener('mouseleave', startAutoSlide);
    
    // Initialize
    showSlide(0);
    startAutoSlide();
}

// Scroll to Top Button
function initScrollToTop() {
    const scrollButton = document.querySelector('.scroll-to-top');
    
    if (scrollButton) {
        // Show/hide button based on scroll position
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                scrollButton.classList.add('visible');
            } else {
                scrollButton.classList.remove('visible');
            }
        });
        
        // Scroll to top when button is clicked
        scrollButton.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// Event Filtering and Search
function initEventFiltering() {
    const eventContainer = document.getElementById('events-container');
    if (!eventContainer) return;
    
    const filterButtons = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('event-search');
    const searchButton = document.getElementById('search-button');
    
    // Sample event data (in a real application, this would come from a backend)
    const eventsData = [
        {
            id: 1,
            title: 'Web Development Workshop',
            category: 'workshop',
            date: '2023-10-25',
            time: '2:00 PM - 5:00 PM',
            location: 'Computer Lab Building, Room 304',
            description: 'Learn the fundamentals of web development including HTML5, CSS3, and JavaScript. Perfect for beginners looking to build their first website.',
            image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            alt: 'Students working on web development projects'
        },
        {
            id: 2,
            title: 'Annual Hackathon',
            category: 'hackathon',
            date: '2023-11-10',
            time: '9:00 AM - 9:00 PM',
            location: 'Innovation Center',
            description: '24-hour coding competition with amazing prizes. Work in teams to solve real-world problems using technology.',
            image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            alt: 'Students participating in a hackathon'
        },
        {
            id: 3,
            title: 'Industry Networking Night',
            category: 'networking',
            date: '2023-10-30',
            time: '6:00 PM - 8:30 PM',
            location: 'University Conference Hall',
            description: 'Connect with industry professionals from top tech companies. Bring your resume and make valuable connections.',
            image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            alt: 'Professionals networking at an event'
        },
        {
            id: 4,
            title: 'Python for Data Science',
            category: 'workshop',
            date: '2023-11-05',
            time: '3:00 PM - 6:00 PM',
            location: 'Data Science Lab, Room 205',
            description: 'Introduction to Python programming for data analysis and visualization. Learn pandas, numpy, and matplotlib libraries.',
            image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            alt: 'Data science workshop in progress'
        },
        {
            id: 5,
            title: 'Game Development Workshop',
            category: 'workshop',
            date: '2023-11-15',
            time: '1:00 PM - 4:00 PM',
            location: 'Game Lab, Room 112',
            description: 'Learn the basics of game development using Unity engine. Create your first 2D game in just 3 hours.',
            image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            alt: 'Students learning game development'
        },
        {
            id: 6,
            title: 'CIS Club Social Mixer',
            category: 'social',
            date: '2023-10-27',
            time: '7:00 PM - 10:00 PM',
            location: 'Student Union Building',
            description: 'Casual social event to meet other CIS Club members. Food, drinks, and games provided.',
            image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            alt: 'Students socializing at a club event'
        },
        {
            id: 7,
            title: 'Cybersecurity Workshop',
            category: 'workshop',
            date: '2023-11-20',
            time: '10:00 AM - 1:00 PM',
            location: 'Security Lab, Room 308',
            description: 'Learn about cybersecurity fundamentals, ethical hacking, and how to protect your digital assets.',
            image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            alt: 'Cybersecurity workshop demonstration'
        },
        {
            id: 8,
            title: 'Mobile App Hackathon',
            category: 'hackathon',
            date: '2023-12-01',
            time: '10:00 AM - 6:00 PM',
            location: 'Mobile Development Lab',
            description: 'Build a mobile app in 8 hours! Prizes for the most innovative and functional apps.',
            image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            alt: 'Mobile app development hackathon'
        }
    ];
    
    // Function to render events
    function renderEvents(events) {
        eventContainer.innerHTML = '';
        
        if (events.length === 0) {
            eventContainer.innerHTML = '<p class="no-events">No events found. Try a different search or filter.</p>';
            return;
        }
        
        const template = document.getElementById('event-template');
        
        events.forEach(event => {
            const eventCard = template.content.cloneNode(true);
            
            // Populate event card with data
            eventCard.querySelector('.event-img').src = event.image;
            eventCard.querySelector('.event-img').alt = event.alt;
            eventCard.querySelector('.event-category').textContent = event.category;
            eventCard.querySelector('.event-category').classList.add(event.category);
            eventCard.querySelector('.event-title').textContent = event.title;
            eventCard.querySelector('.date-text').textContent = event.date;
            eventCard.querySelector('.time-text').textContent = event.time;
            eventCard.querySelector('.location-text').textContent = event.location;
            eventCard.querySelector('.event-description').textContent = event.description;
            
            // Add event listener for view details button
            const viewDetailsBtn = eventCard.querySelector('.view-details');
            viewDetailsBtn.addEventListener('click', () => showEventDetails(event));
            
            eventContainer.appendChild(eventCard);
        });
    }
    
    // Function to filter events
    function filterEvents(category, searchTerm = '') {
        let filteredEvents = eventsData;
        
        // Filter by category
        if (category !== 'all') {
            filteredEvents = filteredEvents.filter(event => event.category === category);
        }
        
        // Filter by search term
        if (searchTerm.trim() !== '') {
            const term = searchTerm.toLowerCase();
            filteredEvents = filteredEvents.filter(event => 
                event.title.toLowerCase().includes(term) || 
                event.description.toLowerCase().includes(term) ||
                event.location.toLowerCase().includes(term)
            );
        }
        
        renderEvents(filteredEvents);
    }
    
    // Event listener for filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Update active state
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter events
            const filter = this.getAttribute('data-filter');
            const searchTerm = searchInput ? searchInput.value : '';
            filterEvents(filter, searchTerm);
        });
    });
    
    // Event listener for search input
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const activeFilter = document.querySelector('.filter-btn.active');
            const filter = activeFilter ? activeFilter.getAttribute('data-filter') : 'all';
            filterEvents(filter, this.value);
        });
    }
    
    // Event listener for search button
    if (searchButton) {
        searchButton.addEventListener('click', function() {
            const activeFilter = document.querySelector('.filter-btn.active');
            const filter = activeFilter ? activeFilter.getAttribute('data-filter') : 'all';
            filterEvents(filter, searchInput.value);
        });
    }
    
    // Event detail modal functionality
    function showEventDetails(event) {
        const modal = document.getElementById('event-modal');
        const modalBody = document.getElementById('modal-body');
        
        if (!modal || !modalBody) return;
        
        // Populate modal with event details
        modalBody.innerHTML = `
            <div class="event-detail">
                <div class="event-detail-header">
                    <span class="event-category ${event.category}">${event.category}</span>
                    <h2 id="modal-title">${event.title}</h2>
                </div>
                <div class="event-detail-image">
                    <img src="${event.image}" alt="${event.alt}">
                </div>
                <div class="event-detail-meta">
                    <p><i class="far fa-calendar"></i> <strong>Date:</strong> ${event.date}</p>
                    <p><i class="far fa-clock"></i> <strong>Time:</strong> ${event.time}</p>
                    <p><i class="fas fa-map-marker-alt"></i> <strong>Location:</strong> ${event.location}</p>
                </div>
                <div class="event-detail-description">
                    <h3>Event Description</h3>
                    <p>${event.description}</p>
                </div>
                <div class="event-detail-actions">
                    <button class="btn btn-primary" id="register-btn">Register for this Event</button>
                </div>
            </div>
        `;
        
        // Add event listener for register button
        const registerBtn = modalBody.querySelector('#register-btn');
        if (registerBtn) {
            registerBtn.addEventListener('click', function() {
                alert(`Thank you for your interest in "${event.title}"! Registration details will be sent to your email.`);
                modal.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        }
        
        // Show modal
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Close modal when clicking the close button or outside the modal
        const closeBtn = modal.querySelector('.modal-close');
        closeBtn.addEventListener('click', closeModal);
        
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });
        
        // Close modal with Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                closeModal();
            }
        });
        
        function closeModal() {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }
    
    // Initial render
    renderEvents(eventsData);
}

// Load events (for backward compatibility)
function loadEvents() {
    // This function is now handled by initEventFiltering
    // It's kept for backward compatibility
}

// Gallery Lightbox and Filtering
function initGalleryLightbox() {
    const galleryContainer = document.getElementById('gallery-container');
    if (!galleryContainer) return;
    
    const filterButtons = document.querySelectorAll('.gallery-filter');
    const lightbox = document.getElementById('lightbox');
    
    // Sample gallery data
    const galleryData = [
        {
            id: 1,
            title: 'Web Development Workshop',
            category: 'workshops',
            date: 'October 2023',
            description: 'Students learning HTML, CSS, and JavaScript fundamentals.',
            image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            alt: 'Students working on web development projects'
        },
        {
            id: 2,
            title: 'Annual Hackathon 2023',
            category: 'hackathons',
            date: 'November 2023',
            description: '24-hour coding competition with participants from across campus.',
            image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            alt: 'Hackathon participants working on projects'
        },
        {
            id: 3,
            title: 'Industry Networking Event',
            category: 'social',
            date: 'September 2023',
            description: 'Students connecting with professionals from top tech companies.',
            image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            alt: 'Networking event with students and professionals'
        },
        {
            id: 4,
            title: 'Python Data Science Workshop',
            category: 'workshops',
            date: 'October 2023',
            description: 'Introduction to data analysis with Python and pandas library.',
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            alt: 'Data science workshop in progress'
        },
        {
            id: 5,
            title: 'Game Development Demo',
            category: 'projects',
            date: 'November 2023',
            description: 'Student showcasing their Unity game project at the club meeting.',
            image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            alt: 'Student demonstrating a game project'
        },
        {
            id: 6,
            title: 'CIS Club Social Mixer',
            category: 'social',
            date: 'October 2023',
            description: 'Club members enjoying food and games at our social event.',
            image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            alt: 'Students socializing at club event'
        },
        {
            id: 7,
            title: 'Cybersecurity Workshop',
            category: 'workshops',
            date: 'November 2023',
            description: 'Learning about ethical hacking and security best practices.',
            image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            alt: 'Cybersecurity workshop demonstration'
        },
        {
            id: 8,
            title: 'Mobile App Project Showcase',
            category: 'projects',
            date: 'December 2023',
            description: 'Students presenting their mobile app projects to the club.',
            image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            alt: 'Mobile app project presentation'
        },
        {
            id: 9,
            title: 'Club Leadership Team',
            category: 'social',
            date: 'September 2023',
            description: 'Our dedicated leadership team planning for the semester.',
            image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            alt: 'CIS Club leadership team meeting'
        }
    ];
    
    // Function to render gallery items
    function renderGallery(items) {
        galleryContainer.innerHTML = '';
        
        if (items.length === 0) {
            galleryContainer.innerHTML = '<p class="no-images">No images found in this category.</p>';
            return;
        }
        
        items.forEach(item => {
            const galleryItem = document.createElement('div');
            galleryItem.className = 'gallery-item';
            galleryItem.setAttribute('data-category', item.category);
            galleryItem.setAttribute('data-id', item.id);
            
            galleryItem.innerHTML = `
                <img src="${item.image}" alt="${item.alt}">
                <div class="gallery-overlay">
                    <h3>${item.title}</h3>
                    <p>${item.date}</p>
                </div>
            `;
            
            // Add click event to open lightbox
            galleryItem.addEventListener('click', () => openLightbox(item));
            
            galleryContainer.appendChild(galleryItem);
        });
    }
    
    // Function to filter gallery items
    function filterGallery(category) {
        let filteredItems = galleryData;
        
        if (category !== 'all') {
            filteredItems = galleryData.filter(item => item.category === category);
        }
        
        renderGallery(filteredItems);
    }
    
    // Event listeners for filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Update active state
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter gallery
            const filter = this.getAttribute('data-filter');
            filterGallery(filter);
        });
    });
    
    // Lightbox functionality
    let currentImageIndex = 0;
    let filteredImages = [];
    
    function openLightbox(item) {
        if (!lightbox) return;
        
        // Get all images in the current filter
        const activeFilter = document.querySelector('.gallery-filter.active');
        const filter = activeFilter ? activeFilter.getAttribute('data-filter') : 'all';
        
        if (filter === 'all') {
            filteredImages = galleryData;
        } else {
            filteredImages = galleryData.filter(img => img.category === filter);
        }
        
        // Find current image index
        currentImageIndex = filteredImages.findIndex(img => img.id === item.id);
        
        // Update lightbox content
        updateLightboxContent();
        
        // Show lightbox
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Close lightbox when clicking the close button or outside the lightbox
        const closeBtn = lightbox.querySelector('.lightbox-close');
        closeBtn.addEventListener('click', closeLightbox);
        
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
        
        // Close lightbox with Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && lightbox.classList.contains('active')) {
                closeLightbox();
            }
            
            // Navigation with arrow keys
            if (e.key === 'ArrowLeft') {
                navigateLightbox('prev');
            }
            
            if (e.key === 'ArrowRight') {
                navigateLightbox('next');
            }
        });
        
        // Navigation buttons
        const prevBtn = lightbox.querySelector('.lightbox-nav.prev');
        const nextBtn = lightbox.querySelector('.lightbox-nav.next');
        
        prevBtn.addEventListener('click', () => navigateLightbox('prev'));
        nextBtn.addEventListener('click', () => navigateLightbox('next'));
    }
    
    function updateLightboxContent() {
        if (filteredImages.length === 0) return;
        
        const image = filteredImages[currentImageIndex];
        const lightboxImage = document.getElementById('lightbox-image');
        const lightboxTitle = document.getElementById('lightbox-title');
        const lightboxDescription = document.getElementById('lightbox-description');
        const lightboxDate = document.getElementById('lightbox-date');
        
        if (lightboxImage) lightboxImage.src = image.image;
        if (lightboxImage) lightboxImage.alt = image.alt;
        if (lightboxTitle) lightboxTitle.textContent = image.title;
        if (lightboxDescription) lightboxDescription.textContent = image.description;
        if (lightboxDate) lightboxDate.textContent = image.date;
    }
    
    function navigateLightbox(direction) {
        if (direction === 'prev') {
            currentImageIndex = (currentImageIndex - 1 + filteredImages.length) % filteredImages.length;
        } else if (direction === 'next') {
            currentImageIndex = (currentImageIndex + 1) % filteredImages.length;
        }
        
        updateLightboxContent();
    }
    
    function closeLightbox() {
        if (!lightbox) return;
        
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    // Initial render
    renderGallery(galleryData);
}

// Load gallery images (for backward compatibility)
function loadGalleryImages() {
    // This function is now handled by initGalleryLightbox
    // It's kept for backward compatibility
}

// Form Validation
function initFormValidation() {
    // Membership form validation
    const membershipForm = document.getElementById('membership-form');
    if (membershipForm) {
        membershipForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateMembershipForm()) {
                // Simulate form submission
                const formMessage = document.getElementById('form-message');
                formMessage.textContent = 'Thank you for your application! We will review it and contact you soon.';
                formMessage.className = 'form-message success';
                formMessage.style.display = 'block';
                
                // Reset form after successful submission
                setTimeout(() => {
                    membershipForm.reset();
                    formMessage.style.display = 'none';
                    
                    // Scroll to form message
                    formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }, 3000);
            }
        });
        
        // Reset button
        const resetButton = membershipForm.querySelector('button[type="reset"]');
        if (resetButton) {
            resetButton.addEventListener('click', function() {
                // Clear all error messages
                const errorMessages = membershipForm.querySelectorAll('.error-message');
                errorMessages.forEach(error => {
                    error.textContent = '';
                    error.style.display = 'none';
                });
                
                // Clear form message
                const formMessage = document.getElementById('form-message');
                formMessage.style.display = 'none';
            });
        }
    }
    
    // Contact form validation
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateContactForm()) {
                // Simulate form submission
                const formMessage = document.getElementById('contact-form-message');
                formMessage.textContent = 'Thank you for your message! We will get back to you as soon as possible.';
                formMessage.className = 'form-message success';
                formMessage.style.display = 'block';
                
                // Reset form after successful submission
                setTimeout(() => {
                    contactForm.reset();
                    formMessage.style.display = 'none';
                    
                    // Scroll to form message
                    formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }, 3000);
            }
        });
        
        // Reset button
        const resetButton = contactForm.querySelector('button[type="reset"]');
        if (resetButton) {
            resetButton.addEventListener('click', function() {
                // Clear all error messages
                const errorMessages = contactForm.querySelectorAll('.error-message');
                errorMessages.forEach(error => {
                    error.textContent = '';
                    error.style.display = 'none';
                });
                
                // Clear form message
                const formMessage = document.getElementById('contact-form-message');
                formMessage.style.display = 'none';
            });
        }
    }
}

function validateMembershipForm() {
    let isValid = true;
    
    // First name validation
    const firstName = document.getElementById('first-name');
    const firstNameError = document.getElementById('first-name-error');
    if (!firstName.value.trim()) {
        firstNameError.textContent = 'First name is required';
        firstNameError.style.display = 'block';
        isValid = false;
    } else if (firstName.value.trim().length < 2) {
        firstNameError.textContent = 'First name must be at least 2 characters';
        firstNameError.style.display = 'block';
        isValid = false;
    } else {
        firstNameError.style.display = 'none';
    }
    
    // Last name validation
    const lastName = document.getElementById('last-name');
    const lastNameError = document.getElementById('last-name-error');
    if (!lastName.value.trim()) {
        lastNameError.textContent = 'Last name is required';
        lastNameError.style.display = 'block';
        isValid = false;
    } else if (lastName.value.trim().length < 2) {
        lastNameError.textContent = 'Last name must be at least 2 characters';
        lastNameError.style.display = 'block';
        isValid = false;
    } else {
        lastNameError.style.display = 'none';
    }
    
    // Email validation
    const email = document.getElementById('email');
    const emailError = document.getElementById('email-error');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim()) {
        emailError.textContent = 'Email address is required';
        emailError.style.display = 'block';
        isValid = false;
    } else if (!emailPattern.test(email.value)) {
        emailError.textContent = 'Please enter a valid email address';
        emailError.style.display = 'block';
        isValid = false;
    } else {
        emailError.style.display = 'none';
    }
    
    // Student ID validation
    const studentId = document.getElementById('student-id');
    const studentIdError = document.getElementById('student-id-error');
    const studentIdPattern = /^[A-Za-z0-9]{8,10}$/;
    if (!studentId.value.trim()) {
        studentIdError.textContent = 'Student ID is required';
        studentIdError.style.display = 'block';
        isValid = false;
    } else if (!studentIdPattern.test(studentId.value)) {
        studentIdError.textContent = 'Student ID must be 8-10 alphanumeric characters';
        studentIdError.style.display = 'block';
        isValid = false;
    } else {
        studentIdError.style.display = 'none';
    }
    
    // Major validation
    const major = document.getElementById('major');
    const majorError = document.getElementById('major-error');
    if (!major.value) {
        majorError.textContent = 'Please select your major';
        majorError.style.display = 'block';
        isValid = false;
    } else {
        majorError.style.display = 'none';
    }
    
    // Year of study validation
    const year = document.getElementById('year');
    const yearError = document.getElementById('year-error');
    if (!year.value) {
        yearError.textContent = 'Please select your year of study';
        yearError.style.display = 'block';
        isValid = false;
    } else {
        yearError.style.display = 'none';
    }
    
    // Membership type validation
    const membershipType = document.querySelector('input[name="membership-type"]:checked');
    const membershipTypeError = document.getElementById('membership-type-error');
    if (!membershipType) {
        membershipTypeError.textContent = 'Please select a membership type';
        membershipTypeError.style.display = 'block';
        isValid = false;
    } else {
        membershipTypeError.style.display = 'none';
    }
    
    // Join date validation
    const joinDate = document.getElementById('join-date');
    const joinDateError = document.getElementById('join-date-error');
    if (!joinDate.value) {
        joinDateError.textContent = 'Please select a preferred start date';
        joinDateError.style.display = 'block';
        isValid = false;
    } else {
        // Check if date is in the future
        const selectedDate = new Date(joinDate.value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
            joinDateError.textContent = 'Start date must be today or in the future';
            joinDateError.style.display = 'block';
            isValid = false;
        } else {
            joinDateError.style.display = 'none';
        }
    }
    
    // Terms validation
    const terms = document.getElementById('terms');
    const termsError = document.getElementById('terms-error');
    if (!terms.checked) {
        termsError.textContent = 'You must agree to the terms and conditions';
        termsError.style.display = 'block';
        isValid = false;
    } else {
        termsError.style.display = 'none';
    }
    
    return isValid;
}

function validateContactForm() {
    let isValid = true;
    
    // Name validation
    const name = document.getElementById('contact-name');
    const nameError = document.getElementById('contact-name-error');
    if (!name.value.trim()) {
        nameError.textContent = 'Full name is required';
        nameError.style.display = 'block';
        isValid = false;
    } else if (name.value.trim().length < 2) {
        nameError.textContent = 'Full name must be at least 2 characters';
        nameError.style.display = 'block';
        isValid = false;
    } else {
        nameError.style.display = 'none';
    }
    
    // Email validation
    const email = document.getElementById('contact-email');
    const emailError = document.getElementById('contact-email-error');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim()) {
        emailError.textContent = 'Email address is required';
        emailError.style.display = 'block';
        isValid = false;
    } else if (!emailPattern.test(email.value)) {
        emailError.textContent = 'Please enter a valid email address';
        emailError.style.display = 'block';
        isValid = false;
    } else {
        emailError.style.display = 'none';
    }
    
    // Subject validation
    const subject = document.getElementById('contact-subject');
    const subjectError = document.getElementById('contact-subject-error');
    if (!subject.value) {
        subjectError.textContent = 'Please select a subject';
        subjectError.style.display = 'block';
        isValid = false;
    } else {
        subjectError.style.display = 'none';
    }
    
    // Message validation
    const message = document.getElementById('contact-message');
    const messageError = document.getElementById('contact-message-error');
    if (!message.value.trim()) {
        messageError.textContent = 'Message is required';
        messageError.style.display = 'block';
        isValid = false;
    } else if (message.value.trim().length < 10) {
        messageError.textContent = 'Message must be at least 10 characters';
        messageError.style.display = 'block';
        isValid = false;
    } else {
        messageError.style.display = 'none';
    }
    
    // Terms validation
    const terms = document.getElementById('contact-terms');
    const termsError = document.getElementById('contact-terms-error');
    if (!terms.checked) {
        termsError.textContent = 'You must agree to the privacy policy';
        termsError.style.display = 'block';
        isValid = false;
    } else {
        termsError.style.display = 'none';
    }
    
    return isValid;
}

// Resources Tabs
function initResourcesTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    if (tabButtons.length === 0) return;
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Get the tab to show
            const tabId = this.getAttribute('data-tab');
            
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            this.classList.add('active');
            document.getElementById(tabId).classList.add('active');
        });
    });
}

// FAQ Accordion
function initFAQAccordion() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            const answer = this.nextElementSibling;
            
            // Toggle aria-expanded attribute
            this.setAttribute('aria-expanded', !isExpanded);
            
            // Toggle answer visibility
            if (isExpanded) {
                answer.classList.remove('active');
            } else {
                answer.classList.add('active');
            }
            
            // Close other FAQ items (optional)
            // faqQuestions.forEach(otherQuestion => {
            //     if (otherQuestion !== this) {
            //         otherQuestion.setAttribute('aria-expanded', 'false');
            //         otherQuestion.nextElementSibling.classList.remove('active');
            //     }
            // });
        });
    });
}