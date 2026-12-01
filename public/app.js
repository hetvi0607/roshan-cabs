
// ==========================================
// ROSHAN CABS — PREMIUM FRONTEND
// ==========================================

'use strict';

const $ = selector => document.querySelector(selector);

const form = $('#trip');

const booking = $('#booking');

const feedback = $('#feedback');

// ==========================================
// SVG ICON LIBRARY
// ==========================================

function icon(path) {

    return `
        <svg viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="1.7"
             stroke-linecap="round"
             stroke-linejoin="round"
             aria-hidden="true">
            ${path}
        </svg>
    `;

}

const icons = {

    airport: icon(`
        <path d="M22 2 9 15"/>
        <path d="m22 2-7 20-6-7-7-6 20-7Z"/>
    `),

    hourly: icon(`
        <circle cx="12" cy="12" r="9"/>
        <path d="M12 6v6l4 2"/>
    `),

    outstation: icon(`
        <path d="M3 22 8 2h8l5 20"/>
        <path d="M12 3v4M12 10v4M12 17v4"/>
    `),

    sightseeing: icon(`
        <path d="m3 9 9-6 9 6"/>
        <path d="M3 10h18M2 21h20"/>
        <path d="M6 10v8M12 10v8M18 10v8"/>
    `),

    group: icon(`
        <circle cx="9" cy="7" r="4"/>
        <path d="M2 21v-3a7 7 0 0 1 14 0v3"/>
        <path d="M17 3a4 4 0 0 1 0 8"/>
        <path d="M22 21v-3a7 7 0 0 0-4-6"/>
    `)

};

// ==========================================
// SERVICE DATA
// ==========================================

const services = [

    {
        title: 'Airport transfer',
        label: 'Airport',
        icon: icons.airport,
        description:
            'Convenient airport pickup and drop-off at RGIA Hyderabad.'
    },

    {
        title: 'Hourly rental',
        label: 'Hourly',
        icon: icons.hourly,
        description:
            'Flexible local travel for meetings, shopping and everyday plans.'
    },

    {
        title: 'Outstation trip',
        label: 'Outstation',
        icon: icons.outstation,
        description:
            'Plan one-way and return journeys beyond Hyderabad.'
    },

    {
        title: 'Hyderabad sightseeing',
        label: 'Sightseeing',
        icon: icons.sightseeing,
        description:
            'Discover Hyderabad’s heritage and popular attractions.'
    },

    {
        title: 'Group travel',
        label: 'Group',
        icon: icons.group,
        description:
            'Spacious travel options for families, friends and teams.'
    }

];

// ==========================================
// DESTINATIONS
// ==========================================

const destinations = [

    {
        title: 'Srisailam',
        description: 'A peaceful pilgrimage and scenic escape.',
        image: '/assets/srisailam.webp',
        service: 'Outstation trip'
    },

    {
        title: 'Yadagirigutta',
        description: 'Plan a memorable temple getaway.',
        image: '/assets/yadadri.webp',
        service: 'Outstation trip'
    },

    {
        title: 'Warangal',
        description: 'Discover historic architecture and culture.',
        image: '/assets/warangal.webp',
        service: 'Outstation trip'
    },

    {
        title: 'Vijayawada',
        description: 'Comfortable intercity travel.',
        image: '/assets/vijayawada.webp',
        service: 'Outstation trip'
    },

    {
        title: 'Hyderabad heritage',
        description: 'Charminar, Golconda Fort and Hussain Sagar.',
        image: '/assets/hyderabad.webp',
        service: 'Hyderabad sightseeing'
    },

    {
        title: 'Ramoji Film City',
        description: 'A memorable day out with family and friends.',
        image: '/assets/ramoji.webp',
        service: 'Hyderabad sightseeing'
    }

];

// ==========================================
// FLEET DATA
// ==========================================

