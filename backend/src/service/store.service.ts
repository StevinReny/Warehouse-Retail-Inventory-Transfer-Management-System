import { AppDataSource } from "../config/data-source";
import { Store } from "../entities/Store.entity";

export class StoreService{
    private static storeRepo=AppDataSource.getRepository(Store)

    static createStore=async(store:Partial<Store>)=>{
        const newStore=this.storeRepo.create(store)
        return await this.storeRepo.save(newStore)
    }

    static findStoreFromName=async(storeName:string)=>{
        const exist=await this.storeRepo.findOne({where:{storeName}})
        return exist
    }

    static findStoreById=async(storeId:string)=>{
        const store=await this.storeRepo.findOne({where:{storeId}})
        return store
    }

    static findGetAllStores=async()=>{
        const stores=await this.storeRepo.find()
        return stores
    }
}