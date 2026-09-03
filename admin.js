require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const User = require("./src/modules/user/user_model");

const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL);

        const existingAdmin = await User.findOne({
            role: "admin",
        });

        if (existingAdmin) {
            console.log("Admin already exists");
            process.exit(0);
        }

        const hashedPassword = await bcrypt.hash("Admin@12345", 12);

        await User.create({
            name: "Admin",
            email: "admin@workforce.com",
            password: hashedPassword,
            role: "admin",
            isActive: true,
        });

        console.log("Admin created successfully");

        process.exit(0);
    } catch (error) {
        console.error("Error creating admin:", error);
        process.exit(1);
    }
};

createAdmin();