const fleet = [

    {
        title: 'Sedan',
        value: 'Sedan',
        description: 'Comfortable city and airport journeys.',
        image: '/assets/sedan.webp'
    },

    {
        title: 'MPV / SUV',
        value: 'MPV / SUV',
        description: 'Extra room for families and luggage.',
        image: '/assets/suv.webp'
    },

    {
        title: 'Tempo Traveller',
        value: 'Tempo Traveller',
        description: 'A convenient option for larger groups.',
        image: '/assets/tempo.webp'
    },

    {
        title: 'Premium Group Van',
        value: 'Premium group van',
        description: 'Flexible travel for teams and group events.',
        image: '/assets/van.webp'
    }

];

// ==========================================
// SCROLL AND MOTION
// ==========================================

const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches;

function scrollToBooking() {

    booking?.scrollIntoView({

        behavior: reducedMotion ? 'auto' : 'smooth',

        block: 'start'

    });

}

// ==========================================
// BOOKING TAB SELECTION
// ==========================================

function selectService(service) {

    if (!form) return;

    const selected = services.find(
        item => item.title === service
    );

    if (!selected) return;

    form.elements.service.value = service;

    document.querySelectorAll('.booking-tab')
        .forEach(button => {

            const active =
                button.dataset.service === service;

            button.classList.toggle('active', active);

            button.setAttribute(
                'aria-pressed',
                String(active)
            );

        });

    const airportOptions = $('#airportOptions');

    if (airportOptions) {

        airportOptions.hidden =
            service !== 'Airport transfer';

    }

}

function openBooking(service, destination = '') {

    selectService(service);

    if (destination && form) {

        form.elements.destination.value =
            destination;

    }

    scrollToBooking();

    form?.elements.pickup.focus({
        preventScroll: true
    });

}

// ==========================================
// GENERATE BOOKING TABS
// ==========================================

function renderBookingTabs() {

    const container = $('#bookingTabs');

    if (!container) return;

    container.replaceChildren();

    services.forEach(service => {

        const button = document.createElement('button');

        button.type = 'button';

        button.className = 'booking-tab';

        button.dataset.service = service.title;

        button.setAttribute(
            'aria-label',
            service.title
        );

        button.innerHTML = `
            ${service.icon}
            <span></span>
        `;

        button.querySelector('span')
            .textContent = service.label;

        button.addEventListener('click', () => {

            selectService(service.title);

        });

        container.append(button);

    });

    selectService('Airport transfer');

}

// ==========================================
// AIRPORT PICKUP AND DROP
// ==========================================

function initializeAirportOptions() {

    if (!form) return;

    const airport =
        'Rajiv Gandhi International Airport, Hyderabad';

    document.querySelectorAll(
        '[name="airportDirection"]'
    ).forEach(radio => {

        radio.addEventListener('change', () => {

            if (
                form.elements.service.value !==
                'Airport transfer'
            ) return;

            const pickup = form.elements.pickup;

            const destination =
                form.elements.destination;

            if (radio.value === 'pickup') {

                if (destination.value === airport) {
                    destination.value = '';
                }

                pickup.value = airport;

            } else {

                if (pickup.value === airport) {
                    pickup.value = '';
                }

                destination.value = airport;

            }

        });

    });

}

// ==========================================
// CREATE SERVICE CARDS
// ==========================================

function renderServices() {

    const container = $('#serviceCards');

    if (!container) return;

    container.replaceChildren();

    services.forEach(service => {

        const article = document.createElement('article');

        article.className = 'service-card';

        article.innerHTML = `

            <div class="service-icon">
                ${service.icon}
            </div>

            <h3></h3>

            <p></p>

            <button class="card-link" type="button">

                <span>Explore service</span>

                <span aria-hidden="true"></span>

            </button>

        `;

        article.querySelector('h3')
            .textContent = service.title;

        article.querySelector('p')
            .textContent = service.description;

        article.querySelector('button')
            .addEventListener('click', () => {

                openBooking(service.title);

            });

        container.append(article);

    });

}

// ==========================================
// IMAGE FALLBACK
// ==========================================

function setImageFallback(image, fallback = '') {

    if (!image) return;

    const onError = () => {

        image.removeEventListener('error', onError);

        if (fallback) {

            image.src = fallback;

        } else {

            image.hidden = true;

        }

    };

    image.addEventListener('error', onError);

    if (image.complete && image.naturalWidth === 0) {

        onError();

    }

}

