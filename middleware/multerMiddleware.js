// Import multer library (used for handling file uploads)
const multer = require('multer')

// Configure how and where files should be stored
const storage = multer.diskStorage({

    // Define the destination folder for uploaded files
    destination: (req, file, cb) => {
        // cb(error, folderPath)
        // null → no error
        // './uploads' → folder where files will be saved
        cb(null, './uploads')  // uploads is the folder name
    },

    // Define how the uploaded file should be named
    filename: (req, file, cb) => {
        // Create a unique filename using:
        // - "image-" prefix
        // - current timestamp (Date.now())
        // - original file name
        cb(null, `image-${Date.now()}-${file.originalname}`)
    }
})

// Create multer middleware using the storage configuration
const multerMiddleware = multer({ storage })

// Export the middleware so it can be used in routes
module.exports = multerMiddleware