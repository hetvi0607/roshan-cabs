
// ==========================================
// ROSHAN CABS - INNER PAGE GENERATOR
// ==========================================

'use strict';

const fs = require('node:fs');
const path = require('node:path');

const publicDir = path.join(__dirname, 'public');

const homePath = path.join(publicDir, 'index.html');

const home = fs.readFileSync(homePath, 'utf8');

const phone = '+918008132992';

const whatsapp = '918008132992';

const email = 'info@roshancabs.com';

const address =
    'H.No: 8-2-601/G/285, Gourishankar Colony, ' +
    'Banjara Hills Road No. 10, Hyderabad - 500034';

const mapListing =
    'https://share.google/R1AxaAaxDwUGDsbqR';

const waURL =
    `https://wa.me/${whatsapp}?text=` +
    encodeURIComponent(
        'Hello Roshan Cabs! I would like to enquire about a cab.'
    );

// ==========================================
// SERVICES DATABASE
// ==========================================

const services = [

    {
        slug: 'airport-transfer',
        title: 'Airport Transfers',
        value: 'Airport transfer',

        headline:
            'Airport journeys made effortless.',

        description:
            'Arrange convenient airport pickups and drop-offs at Rajiv Gandhi International Airport.',

        image: '/assets/hero.webp',

        features: [
            [
                'Airport Pickup',
                'Arrange a cab from Hyderabad airport to your hotel, home or office.'
            ],
            [
                'Airport Drop',
                'Plan your departure journey according to your flight schedule.'
            ],
            [
                'Luggage Requirements',
                'Choose a suitable vehicle based on your passengers and luggage.'
            ],
            [
                'Business Travel',
                'Arrange airport transportation for meetings and corporate visits.'
            ],
            [
                'Family Transfers',
                'Request comfortable transportation for family members.'
            ],
            [
                'Personalised Quote',
                'Share your journey details to receive pricing and availability.'
            ]
        ]
    },

    {
        slug: 'hourly-rental',
        title: 'Hourly Rentals',
        value: 'Hourly rental',

        headline:
            'Your city. Your schedule. Your cab.',

        description:
            'Flexible cab rentals for meetings, shopping, appointments and everyday travel across Hyderabad.',

        image: '/assets/sedan.webp',

        features: [
            [
                'Flexible Duration',
                'Request a rental according to your preferred travel duration.'
            ],
            [
                'Multiple Stops',
                'Plan several stops within the same journey.'
            ],
            [
                'Business Meetings',
                'Arrange transportation between offices and meeting locations.'
            ],
            [
                'Shopping Trips',
                'Travel conveniently between shopping destinations.'
            ],
            [
                'Personal Appointments',
                'Plan transport around your appointments.'
            ],
            [
                'Custom Itinerary',
                'Share your route and rental duration with our team.'
            ]
        ]
    },

    {
        slug: 'outstation',
        title: 'Outstation Trips',
        value: 'Outstation trip',

        headline:
            'Go beyond the city limits.',

        description:
            'Plan one-way journeys, weekend escapes, pilgrimages and multi-day road trips from Hyderabad.',

        image: '/assets/suv.webp',

        features: [
            [
                'One-way Trips',
                'Request transportation to your chosen destination.'
            ],
            [
                'Round Trips',
                'Plan your departure and return journey.'
            ],
            [
                'Weekend Getaways',
                'Explore destinations beyond Hyderabad.'
            ],
            [
                'Pilgrimage Travel',
                'Arrange trips to temples and religious destinations.'
            ],
            [
                'Family Road Trips',
                'Choose vehicle options based on your group size.'
            ],
            [
                'Multi-day Journeys',
                'Share your travel itinerary for a personalised quote.'
            ]
        ]
    },

    {
        slug: 'sightseeing',
        title: 'Hyderabad Sightseeing',
        value: 'Hyderabad sightseeing',

        headline:
            'Rediscover the beauty of Hyderabad.',

        description:
            'Explore iconic landmarks, historic architecture, cultural attractions and popular city destinations.',

        image: '/assets/hyderabad.webp',

        features: [
            [
                'Charminar',
                'Discover the iconic landmark of Hyderabad.'
            ],
            [
                'Golconda Fort',
                'Explore the historic fort and its architecture.'
            ],
            [
                'Hussain Sagar',
                'Include the lake in your city sightseeing itinerary.'
            ],
            [
                'Ramoji Film City',
                'Arrange transportation for a memorable day trip.'
            ],
            [
                'Heritage Tours',
                'Plan a journey through cultural and historic locations.'
            ],
            [
                'Custom City Tour',
                'Choose the destinations you want to visit.'
            ]
        ]
    },

    {
        slug: 'group-travel',
        title: 'Group Travel',
        value: 'Group travel',

        headline:
            'Great journeys are better together.',

        description:
            'Arrange transportation for families, corporate teams, events and larger travel groups.',

        image: '/assets/tempo.webp',

        features: [
            [
                'Family Groups',
                'Request vehicles suitable for your family travel needs.'
            ],
            [
                'Corporate Teams',
                'Arrange transportation for teams and business events.'
            ],
            [
                'Wedding Travel',
                'Enquire about transportation for wedding guests.'
            ],
            [
                'Group Sightseeing',
                'Plan sightseeing journeys for larger groups.'
            ],
            [
                'Tempo Traveller',
                'Request a larger vehicle based on passenger requirements.'
            ],
            [
                'Custom Group Trips',
                'Share your passenger count, luggage and itinerary.'
            ]
        ]
    }

];

