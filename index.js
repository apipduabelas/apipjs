const express = require('express');
const session = require('express-session');
const path = require('path');
const ciRouter = require('./system/core/Router');

const app = express();
const port = process.env.PORT || 3000;

// Konfigurasi Session (Mirip dengan library Session CI3)
app.use(session({
    secret: 'kunci_rahasia_super_aman_123',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false } // Set true jika pakai HTTPS
}));

// Setup View Engine (EJS untuk mirip dengan PHP view CI)
app.set('views', path.join(__dirname, 'application/views'));
app.set('view engine', 'ejs');

// Setup Folder Publik untuk aset statis (CSS, JS, Images)
app.use(express.static(path.join(__dirname, 'public')));

// Middleware untuk memparsing form body (POST request)
app.use(express.urlencoded({ extended: true }));

// Gunakan Magic Router khas CI3
app.use('/', ciRouter);

// Handler 404 jika rute tidak ditemukan oleh router
app.use((req, res, next) => {
    res.status(404).send('404 Page Not Found (from Main App)');
});

// Jalankan Server
app.listen(port, () => {
    console.log(`🔥 Framework JS ala CI3 berjalan di http://localhost:${port}`);
});
