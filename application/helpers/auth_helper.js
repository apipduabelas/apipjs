module.exports = {
    // Fungsi mengecek apakah user sudah login
    is_logged_in: function(req) {
        if (req && req.session && req.session.logged_in) {
            return true;
        }
        return false;
    },

    // Fungsi mendapatkan data user yang sedang login
    get_user_data: function(req) {
        if (this.is_logged_in(req)) {
            return req.session.user_data;
        }
        return null;
    }
};
