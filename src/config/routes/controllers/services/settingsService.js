const config = require("../config/config");

const getSettings = () => {
    return{
        PORT: config.PORT || 5000,
        environment: config.NODE_ENV || config.ENVIRONMENT,
        version: config.VERSION,
        port: config.PORT,
        maxStudents: config.MAX_STUDENTS
    };
};

module.exports = {
    getSettings
};