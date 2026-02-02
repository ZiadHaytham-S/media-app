import { sequelize } from "../../DB/db.connection.js";
import { Comments } from "../../DB/models/comments.model.js";
import { Post } from "../../DB/models/posts.model.js";
import { UserModel } from "../../DB/models/user.model.js";

export async function createPost(inputs) {
  const { userId, title, content } = inputs;
  const checkUser = await UserModel.findByPk(userId);
  if (!checkUser) {
    throw new Error("user not found", { cause: { status: 404 } });
  }
  const post = new Post({ userId, title, content });
  await post.save();
  return post;
}

export async function deletedPost(inputs, postId) {
  const post = await Post.findByPk(postId);
  if (!post) {
    throw new Error("post not found", { cause: { status: 404 } });
  }
  await post.destroy({ where: { id: postId } });
  return post;
}

export async function getAllPosts(inputs) {
  const posts = Post.findAll({
    attributes: ["id", "title"],
    include: [
      {
        model: UserModel,
        attributes: ["name"],
      },
      {
        model : Comments , 
        attributes : ['id' , 'content']
      }
    ],
  });
  return posts;
}


export async function getAllPostsWithCommentCount() {
 const posts = await Post.findAll({
    attributes: [
      ['p_id', 'id'],      
      ['p_title', 'title'], 
      [sequelize.fn('COUNT', sequelize.col('Comments.c_id')), 'commentsCount']
    ],
    include: [
      {
        model: Comments,
        attributes: [] 
      }
    ],
    group: ['Post.p_id'], 
    order: [['p_id', 'ASC']]
  });

  return posts;
}
