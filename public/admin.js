
// ==========================================
// ROSHAN CABS - ADMIN DASHBOARD
// ==========================================

// DOM SELECTOR

const $ = (selector) => document.querySelector(selector);

// ==========================================
// BOOKING STATUSES
// ==========================================

const statuses = [
    'New',
    'Contacted',
    'Confirmed',
    'Completed',
    'Cancelled'
];

// STORE CUSTOMER ENQUIRIES

let rows = [];

// ==========================================
// CREATE HTML ELEMENTS
// ==========================================

function el(tag, text, cls) {

    const element = document.createElement(tag);

    if (text !== undefined) {
        element.textContent = text;
    }

    if (cls) {
        element.className = cls;
    }

    return element;

}

// ==========================================
// BACKEND API CONNECTION
// ==========================================

async function api(url, method = 'GET', data) {

    const response = await fetch(url, {

        method: method,

        headers: {
            'Content-Type': 'application/json'
        },

        credentials: 'same-origin',

        ...(data !== undefined
            ? { body: JSON.stringify(data) }
            : {})

    });

    const result = await response.json().catch(() => ({}));

    if (!response.ok) {

        const error = new Error(
            result.error || 'Request failed. Please try again.'
        );

        error.status = response.status;

        throw error;

    }

    return result;

}

// ==========================================
// ADMIN LOGIN STATE
// ==========================================

function signed(isSignedIn) {

    $('#login').hidden = isSignedIn;

    $('#dashboard').hidden = !isSignedIn;

}

// ==========================================
// HANDLE EXPIRED ADMIN SESSION
// ==========================================

function handleError(error, target = '#message') {

    if (error.status === 401) {

        rows = [];

        $('#results').replaceChildren();

        $('#stats').replaceChildren();

        $('#message').textContent = '';

        signed(false);

        $('#loginError').textContent =
            'Please sign in to continue.';

        return;

    }

    $(target).textContent =
        error.message || 'Something went wrong.';

}

// ==========================================
// LOAD CUSTOMER ENQUIRIES
// ==========================================

async function load() {

    const refreshButton = $('#refresh');

    refreshButton.disabled = true;

    refreshButton.textContent = 'Loading...';

    try {

        rows = await api('/api/admin/enquiries');

        signed(true);

        render();

    } catch (error) {

        if (error.status === 401) {

            rows = [];

            $('#results').replaceChildren();

            $('#stats').replaceChildren();

            signed(false);

        } else {

            const target = $('#dashboard').hidden
                ? '#loginError'
                : '#message';

            handleError(error, target);

        }

    } finally {

        refreshButton.disabled = false;

        refreshButton.textContent = 'Refresh';

    }

}

// ==========================================
// DASHBOARD STATISTICS
// ==========================================

function renderStats() {

    const statsContainer = $('#stats');

    statsContainer.replaceChildren();

    statuses.forEach(status => {

        const count = rows.filter(
            row => row.status === status
        ).length;

        const statCard = el(
            'div',
            undefined,
            'stat'
        );

        const statCount = el(
            'strong',
            count
        );

        const statLabel = el(
            'span',
            status
        );

        statCard.append(
            statCount,
            statLabel
        );

        statsContainer.append(statCard);

    });

}

// ==========================================
// SEARCH AND FILTER ENQUIRIES
// ==========================================

function getFilteredEnquiries() {

    const searchQuery = $('#search')
        .value
        .trim()
        .toLowerCase();

    const selectedStatus = $('#filter').value;

    return rows.filter(row => {

        const matchesStatus =
            !selectedStatus ||
            row.status === selectedStatus;

        const matchesSearch = Object.values(row)
            .some(value =>

                String(value ?? '')
                    .toLowerCase()
                    .includes(searchQuery)

            );

        return matchesStatus && matchesSearch;

    });

}

// ==========================================
// CREATE CUSTOMER ENQUIRY CARD
// ==========================================

