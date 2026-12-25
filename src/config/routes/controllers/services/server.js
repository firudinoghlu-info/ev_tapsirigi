require("dotenv").config();
const express = require("express");
const config = require("./config/config");

const app = express();

app.use(express.json());

const settingsRoutes = require("./routes/settingsRoutes");

app.use("/", settingsRoutes);

app.listen(config.PORT,  () => {
    console.log("Server isleyir");
    
});