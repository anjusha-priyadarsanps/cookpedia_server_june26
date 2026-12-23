const saveRecipes = require('../models/saveRecipeModel')

exports.saveRecipeController = async (req, res) => {
    console.log("inside saveRecipeController");
    const { _id, name, image } = req.body
    const userId = req.payload

    try {

        const existingRecipe = await saveRecipes.findOne({ recipeId: _id, userId })
        if (existingRecipe) {
            res.status(409).json("recipe already in your collection")
        }
        else {
            const newRecipe = await saveRecipes.create({ recipeId: _id, recipeName: name, recipeImage: image, userId })
            res.status(201).json(newRecipe)

        }

    }
    catch (err) {
        res.status(500).json(err)
    }










}
exports.getsaveRecipeController = async (req, res) => {
    console.log("inside getsaveRecipeController");
    const userId = req.payload

    try {

        const saveRecipeLit = await saveRecipes.find({ userId })
        res.status(200).json(saveRecipeLit)

    }
    catch (err) {
        res.status(500).json(err)
    }
}
exports.deletesaveRecipeController = async (req, res) => {
    console.log("inside deletesaveRecipeController");
    const {id}=req.params

    try {

        const dltRecipeLit = await saveRecipes.findByIdAndDelete({ _id:id })
        res.status(200).json(dltRecipeLit)

    }
    catch (err) {
        res.status(500).json(err)
    }
}