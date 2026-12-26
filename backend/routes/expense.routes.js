import { DeleteExpense,createExpense,UpdateExpense,getAllExpense } from "../controller/expense.controller.js"; 
import express from 'express'
const router=express.Router()
router.post('/',createExpense)
router.get('/',getAllExpense)
router.put('/:id',UpdateExpense)
router.delete('/:id',DeleteExpense)
export default router
