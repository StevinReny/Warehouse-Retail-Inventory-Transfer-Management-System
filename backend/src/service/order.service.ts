import { EntityManager } from "typeorm";
import { AppDataSource } from "../config/data-source";
import { Order, OrderType } from "../entities/Order.entity";
import { OrderItems } from "../entities/OrderItems.entity";
import { Product } from "../entities/Product.entity";
import { Store } from "../entities/Store.entity";
import { User } from "../entities/User.entity";

export class OrderService{
    private static orderRepo=AppDataSource.getRepository(Order)
    private static orderItemRepo=AppDataSource.getRepository(OrderItems)


    static createOrder=async(user:User,source:Store|null,destination:Store,type:OrderType)=>{
        const newOrder=new Order()
        newOrder.source=source;
        newOrder.destination=destination
        newOrder.user=user;
        newOrder.type=type;
        return await this.orderRepo.save(newOrder)
    }

    static createOrderTrans= async(manager:EntityManager,user:User,source:Store|null,destination:Store,type:OrderType)=>{
        const repo=manager.getRepository(Order)
         const newOrder=new Order()
        newOrder.source=source;
        newOrder.destination=destination
        newOrder.user=user;
        newOrder.type=type;
        // const newRemark=repo.create(remark)
        return repo.save(newOrder)
    }

    static createOrderItem=async(order:Order,product:Product,quantity:number)=>{
        const newOrderItem=new OrderItems()
        newOrderItem.product=product;
        newOrderItem.order=order;
        newOrderItem.quantity=quantity;
        newOrderItem.totalPrice=product.productPrice*quantity
        const orderitem=await this.orderItemRepo.save(newOrderItem)
        return orderitem 
    }
     static createOrderItemTrans=async(manager:EntityManager,order:Order,product:Product,quantity:number)=>{
        const repo=manager.getRepository(OrderItems)
        const newOrderItem=new OrderItems()
        newOrderItem.product=product;
        newOrderItem.order=order;
        newOrderItem.quantity=quantity;
        newOrderItem.totalPrice=product.productPrice*quantity
        return repo.save(newOrderItem)
        
    }
}