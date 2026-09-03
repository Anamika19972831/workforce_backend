const mongoose = require("mongoose")

const dbConnect = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL)
        console.log("Database Connnected")
    } catch (error) {
        console.log("MongoDb connetion failed", error.message)
        process.exit(1)
    }
}


module.exports = dbConnect