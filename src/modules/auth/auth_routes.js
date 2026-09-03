const express = require("express")
const authController = require('../auth/auth_controller')
const { registerValidator, loginValidator } = require('../auth/auth_validation')

const router = express.Router()

// router.post('/register', registerValidator, authController.register)
router.post('/login', loginValidator, authController.login)

module.exports = router;