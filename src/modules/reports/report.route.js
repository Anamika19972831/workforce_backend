const express = require("express")
const router = express.Router()

const reportController = require("./report.controller")
const authMiddleware = require("../../middlewares/auth")
const adminOnly = require("../../middlewares/role")

router.get("/", authMiddleware, adminOnly, reportController.getReports)

module.exports = router