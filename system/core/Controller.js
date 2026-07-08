class Controller {
    constructor(req, res, next) {
        this.req = req;
        this.res = res;
        this.next = next;

        // CI Loader simulation
        this.load = {
            view: (viewName, data = {}) => {
                // Express akan otomatis mencari di direktori views yang diatur (application/views)
                this.res.render(viewName, data);
            },
            model: (modelName, alias = null) => {
                try {
                    const ModelClass = require(`../../application/models/${modelName}`);
                    const modelInstance = new ModelClass();
                    const propertyName = alias ? alias : modelName.toLowerCase();
                    this[propertyName] = modelInstance;
                } catch (err) {
                    console.error(`Gagal memuat model: ${modelName}`, err);
                    throw err;
                }
            },
            helper: (helperName) => {
                try {
                    const helper = require(`../../application/helpers/${helperName}_helper`);
                    // Inject ke global agar controller/model bisa pakai
                    for (const key in helper) {
                        global[key] = helper[key];
                        // Inject ke app.locals agar EJS views bisa panggil fungsi ini langsung
                        this.req.app.locals[key] = helper[key];
                    }
                } catch (err) {
                    console.error(`Gagal memuat helper: ${helperName}`, err);
                    throw err;
                }
            }
        };
    }
}

module.exports = Controller;
