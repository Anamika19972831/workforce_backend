const reportService = require("./report.service")


exports.getReports = async (req, res, next) => {
    try {

        const data = await reportService.getReports()

        return res.status(200).json({
            status: true,
            message: "Report data fetched successfully",
            data: data
        })

    } catch (error) {
        next(error)
    }
}