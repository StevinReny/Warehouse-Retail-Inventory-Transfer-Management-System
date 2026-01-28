import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { User } from "./User.entity";
import { Store } from "./Store.entity";
import { OrderItems } from "./OrderItems.entity";

export enum OrderType{
    WW="warehouse_to_warehouse",
    WR="warehouse_to_retail",
    RR="retail_to_retail",
    RW="retail_to_warehouse",
    PURCHASE="purchase"
}


@Entity()
export class Order{

    @PrimaryGeneratedColumn("uuid")
    orderId:string

    @ManyToOne(()=>User,(user)=>user.orders)
    user:User

    @ManyToOne(()=>Store,(source)=>source.source_orders)
    source:Store

    @ManyToOne(()=>Store,(destination)=>destination.destination_order)
    destination:Store

    @OneToMany(()=>OrderItems,(orderitem)=>orderitem.order)
    orderItems:OrderItems[]

    @Column({type:"enum",enum:OrderType})
    type:string

    
}