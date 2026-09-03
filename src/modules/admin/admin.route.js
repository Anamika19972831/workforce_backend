const express = require("express")
const router = express.Router()

const authMiddleware = require("../../middlewares/auth")
const adminOnly = require("../../middlewares/role")
const adminController = require("./admin.controller")

router.get("/dashboard", authMiddleware, adminOnly, adminController.getDashboard)

module.exports = router