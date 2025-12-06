import mongoose from "mongoose"

export async function connectDB(uri:string): Promise<void> {
    try{
        await mongoose.connect(uri)
        console.log("connecting to mongoDB")
    }catch(err){
      console.error("connection Faild to MongoDB")
      process.exit(1)
    }
}