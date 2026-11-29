const express = require("express")
const router = express.Router()

const authMiddleware = require("../../middlewares/auth")
const adminOnly = require("../../middlewares/role")
const adminController = require("./admin.controller")

router.get("/dashboard", authMiddleware, adminOnly, adminController.getDashboard)
router.get("/profile", authMiddleware, adminOnly, adminController.getProfile)

module.exports = router