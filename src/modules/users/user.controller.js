import { Router } from "express";
import { createOrUpdateUser, getUserById, getUserByQuery } from "./user.service.js";
const router = Router()
router.put('/:id' , async(req,res,next)=>{
    const id = parseInt(req.params.id)
    const result = await createOrUpdateUser(req.body , id)
    return res.status(200).json({message : `User created or updated successfully` , result})
})

router.get('/by-email' , async(req ,res ,next)=>{
    const {email} = req.query
    const result = await getUserByQuery(email)
    return res.status(200).json({message : `Done` , result})
})

router.get('/:id' , async (req,res,next)=>{
    const id = parseInt(req.params.id)
    const result = await getUserById(id);
    return res.status(200).json({message : `Done` , result})
})
export default router