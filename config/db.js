const mongoose=require("mongoose");
const connectionstring=process.env.DBCONNECTIONSTRING;

mongoose.connect(connectionstring).then(()=>
{
    console.log("Mongodb connected successfully...");
}).catch((err)=>
{
  console.log("mongodb connection failed !");
  console.log(err)
});

// uses mongoose
// connect the mongodb atlas