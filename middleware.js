const Listing =require("./models/listing")
const ExpressError =require("./utils/ExpressError.js");
const {listingSchema}=require("./schema.js");
const Review=require("./models/review.js");

module.exports.isLoggedIn=(req,res,next)=>{
    if(!req.isAuthenticated()){
        //agar user login nehi he fir bhi oo new listing add karneki try karrahe ham ham usko login form derahe 
        //jese hi oo login kare ga jisibhi form ko janeka try karrithi ham usko usi form leyjayenge
        req.session.redirectUrl=req.originalUrl;
        req.flash("error","you must be logged in to create listing");
        return res.redirect("/login");
    }
    next();
}


// ye middleware bananeka karan he ham agar sirf session ki andar redirecturl ko rakhenge jase hi user 
// login kare ga session empty ho jayega isilye ham local ki andar ham redirect rakhtehne
module.exports.saveRedirectUrl=(req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl=req.session.redirectUrl;
    }
    next();
}


//jisne listing creat kia he ohi hi delete karsakta
module.exports.isOwner=async (req,res,next)=>{
    let {id}=req.params;
        let listing =await Listing.findById(id);
       if(!listing.owner.equals(res.locals.curruser._id)){
          req.flash("error","you don't have permission to edit");
          return res.redirect(`/listings/${id}`);
       }
       next()
}

//validate schema

//valid schema middleware
module.exports.validateListing =(req,res,next)=>{
    let {error} =listingSchema.validate(req.body);
    if(error){
        throw new ExpressError(400,error);
    }else{
        next();
    }
}


module.exports.isReviewAuthor=async (req,res,next)=>{
    let {id,reviewId}=req.params;
        let review=await Review.findById(reviewId);
       if(!review.author.equals(res.locals.curruser._id)){
          req.flash("error","you are not the author of this review");
          return res.redirect(`/listings/${id}`);
       }
       next()
}