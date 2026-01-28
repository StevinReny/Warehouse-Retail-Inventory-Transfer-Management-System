import { EntityManager } from "typeorm";
import { AppDataSource } from "../config/data-source";
import { Entry } from "../entities/Entry.entity";
import { Product } from "../entities/Product.entity";
import { Store } from "../entities/Store.entity";

export class EntryService{
    private static entryRepo=AppDataSource.getRepository(Entry)

    static addEntry=async(store:Store,product:Product,quantity:number)=>{
        const newEntry=new Entry()
        newEntry.product=product
        newEntry.quantity=quantity
        newEntry.store=store

        return await this.entryRepo.save(newEntry)
    }

    static addEntryTrans=async(manager:EntityManager,store:Store,product:Product,quantity:number)=>{
        const repo=manager.getRepository(Entry)
        const newEntry=new Entry()
        newEntry.product=product
        newEntry.quantity=quantity
        newEntry.store=store

        return repo.save(newEntry)
    }

    static updateEntryQuantity=async(entry:Entry,quantity:number)=>{
        entry.quantity=quantity;
        return await this.entryRepo.save(entry)
    }

    static updateEntryQuantityTrans=async(manager:EntityManager,entry:Entry,quantity:number)=>{
        const repo=manager.getRepository(Entry)
        entry.quantity=quantity;
        return repo.save(entry)
    }

    static findEntryByStoreAndProduct=async(manager:EntityManager,store:Store,product:Product)=>{
        const entryRep=manager.getRepository(Entry)
        return await entryRep.findOne({where:{store:store,product:product},lock:{mode:"pessimistic_write"}})
    }

    static findProductsInStore=async(store:Store)=>{
        return await this.entryRepo.find({where:{store},relations:{product:true}})
    }
}