// ==========================================
// DESTINATION DATABASE
// ==========================================

const destinations = [

    {
        slug: 'srisailam',
        title: 'Srisailam',
        image: '/assets/srisailam.webp',
        description:
            'Plan a peaceful pilgrimage and scenic road trip to Srisailam.',
        service: 'Outstation trip'
    },

    {
        slug: 'yadadri',
        title: 'Yadagirigutta',
        image: '/assets/yadadri.webp',
        description:
            'Discover a popular temple destination in Telangana.',
        service: 'Outstation trip'
    },

    {
        slug: 'warangal',
        title: 'Warangal',
        image: '/assets/warangal.webp',
        description:
            'Explore historic landmarks and architectural heritage.',
        service: 'Outstation trip'
    },

    {
        slug: 'vijayawada',
        title: 'Vijayawada',
        image: '/assets/vijayawada.webp',
        description:
            'Arrange comfortable intercity transportation to Vijayawada.',
        service: 'Outstation trip'
    },

    {
        slug: 'hyderabad',
        title: 'Hyderabad',
        image: '/assets/hyderabad.webp',
        description:
            'Explore the historic landmarks and attractions of Hyderabad.',
        service: 'Hyderabad sightseeing'
    },

    {
        slug: 'ramoji',
        title: 'Ramoji Film City',
        image: '/assets/ramoji.webp',
        description:
            'Plan a memorable day trip with your family and friends.',
        service: 'Hyderabad sightseeing'
    }

];

// ==========================================
// FLEET DATABASE
// ==========================================

const fleet = [

    {
        title: 'Sedan',
        value: 'Sedan',
        image: '/assets/sedan.webp',
        description:
            'A comfortable option for city travel and airport transfers.'
    },

    {
        title: 'MPV / SUV',
        value: 'MPV / SUV',
        image: '/assets/suv.webp',
        description:
            'Additional space for family journeys and luggage.'
    },

    {
        title: 'Tempo Traveller',
        value: 'Tempo Traveller',
        image: '/assets/tempo.webp',
        description:
            'Suitable for larger family and group travel requirements.'
    },

    {
        title: 'Premium Group Van',
        value: 'Premium group van',
        image: '/assets/van.webp',
        description:
            'Request transportation for business teams and groups.'
    }

];

