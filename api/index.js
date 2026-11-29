
require("dotenv").config();

const app = require("../src/app");
const connectDatabase = require("../src/config/database");

const handler = async (req, res) => {
    try {
        // Handle browser CORS preflight without connecting MongoDB
        if (req.method === "OPTIONS") {
            return app(req, res);
        }

        // Connect database for actual API requests
        await connectDatabase();

        return app(req, res);

    } catch (error) {
        console.error("Application error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

module.exports = handler;
