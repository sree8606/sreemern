const mongoose = require('mongoose');

mongoose.connect("mongodb+srv://sreelakshmi:sreelakshmi@cluster0.w3mxrid.mongodb.net/?appName=Cluster0")
.then(()=> {
    console.log("connected")
})
.catch((err)=>{
    console.log(err)
});
