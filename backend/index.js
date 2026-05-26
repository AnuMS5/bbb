    const express=require("express")
    require("./connection")
    const stuModel=require("./model/student")
    var cors = require('cors')

    const app = express()
    app.use(express.json())
    app.use(cors())

    app.get('/', (req, res) => {
        res.send('Hello World')
    })
    app.post("/add",(req,res)=>{
        stuModel(req.body).save()
        res.send("data added")
    
    })
    app.get("/view",async(req,res)=>{
        var data=await stuModel.find()
        res.send(data)
    
    })
    app.delete("/remove/:id",async(req,res)=>{
        await stuModel.findByIdAndDelete(req.params.id)
        res.send("data deleted")
    })
    app.put("/edit/:id",async(req,res)=>{
        await stuModel.findByIdAndUpdate(req.params.id,req.body)
        res.send("data updated")
    })



    //port setting
    app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000')
    })
