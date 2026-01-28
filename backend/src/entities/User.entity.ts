import { Exclude } from "class-transformer";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Order } from "./Order.entity";

export enum userRole{
    MANAGER="manager",
    SUPPLIER="supplier"
}

@Entity()
export class User{

    @PrimaryGeneratedColumn("uuid")
    userId:string

    @Column()
    userName:string

    @Column({type:"enum",enum:userRole})
    role:string

    @Column()
    @Exclude()
    password:string

    @OneToMany(()=>Order,(order)=>order.user)
    orders:Order



}