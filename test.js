
// ==========================================
// ROSHAN CABS - BACKEND INTEGRATION TESTS
// ==========================================

// IMPORT REQUIRED MODULES

const { test } = require('node:test');

const assert = require('node:assert/strict');

const { createApp } = require('./server');

// ==========================================
// COMPLETE WEBSITE AND ADMIN WORKFLOW TEST
// ==========================================

test('Complete enquiry and admin workflow', async (t) => {

    // ======================================
    // TEST SERVER CONFIGURATION
    // ======================================

    const server = createApp({

        password: 'TestPassword123!',

        db: ':memory:'

    });

    // START TEMPORARY TEST SERVER

    await new Promise(resolve => {

        server.listen(
            0,
            '127.0.0.1',
            resolve
        );

    });

    // CLOSE SERVER AFTER TESTING

    t.after(() => {

        return new Promise(resolve => {

            server.close(resolve);

        });

    });

    // TEST SERVER URL

    const base =
        'http://127.0.0.1:' +
        server.address().port;

    // ======================================
    // API REQUEST HELPER
    // ======================================

    const request = (

        endpoint,

        method = 'GET',

        body,

        cookie

    ) => {

        return fetch(base + endpoint, {

            method: method,

            headers: {

                'Content-Type': 'application/json',

                ...(cookie
                    ? { Cookie: cookie }
                    : {})

            },

            ...(body !== undefined && body !== null
                ? { body: JSON.stringify(body) }
                : {})

        });

    };

    // ======================================
    // TEST 01 - CUSTOMER WEBSITE
    // ======================================

    await t.test('Customer website loads', async () => {

        const response = await request('/');

        assert.equal(
            response.status,
            200
        );

        console.log(
            '[PASS] Customer website loads'
        );

    });

    // ======================================
    // TEST 02 - ADMIN DASHBOARD
    // ======================================

    await t.test('Admin dashboard loads', async () => {

        const response = await request('/admin');

        assert.equal(
            response.status,
            200
        );

        console.log(
            '[PASS] Admin dashboard loads'
        );

    });

    // ======================================
    // TEST 03 - BUSINESS CONFIGURATION
    // ======================================

    await t.test('Business configuration API', async () => {

        const response = await request('/api/config');

        assert.equal(response.status, 200);

        const config = await response.json();

        assert.equal(
            config.brand,
            process.env.BRAND_NAME || 'Roshan Cabs'
        );

        assert.equal(typeof config.phone, 'string');

        assert.equal(typeof config.whatsapp, 'string');

        console.log(
            '[PASS] Business configuration API'
        );

    });

    // ======================================
    // TEST 04 - UNAUTHORIZED ADMIN ACCESS
    // ======================================

    await t.test('Unauthorized access prevention', async () => {

        const response = await request(
            '/api/admin/enquiries'
        );

        assert.equal(response.status, 401);

        console.log(
            '[PASS] Unauthorized admin access blocked'
        );

    });

    // ======================================
    // TEST 05 - INVALID ENQUIRY
    // ======================================

    await t.test('Invalid enquiry rejection', async () => {

        const response = await request(

            '/api/enquiries',

            'POST',

            {}

        );

        assert.equal(response.status, 400);

        console.log(
            '[PASS] Invalid enquiry rejected'
        );

    });

    // ======================================
    // DUMMY CUSTOMER TRIP DETAILS
    // ======================================

    const trip = {

        name: 'Test Rider',

        phone: '9999999999',

        email: 'test@example.com',

        service: 'Airport transfer',

        pickup: 'Hyderabad Airport',

        destination: 'Gachibowli Hotel',

        date: '2099-01-01',

        time: '12:00',

        passengers: 2,

        vehicle: 'Sedan',

        notes: 'Two luggage bags'

    };

    let enquiryId;

    let cookie;

    // ======================================
    // TEST 06 - VALID ENQUIRY SUBMISSION
    // ======================================

    await t.test('Customer enquiry submission', async () => {

        const response = await request(

            '/api/enquiries',

            'POST',

            trip

        );

        assert.equal(response.status, 201);

        const data = await response.json();

        enquiryId = data.id;

        assert.ok(enquiryId);

        console.log(
            '[PASS] Customer enquiry submitted'
        );

    });

    // ======================================
    // TEST 07 - PAST DATE VALIDATION
    // ======================================

    await t.test('Past trip date rejection', async () => {

        const response = await request(

            '/api/enquiries',

            'POST',

            {
                ...trip,
                date: '2000-01-01'
            }

        );

        assert.equal(response.status, 400);

        console.log(
            '[PASS] Past trip date rejected'
        );

    });

    // ======================================
    // TEST 08 - INVALID PASSENGER COUNT
    // ======================================

    await t.test('Passenger count validation', async () => {

        const response = await request(

            '/api/enquiries',

            'POST',

            {
                ...trip,
                passengers: 0
            }

        );

        assert.equal(response.status, 400);

        console.log(
            '[PASS] Invalid passenger count rejected'
        );

    });

    // ======================================
    // TEST 09 - INCORRECT ADMIN PASSWORD
    // ======================================

    await t.test('Invalid admin login', async () => {

        const response = await request(

            '/api/login',

            'POST',

            {
                password: 'wrong'
            }

        );

        assert.equal(response.status, 401);

        console.log(
            '[PASS] Incorrect admin password rejected'
        );

    });

    // ======================================
    // TEST 10 - SUCCESSFUL ADMIN LOGIN
    // ======================================

    await t.test('Successful admin login', async () => {

        const response = await request(

            '/api/login',

            'POST',

            {
                password: 'TestPassword123!'
            }

        );

        assert.equal(response.status, 200);

        const sessionCookie =
            response.headers.get('set-cookie');

        assert.ok(sessionCookie);

        cookie = sessionCookie.split(';')[0];

        assert.ok(cookie);

        console.log(
            '[PASS] Admin login successful'
        );

    });

    // ======================================
    // TEST 11 - DATABASE RETRIEVAL
    // ======================================

    await t.test('Customer enquiry retrieval', async () => {

        const response = await request(

            '/api/admin/enquiries',

            'GET',

            null,

            cookie

        );

        assert.equal(response.status, 200);

        const list = await response.json();

        assert.ok(Array.isArray(list));

        const enquiry = list.find(

            row => row.id === enquiryId

        );

        assert.ok(enquiry);

        assert.equal(enquiry.name, trip.name);

        assert.equal(enquiry.phone, trip.phone);

        assert.equal(enquiry.service, trip.service);

        assert.equal(enquiry.status, 'New');

        console.log(
            '[PASS] Enquiry retrieved from database'
        );

    });

    // ======================================
    // TEST 12 - UPDATE BOOKING STATUS
    // ======================================

    await t.test('Booking status update', async () => {

        const response = await request(

            '/api/admin/enquiries/' + enquiryId,

            'PATCH',

            {
                status: 'Confirmed',
                admin_note: 'Called customer'
            },

            cookie

        );

        assert.equal(response.status, 200);

        console.log(
            '[PASS] Booking status updated'
        );

    });

    // ======================================
    // TEST 13 - VERIFY SAVED CHANGES
    // ======================================

    await t.test('Saved changes verification', async () => {

        const response = await request(

            '/api/admin/enquiries',

            'GET',

            null,

            cookie

        );

        assert.equal(response.status, 200);

        const list = await response.json();

        const enquiry = list.find(

            row => row.id === enquiryId

        );

        assert.ok(enquiry);

        assert.equal(
            enquiry.status,
            'Confirmed'
        );

        assert.equal(
            enquiry.admin_note,
            'Called customer'
        );

        console.log(
            '[PASS] Status and internal notes saved'
        );

    });

    // ======================================
    // TEST 14 - INVALID STATUS REJECTION
    // ======================================

    await t.test('Invalid booking status rejection', async () => {

        const response = await request(

            '/api/admin/enquiries/' + enquiryId,

            'PATCH',

            {
                status: 'Invalid status',
                admin_note: ''
            },

            cookie

        );

        assert.equal(response.status, 400);

        console.log(
            '[PASS] Invalid booking status rejected'
        );

    });

    // ======================================
    // TEST 15 - ADMIN LOGOUT
    // ======================================

    await t.test('Admin logout', async () => {

        const response = await request(

            '/api/admin/logout',

            'POST',

            {},

            cookie

        );

        assert.equal(response.status, 200);

        console.log(
            '[PASS] Admin logout successful'
        );

    });

    // ======================================
    // TEST 16 - SESSION INVALIDATION
    // ======================================

    await t.test('Session invalidation after logout', async () => {

        const response = await request(

            '/api/admin/enquiries',

            'GET',

            null,

            cookie

        );

        assert.equal(response.status, 401);

        console.log(
            '[PASS] Session invalidated after logout'
        );

    });

});

// END OF ROSHAN CABS INTEGRATION TESTS
