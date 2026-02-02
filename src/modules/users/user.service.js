import { UserModel } from "../../DB/models/user.model.js";

export async function createOrUpdateUser(inputs , id) {
    await UserModel.upsert(
    {
      id,
      ...inputs
    },
    {
      validate: false
    }
  );
}

export async function getUserByQuery(email) {
    const user = await UserModel.findOne({where : { email } , attributes :{exclude : ['password']}} )
    if (!user) {
        throw new Error('Email Not Found')
    }
    return user
    
}

export async function getUserById(id) {
    
    const user = await UserModel.findByPk(id , {attributes : {exclude : ['role']}});
    if (!user) {
        throw new Error('user not found' , {cause : {status : 404}})
    }
    return user
}