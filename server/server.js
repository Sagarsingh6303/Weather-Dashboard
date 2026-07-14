const express = require("express");
const cors = require("cors");
require("dotenv").config();

const weatherRoutes = require("./routes/weatherRoutes");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Routes
app.use("/api/weather", weatherRoutes);

app.get("/", (req, res) => {
    res.send("Weather Dashboard Backend Running...");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});