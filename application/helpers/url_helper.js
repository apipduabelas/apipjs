module.exports = {
    base_url: function(path = '') {
        // Idealnya baca dari config, kita hardcode dulu untuk contoh
        const baseUrl = 'http://localhost:3000/';
        return baseUrl + path.replace(/^\/+/, '');
    }
};
