
// ==========================================
// ROSHAN CABS - CUSTOMER WEBSITE
// ==========================================

// ==========================================
// SERVICES DATA
// ==========================================

const services = [
    [
        'Airport transfer',
        'Pickup and drop-off at Rajiv Gandhi International Airport.'
    ],
    [
        'Hourly rental',
        'Flexible local travel for meetings, errands and events.'
    ],
    [
        'Outstation trip',
        'One-way or return journeys beyond Hyderabad.'
    ],
    [
        'Hyderabad sightseeing',
        'Explore heritage landmarks and city attractions at your pace.'
    ],
    [
        'Group travel',
        'Spacious vehicles for families, teams and events.'
    ]
];

// ==========================================
// SERVICE SUBTITLES
// ==========================================

const serviceSubtitles = [
    'Arrive relaxed. Leave on time.',
    'Your schedule. Your own cab.',
    'Explore beyond city limits.',
    'Discover the city at your pace.',
    'Travel together in comfort.'
];

// ==========================================
// SERVICE ICONS
// ==========================================

const serviceIcons = [

    // AIRPORT TRANSFER

    `<svg viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true">

        <path d="M22 2 9 15"/>
        <path d="m22 2-7 20-6-7-7-6 20-7Z"/>

    </svg>`,

    // HOURLY RENTAL

    `<svg viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true">

        <circle cx="12" cy="12" r="9"/>
        <path d="M12 6v6l4 2"/>

    </svg>`,

    // OUTSTATION TRIP

    `<svg viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true">

        <path d="M3 22 8 2h8l5 20"/>
        <path d="M12 3v4"/>
        <path d="M12 10v4"/>
        <path d="M12 17v4"/>

    </svg>`,

    // HYDERABAD SIGHTSEEING

    `<svg viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true">

        <path d="m3 9 9-6 9 6"/>
        <path d="M3 10h18"/>
        <path d="M2 21h20"/>
        <path d="M6 10v8"/>
        <path d="M12 10v8"/>
        <path d="M18 10v8"/>

    </svg>`,

    // GROUP TRAVEL

    `<svg viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true">

        <circle cx="9" cy="7" r="4"/>
        <path d="M2 21v-3a7 7 0 0 1 14 0v3"/>
        <path d="M17 3a4 4 0 0 1 0 8"/>
        <path d="M22 21v-3a7 7 0 0 0-4-6"/>

    </svg>`

];

// ==========================================
// POPULAR DESTINATIONS
// ==========================================

const destinations = [

    [
        'Hyderabad heritage',
        'Charminar Â· Golconda Fort Â· Hussain Sagar',
        'Hyderabad sightseeing'
    ],

    [
        'Ramoji Film City',
        'A full-day escape for family and friends',
        'Hyderabad sightseeing'
    ],

    [
        'Srisailam',
        'Plan a peaceful pilgrimage',
        'Outstation trip'
    ],

    [
        'Tirupati',
        'Temple journeys and family travel',
        'Outstation trip'
    ],

    [
        'Vijayawada',
        'A comfortable intercity journey',
        'Outstation trip'
    ],

    [
        'Yadagirigutta',
        'A temple getaway from Hyderabad',
        'Outstation trip'
    ]

];

// ==========================================
// DOM ELEMENTS
// ==========================================

const form = document.querySelector('#trip');

const bookingSection =
    document.querySelector('#booking');

const feedback =
    document.querySelector('#feedback');

const serviceContainer =
    document.getElementById('serviceCards');

const destinationContainer =
    document.getElementById('destinationCards');

// ==========================================
// SCROLL TO BOOKING FORM
// ==========================================

function openBooking(service, destination = '') {

    if (!form) return;

    // SELECT SERVICE

    form.elements.service.value = service;

    // SELECT DESTINATION

    if (destination) {

        form.elements.destination.value =
            destination;

    }

    // RESPECT REDUCED MOTION PREFERENCE

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    // SCROLL TO FORM

    bookingSection?.scrollIntoView({

        behavior: reducedMotion ? 'auto' : 'smooth',

        block: 'start'

    });

    // FOCUS PICKUP INPUT

    form.elements.pickup.focus({

        preventScroll: true

    });

}

