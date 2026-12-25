require("dotenv").config();

const config = {
    PORT: Number(process.env.PORT),
    APP_NAME: process.env.APP_NAME,
    NODE_ENV: process.env.NODE_ENV,
    APP_VERSION: process.env.APP_VERSION,
    MAX_STUDENTS:30
};