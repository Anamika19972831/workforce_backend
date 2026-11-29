const mongoose = require("mongoose")

const dbConnect = async () => {
    const uri = process.env.MONGODB_URL

    if (!uri) {
        throw new Error("Missing required environment variable: MONGODB_URL")
    }

    await mongoose.connect(uri)
    console.log("Database Connected")
}


module.exports = dbConnect