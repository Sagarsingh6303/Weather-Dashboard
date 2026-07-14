const axios = require("axios");

const getWeather = async (req, res) => {
    try {
        const city = req.query.city;

        if (!city) {
            return res.status(400).json({
                message: "City name is required"
            });
        }

        const apiKey = process.env.OPENWEATHER_API_KEY;

        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

        const response = await axios.get(url);

        const weatherData = {
            city: response.data.name,
            temperature: response.data.main.temp,
            humidity: response.data.main.humidity,
            description: response.data.weather[0].description,
            icon: response.data.weather[0].icon,
            windSpeed: response.data.wind.speed,
            country: response.data.sys.country
        };

        res.json(weatherData);

    } catch (error) {

    console.error(error);

    if (error.response) {
        return res.status(error.response.status).json({
            message: error.response.data.message
        });
    }

    res.status(500).json({
        message: "Internal Server Error"
    });
    }
};

module.exports = {
    getWeather
};