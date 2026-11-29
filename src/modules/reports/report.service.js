const User = require("../user/user_model")
const WorkOrder = require("../workOrders/workOrder.model")


const getReports = async () => {

    const totalEmployee = await User.countDocuments({
        role: "employee"
    })

    const activeEmployee = await User.countDocuments({
        role: "employee",
        isActive: true
    })

    const inactiveEmployee = await User.countDocuments({
        role: "employee",
        isActive: false
    })


    const totalWorkOrders = await WorkOrder.countDocuments()

    const pending = await WorkOrder.countDocuments({
        status: "pending"
    })

    const assigned = await WorkOrder.countDocuments({
        status: "assigned"
    })

    const accepted = await WorkOrder.countDocuments({
        status: "accepted"
    })

    const inProgress = await WorkOrder.countDocuments({
        status: "in_progress"
    })

    const completed = await WorkOrder.countDocuments({
        status: "completed"
    })

    const rejected = await WorkOrder.countDocuments({
        status: "rejected"
    })

    const cancelled = await WorkOrder.countDocuments({
        status: "cancelled"
    })


    return {
        employees: {
            total: totalEmployee,
            active: activeEmployee,
            inactive: inactiveEmployee
        },

        workOrders: {
            total: totalWorkOrders,
            pending,
            assigned,
            accepted,
            inProgress,
            completed,
            rejected,
            cancelled
        }
    }
}


module.exports = {
    getReports
}