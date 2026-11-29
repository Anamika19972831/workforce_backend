const User = require("../user/user_model")
const WorkOrder = require("../workOrders/workOrder.model")


const getDashboard = async () => {
    // Total employee
    const totalEmployee = await User.countDocuments({
        role: "employee"
    })

    // Active employee
    const activeEmployee = await User.countDocuments({
        role: "employee",
        isActive: true
    })

    // Inactive employee 
    const inactiveEmployee = await User.countDocuments({
        role: "employee",
        isActive: false
    })

    // Total work order
    const totalWorkOrders = await WorkOrder.countDocuments()

    // active worko order 
    const pendingWorkOrder = await WorkOrder.countDocuments({
        status: "pending"
    })
    // Assigned work orders
    const assignedWorkOrder = await WorkOrder.countDocuments({
        status: "assigned"
    });

    // In progress work orders
    const inProgressWorkOrder = await WorkOrder.countDocuments({
        status: "in_progress"
    });


    const completedWorkOrder = await WorkOrder.countDocuments({
        status: "completed"
    })
    console.log(await WorkOrder.find({}, "title status"));

    return {
        totalEmployee,
        activeEmployee,
        inactiveEmployee,
        totalWorkOrders,
        pendingWorkOrder,
        assignedWorkOrder,
        inProgressWorkOrder,
        completedWorkOrder
    }

}

const getProfile = async (userId) => {
    const user = await User.findById(userId).select("-password")

    if (!user) {
        throw new Error("Admin not found")
    }

    return user
}

module.exports = { getDashboard, getProfile }