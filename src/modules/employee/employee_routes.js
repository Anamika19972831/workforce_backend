const express = require("express")
const router = express.Router()
const authMiddleware = require("../../middlewares/auth")
const adminOnly = require("../../middlewares/role")

const employeeController = require("../employee/employee_controller")

router.post("/create", authMiddleware, adminOnly, employeeController.createEmployee)
router.get("/", authMiddleware, adminOnly, employeeController.getAll)
router.put("/:id", authMiddleware, adminOnly, employeeController.updateEmployee)
router.patch("/:id", authMiddleware, adminOnly, employeeController.updateStatus)




module.exports = router