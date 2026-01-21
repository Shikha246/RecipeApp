const express = require("express");
const app= express()
const {initializeDatabase} = require("./db/db.connect");
const Recipe = require("./models/recipe.models");
app.use(express.json())
initializeDatabase();


async function createRecipe(newRecipe){
    try{
        const recipe = new Recipe(newRecipe)   
        const saveRecipe = await recipe.save()
        return saveRecipe
}
catch(error){
    throw error
}
}
app.post("/recipes", async (req,res) => {
    console.log("Requested body:",req.body);
    try{
        const savedRecipe = await createRecipe(req.body)
        res.status(201).json({message:"Recipe added successfully"})
    }catch(error){
        res.status(500).json({error:"Failed to add recipe"});
        console.error(error.message);
    }
});

async function readAllRecipes(){
    try{
        const allRecipes = await Recipe.find();
        return allRecipes
    } catch(error){
        console.log(error);
    }
}
app.get("/recipes",async(req,res) => {
    try{
        const recipes = await readAllRecipes()
        if(recipes.length != 0){
            res.json(recipes)
        }else{
            res.status(404).json({error:"No recipes found"})
        }
    }
    catch(error){
        res.status(500).json({error:"failed to fetch books"})
    }
})

// 7. Create an API to get a recipe's details by its title. Make sure to handle errors properly.

async function readReacipeByTitle(titleName){
    try{
        const recipeByTitle = await Recipe.findOne({title:titleName})
        return recipeByTitle
    }catch(error){
        console.log(error);
    }
}
app.get("/recipes/:title", async (req,res) =>{
    try{
        const recipe= await readReacipeByTitle(req.params.title);
        if(recipe){
            res.json(recipe);
        }else{
            res.status(404).json({error:"recipe not found"})
        }
    }catch(error){
        res.status(500).json({error:"Failed to fetch recipe"})
    }
})

// 8. Create an API to get details of all the recipes by an author. Make sure to handle errors properly.
async function readRecipeByAuthor(authorName){
    try{
        const RecipeByAuthor = await Recipe.find({author:authorName})
        return RecipeByAuthor
    }catch(error){
        console.log(error);
    }
}

app.get("/recipes/author/:authorName", async(req,res) => {
    try{
        const recipes = await readRecipeByAuthor(req.params.authorName)
        if(recipes.length != 0){
            res.json(recipes)
        }else{
            res.status(404).json({error:"No recipes found"})
        }
    }catch(error){
        res.status(500).json({error:"Failed to fetch recipe "})
    }
})
// 9. Create an API to get all the recipes that are of "Easy" difficulty level.
async function readRecipeByLevel(difficultyName){
    try{
        const recipeByLevel = await Recipe.find({difficulty:difficultyName});
        return recipeByLevel
    }
    catch(error){
        console.log(error);
    }
}
app.get("/recipes/difficulty/:difficultyName", async(req,res)=>{
    try{
        const recipes = await readRecipeByLevel(req.params.difficultyName)
        if(recipes.length != 0){
            res.json(recipes)
        }else{
            res.status(404).json({error: "No recipes found"})
        }
    }catch(error){
      res.status(500).json({error:"Failed to fetch recipes"})
    }
})
// 10. Create an API to update a recipe's difficulty level with the help of its id. Update the difficulty of "Spaghetti Carbonara" from "Intermediate" to "Easy". Send an error message "Recipe not found" if the recipe is not found. Make sure to handle errors properly.
async function updateRecipeById(recipeId,dataToUpdate){
    try{
        const updatedRecipe = await Recipe.findByIdAndUpdate({_id:recipeId},dataToUpdate,{new:true});
        return updatedRecipe;
    }
    catch(error){
        console.log("Error in changing data:",error);
    }
}
app.post("/recipes/:recipeId", async(req,res) => {
    try{
        const updatedRecipe = await updateRecipeById(req.params.recipeId,req.body);
        if(updatedRecipe){
            res.status(200).json({message:"Recipe updated successfully",updatedRecipe:updatedRecipe})
        }else{
            res.status(500).json({error:"Recipe is not found"})
        }
    }catch(error){
        res.status(500).json({error:"failed to update recipe."})
    }
})

// 11. Create an API to update a recipe's prep time and cook time with the help of its title. Update the details of the recipe "Chicken Tikka Masala". Send an error message "Recipe not found" if the recipe is not found. Make sure to handle errors properly.
// Updated recipe data: { "prepTime": 40, "cookTime": 45 }

async function updateByTitle(titleName,dataToUpdate) {
    try{
        const updatedRecipe = await Recipe.findOneAndUpdate({title:titleName},dataToUpdate,{new:true})
        return updatedRecipe;
    }
    catch(error){
        console.error("Error in changing data",error);
    }
}

app.post("/recipes/title/:titleName", async(req,res)=>{
    try{
        const updatedRecipe = await updateByTitle(req.params.titleName,req.body);
        if(updatedRecipe){
            res.status(200).json({message:"Recipe updated successfully",updatedRecipe:updatedRecipe})
        }else{
            res.status(500).json({error:"Recipe is not found"})
        }

    }catch(error){
        res.status(500).json({error:"Failed to update recipe"})
    }
})

async function deleteRecipe(recipeId){
    try{
        const recipeDeleted = await Recipe.findByIdAndDelete({_id:recipeId});
        return recipeDeleted;

    }catch(error){
        console.log("Error in deleting the data",error);
    }
}
app.delete("/recipes/:recipeId", async(req,res) => {
    try{
        const deletedRec = await deleteRecipe(req.params.recipeId);
        if(deletedRec){
            res.status(200).json({message:"Recipe deleted successfully",deletedRec:recipeDeleted});
        }else{
            res.status(500).json({error:"Recipe not found"});
        }
    }catch(error){
        res.status(500).json({error:"failed to delete recipe"});
    }
})
const PORT = 3000;
app.listen(PORT,() => {
    console.log(`Server is running on ${PORT}`);
})