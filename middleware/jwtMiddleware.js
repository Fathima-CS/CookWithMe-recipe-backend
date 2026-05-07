const jwt=require('jsonwebtoken')

const jwtMiddleware= async(req,res,next)=>
{
    console.log("Inside jwtMiddleware");

    // ✅ FIX: check header before split
    const authHeader = req.headers['authorization']

    if(authHeader)
    {
        const token = authHeader.split(" ")[1]

        try
        {
            const jwtResponse= jwt.verify(token,process.env.JWT_SECRET_KEY)
            req.role=jwtResponse.role
            req.payload=jwtResponse.email
            next()
        }
        catch(err)
        {
            console.log(err);
            res.status(401).json("Authorization failed !! Invalid token")
        }
    }
    else
    {
        // ✅ FIX: removed undefined err
        res.status(404).json("Authorization failed !! Missing token")
    }
}

module.exports=jwtMiddleware