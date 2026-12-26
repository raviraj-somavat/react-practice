import mongoose from "mongoose";
import expenseModel from "../model/expense.js";

export const createExpense=async(req,res)=>{
    try {
        const {category,title,amount}  =req.body
        let expense=await expenseModel.create(
       {
            title,
            category,
            amount
        }
    )  
    res.status(201).json({msg:"expense created"})
    }catch(e){
        res.status(500).json({msg:`error while creating expense ${e.message}`})
    }

}
export const getAllExpense=async(req,res)=>{
    try{
        let data=await expenseModel.find()
        res.status(200).json({msg:data})
    }catch(e){
        res.status(500).json({msg:`error occur while fetching ${e.message}`})
    }
}
export const UpdateExpense=async(req,res)=>{
    try{
        let {id}=req.params;
        let updateData=expenseModel.findByIdAndUpdate(
            id,
            req.body
        )
        res.status(200).json({msg:"data is updated"})
    }catch(e){
        res.status(500).json({msg:`error occur during update ${e.message}`})
    }
}
export const DeleteExpense=async(req,res)=>{
    try{
        let {id}=req.params;
        expenseModel.findByIdAndDelete(id)
        res.status(200).json(
            {
                msg:"data deleted"
            }
        )
    }catch(e){
        res.status(500).json({msg:`error occur while deletion`})
    }
}