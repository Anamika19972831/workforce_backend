const emaployeeService = require("../employee/employee_service")

exports.createEmployee = async (req, res, next) => {
    try {
        const employee = await emaployeeService.createEmployee(req.body)
        return res.status(201).json({
            "status": true,
            "message": "Employee created successfully",
            "data": employee
        })
    } catch (error) {
        next(error)
    }
}

// get all employee
exports.getAll = async (req, res, next) => {
    try {
        const employees = await emaployeeService.getAll(
            req.query.query,
            req.query.page,
            req.query.limit)
        return res.status(200).json({
            "status": true,
            "message": "Employee fetched successfully",
            "data": employees
        })
    } catch (error) {
        next(error)
    }
}

// Update employee 
exports.updateEmployee = async (req, res, next) => {
    const employeeId = req.params.id
    const data = req.body
    try {
        const employee = await emaployeeService.updateEmployee(employeeId, data)
        return res.status(201).json({
            "status": true,
            "message": "Employee updated successfully",
            "data": employee
        })
    } catch (error) {
        next(error)
    }
}

// Update status
exports.updateStatus = async (req, res, next) => {
    const id = req.params.id

    try {
        const employee = await emaployeeService.updateStatus(id, req.body.isActive)

        return res.status(200).json({
            "status": true,
            "message": "Employee status updated successfully",
            "data": employee
        })
    } catch (error) {
        next(error)
    }
}