// ==========================================
// GENERATE DESTINATION CARDS
// ==========================================

function renderDestinations() {

    const container = $('#destinationCards');

    if (!container) return;

    container.replaceChildren();

    destinations.forEach(destination => {

        const article = document.createElement('article');

        article.className = 'destination-card';

        const image = document.createElement('img');

        image.loading = 'lazy';

        image.alt = destination.title;

        image.src = destination.image;

        setImageFallback(image);

        const title = document.createElement('h3');

        title.textContent = destination.title;

        const description = document.createElement('p');

        description.textContent =
            destination.description;

        const button = document.createElement('button');

        button.type = 'button';

        button.className = 'card-link';

        button.innerHTML = `
            <span>Plan this trip</span>
            <span aria-hidden="true"></span>
        `;

        button.addEventListener('click', () => {

            openBooking(
                destination.service,
                destination.title
            );

        });

        article.append(
            image,
            title,
            description,
            button
        );

        container.append(article);

    });

}

// ==========================================
// GENERATE FLEET CARDS
// ==========================================

function renderFleet() {

    const container = $('#fleetCards');

    if (!container) return;

    container.replaceChildren();

    fleet.forEach(vehicle => {

        const article = document.createElement('article');

        article.className = 'fleet-card';

        article.innerHTML = `

            <div class="fleet-visual">

                <img loading="lazy" alt="">

            </div>

            <h3></h3>

            <p></p>

            <button type="button" class="card-link">

                <span>Request vehicle</span>

                <span aria-hidden="true"></span>

            </button>

        `;

        const image = article.querySelector('img');

        image.src = vehicle.image;

        image.alt =
            vehicle.title + ' illustration';

        setImageFallback(
            image,
            '/car.svg'
        );

        article.querySelector('h3')
            .textContent = vehicle.title;

        article.querySelector('p')
            .textContent = vehicle.description;

        article.querySelector('button')
            .addEventListener('click', () => {

                if (form) {

                    form.elements.vehicle.value =
                        vehicle.value;

                }

                scrollToBooking();

            });

        container.append(article);

    });

}

// ==========================================
// MOBILE NAVIGATION
// ==========================================

function initializeNavigation() {

    const menu = $('#menuToggle');

    const nav = $('#navigation');

    if (!menu || !nav) return;

    function closeMenu() {

        nav.classList.remove('open');

        menu.setAttribute(
            'aria-expanded',
            'false'
        );

    }

    menu.addEventListener('click', () => {

        const open = nav.classList.toggle('open');

        menu.setAttribute(
            'aria-expanded',
            String(open)
        );

    });

    nav.querySelectorAll('a').forEach(link => {

        link.addEventListener('click', closeMenu);

    });

    document.addEventListener('keydown', event => {

        if (event.key === 'Escape') {

            closeMenu();

        }

    });

}

// ==========================================
// SCROLL REVEAL ANIMATIONS
// ==========================================

function initializeAnimations() {

    if (
        reducedMotion ||
        !('IntersectionObserver' in window)
    ) return;

    document.body.classList.add('motion-ready');

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add('visible');

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.08
        }

    );

    document.querySelectorAll('.reveal')
        .forEach(section => {

            observer.observe(section);

        });

}

// ==========================================
// HERO AND LOGO
// ==========================================

function initializeImages() {

    const heroImage = $('[data-hero-image]');

    setImageFallback(heroImage, '/car.svg');

    const logo = $('.brand-logo');

    const brandName = $('.brand-name');

    if (logo && brandName) {

        function showLogo() {

            if (logo.naturalWidth > 0) {

                brandName.hidden = true;

            }

        }

        function showTextBrand() {

            logo.hidden = true;

            brandName.hidden = false;

        }

        logo.addEventListener('load', showLogo);

        logo.addEventListener('error', showTextBrand);

        if (logo.complete) {

            if (logo.naturalWidth > 0) {

                showLogo();

            } else {

                showTextBrand();

            }

        }

    }

}

// ==========================================
// CURRENT INDIA DATE
// ==========================================

