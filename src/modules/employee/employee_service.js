const User = require("../user/user_model")
const bcrypt = require('bcryptjs')

// Create employee
const createEmployee = async (data) => {
    const { name, email, password, phone, department, designation } = data;

    // First find user exist or not  
    const existingUser = await User.findOne({ email })

    if (existingUser) {
        throw new Error("user already exist with this email")
    }

    const hashedPassword = await bcrypt.hash(password, 12)

    const user = await User.create({
        "name": name,
        "email": email,
        "password": hashedPassword,
        "phone": phone,
        "department": department,
        "designation": designation,
        "role": "employee"

    });

    return {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        department: user.department,
        designation: user.designation,
        role: user.role,
        isActive: user.isActive
    }
}

// Get employee list 
const getAll = async (query, page = 1, limit = 10) => {

    const filter = {
        role: "employee"
    };

    if (query) {
        filter.$or = [
            { name: { $regex: query, $options: "i" } },
            { email: { $regex: query, $options: "i" } }
        ];
    }

    const skip = (page - 1) * limit;

    const employee = await User.find(filter)
        .select("-password")
        .skip(skip)
        .limit(limit);

    const total = await User.countDocuments(filter);

    return {
        employee,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit)
    };
};


// Update employee
const updateEmployee = async (id, data) => {
    const { name, phone, department, designation } = data;
    const isActive = data.isActive ?? data.isactve;

    const updateData = {
        name,
        phone,
        department,
        designation,
    };

    if (typeof isActive !== 'undefined') {
        updateData.isActive = isActive;
    }

    const employee = await User.findByIdAndUpdate(
        id,
        updateData,
        {
            new: true,
            runValidators: true,
        }
    )

    if (!employee) {
        throw new Error("Employee not found")
    }
    return employee

}

// Upadte status 
const updateStatus = async (id, data) => {
    const isActive = data?.isActive ?? data?.isactve;

    const employee = await User.findByIdAndUpdate(
        id,
        { isActive },
        { new: true }
    )

    if (!employee) {
        throw new Error("Employee not found")
    }

    return employee
}

module.exports = {
    createEmployee,
    getAll,
    updateEmployee,
    updateStatus
}
