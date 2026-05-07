const feedbacks=require('../model/feedBackModel')

// add to feedback
exports.feedBacksController=async(req,res)=>
{
    console.log("Inside the feedBackController");
    const{name,email,message}=req.body
    try
    {
     const newFeedback=await feedbacks.create({name,email,message})
     res.status(200).json(newFeedback)
    }
    catch(err)
    {
        console.log(err);
        res.status(500).json(err)
    }
}
    // get Approved feedbacks
    exports.getApproveFeedBackController=async(req,res)=>
    {
        console.log("Inside getApproveFeedBackController");
        try
        {
            // get approve
            const approveFeedbacks=await feedbacks.find({status:{$eq:"approve"}})
            res.status(200).json(approveFeedbacks)
        }
        catch(err)
    {
        console.log(err);
        res.status(500).json(err)
    }
    }

    // get all feedback
    exports.getAllFeedbackController=async(req,res)=>
    {
        console.log("Inside getAllFeedbackController");
        try{
         const allFeedbacks = await feedbacks.find();
         res.status(200).json(allFeedbacks)

        }
        catch(err)
        {
            console.log(err);
            res.status(500).json(err)
        }
    }
    // update feedback status
    exports.updateFeedbackStatusController= async (req,res)=>
    {
    console.log("inside updateFeedbackStatusController ")
    const {id} =req.params
    const {status} =req.body
    try
    {
    const existingfeedback=await feedbacks.findById({_id:id})
    existingfeedback.status=status
    await existingfeedback.save()
    res.status(200).json(existingfeedback)
    }
    catch(err)
    {
        console.log(err);
        res.status(500).json(err)
    }
    }