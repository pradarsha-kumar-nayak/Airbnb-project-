const mongoose =require("mongoose");
const initData =require("./data.js");
const Listing = require("../models/listing.js");

const mongo_URL ="mongodb://127.0.0.1:27017/wanderlust2";

async function main(){
    await mongoose.connect(mongo_URL);
}

main()
    .then(()=>{
        console.log("connected to db");
    })
    .catch((err)=>{
        console.log(err);
    })
  
    const initDB =async ()=>{
        await Listing.deleteMany({});
      initData.data= initData.data.map((obj)=>({...obj,owner:'6943fc4b8d2b17ed4e9fe9f0'}));
           
        await Listing.insertMany(initData.data);
        console.log("data was initialized");

    }

    initDB();