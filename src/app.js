const express = require("express")
const cors = require("cors")
const helmet = require("helmet")
const rateLimit = require("express-rate-limit")
const authRoutes = require("../src/modules/auth/auth_routes")
const errorHandler = require('../src/middlewares/errorHandler')
const auth = require("../src/middlewares/auth")
const employeeRoutes = require("../src/modules/employee/employee_routes")
const workOrderRoutes = require("../src/modules/workOrders/workOrder.route")
const adminRoutes = require("../src/modules/admin/admin.route")
const reportRoutes = require("./modules/reports/report.route")

const app = express()

// Add secury  in  http header
app.use(helmet())

//  cors configuration  
app.use(
    cors({
        origin: true,
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization'],
    })
);


// Json body parsing  
app.use(express.json({ limit: "1mb" }))

// Adding rate limit for preventing too many request hits 
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: "draft-7",
    legacyHeaders: false,

})

app.use('/api', apiLimiter)

app.use('/api/auth', authRoutes)

app.use('/api/employees', employeeRoutes)
app.use('/api/workOrder', workOrderRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/reports', reportRoutes)


app.get("/api/test-protected", auth, (req, res) => {
    res.status(200).json({
        success: true,
        message: "You have access to this protected route",
        user: req.user,
    });
});

app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: "Workforce Management API is running",
    });
})


app.use(errorHandler)

module.exports = app