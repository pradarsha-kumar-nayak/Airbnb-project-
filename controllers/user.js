const User=require("../models/user.js");

//signup form
module.exports.signupform=(req,res)=>{
    res.render("users/signup.ejs");
}

//signup
module.exports.signup=async(req,res)=>{
    try{
    let {username,email,password}=req.body;
    const newUser =new User({email,username});
    const registerdUser=await User.register(newUser,password);
    // console.log(registerdUser);
    //agar ham signup kartehne automatic login kardega
    req.login(registerdUser,(err)=>{
        if(err){
            return next(err);
        }

     req.flash("success","welcome to Wanderlust");
    res.redirect("/listings");

    })
   
    }catch(e){
       req.flash("error",e.message);
       res.redirect("/signup");
    }
}

//login form
module.exports.loginform=(req,res)=>{
    res.render("users/login.ejs");
}

//login
module.exports.login=async(req,res)=>{
     req.flash("success","welcome back to wanderlust");
      //   res.redirect(req.session.redirectUrl);
      let redirectUrl=res.locals.redirectUrl || "/listings";
     res.redirect(redirectUrl);
   }


//logout
module.exports.logout=(req,res,next)=>{
    req.logout((err)=>{
        if(err){
            return next(err);
        }

    req.flash("success","you are logged out!");
    res.redirect("/listings");
    })
}