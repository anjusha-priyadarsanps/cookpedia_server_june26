const downloads = require('../models/downloadModel')
const userdownloads = require('../models/userDownloadModel');

exports.downloadController = async (req, res) => {
    console.log("inside downloadController");
    const { _id, name, cuisine, image } = req.body
    const userId = req.payload
    try {
        const existinguserdwnlod = await userdownloads.findOne({ recipeId: _id, userId })
        const existingdwnlod = await downloads.findOne({ recipeId: _id })
        if (!existinguserdwnlod) {
            const newUserdwnld = await userdownloads.create({ recipeId: _id, name, image, userId })

        }
        if (existingdwnlod) {
            existingdwnlod.count++
            await existingdwnlod.save()
            res.status(200).json(existingdwnlod)
        }
        else {
            const newdwnld = await downloads.create({ recipeId: _id, name, cuisine, count: 1 })
            res.status(201).json(newdwnld)

        }
    }
    catch (err) {
        res.status(500).json(err)
    }
}
exports.getdownloadController = async (req, res) => {
    console.log("inside getdownloadController");
    const userId = req.payload
    try {
        const userdwnlodList = await userdownloads.find({ userId })
        res.status(200).json(userdwnlodList)

    }
    catch (err) {
        res.status(500).json(err)
    }
}
exports.getRecipedownloadController = async (req, res) => {
    console.log("inside getRecipedownloadController");
    try {
        const dwnlodList = await downloads.find()
        res.status(200).json(dwnlodList)

    }
    catch (err) {
        res.status(500).json(err)
    }
}