// ==========================================
// HTML ESCAPING
// ==========================================

function escapeHTML(value) {

    return String(value).replace(
        /[&<>"']/g,
        char => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        })[char]
    );

}

// ==========================================
// BOOKING URL
// ==========================================

function bookingURL(options = {}) {

    const params = new URLSearchParams(options);

    const query = params.toString();

    return '/booking' + (
        query ? '?' + query : ''
    );

}

// ==========================================
// IMAGE FALLBACK
// ==========================================

function imagePath(file) {

    const local = path.join(
        publicDir,
        file.replace(/^\/+/, '')
    );

    return fs.existsSync(local)
        ? file
        : '/car.svg';

}

// ==========================================
// SHARED HEADER
// ==========================================

function navigation() {

    return `
        <nav id="navigation">
            <a href="/">Home</a>
            <a href="/booking">Book a Ride</a>
            <a href="/services">Services</a>
            <a href="/fleet">Our Fleet</a>
            <a href="/destinations">Destinations</a>
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
        </nav>
    `;

}

function header() {

    return `
        <header class="site-header">

            <a class="brand" href="/">

                <img
                    src="/assets/logo.png"
                    alt="Roshan Cabs"
                    class="brand-logo"
                >

                <span class="brand-name" data-brand>
                    Roshan Cabs
                </span>

            </a>

            ${navigation()}

            <div class="header-actions">

                <a
                    class="outline-btn"
                    data-call
                    href="tel:${phone}"
                >
                    Call Now
                </a>

                <a
                    class="button"
                    href="/booking"
                >
                    Book a Cab
                </a>

            </div>

            <button
                id="menuToggle"
                class="menu-toggle"
                type="button"
                aria-label="Toggle navigation"
                aria-controls="navigation"
                aria-expanded="false"
            >
                Menu
            </button>

        </header>
    `;

}

// ==========================================
// SHARED FOOTER
// ==========================================

function footer() {

    return `
        <footer class="professional-footer">

            <div class="footer-grid">

                <div class="footer-brand">

                    <div class="footer-logo-wrap">

                        <img
                            class="footer-logo"
                            src="/assets/logo.png"
                            alt="Roshan Cabs"
                        >

                    </div>

                    <h3>Roshan Cabs</h3>

                    <p>
                        Your journey.
                        Our responsibility.
                    </p>

                    <p>
                        Cab services across Hyderabad
                        and beyond.
                    </p>

                </div>

                <div class="footer-column">

                    <h3>Quick Links</h3>

                    <a href="/">Home</a>
                    <a href="/booking">Book a Ride</a>
                    <a href="/fleet">Our Fleet</a>
                    <a href="/destinations">Destinations</a>
                    <a href="/about">About Us</a>
                    <a href="/faq">Help and FAQ</a>
                    <a href="/contact">Contact</a>

                </div>

                <div class="footer-column">

                    <h3>Our Services</h3>

                    ${services.map(service => `
                        <a href="/services/${service.slug}">
                            ${escapeHTML(service.title)}
                        </a>
                    `).join('')}

                </div>

                <div class="footer-column footer-contact">

                    <h3>Contact Us</h3>

                    <span class="contact-label">
                        PHONE
                    </span>

                    <a href="tel:${phone}">
                        +91 80081 32992
                    </a>

                    <span class="contact-label">
                        EMAIL
                    </span>

                    <a href="mailto:${email}">
                        ${email}
                    </a>

                    <span class="contact-label">
                        OFFICE ADDRESS
                    </span>

                    <address>
                        ${escapeHTML(address)}
                    </address>

                    <div class="footer-contact-buttons">

                        <a
                            class="footer-wa"
                            href="${escapeHTML(waURL)}"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            WhatsApp Us
                        </a>

                        <a
                            class="footer-map"
                            href="${mapListing}"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            View Location
                        </a>

                    </div>

                </div>

            </div>

            <div class="footer-bottom">

                <p>
                    &copy;
                    <span id="year"></span>
                    Roshan Cabs.
                    All rights reserved.
                </p>

                <a href="/admin">
                    Admin Login
                </a>

            </div>

        </footer>
    `;

}

