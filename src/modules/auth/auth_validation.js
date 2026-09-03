const registerValidator = (req, res, next) => {
    const { name, email, password } = req.body

    if (!name || !email || !password) {
        res.status(400).json({
            'success': false,
            'message': "Name, Email and Password is required"
        })
    }

    if (password.length < 8) {
        res.status(400).json({
            'success': false,
            'message': "Password must be at least 8 characters"
        })
    }

    next()
}


// Login validation 
const loginValidator = (req, res, next) => {
    const { email, password } = req.body

    if (!email || !password) {
        res.status(400).json({
            'success': false,
            'message': "Email and password is required"
        })
    }

    next()

}

module.exports = { registerValidator, loginValidator }