function setMinimumDate() {

    if (!form?.elements.date) return;

    const parts = new Intl.DateTimeFormat(

        'en-GB',

        {
            timeZone: 'Asia/Kolkata',
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        }

    ).formatToParts(new Date());

    const values = Object.fromEntries(

        parts.map(part => [
            part.type,
            part.value
        ])

    );

    form.elements.date.min =

        `${values.year}-${values.month}-${values.day}`;

}

// ==========================================
// CONTACT BUTTONS
// ==========================================

function disableContact(link) {

    link.removeAttribute('href');

    link.setAttribute('aria-disabled', 'true');

    link.title = 'Contact number not configured';

    link.onclick = event => {

        event.preventDefault();

        scrollToBooking();

    };

}

function configureContact(selector, url, title, external) {

    document.querySelectorAll(selector)
        .forEach(link => {

            if (!url) {

                disableContact(link);

                return;

            }

            link.href = url;

            link.title = title;

            link.removeAttribute('aria-disabled');

            link.onclick = null;

            if (external) {

                link.target = '_blank';

                link.rel = 'noopener noreferrer';

            }

        });

}

// ==========================================
// LOAD LIVE BACKEND CONFIGURATION
// ==========================================

async function loadBusinessConfig() {

    try {

        const response = await fetch('/api/config', {

            cache: 'no-store'

        });

        if (!response.ok) {

            throw new Error(
                'Configuration unavailable'
            );

        }

        const config = await response.json();

        const brand =

            config.brand || 'Roshan Cabs';

        const phone = String(config.phone || '')
            .trim();

        const whatsapp = String(config.whatsapp || '')
            .replace(/\D/g, '');

        document.querySelectorAll('[data-brand]')
            .forEach(element => {

                element.textContent = brand;

            });

        document.title =
            `${brand} | Ride Smarter Across Hyderabad`;

        const validPhone =
            /^\+?[0-9]{8,15}$/.test(phone);

        const validWhatsApp =
            /^[1-9][0-9]{7,14}$/.test(whatsapp);

        configureContact(

            '[data-call]',

            validPhone ? `tel:${phone}` : '',

            `Call ${brand}`,

            false

        );

        const message = encodeURIComponent(

            `Hello ${brand}! I would like to enquire about a cab booking.`

        );

        configureContact(

            '[data-wa]',

            validWhatsApp

                ? `https://wa.me/${whatsapp}?text=${message}`

                : '',

            `Chat with ${brand}`,

            true

        );

        const tooltip = $('.whatsapp-tooltip');

        if (tooltip) {

            tooltip.textContent =
                `Chat with ${brand}`;

        }

    } catch (error) {

        console.error(
            'Configuration error:',
            error.message
        );

        document.querySelectorAll(
            '[data-call], [data-wa]'
        ).forEach(disableContact);

    }

}

// ==========================================
// CUSTOMER ENQUIRY SUBMISSION
// ==========================================

function initializeBookingForm() {

    if (!form || !feedback) return;

    form.addEventListener('submit', async event => {

        event.preventDefault();

        const button = form.querySelector(

            'button[type="submit"]'

        );

        if (!button || button.disabled) return;

        setMinimumDate();

        if (!form.reportValidity()) return;

        const originalText = button.textContent;

        button.disabled = true;

        button.textContent = 'Sending enquiry...';

        feedback.className = '';

        feedback.textContent =
            'Sending your trip details...';

        try {

            const data = Object.fromEntries(

                new FormData(form)

            );

            delete data.airportDirection;

            const response = await fetch(

                '/api/enquiries',

                {

                    method: 'POST',

                    headers: {

                        'Content-Type':
                            'application/json'

                    },

                    body: JSON.stringify(data)

                }

            );

            const result = await response.json()

                .catch(() => ({}));

            if (!response.ok || !result.id) {

                throw new Error(

                    result.error ||

                    'Unable to submit enquiry. Please try again.'

                );

            }

            const reference = String(result.id)

                .slice(0,8)

                .toUpperCase();

            feedback.className = 'feedback-success';

            feedback.textContent =

                `Enquiry received! Reference: ${reference}. Our team will contact you regarding availability and pricing.`;

            form.reset();

            selectService('Airport transfer');

            setMinimumDate();

        } catch (error) {

            feedback.className = 'feedback-error';

            feedback.textContent =

                error.message ||

                'Something went wrong. Please try again.';

        } finally {

            button.disabled = false;

            button.textContent = originalText;

        }

    });

}

