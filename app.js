document.addEventListener('DOMContentLoaded', () => {

    /* -------------------------------------------------------------------------- */
    /* 1. STICKY NAV BACKGROUND TRANSITION                                        */
    /* -------------------------------------------------------------------------- */
    const header = document.querySelector('.main-header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Init call in case of page reload halfway down


    /* -------------------------------------------------------------------------- */
    /* 2. MOBILE MENU DRAWER & INTERACTION                                        */
    /* -------------------------------------------------------------------------- */
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const drawerOverlay = document.getElementById('drawerOverlay');
    const navItems = document.querySelectorAll('.nav-item');

    const toggleMenu = () => {
        const isOpen = navLinks.classList.toggle('open');
        drawerOverlay.classList.toggle('active', isOpen);
        
        // Animated hamburger look
        const spans = menuToggle.querySelectorAll('span');
        if (isOpen) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -7px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    };

    const closeMenu = () => {
        navLinks.classList.remove('open');
        drawerOverlay.classList.remove('active');
        const spans = menuToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    };

    menuToggle.addEventListener('click', toggleMenu);
    drawerOverlay.addEventListener('click', closeMenu);
    navItems.forEach(item => {
        item.addEventListener('click', closeMenu);
    });


    /* -------------------------------------------------------------------------- */
    /* 3. SCROLL REVEAL (Framer Motion style transitions)                        */
    /* -------------------------------------------------------------------------- */
    const revealElements = document.querySelectorAll('.reveal-on-scroll');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Unobserve once revealed to keep layout performant
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });


    /* -------------------------------------------------------------------------- */
    /* 4. ACTIVE NAV LINK HIGHLIGHT ON SCROLL                                     */
    /* -------------------------------------------------------------------------- */
    const sections = document.querySelectorAll('section');
    
    const highlightNav = () => {
        let currentSectionId = 'hero';
        const scrollPosition = window.scrollY + 120; // offset

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${currentSectionId}`) {
                item.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', highlightNav);


    /* -------------------------------------------------------------------------- */
    /* 5. PATIENT REVIEWS CAROUSEL                                               */
    /* -------------------------------------------------------------------------- */
    const reviewsTrack = document.getElementById('reviewsTrack');
    const dots = document.querySelectorAll('.dot');
    
    // Test if mobile layout is active (where track changes direction to column)
    const isMobileLayout = () => window.innerWidth <= 768;

    const navigateCarousel = (index) => {
        if (isMobileLayout()) {
            reviewsTrack.style.transform = 'none';
            return;
        }

        // Card offset calculation (width is calc(33.333% - 22px) and gap is 32px)
        const offsetPct = index * 33.333;
        reviewsTrack.style.transform = `translateX(-${offsetPct}%)`;

        dots.forEach(d => d.classList.remove('active'));
        dots[index].classList.add('active');
    };

    dots.forEach(dot => {
        dot.addEventListener('click', (e) => {
            const idx = parseInt(e.target.getAttribute('data-index'));
            navigateCarousel(idx);
        });
    });

    // Recalculate on resize to fix positioning issues
    window.addEventListener('resize', () => {
        if (isMobileLayout()) {
            reviewsTrack.style.transform = 'none';
        } else {
            const activeDot = document.querySelector('.dot.active');
            if (activeDot) {
                const idx = parseInt(activeDot.getAttribute('data-index'));
                navigateCarousel(idx);
            }
        }
    });


    /* -------------------------------------------------------------------------- */
    /* 6. APPOINTMENT FORM SUBMISSION                                             */
    /* -------------------------------------------------------------------------- */
    const appointmentForm = document.getElementById('appointmentForm');
    const bookingSuccess = document.getElementById('bookingSuccess');
    const resetBooking = document.getElementById('resetBooking');

    // Auto-set preferredDate input min date to today
    const dateInput = document.getElementById('preferredDate');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
        dateInput.value = today;
    }

    appointmentForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Retrieve field values
        const nameVal = document.getElementById('fullName').value.trim();
        const phoneVal = document.getElementById('phoneNumber').value.trim();
        const dateVal = document.getElementById('preferredDate').value;
        const msgVal = document.getElementById('message').value.trim();

        // Perform basic validations
        if (!nameVal || !phoneVal || !dateVal) {
            alert('Please fill out all required fields.');
            return;
        }

        if (phoneVal.replace(/\D/g, '').length < 10) {
            alert('Please enter a valid 10-digit phone number.');
            return;
        }

        // Mock saving registry
        const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
        appointments.push({
            name: nameVal,
            phone: phoneVal,
            date: dateVal,
            message: msgVal,
            timestamp: new Date().toISOString()
        });
        localStorage.setItem('appointments', JSON.stringify(appointments));

        // Display Success panel state
        bookingSuccess.classList.add('active');
    });

    resetBooking.addEventListener('click', () => {
        // Reset form inputs & dismiss success panel
        appointmentForm.reset();
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.value = today;
        }
        bookingSuccess.classList.remove('active');
    });

});