// ==========================================
// FLOATING WHATSAPP BUTTON
// ==========================================

function floatingContact() {

    return `
        <a
            class="whatsapp-float"
            href="${escapeHTML(waURL)}"
            data-wa
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
        >

            <svg
                viewBox="0 0 32 32"
                fill="currentColor"
                aria-hidden="true"
            >

                <path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 2.4a10.6 10.6 0 1 1-5.9 19.4l-.5-.3-3.2.9.9-3.1-.3-.6A10.6 10.6 0 0 1 16 5.4Z"/>

                <path d="M11 10c-.4-.8-1.1-.7-1.5-.3-2 1.8-.7 5 1.8 7.6 2.7 2.8 6.2 4.5 8.5 2.9.6-.4 1-1.7.6-2l-3-1.5c-.4-.2-.7.1-1.2.8-.3.5-1 .1-2-.6-1.1-.7-2.4-2.2-2.5-2.8-.1-.4.5-.8.8-1.1.3-.4.1-.7-.1-1.1Z"/>

            </svg>

            <span class="whatsapp-tooltip">
                Chat with Roshan Cabs
            </span>

        </a>

        <div class="sticky">

            <a href="tel:${phone}" data-call>
                Call
            </a>

            <a
                href="${escapeHTML(waURL)}"
                data-wa
            >
                WhatsApp
            </a>

            <a href="/booking">
                Book Now
            </a>

        </div>
    `;

}

// ==========================================
// PAGE TEMPLATE
// ==========================================

function pageTemplate(title, description, content) {

    return `<!DOCTYPE html>
<html lang="en">

<head>

    <meta charset="UTF-8">

    <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0"
    >

    <meta
        name="theme-color"
        content="#4169E1"
    >

    <meta
        name="description"
        content="${escapeHTML(description)}"
    >

    <title>
        ${escapeHTML(title)} | Roshan Cabs
    </title>

    <link rel="stylesheet" href="/style.css">

    <script defer src="/app.js"></script>

</head>

<body>

    ${header()}

    <main class="inner-page">

        ${content}

    </main>

    ${footer()}

    ${floatingContact()}

</body>

</html>`;

}

// ==========================================
// INNER PAGE HERO
// ==========================================

function hero(options) {

    return `
        <section class="inner-hero">

            <div class="inner-container">

                <div class="breadcrumbs">

                    <a href="/">Home</a>

                    <span>/</span>

                    <span>
                        ${escapeHTML(options.title)}
                    </span>

                </div>

                <div class="inner-hero-grid">

                    <div>

                        <span class="inner-hero-label">
                            ROSHAN CABS
                        </span>

                        <h1>
                            ${escapeHTML(options.headline)}
                        </h1>

                        <p>
                            ${escapeHTML(options.description)}
                        </p>

                        <div class="inner-actions">

                            <a
                                class="inner-primary-btn"
                                href="${escapeHTML(options.booking || '/booking')}"
                            >
                                ${escapeHTML(options.button || 'Request a Ride')}
                            </a>

                            <a
                                class="inner-secondary-btn"
                                href="tel:${phone}"
                                data-call
                            >
                                Call Us
                            </a>

                        </div>

                    </div>

                    <div class="inner-visual">

                        <img
                            src="${escapeHTML(imagePath(options.image || '/assets/hero.webp'))}"
                            alt="${escapeHTML(options.title)}"
                            data-inner-image
                        >

                        <span class="inner-visual-tag">
                            Hyderabad and Beyond
                        </span>

                    </div>

                </div>

            </div>

        </section>
    `;

}