// ==========================================
// INITIALIZE WEBSITE
// ==========================================

function initializeWebsite() {

    renderBookingTabs();

    renderServices();

    renderDestinations();

    renderFleet();

    initializeAirportOptions();

    initializeNavigation();

    initializeImages();

    initializeAnimations();

    setMinimumDate();

    loadBusinessConfig();

    initializeBookingForm();

    const year = $('#year');

    if (year) {

        year.textContent =
            new Date().getFullYear();

    }

    console.log(
        'Roshan Cabs website initialized.'
    );

}

if (document.readyState === 'loading') {

    document.addEventListener(

        'DOMContentLoaded',

        initializeWebsite

    );

} else {

    initializeWebsite();

}

// ==========================================
// PREMIUM TWO-STEP BOOKING FORM
// ==========================================

function initializeTwoStepBooking() {

    const tripForm = document.querySelector('#trip');

    const bookingPanel =
        document.querySelector('#booking');

    if (!tripForm || !bookingPanel) return;

    if (tripForm.dataset.twoStep === 'true') return;

    const fields = tripForm.querySelector('.fields');

    const submitButton = tripForm.querySelector(
        'button[type="submit"]'
    );

    const consent = tripForm.querySelector('.consent');

    if (!fields || !submitButton || !consent) return;

    tripForm.dataset.twoStep = 'true';

    // UPDATE BOOKING HEADING

    const heading = bookingPanel.querySelector(
        '.booking-heading h2'
    );

    if (heading) {
        heading.textContent = 'Where are you heading?';
    }

    const description = bookingPanel.querySelector(
        '.booking-heading p'
    );

    if (description) {
        description.textContent =
            'Plan your journey with Roshan Cabs.';
    }

    // CREATE PROGRESS INDICATOR

    const progress = document.createElement('div');

    progress.className = 'booking-progress';

    progress.innerHTML = `
        <span class="active" data-step-label="1">
            01 - Trip details
        </span>

        <div class="booking-progress-line"></div>

        <span data-step-label="2">
            02 - Your details
        </span>
    `;

    tripForm.prepend(progress);

    // CREATE STEP CONTAINERS

    const stepOne = document.createElement('div');

    stepOne.className = 'booking-step';

    const stepTwo = document.createElement('div');

    stepTwo.className = 'booking-step';

    stepTwo.hidden = true;

    const tripFields = document.createElement('div');

    tripFields.className = 'fields';

    const customerFields = document.createElement('div');

    customerFields.className = 'fields';

    // ORGANISE EXISTING FORM FIELDS

    const personalFields = [
        'name',
        'phone',
        'email',
        'notes'
    ];

    Array.from(fields.children).forEach(label => {

        const input = label.querySelector(
            'input, select, textarea'
        );

        if (!input) return;

        if (personalFields.includes(input.name)) {

            customerFields.append(label);

        } else {

            tripFields.append(label);

        }

    });

    // MOVE AIRPORT OPTIONS

    const airportOptions =
        document.querySelector('#airportOptions');

    if (airportOptions) {

        stepOne.append(airportOptions);

    }

    stepOne.append(tripFields);

    // CONTINUE BUTTON

    const nextButton = document.createElement('button');

    nextButton.type = 'button';

    nextButton.className = 'button full';

    nextButton.textContent = 'Continue to booking \u2192';

    stepOne.append(nextButton);

    // BACK BUTTON

    const backButton = document.createElement('button');

    backButton.type = 'button';

    backButton.className = 'booking-back';

    backButton.textContent = '\u2190 Back to trip details';

    stepTwo.append(
        backButton,
        customerFields,
        consent,
        submitButton
    );

    fields.replaceWith(stepOne, stepTwo);

    // CHANGE ACTIVE STEP

    function showStep(step, scroll = true) {

        stepOne.hidden = step !== 1;

        stepTwo.hidden = step !== 2;

        progress.querySelectorAll('[data-step-label]')
            .forEach(label => {

                label.classList.toggle(
                    'active',
                    Number(label.dataset.stepLabel) === step
                );

            });

        progress.querySelector('.booking-progress-line')
            .classList.toggle('active', step === 2);

        if (scroll) {

            bookingPanel.scrollIntoView({
                behavior: window.matchMedia(
                    '(prefers-reduced-motion: reduce)'
                ).matches ? 'auto' : 'smooth',
                block: 'start'
            });

        }

    }

    // VALIDATE FIRST STEP

    nextButton.addEventListener('click', () => {

        if (typeof setMinimumDate === 'function') {
            setMinimumDate();
        }

        const inputs = stepOne.querySelectorAll(
            'input, select, textarea'
        );

        for (const input of inputs) {

            if (!input.reportValidity()) {

                return;

            }

        }

        showStep(2);

    });

    // BACK TO FIRST STEP

    backButton.addEventListener('click', () => {

        showStep(1);

    });

    // REVEAL INVALID FIELDS IN HIDDEN STEPS

    tripForm.addEventListener('invalid', event => {

        if (stepOne.contains(event.target)) {

            showStep(1, false);

        } else if (stepTwo.contains(event.target)) {

            showStep(2, false);

        }

    }, true);

    // PREVENT EARLY SUBMISSION

    tripForm.addEventListener('keydown', event => {

        if (
            event.key === 'Enter' &&
            !stepOne.hidden &&
            event.target.tagName === 'INPUT'
        ) {

            event.preventDefault();

            nextButton.click();

        }

    });

    // RETURN TO STEP ONE AFTER SUCCESSFUL RESET

    tripForm.addEventListener('reset', () => {

        showStep(1, false);

    });

    // RETURN TO TRIP DETAILS WHEN SELECTING A SERVICE

    document.querySelectorAll(
        '.booking-tab, .service-card button, ' +
        '.destination-card button, .fleet-card button'
    ).forEach(button => {

        button.addEventListener('click', () => {

            showStep(1, false);

        });

    });

    showStep(1, false);

}

