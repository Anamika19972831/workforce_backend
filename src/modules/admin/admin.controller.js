
const adminService = require("./admin.service")
exports.getDashboard = async (req, res, next) => {
    try {
        const data = await adminService.getDashboard()

        return res.status(200).json({
            status: true,
            message: "Dashboard data fetched successfully",
            data: data
        })
    } catch (error) {
        next(error)
    }
}


exports.getProfile = async (req, res, next) => {
    try {
        const data = await adminService.getProfile(req.user.userId)

        return res.status(200).json({
            status: true,
            message: "Profile data fetched successfully",
            data: data
        })
    } catch (error) {
        next(error)
    }
}