// ==========================================
// REUSABLE CONTENT CARDS
// ==========================================

function cards(items) {

    return `
        <div class="inner-card-grid">

            ${items.map((item, index) => `

                <article class="inner-card">

                    ${item.image ? `

                        <img
                            class="inner-card-image"
                            src="${escapeHTML(imagePath(item.image))}"
                            alt="${escapeHTML(item.title)}"
                            loading="lazy"
                            data-inner-image
                        >

                    ` : `

                        <div class="inner-card-icon">
                            ${String(index + 1).padStart(2, '0')}
                        </div>

                    `}

                    <h3>
                        ${escapeHTML(item.title)}
                    </h3>

                    <p>
                        ${escapeHTML(item.description)}
                    </p>

                    ${item.link ? `

                        <a
                            class="inner-card-link"
                            href="${escapeHTML(item.link)}"
                        >
                            ${escapeHTML(item.button || 'Explore More')}
                        </a>

                    ` : ''}

                </article>

            `).join('')}

        </div>
    `;

}

// ==========================================
// REUSABLE SECTION
// ==========================================

function section(title, description, content, alt = false) {

    return `
        <section class="inner-section ${alt ? 'alt' : ''}">

            <div class="inner-container">

                <div class="inner-heading">

                    <span class="eyebrow">
                        ROSHAN CABS
                    </span>

                    <h2>
                        ${escapeHTML(title)}
                    </h2>

                    <p>
                        ${escapeHTML(description)}
                    </p>

                </div>

                ${content}

            </div>

        </section>
    `;

}

// ==========================================
// BOOKING PROCESS
// ==========================================

function processSection() {

    return section(

        'How it works',

        'Arrange your next journey in three simple steps.',

        cards([

            {
                title: 'Share your trip details',
                description:
                    'Choose your pickup, destination, date and preferred vehicle.'
            },

            {
                title: 'Receive your quote',
                description:
                    'Our team will contact you regarding availability and pricing.'
            },

            {
                title: 'Confirm your journey',
                description:
                    'Agree on your travel arrangements before departure.'
            }

        ]),

        true

    );

}

// ==========================================
// CALL TO ACTION
// ==========================================

function cta(link = '/booking') {

    return `
        <section class="inner-section">

            <div class="inner-container">

                <div class="inner-cta">

                    <div>

                        <h2>
                            Ready for your next journey?
                        </h2>

                        <p>
                            Plan your trip with Roshan Cabs.
                        </p>

                    </div>

                    <a
                        class="inner-primary-btn"
                        href="${escapeHTML(link)}"
                    >
                        Book Your Ride
                    </a>

                </div>

            </div>

        </section>
    `;

}

// ==========================================
// PAGE ROUTE REGISTRATION
// ==========================================

const routes = {};

function savePage(route, filename, title, description, content) {

    const output = pageTemplate(
        title,
        description,
        content
    );

    fs.writeFileSync(
        path.join(publicDir, filename),
        output,
        'utf8'
    );

    routes[route] = filename;

    console.log('CREATED:', route);

}

// ==========================================
// ALL SERVICES PAGE
// ==========================================

savePage(

    '/services',

    'page-services.html',

    'Our Services',

    'Explore all Roshan Cabs transportation services.',

    hero({
        title: 'Our Services',
        headline: 'A better ride for every journey.',
        description:
            'Explore airport transfers, rentals, outstation trips, sightseeing and group transportation.'
    }) +

    section(

        'Choose your travel service',

        'Flexible transportation options designed around your requirements.',

        cards(
            services.map(service => ({
                title: service.title,
                description: service.description,
                image: service.image,
                link: '/services/' + service.slug,
                button: 'View Service'
            }))
        )

    ) +

    processSection() +

    cta()

);

// ==========================================
// INDIVIDUAL SERVICE PAGES
// ==========================================