// ==========================================
// PREMIUM BENTO GRID SERVICE CARDS
// ==========================================

function renderServices() {

    if (!serviceContainer) return;

    serviceContainer.replaceChildren();

    // ENABLE NEW BENTO GRID LAYOUT

    serviceContainer.classList.remove('cards');

    serviceContainer.classList.add('service-grid');

    services.forEach(([title, description], index) => {

        // CREATE SERVICE CARD

        const article =
            document.createElement('article');

        article.className =
            `premium-service service-${index + 1}`;

        // SERVICE CARD STRUCTURE

        article.innerHTML = `

            <div class="service-top">

                <div class="service-icon">

                    ${serviceIcons[index]}

                </div>

                <span class="service-number">

                    ${String(index + 1).padStart(2, '0')}

                </span>

            </div>

            <div class="service-content">

                <span class="service-subtitle"></span>

                <h3></h3>

                <p></p>

            </div>

            <button
                class="service-link"
                type="button"
            >

                <span>Explore service</span>

                <span class="service-arrow">

                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                    >

                        <path d="M7 17 17 7"/>
                        <path d="M7 7h10v10"/>

                    </svg>

                </span>

            </button>

        `;

        // INSERT SERVICE TITLE

        article.querySelector('h3')
            .textContent = title;

        // INSERT SERVICE DESCRIPTION

        article.querySelector('p')
            .textContent = description;

        // INSERT SERVICE SUBTITLE

        article.querySelector('.service-subtitle')
            .textContent = serviceSubtitles[index];

        // CONFIGURE ENQUIRY BUTTON

        const button =
            article.querySelector('.service-link');

        button.setAttribute(

            'aria-label',

            `Enquire about ${title}`

        );

        button.addEventListener('click', () => {

            openBooking(title);

        });

        // ADD SERVICE CARD

        serviceContainer.append(article);

    });

}

// ==========================================
// DESTINATION CARD GENERATOR
// ==========================================

function createDestinationCard(
    title,
    description,
    service,
    index
) {

    const article =
        document.createElement('article');

    // DESTINATION NUMBER

    const number =
        document.createElement('span');

    number.className = 'number';

    number.textContent =
        String(index + 1).padStart(2, '0') + ' /';

    // DESTINATION TITLE

    const heading =
        document.createElement('h3');

    heading.textContent = title;

    // DESTINATION DESCRIPTION

    const paragraph =
        document.createElement('p');

    paragraph.textContent = description;

    // ENQUIRY BUTTON

    const button =
        document.createElement('button');

    button.className = 'textbutton';

    button.type = 'button';

    button.textContent = 'Enquire â†—';

    button.setAttribute(

        'aria-label',

        `Enquire about ${title}`

    );

    button.addEventListener('click', () => {

        openBooking(service, title);

    });

    // COMBINE ELEMENTS

    article.append(

        number,

        heading,

        paragraph,

        button

    );

    return article;

}

// ==========================================
// DISPLAY DESTINATION CARDS
// ==========================================

function renderDestinations() {

    if (!destinationContainer) return;

    destinationContainer.replaceChildren();

    destinations.forEach(

        ([title, description, service], index) => {

            const card = createDestinationCard(

                title,

                description,

                service,

                index

            );

            destinationContainer.append(card);

        }

    );

}

// ==========================================
// INDIAN DATE VALIDATION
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

    const dateParts = Object.fromEntries(

        parts.map(part => [

            part.type,

            part.value

        ])

    );

    form.elements.date.min =

        `${dateParts.year}-${dateParts.month}-${dateParts.day}`;

}

// ==========================================
// DISABLE UNAVAILABLE CONTACT BUTTONS
// ==========================================

