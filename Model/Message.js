import mongoose from "mongoose";


let Message= new mongoose.Schema({
    chater11:[],
     messages:[]
})


export default mongoose.model("messages",Message)