for (const service of services) {

    const link = bookingURL({
        service: service.value
    });

    savePage(

        '/services/' + service.slug,

        'service-' + service.slug + '.html',

        service.title,

        service.description,

        hero({
            ...service,
            booking: link,
            button: 'Request This Service'
        }) +

        section(

            'Travel options and features',

            'Choose the journey that suits your requirements.',

            cards(
                service.features.map(item => ({
                    title: item[0],
                    description: item[1],
                    link: link,
                    button: 'Enquire Now'
                }))
            )

        ) +

        processSection() +

        section(

            'Explore our other services',

            'Find another travel option for your next journey.',

            cards(
                services
                    .filter(item => item.slug !== service.slug)
                    .map(item => ({
                        title: item.title,
                        description: item.description,
                        link: '/services/' + item.slug
                    }))
            )

        ) +

        cta(link)

    );

}

// ==========================================
// FLEET PAGE
// ==========================================

savePage(

    '/fleet',

    'page-fleet.html',

    'Our Fleet',

    'Explore vehicle options for your next journey.',

    hero({
        title: 'Our Fleet',
        headline: 'Find the right ride for your journey.',
        description:
            'Choose a vehicle category based on passengers, luggage and your travel requirements.',
        image: '/assets/suv.webp'
    }) +

    section(

        'Explore our vehicle categories',

        'Vehicle availability and capacity will be confirmed with your quote.',

        cards(
            fleet.map(vehicle => ({
                title: vehicle.title,
                description: vehicle.description,
                image: vehicle.image,
                link: bookingURL({
                    vehicle: vehicle.value
                }),
                button: 'Request This Vehicle'
            }))
        )

    ) +

    processSection() +

    cta()

);

// ==========================================
// DESTINATIONS PAGE
// ==========================================

savePage(

    '/destinations',

    'page-destinations.html',

    'Destinations',

    'Discover popular travel destinations from Hyderabad.',

    hero({
        title: 'Destinations',
        headline: 'Your next adventure starts here.',
        description:
            'Explore cultural landmarks, temple destinations and memorable road trips.',
        image: '/assets/hyderabad.webp'
    }) +

    section(

        'Popular destinations',

        'Choose a destination and arrange your next journey.',

        cards(
            destinations.map(destination => ({
                ...destination,
                link:
                    '/destinations/' + destination.slug,
                button: 'Explore Destination'
            }))
        )

    ) +

    cta()

);

// ==========================================
// INDIVIDUAL DESTINATION PAGES
// ==========================================

for (const destination of destinations) {

    const link = bookingURL({
        service: destination.service,
        destination: destination.title
    });

    savePage(

        '/destinations/' + destination.slug,

        'destination-' + destination.slug + '.html',

        destination.title,

        destination.description,

        hero({
            title: destination.title,
            headline:
                'Explore ' + destination.title + ' with Roshan Cabs.',
            description: destination.description,
            image: destination.image,
            booking: link,
            button: 'Plan This Journey'
        }) +

        section(

            'Plan your journey',

            'Share your travel preferences and receive a personalised quote.',

            cards([

                {
                    title: 'Choose your pickup',
                    description:
                        'Enter your preferred pickup location.'
                },

                {
                    title: 'Select your vehicle',
                    description:
                        'Choose a suitable vehicle for your passengers.'
                },

                {
                    title: 'Custom travel plans',
                    description:
                        'Share your preferred stops, travel date and return requirements.'
                }

            ])

        ) +

        processSection() +

        cta(link)

    );

}

// ==========================================
// ABOUT US PAGE
// ==========================================

