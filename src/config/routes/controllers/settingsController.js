const settingsService = require("../services/settingsService");

const getSettings = (req, res) => {
    const settings = settingsService.getSettings();
    res.status(200).json(settings);
};

module.exports = {
    getSettings
};