function disableContactLink(link) {

    link.removeAttribute('href');

    link.setAttribute(

        'aria-disabled',

        'true'

    );

    link.title =
        'Contact number not configured';

    link.onclick = event => {

        event.preventDefault();

        bookingSection?.scrollIntoView({

            behavior: 'smooth',

            block: 'start'

        });

    };

}

// ==========================================
// LOAD BUSINESS CONFIGURATION
// ==========================================

async function loadBusinessConfig() {

    try {

        const response = await fetch(

            '/api/config',

            {

                cache: 'no-store'

            }

        );

        if (!response.ok) {

            throw new Error(

                'Unable to load business configuration'

            );

        }

        const config = await response.json();

        const brand =

            config.brand || 'Roshan Cabs';

        const phone = String(

            config.phone || ''

        ).trim();

        const whatsapp = String(

            config.whatsapp || ''

        ).replace(/\D/g, '');

        // ==================================
        // UPDATE WEBSITE BRANDING
        // ==================================

        document.querySelectorAll('[data-brand]')

            .forEach(element => {

                element.textContent = brand;

            });

        document.title =

            `${brand} | Hyderabad cab services`;

        // ==================================
        // CALL BUTTON CONFIGURATION
        // ==================================

        document.querySelectorAll('[data-call]')

            .forEach(link => {

                if (!phone) {

                    disableContactLink(link);

                    return;

                }

                link.href = `tel:${phone}`;

                link.title = `Call ${brand}`;

                link.removeAttribute(

                    'aria-disabled'

                );

                link.onclick = null;

            });

        // ==================================
        // WHATSAPP MESSAGE
        // ==================================

        const message =

            `Hello ${brand}! I would like to enquire about a cab booking. Please share the available options and pricing.`;

        const whatsappURL =

            `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`;

        // ==================================
        // CONFIGURE ALL WHATSAPP BUTTONS
        // ==================================

        document.querySelectorAll('[data-wa]')

            .forEach(link => {

                if (!whatsapp) {

                    disableContactLink(link);

                    return;

                }

                link.href = whatsappURL;

                link.target = '_blank';

                link.rel = 'noopener noreferrer';

                link.title = `Chat with ${brand}`;

                link.removeAttribute(

                    'aria-disabled'

                );

                link.onclick = null;

            });

        // ==================================
        // FLOATING WHATSAPP BUTTON
        // ==================================

        const floatingButton =

            document.querySelector(

                '.whatsapp-float'

            );

        const tooltip =

            document.querySelector(

                '.whatsapp-tooltip'

            );

        if (floatingButton) {

            floatingButton.setAttribute(

                'aria-label',

                `Chat with ${brand} on WhatsApp`

            );

        }

        if (tooltip) {

            tooltip.textContent =

                `Chat with ${brand}`;

        }

        console.log(

            `${brand} configuration loaded successfully.`

        );

    } catch (error) {

        console.error(

            'Business configuration error:',

            error.message

        );

        document.querySelectorAll(

            '[data-call], [data-wa]'

        ).forEach(disableContactLink); configureStaticContacts(); configureStaticContacts();

    }

}

// ==========================================
// TRIP ENQUIRY FORM
// ==========================================