if (document.readyState === 'loading') {

    document.addEventListener(
        'DOMContentLoaded',
        initializeTwoStepBooking
    );

} else {

    initializeTwoStepBooking();

}


// ==========================================
// ROSHAN CABS - MULTI-PAGE INTEGRATION
// ==========================================

function initializeMultiPageWebsite() {

    const params = new URLSearchParams(
        window.location.search
    );

    const tripForm = document.querySelector('#trip');

    const currentPath = window.location.pathname
        .replace(/\/+$/, '') || '/';

    // ======================================
    // AUTOMATIC SERVICE SELECTION
    // ======================================

    if (tripForm) {

        const requestedService =
            params.get('service');

        const requestedDestination =
            params.get('destination');

        const requestedVehicle =
            params.get('vehicle');

        const validServices = [

            'Airport transfer',
            'Hourly rental',
            'Outstation trip',
            'Hyderabad sightseeing',
            'Group travel'

        ];

        if (
            requestedService &&
            validServices.includes(requestedService)
        ) {

            if (
                typeof selectService === 'function'
            ) {

                selectService(requestedService);

            } else {

                tripForm.elements.service.value =
                    requestedService;

            }

        }

        if (requestedDestination) {

            tripForm.elements.destination.value =
                requestedDestination.slice(0, 200);

        }

        if (requestedVehicle) {

            const vehicleInput =
                tripForm.elements.vehicle;

            const allowed = Array.from(
                vehicleInput.options
            ).some(option =>

                option.value === requestedVehicle

            );

            if (allowed) {

                vehicleInput.value =
                    requestedVehicle;

            }

        }

    }

    // ======================================
    // ACTIVE NAVIGATION LINK
    // ======================================

    document.querySelectorAll(
        '#navigation a'
    ).forEach(link => {

        const target = new URL(
            link.href,
            window.location.origin
        ).pathname;

        const active =

            target === currentPath ||

            (
                target !== '/' &&
                currentPath.startsWith(target + '/')
            );

        if (active) {

            link.setAttribute(
                'aria-current',
                'page'
            );

        } else {

            link.removeAttribute('aria-current');

        }

    });

    // ======================================
    // PRESERVE INNER PAGE TITLE
    // ======================================

    const innerPage =
        document.querySelector('.inner-page');

    if (innerPage) {

        const pageTitle =
            innerPage.querySelector('h1');

        const titleFromBreadcrumb =
            innerPage.querySelector(
                '.breadcrumbs span:last-child'
            );

        const title =
            titleFromBreadcrumb?.textContent.trim() ||
            pageTitle?.textContent.trim() ||
            'Roshan Cabs';

        // Restore page-specific title after
        // existing business configuration loads.

        const observer = new MutationObserver(() => {

            const expectedTitle =
                title + ' | Roshan Cabs';

            if (document.title !== expectedTitle) {

                document.title = expectedTitle;

            }

        });

        const titleElement =
            document.querySelector('title');

        if (titleElement) {

            observer.observe(titleElement, {

                childList: true,

                subtree: true,

                characterData: true

            });

        }

        document.title =
            title + ' | Roshan Cabs';

    }

    // ======================================
    // IMAGE ERROR FALLBACK
    // ======================================

    document.querySelectorAll(
        '[data-inner-image]'
    ).forEach(image => {

        function fallback() {

            image.removeEventListener(
                'error',
                fallback
            );

            image.src = '/car.svg';

        }

        image.addEventListener(
            'error',
            fallback
        );

        if (
            image.complete &&
            image.naturalWidth === 0
        ) {

            fallback();

        }

    });

    // ======================================
    // FOOTER YEAR
    // ======================================

    const year =
        document.querySelector('#year');

    if (year) {

        year.textContent =
            new Date().getFullYear();

    }

    // ======================================
    // UPDATE HOMEPAGE SERVICE BUTTONS
    // ======================================

    const serviceRoutes = {

        'Airport transfer':
            '/services/airport-transfer',

        'Hourly rental':
            '/services/hourly-rental',

        'Outstation trip':
            '/services/outstation',

        'Hyderabad sightseeing':
            '/services/sightseeing',

        'Group travel':
            '/services/group-travel'

    };

    if (currentPath === '/') {

        document.querySelectorAll(
            '#serviceCards .service-card'
        ).forEach(card => {

            const title =
                card.querySelector('h3')
                    ?.textContent.trim();

            const route = serviceRoutes[title];

            const oldButton =
                card.querySelector('button');

            if (!route || !oldButton) return;

            const link =
                document.createElement('a');

            link.className = 'card-link';

            link.href = route;

            link.textContent =
                'Explore Service';

            oldButton.replaceWith(link);

        });

    }

    // ======================================
    // UPDATE HOMEPAGE DESTINATION BUTTONS
    // ======================================

    const destinationRoutes = {

        'Srisailam':
            '/destinations/srisailam',

        'Yadagirigutta':
            '/destinations/yadadri',

        'Warangal':
            '/destinations/warangal',

        'Vijayawada':
            '/destinations/vijayawada',

        'Hyderabad heritage':
            '/destinations/hyderabad',

        'Ramoji Film City':
            '/destinations/ramoji'

    };

    if (currentPath === '/') {

        document.querySelectorAll(
            '#destinationCards .destination-card'
        ).forEach(card => {

            const title =
                card.querySelector('h3')
                    ?.textContent.trim();

            const route =
                destinationRoutes[title];

            const oldButton =
                card.querySelector('button');

            if (!route || !oldButton) return;

            const link =
                document.createElement('a');

            link.className = 'card-link';

            link.href = route;

            link.textContent =
                'Explore Destination';

            oldButton.replaceWith(link);

        });

    }

    console.log(
        'Roshan Cabs multi-page integration loaded.'
    );

}

if (document.readyState === 'loading') {

    document.addEventListener(
        'DOMContentLoaded',
        initializeMultiPageWebsite
    );

} else {

    initializeMultiPageWebsite();

}
