// ❌ REMOVE THIS (not needed and wrong usage later)
// const { Error } = require('mongoose');

const saveRecipes = require('../model/saveRecipeModel');


// ================= ADD TO SAVE =================
exports.addToSaveRecipeController = async (req, res) => {
    console.log("Inside AddToSaveRecipe Controller");

    const { id } = req.params;        // recipe id from URL
    const userMail = req.payload;     // from JWT middleware
    const { name, image } = req.body; // recipe details

    try {
        // 👉 Check if recipe already saved
        const existingRecipe = await saveRecipes.findOne({
            recipeId: id,
            userMail
        });

        if (existingRecipe) {
            return res.status(409).json("Recipe already in your collection");
        }

        // 👉 Save new recipe
        const newRecipe = await saveRecipes.create({
            recipeId: id,
            name,
            image,
            userMail
        });

        res.status(200).json(newRecipe);

    } catch (err) {
        console.log(err);
        res.status(500).json("Server error while saving recipe");
    }
};



// ================= GET SAVED RECIPES =================
exports.getUserSaveRecipesController = async (req, res) => {
    console.log("Inside getUserSaveRecipesController");

    const userMail = req.payload;

    try {
        // 👉 Get all saved recipes of user
        const allRecipes = await saveRecipes.find({ userMail });

        res.status(200).json(allRecipes);

    } catch (err) {
        console.log(err);
        res.status(500).json("Error fetching saved recipes");
    }
};



// ================= REMOVE SAVED RECIPE =================
exports.removesaveRecipeController = async (req, res) => {
    console.log("Inside remove saveRecipe controller");

    const { id } = req.params;

    try {
        // 👉 Delete by ID (correct way)
        const deletedRecipe = await saveRecipes.findByIdAndDelete(id);

        res.status(200).json(deletedRecipe);

    } catch (err) {
        console.log(err);

        // ❌ YOU USED: res.status(500).json(Error)
        // ✅ FIX: send actual error
        res.status(500).json(err);
    }
};