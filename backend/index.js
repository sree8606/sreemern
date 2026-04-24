 const express = require('express')
 require('./connection')
 var studentModel=require('./model/student')
 var cors = require('cors')

const app = express()

app.use(express.json())
app.use(cors())


app.get('/', (req, res) => {
  res.send('Hello World')
})

app.get('/trial', (req, res) => {
  res.send('this is a trial api')
})
app.post("/add",(req,res) => {
    studentModel(req.body).save()
    res.send("Data added")
})
app.get("/view",async(req,res)=>{
    var data=await studentModel.find()
    res.send(data)
})
app.put("/edit/:id", async (req,res) =>{
    await studentModel.findByIdAndUpdate(req.params.id,req.body)
    res.send("Data updated")
})
app.delete("/remove/:id",async(req,res)=>{
    await studentModel.findByIdAndUpdate(req.params.id)
    res.send("Data deleted")
})
app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})