const express = require("express")
const workOrderController = require("../workOrders/workOrder.controller")
const authMiddleware = require("../../middlewares/auth")
const adminOnly = require("../../middlewares/role")

const router = express.Router()


router.post("/create", authMiddleware, adminOnly, workOrderController.createWorkOrder)
router.get("/", authMiddleware, workOrderController.fetchAll)
router.get('/:id', authMiddleware, workOrderController.getById)
router.put('/:id', authMiddleware, adminOnly, workOrderController.updateWorkOrder)
router.patch('/:id/accept', authMiddleware, workOrderController.acceptWorkOrder)
router.patch('/:id/reject', authMiddleware, workOrderController.rejectWorkOrder)
router.patch('/:id/started', authMiddleware, workOrderController.startWorkOrder)
router.patch('/:id/completed', authMiddleware, workOrderController.completeWorkOrder)

module.exports = router;