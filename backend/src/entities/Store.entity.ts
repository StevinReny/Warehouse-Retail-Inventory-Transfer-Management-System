import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Entry } from "./Entry.entity";
import { Order } from "./Order.entity";

export enum storeType{
    WAREHOUSE="warehouse",
    RETAIL="retail"
}

@Entity()
export class Store{
    @PrimaryGeneratedColumn("uuid")
    storeId:string

    @Column({unique:true})
    storeName:string

    @Column({type:"enum",enum:storeType})
    storeType:string

    @Column()
    location:string

    @OneToMany(()=>Entry,(entry)=>entry.store)
    entries:Entry[]

    @OneToMany(()=>Order,(source_order)=>source_order.source)
    source_orders:Order[]

    @OneToMany(()=>Order,(destination_order)=>destination_order.destination)
    destination_order:Order[]

}