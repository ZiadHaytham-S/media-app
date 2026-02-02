import { DataTypes, Model } from "sequelize";
import { sequelize } from "../db.connection.js";
import { UserModel } from "./user.model.js";
import { Post } from "./posts.model.js";


export class Comments extends Model{

}
Comments.init({
 id : {
    type : DataTypes.INTEGER , 
    primaryKey : true , 
    autoIncrement : true ,
    field : "c_id" , 
    allowNull : false
 }, 
 content : {
    type : DataTypes.TEXT,
    allowNull : false , 
    field : "c_content"
 }
} , 
{
tableName : "comments" , 
sequelize : sequelize 
}
)
Comments.belongsTo(Post, {
  foreignKey: {
    name: "postId",
    allowNull: false
  }
});
Post.hasMany(Comments, {
  foreignKey: "postId"
});

Comments.belongsTo(UserModel, {
  foreignKey: {
    name: "userId",
    allowNull: false
  }
});
UserModel.hasMany(Comments, {
  foreignKey: "userId"
});
