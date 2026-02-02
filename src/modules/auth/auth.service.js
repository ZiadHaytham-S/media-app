import { UserModel } from "../../DB/models/user.model.js";


export async function signUp(inputs) {
    const {name , email , password , role} = inputs;
    console.log({name , email , password , role});
    const checkuserExist = await UserModel.findOne({where : {email}})
    if (checkuserExist) {
        throw new Error('Email Already Exist' , {cause : { status:404 }})
    }
    const user =  UserModel.build({name , email , password , role})
    await user.save()
    return {
        id : user.id , 
        name : user.name , 
        email : user.email , 
        role : user.role
    }
    
}
export async function login(inputs) {
    const {email , password } = inputs;
    const checkEmail = await UserModel.findOne({where : {email , password}})
    if (!checkEmail) {
        throw new Error('Invalid Email or password' , {cause : { status:404 }})
    }
    
    
}