function initializeBookingForm() {

    if (!form || !feedback) return;

    form.addEventListener('submit', async event => {

        event.preventDefault();

        const button = form.querySelector(

            'button[type="submit"]'

        );

        // PREVENT REPEATED SUBMISSION

        if (!button || button.disabled) return;

        // VALIDATE FORM

        setMinimumDate();

        if (!form.reportValidity()) return;

        // STORE ORIGINAL BUTTON TEXT

        const originalButtonText =

            button.textContent;

        // SHOW LOADING STATE

        button.disabled = true;

        button.textContent =

            'Sending enquiry...';

        feedback.classList.remove(

            'feedback-success',

            'feedback-error'

        );

        feedback.textContent =

            'Sending your enquiry...';

        try {

            // COLLECT FORM DETAILS

            const formData = Object.fromEntries(

                new FormData(form)

            );

            // SEND REQUEST TO BACKEND

            const response = await fetch(

                '/api/enquiries',

                {

                    method: 'POST',

                    headers: {

                        'Content-Type':

                            'application/json'

                    },

                    body: JSON.stringify(formData)

                }

            );

            // READ SERVER RESPONSE

            const data = await response.json()

                .catch(() => ({}));

            // CHECK RESPONSE

            if (!response.ok) {

                throw new Error(

                    data.error ||

                    'Unable to submit enquiry.'

                );

            }

            // VERIFY ENQUIRY REFERENCE

            if (!data.id) {

                throw new Error(

                    'Unable to retrieve enquiry reference.'

                );

            }

            // FORMAT REFERENCE NUMBER

            const reference = String(data.id)

                .slice(0, 8)

                .toUpperCase();

            // DISPLAY SUCCESS MESSAGE

            feedback.classList.add(

                'feedback-success'

            );

            feedback.textContent =

                `Enquiry received! Reference: ${reference}. Our team will contact you shortly.`;

            // RESET BOOKING FORM

            form.reset();

            setMinimumDate();

        } catch (error) {

            // DISPLAY ERROR MESSAGE

            feedback.classList.add(

                'feedback-error'

            );

            feedback.textContent =

                error.message ||

                'Something went wrong. Please try again.';

        } finally {

            // RESTORE SUBMIT BUTTON

            button.disabled = false;

            button.textContent =

                originalButtonText;

        }

    });

}

// ==========================================
// INITIALIZE COMPLETE WEBSITE
// ==========================================

function initializeWebsite() {

    // DISPLAY PREMIUM SERVICES

    renderServices();

    // DISPLAY DESTINATIONS

    renderDestinations();

    // SET MINIMUM BOOKING DATE

    setMinimumDate();

    // LOAD BRAND AND CONTACT DETAILS

    loadBusinessConfig();

    // INITIALIZE BOOKING FORM

    initializeBookingForm();

    console.log(

        'Roshan Cabs website initialized successfully.'

    );

}

// ==========================================
// START WEBSITE
// ==========================================

if (document.readyState === 'loading') {

    document.addEventListener(

        'DOMContentLoaded',

        initializeWebsite

    );

} else {

    initializeWebsite();

}

// ==========================================
// END OF ROSHAN CABS CUSTOMER JAVASCRIPT
// ==========================================

// NETLIFY CONTACT CONFIGURATION
function configureStaticContacts() {
    const phone = "+919876543210";
    const whatsapp = "919876543210";

    const message = encodeURIComponent(
        "Hello Roshan Cabs! I would like to book a cab."
    );

    document.querySelectorAll("[data-wa]").forEach(link => {
        link.href = `https://wa.me/${whatsapp}?text=${message}`;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.removeAttribute("aria-disabled");
        link.title = "Chat with Roshan Cabs";
        link.onclick = null;
    });

    document.querySelectorAll("[data-call]").forEach(link => {
        link.href = `tel:${phone}`;
        link.removeAttribute("aria-disabled");
        link.title = "Call Roshan Cabs";
        link.onclick = null;
    });
}



// NETLIFY CONTACT CONFIGURATION
function configureStaticContacts() {
    const phone = "+919876543210";
    const whatsapp = "919876543210";

    const message = encodeURIComponent(
        "Hello Roshan Cabs! I would like to book a cab."
    );

    document.querySelectorAll("[data-wa]").forEach(link => {
        link.href = `https://wa.me/${whatsapp}?text=${message}`;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.removeAttribute("aria-disabled");
        link.title = "Chat with Roshan Cabs";
        link.onclick = null;
    });

    document.querySelectorAll("[data-call]").forEach(link => {
        link.href = `tel:${phone}`;
        link.removeAttribute("aria-disabled");
        link.title = "Call Roshan Cabs";
        link.onclick = null;
    });
}


