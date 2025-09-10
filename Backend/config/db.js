import mongoose from "mongoose";

const connectDb = async ()=>{
    try{
        if(!process.env.MONGODB_URI){
            console.log("MONGODB URI not specified!!")
        }
        const connect = await mongoose.connect(process.env.MONGODB_URI);
        console.log("DB connected successfully.")
    }
    catch(error){
        console.log(`Error: ${error.message}`);
        process.exit(1)
    }
}
export default connectDb;