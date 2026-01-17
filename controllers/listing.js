const Listing =require("../models/listing");


//listing page
module.exports.index=async(req,res)=>{
    const allListings=await Listing.find({});
    res.render("listings/index.ejs",{allListings});
};

//add new listing form
module.exports.rendernewform=(req,res)=>{
    res.render("listings/new.ejs");
}

//show listing
module.exports.showListing=async(req,res)=>{
    let {id}=req.params;
    const listing=await Listing.findById(id)
      .populate({
        path:"reviews",
        populate:{
            path:"author",
        }
      })
      .populate("owner");
    if(!listing){
        req.flash("error","Listing you requested for does not exist")
       return res.redirect("/listings");
    } 
    res.render("listings/show.ejs",{listing});
}

//creat listing
module.exports.createListing=async(req,res,next)=>{
     //suppose hoppscotch empty listng vejrahe to
     let url=req.file.path;
     let filename=req.file.filename;
    
      const newListing =new Listing(req.body.listing);
       newListing.owner=req.user._id;
       newListing.image={url,filename};
      await newListing.save();
      req.flash("success","New listing added");
      res.redirect("/listings");
  
}

//edit form
module.exports.editListing=async(req,res)=>{
     let {id}=req.params;
    const listing=await Listing.findById(id);
    res.render("listings/edit.ejs",{listing})
}

//update listing

module.exports.updateListing=async(req,res)=>{
    let{id}=req.params;
  let listing=  await Listing.findByIdAndUpdate(id,{...req.body.listing});
    if(typeof req.file !=="undefined"){
        let url=req.file.path;
        let filename=req.file.filename;
        listing.image={url,filename};
        await listing.save();
    }


    req.flash("success","listing updated");
    res.redirect(`/listings/${id}`);
}

//delete listing

module.exports.deleteListing=async(req,res)=>{
    let{id}=req.params;
    let deletedListing=await Listing.findByIdAndDelete(id);
    // console.log(deletedListing);
     req.flash("success","New listing deleted");
    res.redirect("/listings");
}

module.exports.deletelisti

