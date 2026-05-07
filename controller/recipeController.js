const recipes=require('../model/recipeModel');

// get all recipes
exports.getAllRecipesController=async(req,res)=>
{
    console.log("Inside getAllRecipesController");
    try{
       const allRecipes=await recipes.find()
       res.status(200).json(allRecipes)
    }
    catch(err){
        console.log(err);
        res.status(500).json(err);
    }
}
// view Recipes-for each recipes
exports.viewRecipeController=async(req,res)=>
{
    console.log("Inside view recipecontroller");
    const {id}=req.params;
    // params used get the id from url
    try
    {
      const viewRecipe=await recipes.findById({_id:id})
      res.status(200).json(viewRecipe)
    }
    catch(error){
    console.log(error);
    res.status(500).json(error)
    }
}
// get the related recipes
exports.getRelatedRecipesController=async(req,res)=>
{
    console.log("Inside relatedRecipeController");
    // A query is a set of key–value pairs added to a URL to send data from client to server.
    // https://example.com/path?key=value
    // ? → starts the query
// key=value → query parameter
    
    const cuisine=req.query.cuisine
    try
    {
         const allRecipes=await recipes.find({cuisine})
         res.status(200).json(allRecipes)
    }
    catch(err){
    console.log(err);
    res.status(500).json(err)
    }

}
// add Recipes
exports.addNewRecipesController=async(req,res)=>
{
    console.log("Inside addNewRecipesController");
    const {name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType} = req.body
    try
    {
     const existingUser=await recipes.findOne({name})
     if(existingUser)
     {
      res.status(409).json("Recipe already in collection...add Another !!!")
     }
     else
     {
      const newRecipe=await recipes.create({
          name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType
      })
      res.status(200).json(newRecipe)
     }
    }
    catch(err)
    {
        console.log(err)
        res.status(500).json(err)
    }
}
// delete recipe
exports.removeRecipeController=async(req,res)=>
{
    console.log("Inside removeRecipeController")
    const {id}=req.params
    try
    {
     const removeRecipe=await recipes.findByIdAndDelete({_id:id})
     res.status(200).json("recipe removed from collection")
    }
    catch(err)
    {
        console.log(err)
        res.status(500).json
    }
}
// edit recipe
exports.editRecipeController=async(req,res)=>
{
    console.log("inside editRecipeController")
    const {id} =req.params
    const {name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType} = req.body
    try
    {
    const updateRecipe=await recipes.findByIdAndUpdate({_id:id},{
        name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType
    },{new:true})
    res.status(200).json(updateRecipe)
    }
    catch(err)
    {
        console.log(err)
        res.status(500).json(err)
    }
}