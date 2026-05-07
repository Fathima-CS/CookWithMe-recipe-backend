const users = require('../model/userModel');

// 🔐 Password encryption
const bcrypt = require('bcrypt');

// 🔑 Token generation
const jwt = require('jsonwebtoken');


// ================= REGISTER =================
exports.registerController = async (req, res) => {
    console.log("Inside registerController");

    const { username, email, password } = req.body;

    try {
        // 👉 Check if user already exists
        const existingUser = await users.findOne({ email });

        if (existingUser) {
            return res.status(409).json("User already exists. Please login.");
        }

        // 👉 Encrypt password
        const encryptedpassword = await bcrypt.hash(password, 10);

        // 👉 Create new user
        const newUser = await users.create({
            username,
            email,
            password: encryptedpassword
        });

        res.status(200).json(newUser);

    } catch (error) {
        console.log(error);
        res.status(500).json(error);
    }
};


// ================= LOGIN =================
exports.loginController = async (req, res) => {
    console.log("Inside loginController");

    const { email, password } = req.body;

    try {
        // 👉 Find user
        const existingUser = await users.findOne({ email });

        if (existingUser) {

            // 👉 Compare password
            const ispasswordMatch = await bcrypt.compare(password, existingUser.password);

            if (ispasswordMatch) {

                // 👉 Generate JWT token
                const token = jwt.sign(
                    {
                        userId: existingUser._id,
                        email: existingUser.email,
                        role: existingUser.role
                    },
                    process.env.JWT_SECRET_KEY
                );

                res.status(200).json({ user: existingUser, token });

            } else {
                res.status(409).json("Incorrect password");
            }

        } else {
            res.status(409).json("Invalid email. Please register.");
        }

    } catch (err) {
        console.log(err);
        res.status(500).json(err);
    }
};


// ================= UPDATE PROFILE PIC =================
exports.edituserPictureController = async (req, res) => {
    console.log("Inside edituserPictureController");

    const picture = req.file; // 📸 uploaded file
    const email = req.payload; // 🔐 from JWT middleware

    try {
        // 👉 Find user
        const existingUser = await users.findOne({ email });

        // 👉 Update image
        existingUser.picture = picture.filename;

        await existingUser.save();

        res.status(200).json(existingUser);

    } catch (err) {
        console.log(err);
        res.status(500).json(err);
    }
};
// get all user list-admin
exports.getAllUsersController=async(req,res)=>
{
    console.log("inside getAllUsersController");
    try
    {
       const allUsers=await users.find({role:{$eq:"user"}})
       res.status(200).json(allUsers)
    }
    catch(err)
    {
        console.log(err)
        res.status(500).json(err)
    }
}