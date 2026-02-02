import { DataTypes, Model } from "sequelize";
import { UserModel } from "./user.model.js";
import { sequelize } from "../db.connection.js";


export class Post extends Model {

}
Post.init({
    id : {
        type : DataTypes.INTEGER , 
        allowNull : false , 
        autoIncrement : true , 
        primaryKey : true , 
        field : 'p_id'
    } , 
    title : {
        type : DataTypes.STRING(),
        allowNull : false , 
        field : 'p_title' , 
    } , 
    content : {
        type : DataTypes.TEXT(),
        allowNull : false , 
        field : 'p_content'
    } 
} , 
{
    tableName : 'posts' , 
    paranoid : true , 
    sequelize : sequelize
}
)
Post.belongsTo(UserModel , {
    foreignKey : {
        allowNull : false , 
        name : "userId"
    }
})
UserModel.hasMany(Post, {
    foreignKey: "userId"
})
