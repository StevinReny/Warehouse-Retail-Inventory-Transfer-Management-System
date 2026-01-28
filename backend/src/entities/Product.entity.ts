import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Entry } from "./Entry.entity";
import { OrderItems } from "./OrderItems.entity";

@Entity()
export class Product{


    @PrimaryGeneratedColumn("uuid")
    productId:string

    @Column()
    productName:string

    @Column()
    productPrice:number

    @OneToMany(()=>Entry,(entry)=>entry.product)
    entries:Entry[]

    @OneToMany(()=>OrderItems,(orderItem)=>orderItem.product)
    orderItem:OrderItems[]

}