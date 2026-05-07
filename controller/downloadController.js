const downloads=require('../model/downloadModel');
// add to downloads
exports.addToDownloadController=async(req,res)=>
{
console.log("Inside addToDownloadsController");
 const {id}=req.params
 const userMail=req.payload
 const {name,cuisine,image} =req.body
 try
 {
   const existingRecipe= await downloads.findOne({recipeId:id})
   if(existingRecipe)
   {
    existingRecipe.count +=1
    await existingRecipe.save()
    res.status(200).json(existingRecipe)
   }
   else
   {
    const newRecipe = await downloads.create({
        recipeId:id,name,cuisine,image,count:1,userMail
    })
    res.status(200).json(newRecipe)
   }
 }
 catch(err)
 {
    console.log(err);
    res.status(500).json(err)
 }
}
// get user download list
exports.getUserDownloadListController=async(req,res)=>
{
 console.log("inside getUserDownloadListController");
 const userMail=req.payload;
 try
 {
  const allUserRecipe=await downloads.find({userMail});
  res.status(200).json(allUserRecipe)
 }
 catch(err)
 {
 console.log(err)
 res.status(500).json(err)
 } 
}
// get all user download list
exports.getAllDownloadlistController=async(req,res)=>
{
  console.log("Inside getAllDownloadlistController")
  try
  {
   const allDownloads=await downloads.find()
   res.status(200).json(allDownloads)
  }
  catch(err)
  {
    console.log(err);
    res.status(500).json(err)
  }
}