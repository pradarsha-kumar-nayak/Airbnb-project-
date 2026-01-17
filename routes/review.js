const express =require("express");
const router =express.Router({mergeParams:true});
// const router=express.Router();
const wrapAsync =require("../utils/wrapAsync.js");
const ExpressError =require("../utils/ExpressError.js");
const {reviewSchema}=require("../schema.js");
const Review=require("../models/review.js");
const Listing=require("../models/listing.js");
const {isLoggedIn,isReviewAuthor}=require("../middleware.js");

const reviewController=require("../controllers/review.js");

const validatereview =(req,res,next)=>{
    let {error} =reviewSchema.validate(req.body);
    if(error){
        throw new ExpressError(400,error);
    }else{
        next();
    }
}
//post route
router.post("/",isLoggedIn,validatereview,wrapAsync(reviewController.reviewPost));

//delete review route
router.delete("/:reviewId",isLoggedIn,isReviewAuthor,wrapAsync(reviewController.reviewDelete));

module.exports=router;

