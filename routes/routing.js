// ===== Import express =====
const express = require("express");

// ===== Import controllers =====
const recipeController = require('../controller/recipeController');
const userController = require('../controller/userController');
const downloadController = require('../controller/downloadController');
const saveRecipeController = require('../controller/saveRecipeController');
const feedBackController = require('../controller/feedbackController');

// ===== Import middleware =====
const jwtMiddleware = require("../middleware/jwtMiddleware");
const multerMiddleware = require("../middleware/multerMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

// ===== Create router =====
const router = new express.Router();


// ================= PUBLIC ROUTES =================

// 👉 Get all recipes (no login needed)
router.get("/recipe", recipeController.getAllRecipesController);

// 👉 Register new user
router.post('/register', userController.registerController);

// 👉 Login user
router.post('/login', userController.loginController);

// 👉 Add feedback (no token required)
router.post('/feedbacks', feedBackController.feedBacksController);

// 👉 Get approve feedbacks
router.get('/feedback-approve', feedBackController.getApproveFeedBackController);


// ================= PROTECTED ROUTES =================
// 👉 These routes need JWT token (user must login)

// 👉 View single recipe
router.get(
    '/viewrecipe/:id',
    jwtMiddleware, // 🔐 check token
    recipeController.viewRecipeController
);

// 👉 Get related recipes
router.get(
    '/related-recipes',
    jwtMiddleware,
    recipeController.getRelatedRecipesController
);

// 👉 Add to download list
router.post(
    '/download-recipesdetails/:id',
    jwtMiddleware,
    downloadController.addToDownloadController
);

// 👉 Save recipe
router.post(
    '/recipes/:id/save',
    jwtMiddleware,
    saveRecipeController.addToSaveRecipeController
);

// 👉 Get saved recipes
router.get(
    '/recipe-collection',
    jwtMiddleware,
    saveRecipeController.getUserSaveRecipesController
);

// 👉 Delete saved recipe
router.delete(
    '/recipe-collection/:id',
    jwtMiddleware,
    saveRecipeController.removesaveRecipeController
);

// 👉 Get download list
router.get(
    '/user-downloadList',
    jwtMiddleware,
    downloadController.getUserDownloadListController
);

// 👉 Update profile picture
router.put(
    '/user-pictureedit',
    jwtMiddleware,
    multerMiddleware.single('picture'),
    userController.edituserPictureController
);
//----------admin module----------
// get users list
router.get('/userslist',adminMiddleware,userController.getAllUsersController)
// get download list
router.get('/downloadlist',adminMiddleware,downloadController.getAllDownloadlistController)
// get all feedbacks
router.get('/allfeedbacks',
    adminMiddleware,
    feedBackController.getAllFeedbackController)
// update feedbacks
router.put('/update-feedbacks/:id',adminMiddleware,feedBackController.updateFeedbackStatusController)
// add Recipes
router.post('/recipes/add',adminMiddleware,recipeController.addNewRecipesController)
// delete recipes
router.delete('/recipes/delete/:id',adminMiddleware,recipeController.removeRecipeController)
// edit recipes
router.put('/recipes/update/:id',adminMiddleware,recipeController.editRecipeController)
// === Export router =====
module.exports = router;