const recipes = require('../models/recipeModel')

exports.getRecipeController = async (req, res) => {
    console.log("inside getRecipeController");

    try {
        const recipeList = await recipes.find()
        res.status(200).json(recipeList)

    }
    catch (err) {
        res.status(500).json(err)


    }

}
exports.getRecipeDetailsController = async (req, res) => {
    console.log("inside getRecipeDetailsController");
    const { id } = req.params

    try {
        const recipeDetails = await recipes.findById({ _id: id })
        res.status(200).json(recipeDetails)

    }
    catch (err) {
        res.status(500).json(err)


    }

}
exports.geRelatedtRecipeController = async (req, res) => {
    console.log("inside geRelatedtRecipeController");
    const { id } = req.params
    const { cuisine } = req.query

    try {
        const Relatedrecipes = await recipes.find({ cuisine, _id: { $ne: id } })
        res.status(200).json(Relatedrecipes)

    }
    catch (err) {
        res.status(500).json(err)


    }

}
exports.addRecipeController = async (req, res) => {
    console.log("inside addRecipeController");

    const {name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType}=req.body

    try {
        const existingRecipe=await recipes.findOne({name})
        if(existingRecipe){
            res.status(409).json("Recipe Already in your collection")

        }
        else{
            const newRecipe=await recipes.create({name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType})
            res.status(201).json(newRecipe)

        }
    }
    catch (err) {
        res.status(500).json(err)


    }

}
exports.editRecipeController = async (req, res) => {
    console.log("inside editRecipeController");

    const {id}=req.params

    const {name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType}=req.body

    try {
        const updatedRecipe=await recipes.findByIdAndUpdate({_id:id},{name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType},{new:true})
        res.status(200).json(updatedRecipe)
       
        
    }
    catch (err) {
        res.status(500).json(err)


    }

}
exports.dltRecipeDetailsController = async (req, res) => {
    console.log("inside dltRecipeDetailsController");
    const { id } = req.params

    try {
        const dltRecipe = await recipes.findByIdAndDelete({ _id: id })
        res.status(200).json(dltRecipe)

    }
    catch (err) {
        res.status(500).json(err)


    }

}