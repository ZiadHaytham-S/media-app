import { Comments } from "../../DB/models/comments.model.js";
import { UserModel } from "../../DB/models/user.model.js";
import { Post } from "../../DB/models/posts.model.js";

export async function createComment(inputs) {
  const { userId, postId, content } = inputs;

  const user = await UserModel.findByPk(userId);
  if (!user) {
    throw new Error("Invalid userId");
  }

  const post = await Post.findByPk(postId);
  if (!post) {
    throw new Error("Invalid postId");
  }

  const comment = new Comments({ content, userId, postId });

  await comment.save();

  return comment;
}


export async function updateComment(commentId, inputs) {
  const { userId, content } = inputs;

  const comment = await Comments.findByPk(commentId);
  if (!comment) {
    throw new Error("Comment not found", { cause: { status: 404 } });
  }

  if (comment.userId !== userId) {
    throw new Error("You are not authorized to update this comment", { cause: { status: 403 } });
  }

  comment.content = content;

  await comment.save();

  return comment;
}

export async function findOrCreateComment(data) {
    const { postId, userId, content } = data;
    
    const post = await Post.findByPk(postId);
    if (!post) {
        throw new Error("Post not found", {cause: {status: 404}});
    }

    const user = await UserModel.findByPk(userId);
    if (!user) {
        throw new Error("User not found", {cause: {status: 404}});
    }

    const [comment, created] = await Comments.findOrCreate({
        where: {
            postId,
            userId,
            content
        },
        defaults: {
            postId,
            userId,
            content
        }
    });

    return {
        comment,
        created
    };
}


export async function searchComments(word) {
 if (!word) {
    throw new Error("word is required", { cause: { status: 400 } });
  }

  const result = await Comments.findAndCountAll({
    where: {
      content: {
        [Op.like]: `%${word}%`
      }
    }
  });

  return result;
}


export async function getRecentCommentsByPost(postId, limit = 3) {
    const post = await Post.findByPk(postId);
    if (!post) {
        throw new Error("Post not found", { cause: { status: 404 } });
    }

    const comments = await Comments.findAll({
        where: {
            postId: postId
        },
        order: [
            ['createdAt', 'DESC']
        ],
        limit: limit,
        include: [
            {
                model: UserModel,
                attributes: ['id', 'name', 'email']
            }
        ]
    });

    return comments;
}


export async function getCommentById(commentId) {
    const comment = await Comments.findByPk(commentId, {
        include: [
            {
                model: UserModel,
                attributes: ['id', 'name', 'email', 'role']
            },
            {
                model: Post,
                attributes: ['id', 'title', 'content'],
                include: [
                    {
                        model: UserModel,
                        attributes: ['id', 'name', 'email']
                    }
                ]
            }
        ]
    });

    if (!comment) {
        throw new Error("Comment not found", { cause: { status: 404 } });
    }

    return comment;
}