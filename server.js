
// ==========================================
// ROSHAN CABS - BACKEND SERVER
// ==========================================

// IMPORT REQUIRED MODULES

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const { DatabaseSync } = require('node:sqlite');

// ==========================================
// AVAILABLE CAB SERVICES
// ==========================================

const services = [
    'Airport transfer',
    'Hourly rental',
    'Outstation trip',
    'Hyderabad sightseeing',
    'Group travel'
];

// ==========================================
// AVAILABLE BOOKING STATUSES
// ==========================================

const statuses = [
    'New',
    'Contacted',
    'Confirmed',
    'Completed',
    'Cancelled'
];

// ==========================================
// CREATE APPLICATION
// ==========================================

function createApp(options = {}) {

    // ======================================
    // ADMIN PASSWORD CONFIGURATION
    // ======================================

    const password =
        options.password ||
        process.env.ADMIN_PASSWORD;

    if (!password || password.length < 12) {

        throw new Error(
            'Set ADMIN_PASSWORD to at least 12 characters'
        );

    }

    // ======================================
    // DATABASE CONNECTION
    // ======================================

    const db = new DatabaseSync(

        options.db ||
        process.env.DB_PATH ||
        'enquiries.sqlite'

    );

    // CREATE ENQUIRIES TABLE

    db.exec(`
        CREATE TABLE IF NOT EXISTS enquiries (

            id TEXT PRIMARY KEY,
            created TEXT,
            name TEXT,
            phone TEXT,
            email TEXT,
            service TEXT,
            pickup TEXT,
            destination TEXT,
            date TEXT,
            time TEXT,
            passengers INTEGER,
            vehicle TEXT,
            notes TEXT,
            status TEXT,
            admin_note TEXT

        )
    `);

    // ======================================
    // SESSION AND RATE LIMIT STORAGE
    // ======================================

    const sessions = new Map();

    const limits = new Map();

    const secure =
        process.env.COOKIE_SECURE === 'true';

    // ======================================
    // BUSINESS CONFIGURATION
    // ======================================

    const config = {

        brand:
            process.env.BRAND_NAME ||
            'Roshan Cabs',

        phone:
            process.env.BUSINESS_PHONE ||
            '',

        whatsapp:
            process.env.BUSINESS_WHATSAPP ||
            ''

    };

    // ======================================
    // SEND JSON RESPONSE
    // ======================================

    function send(res, status, data) {

        res.writeHead(status, {

            'Content-Type':
                'application/json; charset=utf-8',

            'Cache-Control':
                'no-store'

        });

        res.end(
            JSON.stringify(data)
        );

    }

    // ======================================
    // READ REQUEST BODY
    // ======================================

    async function body(req) {

        let content = '';

        for await (const chunk of req) {

            content += chunk;

            if (Buffer.byteLength(content) > 16000) {

                throw new Error(
                    'Request too large'
                );

            }

        }

        const data = JSON.parse(content || '{}');

        if (
            !data ||
            typeof data !== 'object' ||
            Array.isArray(data)
        ) {

            throw new Error('Invalid request body');

        }

        return data;

    }

    // ======================================
    // ADMIN AUTHENTICATION
    // ======================================

    function auth(req) {

        const token = (
            req.headers.cookie || ''
        ).match(
            /(?:^|;\s*)session=([a-f0-9]+)/
        )?.[1];

        if (!token) return null;

        const expiry = sessions.get(token);

        if (!expiry || expiry <= Date.now()) {

            sessions.delete(token);

            return null;

        }

        return token;

    }

    // ======================================
    // REQUEST RATE LIMITING
    // ======================================

    function rate(req, key, max) {

        const now = Date.now();

        // REMOVE EXPIRED RATE LIMIT RECORDS

        for (const [id, record] of limits) {

            if (record.until <= now) {

                limits.delete(id);

            }

        }

        const identifier =
            key + ':' + req.socket.remoteAddress;

        let record = limits.get(identifier);

        if (!record || record.until <= now) {

            record = {

                n: 0,

                until:
                    now + 600000

            };

        }

        record.n++;

        limits.set(
            identifier,
            record
        );

        return record.n <= max;

    }

    // ======================================
    // GET CURRENT INDIAN DATE
    // ======================================

    function getIndianDate() {

        const parts = new Intl.DateTimeFormat(
            'en-GB',
            {
                timeZone: 'Asia/Kolkata',
                year: 'numeric',
                month: '2-digit',
                day: '2-digit'
            }
        ).formatToParts(new Date());

        const date = Object.fromEntries(

            parts.map(part => [
                part.type,
                part.value
            ])

        );

        return `${date.year}-${date.month}-${date.day}`;

    }

    // ======================================
    // CREATE HTTP SERVER
    // ======================================

    const server = http.createServer(

        async (req, res) => {

            // ==============================
            // SECURITY HEADERS
            // ==============================

            res.setHeader(
                'X-Content-Type-Options',
                'nosniff'
            );

            res.setHeader(
                'X-Frame-Options',
                'DENY'
            );

            res.setHeader(
                'Referrer-Policy',
                'same-origin'
            );

            res.setHeader(

                'Content-Security-Policy',

                "default-src 'self'; " +
                "style-src 'self'; " +
                "script-src 'self'; " +
                "img-src 'self' data:; " +
                "object-src 'none'; " +
                "frame-src https://www.google.com https://maps.google.com; frame-ancestors 'none'; " +
                "base-uri 'none'; " +
                "form-action 'self'"

            );

            try {

                const url = new URL(
                    req.url,
                    'http://localhost'
                );

                const p = url.pathname;

                const m = req.method;

                // ==========================
                // VALIDATE API REQUESTS
                // ==========================

                if (
                    p.startsWith('/api/') &&
                    m !== 'GET'
                ) {

                    if (

                        req.headers.origin &&

                        new URL(
                            req.headers.origin
                        ).host !== req.headers.host

                    ) {

                        return send(res, 403, {

                            error: 'Invalid origin'

                        });

                    }

                    const contentType = String(

                        req.headers['content-type'] || ''

                    );

                    if (
                        !contentType.startsWith(
                            'application/json'
                        )
                    ) {

                        return send(res, 415, {

                            error: 'JSON required'

                        });

                    }

                }

                // ==========================
                // BUSINESS CONFIGURATION API
                // ==========================

                if (

                    p === '/api/config' &&
                    m === 'GET'

                ) {

                    return send(
                        res,
                        200,
                        config
                    );

                }

                // ==========================
                // CREATE CUSTOMER ENQUIRY
                // ==========================

                if (

                    p === '/api/enquiries' &&
                    m === 'POST'

                ) {

                    if (
                        !rate(req, 'enquiry', 30)
                    ) {

                        return send(res, 429, {

                            error: 'Try again later'

                        });

                    }

                    const b = await body(req);

                    // REQUIRED FORM FIELDS

                    const fields = [

                        'name',
                        'phone',
                        'email',
                        'service',
                        'pickup',
                        'destination',
                        'date',
                        'time',
                        'vehicle',
                        'notes'

                    ];

                    // CLEAN INPUT VALUES

                    for (const key of fields) {

                        b[key] = String(
                            b[key] ?? ''
                        ).trim();

                    }

                    // ======================
                    // VALIDATE FORM DETAILS
                    // ======================

                    const invalid =

                        !b.name ||

                        b.name.length > 100 ||

                        !/^[+\d][\d ()-]{7,19}$/
                            .test(b.phone) ||

                        !services.includes(b.service) ||

                        !b.pickup ||

                        b.pickup.length > 200 ||

                        !b.destination ||

                        b.destination.length > 200 ||

                        !/^\d{4}-\d{2}-\d{2}$/
                            .test(b.date) ||

                        !/^([01]\d|2[0-3]):[0-5]\d$/
                            .test(b.time) ||

                        !Number.isInteger(+b.passengers) ||

                        +b.passengers < 1 ||

                        +b.passengers > 28 ||

                        fields.some(
                            key => b[key].length > 1000
                        ) ||

                        (
                            b.email &&
                            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/
                                .test(b.email)
                        );

                    if (invalid) {

                        return send(res, 400, {

                            error:
                                'Please check required trip details.'

                        });

                    }

                    // ======================
                    // VALIDATE BOOKING DATE
                    // ======================

                    const today = getIndianDate();

                    if (

                        b.date < today ||

                        !Number.isFinite(
                            Date.parse(b.date)
                        ) ||

                        new Date(b.date)
                            .toISOString()
                            .slice(0, 10) !== b.date

                    ) {

                        return send(res, 400, {

                            error:
                                'Choose a valid trip date.'

                        });

                    }

                    // ======================
                    // GENERATE UNIQUE ID
                    // ======================

                    const id = crypto.randomUUID();

                    // ======================
                    // SAVE ENQUIRY DATABASE
                    // ======================

                    db.prepare(`

                        INSERT INTO enquiries (

                            id,
                            created,
                            name,
                            phone,
                            email,
                            service,
                            pickup,
                            destination,
                            date,
                            time,
                            passengers,
                            vehicle,
                            notes,
                            status,
                            admin_note

                        )

                        VALUES (
                            ?, ?, ?, ?, ?,
                            ?, ?, ?, ?, ?,
                            ?, ?, ?, ?, ?
                        )

                    `).run(

                        id,

                        new Date().toISOString(),

                        b.name,
                        b.phone,
                        b.email,
                        b.service,
                        b.pickup,
                        b.destination,
                        b.date,
                        b.time,

                        +b.passengers,

                        b.vehicle,
                        b.notes,

                        'New',

                        ''

                    );

                    // SEND SUCCESS RESPONSE

                    return send(res, 201, {

                        id

                    });

                }

                // ==========================
                // ADMIN LOGIN API
                // ==========================

                if (

                    p === '/api/login' &&
                    m === 'POST'

                ) {

                    if (
                        !rate(req, 'login', 10)
                    ) {

                        return send(res, 429, {

                            error: 'Too many attempts'

                        });

                    }

                    const b = await body(req);

                    // TIMING-SAFE PASSWORD COMPARISON

                    const hash = value =>

                        crypto.createHash('sha256')
                            .update(String(value))
                            .digest();

                    const validPassword =

                        crypto.timingSafeEqual(

                            hash(b.password),

                            hash(password)

                        );

                    if (!validPassword) {

                        return send(res, 401, {

                            error: 'Invalid password'

                        });

                    }

                    // REMOVE EXPIRED SESSIONS

                    for (const [token, expiry] of sessions) {

                        if (expiry <= Date.now()) {

                            sessions.delete(token);

                        }

                    }

                    // CREATE SESSION TOKEN

                    const token = crypto

                        .randomBytes(32)

                        .toString('hex');

                    // SESSION VALID FOR 8 HOURS

                    sessions.set(

                        token,

                        Date.now() + 8 * 3600000

                    );

                    // CREATE AUTHENTICATION COOKIE

                    res.setHeader(

                        'Set-Cookie',

                        `session=${token}; ` +

                        'HttpOnly; ' +

                        'SameSite=Strict; ' +

                        'Path=/; ' +

                        'Max-Age=28800' +

                        (secure ? '; Secure' : '')

                    );

                    return send(res, 200, {

                        ok: true

                    });

                }

                // ==========================
                // PROTECTED ADMIN API ROUTES
                // ==========================

                if (p.startsWith('/api/admin')) {

                    const token = auth(req);

                    // VERIFY ADMIN SESSION

                    if (!token) {

                        return send(res, 401, {

                            error: 'Sign in required'

                        });

                    }

                    // ======================
                    // ADMIN LOGOUT
                    // ======================

                    if (

                        p === '/api/admin/logout' &&
                        m === 'POST'

                    ) {

                        sessions.delete(token);

                        res.setHeader(

                            'Set-Cookie',

                            'session=; ' +

                            'HttpOnly; ' +

                            'SameSite=Strict; ' +

                            'Path=/; ' +

                            'Max-Age=0' +

                            (secure ? '; Secure' : '')

                        );

                        return send(res, 200, {

                            ok: true

                        });

                    }

                    // ======================
                    // GET ALL ENQUIRIES
                    // ======================

                    if (

                        p === '/api/admin/enquiries' &&
                        m === 'GET'

                    ) {

                        const enquiries = db.prepare(`

                            SELECT *
                            FROM enquiries
                            ORDER BY created DESC

                        `).all();

                        return send(

                            res,

                            200,

                            enquiries

                        );

                    }

                    // ======================
                    // UPDATE ENQUIRY
                    // ======================

                    const match = p.match(

                        /^\/api\/admin\/enquiries\/([a-f0-9-]+)$/

                    );

                    if (

                        match &&
                        m === 'PATCH'

                    ) {

                        const b = await body(req);

                        const note = String(
                            b.admin_note ?? ''
                        );

                        // VALIDATE UPDATE

                        if (

                            !statuses.includes(b.status) ||

                            note.length > 2000

                        ) {

                            return send(res, 400, {

                                error: 'Invalid update'

                            });

                        }

                        // UPDATE DATABASE

                        const result = db.prepare(`

                            UPDATE enquiries

                            SET
                                status = ?,
                                admin_note = ?

                            WHERE id = ?

                        `).run(

                            b.status,

                            note,

                            match[1]

                        );

                        if (!result.changes) {

                            return send(res, 404, {

                                ok: false,

                                error: 'Enquiry not found'

                            });

                        }

                        return send(res, 200, {

                            ok: true

                        });

                    }

                }

                // ==========================
                // STATIC WEBSITE FILES
                // ==========================

                const assetMatch = p.match(/^\/assets\/([a-zA-Z0-9_-]+\.(?:png|jpg|jpeg|webp|svg))$/);

if (m === 'GET' && assetMatch) {

    const assetPath = path.join(
        __dirname,
        'public',
        'assets',
        assetMatch[1]
    );

    if (!fs.existsSync(assetPath)) {
        return send(res, 404, { error: 'Asset not found' });
    }

    const assetTypes = {
        '.png': 'image/png',
        '.jpg': 'image/jpeg',
        '.jpeg': 'image/jpeg',
        '.webp': 'image/webp',
        '.svg': 'image/svg+xml'
    };

    const assetContent = fs.readFileSync(assetPath);

    res.writeHead(200, {
        'Content-Type': assetTypes[path.extname(assetPath)],
        'Cache-Control': 'public, max-age=3600'
    });

    return res.end(assetContent);
}

const files = {
                    // GENERATED INNER ROUTES START
                    "/services": "page-services.html",
                    "/services/airport-transfer": "service-airport-transfer.html",
                    "/services/hourly-rental": "service-hourly-rental.html",
                    "/services/outstation": "service-outstation.html",
                    "/services/sightseeing": "service-sightseeing.html",
                    "/services/group-travel": "service-group-travel.html",
                    "/fleet": "page-fleet.html",
                    "/destinations": "page-destinations.html",
                    "/destinations/srisailam": "destination-srisailam.html",
                    "/destinations/yadadri": "destination-yadadri.html",
                    "/destinations/warangal": "destination-warangal.html",
                    "/destinations/vijayawada": "destination-vijayawada.html",
                    "/destinations/hyderabad": "destination-hyderabad.html",
                    "/destinations/ramoji": "destination-ramoji.html",
                    "/about": "page-about.html",
                    "/contact": "page-contact.html",
                    "/faq": "page-faq.html",
                    "/booking": "page-booking.html",
                    // GENERATED INNER ROUTES END


                    '/':
                        'index.html',

                    '/admin':
                        'admin.html',

                    '/style.css':
                        'style.css',

                    '/app.js':
                        'app.js',

                    '/admin.js':
                        'admin.js',

                    '/car.svg':
                        'car.svg'

                };

                // ==========================
                // SERVE FRONTEND FILES
                // ==========================

                if (

                    m === 'GET' &&

                    Object.hasOwn(files, p)

                ) {

                    const file = files[p];

                    const filePath = path.join(

                        __dirname,

                        'public',

                        file

                    );

                    const extension =
                        path.extname(file);

                    const contentTypes = {

                        '.html':
                            'text/html; charset=utf-8',

                        '.css':
                            'text/css; charset=utf-8',

                        '.js':
                            'application/javascript; charset=utf-8',

                        '.svg':
                            'image/svg+xml'

                    };

                    const fileContent =
                        fs.readFileSync(filePath);

                    res.writeHead(200, {

                        'Content-Type':

                            contentTypes[extension] ||

                            'application/octet-stream',

                        'Cache-Control':
                            'no-cache'

                    });

                    return res.end(fileContent);

                }

                // ==========================
                // PAGE NOT FOUND
                // ==========================

                return send(res, 404, {

                    error: 'Not found'

                });

            } catch (error) {

                // ==========================
                // SERVER ERROR HANDLING
                // ==========================

                console.error(

                    'Request error:',

                    error.message

                );

                if (!res.headersSent) {

                    const invalidRequest =

                        error instanceof SyntaxError ||

                        error.message === 'Request too large' ||

                        error.message === 'Invalid request body';

                    return send(

                        res,

                        invalidRequest ? 400 : 500,

                        {

                            error: invalidRequest

                                ? 'Unable to process request. Check details and retry.'

                                : 'Server error. Please try again.'

                        }

                    );

                }

                res.end();

            }

        }

    );

    // ======================================
    // CLOSE DATABASE ON SERVER SHUTDOWN
    // ======================================

    server.on('close', () => {

        sessions.clear();

        limits.clear();

        db.close();

    });

    return server;

}

// ==========================================
// START ROSHAN CABS SERVER
// ==========================================

if (require.main === module) {

    const PORT = process.env.PORT || 3000;

    const server = createApp();

    server.listen(PORT, () => {

        console.log('');

        console.log('======================================');

        console.log('       ROSHAN CABS SERVER');

        console.log('======================================');

        console.log(
            `Website: http://localhost:${PORT}`
        );

        console.log(
            `Admin:   http://localhost:${PORT}/admin`
        );

        console.log('Database: SQLite');

        console.log('Server is running successfully.');

        console.log('======================================');

        console.log('');

    });

}

// ==========================================
// EXPORT APPLICATION FOR TESTING
// ==========================================

module.exports = {

    createApp

};

// END OF ROSHAN CABS BACKEND SERVER


