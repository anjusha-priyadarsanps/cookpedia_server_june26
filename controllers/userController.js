const users = require('../models/userModel')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
exports.registerController = async (req, res) => {
    const { name, email, password } = req.body
    try {
        const existingUser = await users.findOne({ email })
        if (existingUser) {
            res.status(409).json("user already exist ...please login")
        }
        else {
            const encryptedPswd = await bcrypt.hash(password, 10)
            const newUser = await users.create({ name, email, password: encryptedPswd })
            res.status(201).json(newUser)


        }
    }
    catch (err) {
        res.status(500).json(err)

    }
}
exports.loginController = async (req, res) => {
    console.log("inside loginController");

    const { email, password } = req.body
    try {

        const existingUser = await users.findOne({ email })
        if (existingUser) {

            const ispwdmatch = await bcrypt.compare(password, existingUser.password)
            if (ispwdmatch) {

                const token = jwt.sign({ userId: existingUser._id }, process.env.JWTPASSWORD)

                res.status(200).json({ user: existingUser, token })

            }
            else {
                res.status(404).json("Authentication Failed ..Invalid Password")

            }

        }
        else {
            res.status(404).json("Authentication Failed  ..Invalid Email")
        }
    }
    catch (err) {

        res.status(500).json(err)

    }
}
exports.editUserController = async (req, res) => {
    console.log("inside editUserController");

    const { profilePic } = req.body
    const userId = req.payload
    try {

        const existingUser = await users.findById({ _id: userId })
        existingUser.profile = profilePic
        await existingUser.save()
        res.status(200).json(existingUser)

    }
    catch (err) {
        res.status(500).json(err)
    }







}
exports.getUserController = async (req, res) => {
    console.log("inside getUserController");


    try {

        const userList = await users.find({ role: 'User' })

        res.status(200).json(userList)

    }
    catch (err) {
        res.status(500).json(err)
    }







}