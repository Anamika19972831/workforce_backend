
const authService = require("../auth/auth_services")



exports.login = async (req, res, next) => {
    try {
        const result = await authService.login(
            req.body.email,
            req.body.password
        )

        res.status(200).json({
            "status": true,
            "message": "Logged in successfully",
            "data": result
        })
    } catch (error) {
        next(error)
    }
}