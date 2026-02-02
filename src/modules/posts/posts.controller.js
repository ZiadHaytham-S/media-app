import { Router } from "express";
import { createPost, deletedPost, getAllPosts, getAllPostsWithCommentCount } from "./posts.service.js";
const router = Router()

router.post('/' , async(req ,res ,next)=>{
    const result = await createPost(req.body)
    return res.status(200).json({message : "Post created successfully" , result})
})
router.delete('/:postId' , async (req,res,next)=>{
    const postId = parseInt(req.params.postId);
    const result = await deletedPost(req.body , postId);
    return res.status(200).json({message : `Post Deleted`})
})
router.get('/details' , async(req,res,next)=>{
    const result = await getAllPosts(req.body)
    return res.status(200).json({message : `Done` , result})
})

router.get('/comment-count' , async(req,res,next)=>{
    const result = await getAllPostsWithCommentCount();
    return res.status(200).json({message : `Done`,  result})
})
export default router