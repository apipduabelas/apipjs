const express = require('express');
const fs = require('fs');
const path = require('path');
const customRoutes = require('../../application/config/routes');

const router = express.Router();

// Magic Routing khas CI3 + Custom Routes
router.all('*', (req, res, next) => {
    // Bersihkan path dari slash di awal/akhir
    let urlPath = req.path.replace(/^\/+|\/+$/g, '');
    
    // Cek di custom routes
    let routedPath = urlPath;
    if (customRoutes[urlPath]) {
        routedPath = customRoutes[urlPath];
    } else if (urlPath === '') {
        routedPath = customRoutes['default_controller'] || 'Welcome';
    }

    let segments = routedPath ? routedPath.split('/') : [];

    // Tentukan Controller, Method, dan Params
    let controllerName = segments[0] || 'Welcome'; // Default controller: Welcome
    let methodName = segments[1] || 'index';       // Default method: index
    let params = segments.slice(2);

    // Konvensi CI: nama file controller diawali huruf kapital
    controllerName = controllerName.charAt(0).toUpperCase() + controllerName.slice(1);

    const controllerPath = path.join(__dirname, '../../application/controllers', `${controllerName}.js`);

    if (fs.existsSync(controllerPath)) {
        const ControllerClass = require(controllerPath);
        
        // Cek apakah ini benar-benar class (constructor)
        try {
            const controllerInstance = new ControllerClass(req, res, next);

            if (typeof controllerInstance[methodName] === 'function') {
                // Panggil method dan berikan parameter
                controllerInstance[methodName](...params);
            } else {
                res.status(404).send(`404 Page Not Found: Method '${methodName}' tidak ditemukan di Controller '${controllerName}'.`);
            }
        } catch (err) {
            console.error(`Error saat menjalankan Controller ${controllerName}:`, err);
            res.status(500).send(`500 Internal Server Error: Kesalahan internal pada Controller '${controllerName}'.`);
        }
    } else {
        // Jika file controller tidak ditemukan, teruskan ke middleware berikutnya (mungkin file statis atau 404 handler)
        next();
    }
});

module.exports = router;
