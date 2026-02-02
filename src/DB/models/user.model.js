import { DataTypes } from "sequelize";
import { sequelize } from "../db.connection.js";

export const UserModel = sequelize.define(
  "User", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    field: "u_id",
    allowNull: false,
  }, 
  name : {
    type : DataTypes.STRING,
    allowNull : false , 
    field : 'u_name' 
  }
,
  email: {
    type: DataTypes.STRING(),
    allowNull: false,
    unique: true,
    field: "u_email",
    validate: {
      isEmail: {msg : "Must be a valid email address"},
    },
  },
  password: {
    type: DataTypes.STRING,
    allowNull : false , 
    field : 'u_password' , 
    validate: {
      checkPasswordLength(value){
        if (value.length <= 6) {
           throw new Error("Password must be longer than 6 characters");
        }
      }
    }
  },
  role : {
    type : DataTypes.ENUM('user' , 'admin') , 
    defaultValue : 'user' , 
    field : 'u_role',
    allowNull : false
  }
} 
, 
{
    paranoid : true, 
    hooks: {
        beforeCreate: (user) => {
            if (!user.name || user.name.length <= 2) {
                throw new Error("User name must be longer than 2 characters");
            }
        } }
}
);
