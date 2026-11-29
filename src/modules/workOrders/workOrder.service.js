const User = require("../user/user_model")
const WorkOrder = require("./workOrder.model")

// Create work order 
const createWorkOrder = async (data, userId) => {
    const { title, description, assignedTo, priority, dueDate, location } = data
    if (assignedTo) {
        const employee = await User.find({
            _id: assignedTo, role: "employee", isActive: true
        })

        if (!employee) {
            throw new Error("Active employee not found")
        }
    }
    const workOrder = await WorkOrder.create({
        title,
        description,
        assignedTo,
        createdBy: userId,
        priority: priority || 'medium',
        dueDate: dueDate || null,
        location: location || null,
        status: assignedTo ? "assigned" : "pending"
    })
    return workOrder
}

// Update work order 
const updateWorkOrder = async (workOrderId, data, userId) => {
    if (data.assignedTo) {
        data.status = "assigned";
    }
    const workOrder = await WorkOrder.findByIdAndUpdate(
        workOrderId,
        data,
        {
            new: true,
            runValidators: true
        }
    );

    if (!workOrder) {
        throw new Error("No work order found");
    }

    return workOrder;
};

// Fetch all  work  order 
// const getAllWorkOrder = async (role, userId) => {
//     let workOrders
//     if (role === 'admin') {
//         workOrders = await WorkOrder.find()
//             .populate('createdBy', 'name email')
//             .populate('assignedTo', 'name email')
//             .sort({ createdAt: -1 })
//     }
//     else {
//         workOrders = await WorkOrder.find({
//             assignedTo: userId
//         })
//             .populate('createdBy', 'name email')
//             .populate('assignedTo', 'name email')
//             .sort({ createdAt: -1 })
//     }


//     if (workOrders) {
//         return workOrders
//     }
// }

const getAllWorkOrder = async (
    role,
    userId,
    page = 1,
    limit = 10,
    search = ""
) => {
    const skip = (page - 1) * limit;
    let filter = {};
    if (role !== "admin") {
        filter.assignedTo = userId;
    }
    if (search && search.trim()) {
        filter.title = {
            $regex: search.trim(),
            $options: "i"
        };
    }

    const totalWorkOrders =
        await WorkOrder.countDocuments(filter);

    const workOrders = await WorkOrder.find(filter)
        .populate("createdBy", "name email")
        .populate("assignedTo", "name email")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);

    return {
        workOrders,
        page,
        totalPages: Math.ceil(totalWorkOrders / limit),
        totalWorkOrders,
    };
};

// Get work order by id
const getWorkOrderById = async ({ workOrderId, userId, role }) => {
    let workOrder

    if (role === "admin") {
        workOrder = await WorkOrder.findById(workOrderId)
            .populate('createdBy', 'name, email')
            .populate('assignedTo', 'name, email')
    }
    else {
        workOrder = await WorkOrder.findOne({
            _id: workOrderId,
            assignedTo: userId
        })
            .populate('createdBy', 'name email')
            .populate('assignedTo', 'name email')
    }

    if (!workOrder) {
        throw new Error("No work order found")
    }
    return workOrder
}


// Accept work order 
const acceptWorkOrder = async (workOrderId, userId) => {

    const workOrder = await WorkOrder.findOne({
        _id: workOrderId,
        assignedTo: userId
    });

    if (!workOrder) {
        throw new Error("Work order not found or not assigned to you");
    }

    // Accept is allowed only when status is "assigned"
    if (workOrder.status !== "assigned") {
        throw new Error("Work order cannot be accepted");
    }

    workOrder.status = "accepted";
    workOrder.acceptedAt = new Date();

    await workOrder.save();

    return workOrder;
};


// Reject work order 
const rejectWorkOrder = async (workOrderId, userId) => {
    const workOrder = await WorkOrder.findOne({
        _id: workOrderId,
        assignedTo: userId
    });

    if (!workOrder) {
        throw new Error("Work order not found or not assigned to you");
    }

    // Reject is allowed only when status is "assigned"
    // If already accepted, it cannot be rejected
    if (workOrder.status !== "assigned") {
        throw new Error("Work order cannot be rejected");
    }

    workOrder.status = "rejected";

    await workOrder.save();

    return workOrder;
};

// Start work order 
const startWorkOrder = async (workOrderId, userId) => {
    const workOrder = await WorkOrder.findOne({
        _id: workOrderId,
        assignedTo: userId
    });

    if (!workOrder) {
        throw new Error("Work order not found or not assigned to you");
    }

    // Start is allowed only after accepting the work order
    if (workOrder.status !== "accepted") {
        throw new Error("Work order must be accepted before starting");
    }

    workOrder.status = "in_progress";

    workOrder.startedAt = new Date();

    await workOrder.save();
    return workOrder;
};


// Complete work  order 
const completeWorkOrder = async (workOrderId, userId) => {
    const workOrder = await WorkOrder.findOne({
        _id: workOrderId,
        assignedTo: userId
    });

    if (!workOrder) {
        throw new Error("Work order not found or not assigned to you");
    }

    if (workOrder.status !== "in_progress") {
        throw new Error("Please start the work order first");
    }

    workOrder.status = "completed";

    workOrder.completedAt = new Date();

    await workOrder.save();

    return workOrder;
};


module.exports = {
    createWorkOrder,
    getAllWorkOrder,
    getWorkOrderById,
    updateWorkOrder,
    acceptWorkOrder,
    rejectWorkOrder,
    startWorkOrder,
    completeWorkOrder
}