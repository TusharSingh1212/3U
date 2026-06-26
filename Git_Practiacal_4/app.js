let express=require('express');
let mongoose=require('mongoose');
let User = require('./model/user');
let application=express();

mongoose.connect("mongodb://127.0.0.1:27017/3U")
.then(()=>{
    console.log("Connected to MongoDB");
})
.catch((err)=>{
    console.log(err); 
});

async function insertdb(){
    // let user1=new User({
    //     username:"Ram",
    //     password:"1234"})
    // await user1.save();
    await User.create({
        username:"Shyam",
        password:"1234"
    })
    console.log("User inserted");
}
insertdb();

application.listen(3000,()=>{
    console.log("Server is running on port 3000");
})
