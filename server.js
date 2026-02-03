import express from "express"
import mongoose from "mongoose"
const app = express()
const connectdb = async()=>{
    try {
         await mongoose.connect("mongodb+srv://lukmanulhakeemkv_db_user:Baleno@3355@cluster0.mejvcnb.mongodb.net/demo_app?appName=Cluster0")
        console.log("database conneted sucessfully")
        
    } catch (error) {
        console.log (error)
        
    }
}
connectdb()
app.listen(4000,()=>{console.log("server is running sucesssfully")})
