import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Product } from "./Product.entity";
import { Order } from "./Order.entity";

@Entity()
export class OrderItems{
    @PrimaryGeneratedColumn("uuid")
    orderItemId:string

    @ManyToOne(()=>Order,(order)=>order.orderItems)
    order:Order

    @ManyToOne(()=>Product,(product)=>product.orderItem)
    product:Product

    @Column()
    quantity:number

    @Column()
    totalPrice:number
}