function createEnquiryCard(row) {

    const article = el(
        'article',
        undefined,
        'enquiry'
    );

    // CUSTOMER NAME AND SERVICE

    const heading = el(
        'h3',
        row.name + ' · ' + row.service
    );

    // PICKUP AND DESTINATION

    const route = el(
        'p',
        row.pickup + ' → ' + row.destination
    );

    // TRIP INFORMATION

    const tripDetails = el(
        'p',
        row.date +
        ' at ' +
        row.time +
        ' · ' +
        row.passengers +
        ' passenger(s) · ' +
        row.vehicle
    );

    // CUSTOMER CONTACT INFORMATION

    const contactDetails = el(
        'p',
        'Phone: ' +
        row.phone +
        ' | Email: ' +
        (row.email || 'Not provided')
    );

    // ENQUIRY REFERENCE

    const referenceDetails = el(
        'p',
        'Reference: ' +
        row.id +
        ' | Received: ' +
        new Date(row.created).toLocaleString(
            'en-IN',
            {
                timeZone: 'Asia/Kolkata'
            }
        )
    );

    // CUSTOMER TRIP NOTES

    const tripNotes = el(
        'p',
        'Trip notes: ' + (row.notes || 'None')
    );

    article.append(

        heading,
        route,
        tripDetails,
        contactDetails,
        referenceDetails,
        tripNotes

    );

    // ======================================
    // ENQUIRY MANAGEMENT FIELDS
    // ======================================

    const fields = el(
        'div',
        undefined,
        'fields'
    );

    // STATUS DROPDOWN

    const statusLabel = el(
        'label',
        'Status'
    );

    const statusSelect = el('select');

    statuses.forEach(status => {

        const option = el(
            'option',
            status
        );

        option.value = status;

        statusSelect.append(option);

    });

    statusSelect.value = row.status;

    statusLabel.append(statusSelect);

    // INTERNAL ADMIN NOTES

    const noteLabel = el(
        'label',
        'Internal note'
    );

    const noteInput = el('textarea');

    noteInput.value = row.admin_note || '';

    noteInput.maxLength = 2000;

    noteInput.placeholder =
        'Add customer follow-up or booking details...';

    noteLabel.append(noteInput);

    fields.append(
        statusLabel,
        noteLabel
    );

    // ======================================
    // SAVE CHANGES BUTTON
    // ======================================

    const saveButton = el(
        'button',
        'Save changes',
        'button'
    );

    saveButton.type = 'button';

    saveButton.addEventListener(
        'click',
        async () => {

            if (saveButton.disabled) return;

            saveButton.disabled = true;

            saveButton.textContent = 'Saving...';

            $('#message').textContent =
                'Updating enquiry...';

            $('#message').style.color = '#142b2b';

            try {

                await api(

                    '/api/admin/enquiries/' +
                    encodeURIComponent(row.id),

                    'PATCH',

                    {
                        status: statusSelect.value,
                        admin_note: noteInput.value
                    }

                );

                $('#message').style.color = '#15803d';

                $('#message').textContent =
                    'Enquiry updated successfully.';

                await load();

            } catch (error) {

                $('#message').style.color = '#dc2626';

                handleError(error);

            } finally {

                saveButton.disabled = false;

                saveButton.textContent = 'Save changes';

            }

        }
    );

    article.append(
        fields,
        saveButton
    );

    return article;

}

// ==========================================
// DISPLAY CUSTOMER ENQUIRIES
// ==========================================

function render() {

    renderStats();

    const results = $('#results');

    results.replaceChildren();

    const filteredEnquiries =
        getFilteredEnquiries();

    // EMPTY ENQUIRY STATE

    if (!filteredEnquiries.length) {

        const emptyMessage = el(
            'p',
            'No matching enquiries.'
        );

        results.append(emptyMessage);

        return;

    }

    // DISPLAY ENQUIRY CARDS

    filteredEnquiries.forEach(row => {

        const enquiryCard =
            createEnquiryCard(row);

        results.append(enquiryCard);

    });

}

// ==========================================
// INITIALISE STATUS FILTER
// ==========================================

statuses.forEach(status => {

    const option = el(
        'option',
        status
    );

    option.value = status;

    $('#filter').append(option);

});

// ==========================================
// SEARCH EVENT
// ==========================================

$('#search').addEventListener(
    'input',
    render
);

// ==========================================
// STATUS FILTER EVENT
// ==========================================

$('#filter').addEventListener(
    'change',
    render
);

// ==========================================
// REFRESH DASHBOARD
// ==========================================

$('#refresh').addEventListener(
    'click',
    load
);

// ==========================================
// ADMIN LOGIN
// ==========================================

$('#loginForm').addEventListener(
    'submit',
    async event => {

        event.preventDefault();

        const loginForm = event.currentTarget;

        const loginButton = loginForm.querySelector(
            'button[type="submit"]'
        );

        const loginError = $('#loginError');

        if (loginButton.disabled) return;

        loginButton.disabled = true;

        loginButton.textContent = 'Signing in...';

        loginError.textContent = '';

        try {

            await api(

                '/api/login',

                'POST',

                {
                    password:
                        loginForm.elements.password.value
                }

            );

            loginForm.reset();

            loginError.textContent = '';

            $('#message').textContent = '';

            await load();

        } catch (error) {

            loginError.style.color = '#dc2626';

            loginError.textContent =
                error.message || 'Unable to sign in.';

        } finally {

            loginButton.disabled = false;

            loginButton.textContent = 'Sign in';

        }

    }
);

// ==========================================
// ADMIN LOGOUT
// ==========================================

$('#logout').addEventListener(
    'click',
    async () => {

        const logoutButton = $('#logout');

        logoutButton.disabled = true;

        logoutButton.textContent = 'Signing out...';

        try {

            await api(
                '/api/admin/logout',
                'POST',
                {}
            );

            // CLEAR CUSTOMER DATA

            rows = [];

            $('#results').replaceChildren();

            $('#stats').replaceChildren();

            $('#search').value = '';

            $('#filter').value = '';

            $('#message').textContent = '';

            $('#loginError').textContent = '';

            $('#loginForm').reset();

            // RETURN TO LOGIN PAGE

            signed(false);

        } catch (error) {

            handleError(error);

        } finally {

            logoutButton.disabled = false;

            logoutButton.textContent = 'Sign out';

        }

    }
);

// ==========================================
// INITIALISE ADMIN DASHBOARD
// ==========================================

load();

// END OF ROSHAN CABS ADMIN JAVASCRIPT