savePage(

    '/about',

    'page-about.html',

    'About Us',

    'Learn about Roshan Cabs transportation services.',

    hero({
        title: 'About Us',
        headline: 'Your journey. Our responsibility.',
        description:
            'Roshan Cabs helps customers arrange transportation across Hyderabad and beyond.'
    }) +

    section(

        'Travel designed around you',

        'Our services cater to different travel needs, from individual journeys to larger groups.',

        cards([

            {
                title: 'Our Mission',
                description:
                    'To help customers arrange convenient transportation based on their travel requirements.'
            },

            {
                title: 'Our Vision',
                description:
                    'To make planning local and outstation journeys simpler for our customers.'
            },

            {
                title: 'Our Services',
                description:
                    'Airport transfers, hourly rentals, outstation trips, city sightseeing and group travel.'
            }

        ])

    ) +

    processSection() +

    cta()

);

// ==========================================
// CONTACT PAGE
// ==========================================

const mapSource =
    'https://maps.google.com/maps?q=' +
    encodeURIComponent('Roshan Cabs, ' + address) +
    '&z=16&output=embed';

savePage(

    '/contact',

    'page-contact.html',

    'Contact Us',

    'Contact Roshan Cabs in Banjara Hills, Hyderabad.',

    hero({
        title: 'Contact Us',
        headline: 'Let us plan your next journey.',
        description:
            'Connect with our team for trip enquiries, vehicle availability and transportation requirements.'
    }) +

    section(

        'Visit our office',

        'Roshan Cabs, Hyderabad, Telangana, India.',

        `
            <div class="inner-content-grid">

                <div class="inner-contact-card">

                    <h3>Office Address</h3>

                    <address>
                        ${escapeHTML(address)}
                    </address>

                    <h3>Phone Number</h3>

                    <p>
                        <a href="tel:${phone}">
                            +91 80081 32992
                        </a>
                    </p>

                    <h3>Email Address</h3>

                    <p>
                        <a href="mailto:${email}">
                            ${email}
                        </a>
                    </p>

                    <h3>WhatsApp</h3>

                    <p>

                        <a
                            href="${escapeHTML(waURL)}"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Chat with Roshan Cabs
                        </a>

                    </p>

                    <p>

                        <a
                            href="${mapListing}"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            View Official Google Listing
                        </a>

                    </p>

                </div>

                <iframe
                    class="inner-map"
                    title="Roshan Cabs Office Location"
                    src="${escapeHTML(mapSource)}"
                    loading="lazy"
                    referrerpolicy="strict-origin-when-cross-origin"
                    allowfullscreen
                ></iframe>

            </div>
        `

    ) +

    cta()

);

// ==========================================
// FAQ PAGE
// ==========================================

const questions = [

    [
        'How can I book a cab?',
        'Complete the online trip enquiry form and our team will contact you.'
    ],

    [
        'Is my booking confirmed immediately?',
        'No. Availability and pricing must be confirmed by our team.'
    ],

    [
        'Can I book airport pickup and drop-off?',
        'Yes. Select the airport transfer service and enter your trip details.'
    ],

    [
        'Can I book an outstation round trip?',
        'Yes. Include your return journey requirements in the enquiry.'
    ],

    [
        'Can I request a larger vehicle?',
        'Yes. Choose a suitable vehicle preference and enter your passenger count.'
    ],

    [
        'How can I contact Roshan Cabs?',
        'You can call +91 80081 32992 or contact us through WhatsApp.'
    ],

    [
        'How is my personal information used?',
        'Your enquiry details are used to respond to and manage your transportation request. If address autocomplete is enabled, typed location searches are also sent to the address search provider.'
    ]

];

savePage(

    '/faq',

    'page-faq.html',

    'Help and FAQ',

    'Find answers to frequently asked questions about Roshan Cabs.',

    hero({
        title: 'Help and FAQ',
        headline: 'How can we help you?',
        description:
            'Find useful information before planning your next journey.'
    }) +

    section(

        'Frequently asked questions',

        'Everything you need to know about requesting a ride.',

        `
            <div class="inner-faq">

                ${questions.map(question => `

                    <details>

                        <summary>
                            ${escapeHTML(question[0])}
                        </summary>

                        <p>
                            ${escapeHTML(question[1])}
                        </p>

                    </details>

                `).join('')}

            </div>
        `

    ) +

    cta()

);

