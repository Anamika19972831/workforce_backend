require("dotenv").config()

const app = require("../src/app")
const connectDB = require("../src/config/database")

const PORT = process.env.PORT || 5000


const startServer = async (req, res) => {
    await connectDB()

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

startServer().catch((error) => {
    console.error("Server startup failed:", error.message)
    process.exitCode = 1
})