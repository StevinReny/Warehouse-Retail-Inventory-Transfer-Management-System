import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Product } from "./Product.entity";
import { Store } from "./Store.entity";

@Entity()
export class Entry{

    @PrimaryGeneratedColumn("uuid")
    entryId:string

    @Column()
    quantity:number

    @ManyToOne(()=>Product,(product)=>product.entries)
    product:Product

    @ManyToOne(()=>Store,(store)=>store.entries)
    store:Store
}