// ==========================================
// EXTRACT EXISTING WORKING BOOKING FORM
// ==========================================

const bookingMatch = home.match(

    /<div\b[^>]*\bid=["']booking["'][^>]*>[\s\S]*?<\/form>\s*<\/div>/i

);

if (!bookingMatch) {

    console.error(
        'Existing booking form could not be located.'
    );

    console.error(
        'No new booking page or server route changes applied.'
    );

    process.exitCode = 1;

} else {

    savePage(

        '/booking',

        'page-booking.html',

        'Book a Ride',

        'Request your next journey with Roshan Cabs.',

        `
            <section class="inner-hero">

                <div class="inner-container">

                    <div class="breadcrumbs">

                        <a href="/">Home</a>
                        <span>/</span>
                        <span>Book a Ride</span>

                    </div>

                    <span class="inner-hero-label">
                        PLAN YOUR JOURNEY
                    </span>

                    <h1>Where are you heading?</h1>

                    <p>
                        Enter your travel requirements
                        to receive a personalised quote.
                    </p>

                </div>

            </section>

            <section class="inner-section">

                <div class="inner-container">

                    <div class="booking-page-layout">

                        ${bookingMatch[0]}

                        <aside class="booking-sidebar">

                            <h3>Need assistance?</h3>

                            <p>
                                Our team can help you plan
                                your transportation requirements.
                            </p>

                            <p>
                                <strong>Call:</strong>
                                +91 80081 32992
                            </p>

                            <p>
                                <strong>Email:</strong>
                                ${email}
                            </p>

                            <a
                                class="button full"
                                href="tel:${phone}"
                            >
                                Call Roshan Cabs
                            </a>

                            <a
                                class="outline-btn full"
                                href="${escapeHTML(waURL)}"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                WhatsApp Us
                            </a>

                        </aside>

                    </div>

                </div>

            </section>
        `

    );

    // ======================================
    // UPDATE HOMEPAGE NAVIGATION AND FOOTER
    // ======================================

    let updatedHome = home.replace(

        /<nav\b[^>]*\bid=["']navigation["'][^>]*>[\s\S]*?<\/nav>/i,

        navigation()

    );

    updatedHome = updatedHome.replace(

        /<footer\b[^>]*>[\s\S]*?<\/footer>/i,

        () => footer()

    );

    fs.writeFileSync(
        homePath,
        updatedHome,
        'utf8'
    );

    // ======================================
    // REGISTER ROUTES IN EXISTING SERVER
    // ======================================

    const serverPath =
        path.join(__dirname, 'server.js');

    let server = fs.readFileSync(
        serverPath,
        'utf8'
    );

    server = server.replace(

        /\/\/ GENERATED INNER ROUTES START[\s\S]*?\/\/ GENERATED INNER ROUTES END\s*/,

        ''

    );

    const marker =
        /const\s+files\s*=\s*\{/;

    if (!marker.test(server)) {

        console.error(
            'Could not locate existing static file routes.'
        );

        console.error(
            'Add the generated page routes manually.'
        );

        process.exitCode = 1;

    } else {

        const entries = Object.entries(routes)
            .map(([route, file]) =>
                `                    ${JSON.stringify(route)}: ${JSON.stringify(file)},`
            )
            .join('\n');

        server = server.replace(

            marker,

            match => match + '\n' +

                '                    // GENERATED INNER ROUTES START\n' +

                entries + '\n' +

                '                    // GENERATED INNER ROUTES END\n'

        );

        fs.writeFileSync(
            serverPath,
            server,
            'utf8'
        );

        console.log('');

        console.log(
            'Successfully generated ' +
            Object.keys(routes).length +
            ' inner pages.'
        );

        console.log(
            'Homepage and admin dashboard retained.'
        );

    }

}
