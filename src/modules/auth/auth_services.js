const bcrypt = require('bcryptjs')
const User = require("../user/user_model");
const jwt = require("jsonwebtoken")



// Login
const login = async (email, password) => {
    // Check if user exist with email or not  
    const user = await User.findOne({ email }).select("+password")

    if (!user) {
        throw new Error("Invalid email  or password")
    }

    // Check is user is active or not  
    if (user.isActive == false) {
        throw new Error("User is inactive, contact admin")
    }

    // compare password with hashed password
    const passwordMatch = await bcrypt.compare(password, user.password)

    if (!passwordMatch) {
        throw new Error("Invalid email or password")
    }

    const access_token = await jwt.sign(
        {
            userId: user.id.toString(),
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN || "7d",
        }
    )


    return {
        access_token,
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        isActive: user.isActive
    }
}

module.exports = {
    login
}

