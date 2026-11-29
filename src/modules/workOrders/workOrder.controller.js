const workOrderService = require("../workOrders/workOrder.service")


exports.createWorkOrder = async (req, res, next) => {

    try {
        const workOrder = await workOrderService.createWorkOrder(
            req.body,
            req.user.userId
        )

        if (workOrder) {
            return res.status(201).json({
                status: true,
                message: "Work order created successfully",
                data: workOrder,
            })
        }
    } catch (error) {
        next(error)
    }
}

// // Fetch all  work orders 
// Fetch all work orders

exports.fetchAll = async (req, res, next) => {
    try {
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;
        const search = req.query.search || "";

        const workOrders = await workOrderService.getAllWorkOrder(
            req.user.role,
            req.user.userId,
            page,
            limit,
            search
        );

        return res.status(200).json({
            status: true,
            message: "Work order fetched successfully",
            data: workOrders
        });

    } catch (error) {
        next(error);
    }
};
// exports.fetchAll = async (req, res, next) => {
//     try {
//         const workOrders = await workOrderService.getAllWorkOrder(
//             req.user.role,
//             req.user.userId
//         )
//         if (workOrders) {
//             return res.status(200).json({
//                 "status": true,
//                 "message": "Work order fetched successfully",
//                 data: workOrders
//             })
//         }
//     } catch (error) {
//         next(error)
//     }
// }

// Get work order by id  
exports.getById = async (req, res, next) => {
    console.log("Work Order ID:", req.params.id);
    console.log("User:", req.user);
    try {
        const workOrder = await workOrderService.getWorkOrderById({
            workOrderId: req.params.id,
            userId: req.user.userId,
            role: req.user.role
        })

        return res.status(200).json({
            status: true,
            message: "Work order fetched successdully",
            data: workOrder
        })
    } catch (error) {
        next(error)
    }
}


exports.updateWorkOrder = async (req, res, next) => {
    try {
        const workOrder = await workOrderService.updateWorkOrder(
            req.params.id,
            req.body
        );

        return res.status(200).json({
            status: true,
            message: "Work order updated successfully",
            data: workOrder
        });
    } catch (error) {
        next(error);
    }
};


exports.acceptWorkOrder = async (req, res, next) => {
    try {
        const workOrder = await workOrderService.acceptWorkOrder(
            req.params.id,
            req.user.userId
        );

        res.status(200).json({
            status: true,
            message: "Work order accepted successfully",
            data: workOrder
        });
    } catch (error) {
        next(error)
    }
};

exports.rejectWorkOrder = async (req, res, next) => {
    try {
        const workOrder = await workOrderService.rejectWorkOrder(
            req.params.id,
            req.user.userId
        );

        res.status(200).json({
            status: true,
            message: "Work order rejected successfully",
            data: workOrder
        });
    } catch (error) {
        next(error)
    }
};

// Start word order
exports.startWorkOrder = async (req, res, next) => {
    try {
        const workOrder = await workOrderService.startWorkOrder(
            req.params.id,
            req.user.userId
        );

        res.status(200).json({
            status: true,
            message: "Work order started successfully",
            data: workOrder
        });
    } catch (error) {
        next(error)
    }
};

exports.completeWorkOrder = async (req, res, next) => {
    try {
        const workOrder = await workOrderService.completeWorkOrder(
            req.params.id,
            req.user.userId
        );

        res.status(200).json({
            status: true,
            message: "Work order completed successfully",
            data: workOrder
        });
    } catch (error) {
        next(error)
    }
};