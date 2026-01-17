const express =require("express");
const router=express.Router();
const Listing=require("../models/listing.js");
const wrapAsync =require("../utils/wrapAsync.js");

const {isLoggedIn} =require("../middleware.js");
const {isOwner,validateListing} =require("../middleware.js");
const listingController=require("../controllers/listing.js");

const multer =require('multer');
const {storage}=require("../cloudConfig.js");
// const upload =multer({dest:'uploads/'})
const upload =multer({storage})

//index route
router.get("/",wrapAsync(listingController.index));

//new route
router.get("/new",isLoggedIn,listingController.rendernewform);

//show route
router.get("/:id",wrapAsync(listingController.showListing))
//create route
router.post("/",isLoggedIn,upload.single('listing[image][url]'),validateListing,wrapAsync(listingController.createListing));
// router.post("/", upload.single('listing[image][url]'))
    // console.log("route hit");

//edit route
router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync(listingController.editListing));
//update route
router.put("/:id",isLoggedIn,isOwner,upload.single("listing[image][url]"),validateListing,wrapAsync(listingController.updateListing));

//delete route
router.delete("/:id",isLoggedIn,isOwner,wrapAsync(listingController.deleteListing));

module.exports=router;