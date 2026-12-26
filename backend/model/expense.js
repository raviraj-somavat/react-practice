import mongoose from 'mongoose';

const expenseSchema = new mongoose.Schema({
    title:{
        type:String,
        trim: true,
        required:true
    },
    amount:{
        type:Number,
        min: 0,
        required:true
    },
    category:{
        type:String,
        trim: true,
        required:true
    },
    date:{
        type:Date,
        default:Date.now
    }
},{timestamps:true})
const expenseModel= mongoose.model("expense",expenseSchema)

export default expenseModel