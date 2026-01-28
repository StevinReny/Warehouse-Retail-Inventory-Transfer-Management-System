import { AppDataSource } from "../config/data-source";
import { User } from "../entities/User.entity";

export class AuthService{
    private static userRepo=AppDataSource.getRepository(User)

    static findUserName=async(userName:string)=>{
        const user=await this.userRepo.findOne({where:{userName}})
        return user
    }

    static createUser=async(user:Partial<User>)=>{
        const newUser=this.userRepo.create(user)
        return await this.userRepo.save(newUser)
    }

    static findUserById=async(userId:string)=>{
        const user=await this.userRepo.findOne({where:{userId}})
        return user
    }

    
}