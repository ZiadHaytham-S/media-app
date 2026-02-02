import { Router } from "express";
import { createComment , findOrCreateComment, getCommentById, getRecentCommentsByPost, searchComments, updateComment } from "./comment.service.js";
const router = Router()
router.post('/' , async (req ,res ,next)=>{
    const result = await createComment(req.body);
    return res.status(201).json({message : `Comment Created` , result})
})

router.patch('/:commentId' , async(req,res,next)=>{
    const commentId = parseInt(req.params.commentId)
    const result = await updateComment(commentId , req.body)
    return res.status(200).json({message : `Comment updated` , result})
})

router.get('/search' , async (req,res,next)=>{
    const result = await searchComments(req.query.word);
    return res.status(200).json({message: "Done", count: result.count , comments: result.rows });
})

router.post('/find-or-create' , async(req , res ,next)=>{
     const { postId, userId, content } = req.body;
    const result = await findOrCreateComment({ postId, userId, content });
    return res.status(201).json({message : `Done` , result})
})

router.get('/newest/:postId' , async(req,res,next)=>{
    
 const { postId } = req.params;
    const limit = req.query.limit || 3;

    const comments = await getRecentCommentsByPost(postId, limit);

    return res.status(200).json({
        message: 'Done',
        count: comments.length,
        data: comments
    });}
)

router.get('/details/:id', async(req, res, next) => {
    const { id } = req.params;
    
    const comment = await getCommentById(id);
    
    return res.status(200).json({
        message: 'Done',
        data: comment
    });
});
export default router