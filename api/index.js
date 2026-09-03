require("dotenv").config();

const app = require("../src/app");
const connectDatabase = require("../src/config/database");

const handler = async (req, res) => {
    try {
        await connectDatabase();

        return app(req, res);
    } catch (error) {
        console.error("Application error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

module.exports = handler;