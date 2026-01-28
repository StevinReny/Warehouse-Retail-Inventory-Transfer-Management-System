import { Request, Response, NextFunction } from "express";
import { StoreService } from "../service/store.service";
import { ApiError } from "../utils/apiError";
import { AppDataSource } from "../config/data-source";
import { OrderService } from "../service/order.service";
import { AuthRequest } from "../middlewares/auth.middleware";
import { AuthService } from "../service/auth.service";
import { storeType } from "../entities/Store.entity";
import { Order, OrderType } from "../entities/Order.entity";
import { ProductService } from "../service/product.service";
import { EntryService } from "../service/Entry.service";

export class StoreController {
  static createStore = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const { storeName, location, storeType } = req.body;
      const exist = await StoreService.findStoreFromName(storeName);
      if (exist) {
        throw new ApiError("Store Name already exist", 409);
      }
      const newStore = await StoreService.createStore({
        storeName,
        location,
        storeType,
      });
      return res.status(201).json({
        message: "Successfully Inserted",
        success: true,
        data: newStore,
      });
    } catch (error) {
      next(error);
    }
  };


  static findProductInStore=async(req:Request,res:Response,next:NextFunction)=>{
    try {
     
    const { storeId }=req.params;
      console.log(storeId)
    const store=await StoreService.findStoreById(storeId)
    if(!store){
        throw new ApiError("Store not found",404)
    }
    const products=await EntryService.findProductsInStore(store)
    return res.status(200).json({message:"Successfully fetched",success:true,data:products})
    } catch (error) {
        next(error)
    }
  }



  static getAllStore=async(req:Request,res:Response,next:NextFunction)=>{
    try {
      const response=await StoreService.findGetAllStores();
      return res.status(200).json({message:"Successfully fetched",success:true,data:response})
    } catch (error) {
      next(error)
    }
  }

  static addProductToWarehouse = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const { order } = await AppDataSource.transaction(async (manager) => {
        const { products, sourceId, destinationId, type } = req.body;
        console.log(products,sourceId,destinationId,type)
        const userId = req.user.id;
        const [user, source, destination] = await Promise.all([
          AuthService.findUserById(userId),
          StoreService.findStoreById(sourceId),
          StoreService.findStoreById(destinationId),
        ]);
        // console.log(user)
        // console.log(warehouse)
        if (!user) {
          throw new ApiError("User not found");
        }

        if (type === OrderType.PURCHASE) {
          if (!destination || destination.storeType !== storeType.WAREHOUSE) {
            throw new ApiError("Invalid Warehouse ");
          }
         
        } else if (type === OrderType.WW) {
          if (!destination || destination.storeType !== storeType.WAREHOUSE) {
            throw new ApiError("Invalid Warehouse ");
          }
          if (!source || source.storeType !== storeType.WAREHOUSE) {
            throw new ApiError("Invalid warehouse");
          }
        } else if (type === OrderType.WR) {
          if (!destination || destination.storeType !== storeType.RETAIL) {
            throw new ApiError("Invalid Retail");
          }
          if (!source || source.storeType !== storeType.WAREHOUSE) {
            throw new ApiError("Invalid warehouse");
          }
        }
        else if(type===OrderType.RW){
          if(!destination || destination.storeType!==storeType.WAREHOUSE){
            throw new ApiError("Invalid Warehouse")
          }
          if(!source || source.storeType!==storeType.RETAIL){
            throw new ApiError("Invalid Retail")
          }
        }
        else if(type===OrderType.RR){
          if(!destination || destination.storeType!==storeType.RETAIL){
            throw new ApiError("Invalid Retail")
          }
          if(!source || source.storeType!==storeType.RETAIL){
            throw new ApiError("Invalid Retail")
          }
        }

        const productArray = await Promise.all(
          products.map((product) =>
            ProductService.findProductById(product.productId)
          )
        );

        const containNull = productArray.some((product) => product === null);
        if (containNull) {
          throw new ApiError("Invalid product");
        }

        const productQuantity = products.map((product) => product.quantity);
        let order;
        if (type === OrderType.PURCHASE) {
          order = await OrderService.createOrderTrans(manager,
            user,
            null,
            destination,
            OrderType.PURCHASE
          );
        } else {
          order = await OrderService.createOrderTrans(manager,
            user,
            source,
            destination,
            type
          );
        }

        const combination = [];
        for (let i = 0; i < productArray.length; i++) {
          combination.push({
            product: productArray[i],
            quantity: productQuantity[i],
          });
        }

        const orderItems = await Promise.all(
          combination.map((c) =>
            OrderService.createOrderItemTrans(manager,order, c.product, c.quantity)
          )
        );

        for (const orderItem of orderItems) {
          if (type === OrderType.PURCHASE) {
            let entry = await EntryService.findEntryByStoreAndProduct(manager,
              destination,
              orderItem.product
            );

            if (entry) {
              const quantity = entry.quantity + orderItem.quantity;
              entry = await EntryService.updateEntryQuantityTrans(manager,entry, quantity);
            } else {
              entry = await EntryService.addEntryTrans(manager,
                destination,
                orderItem.product,
                orderItem.quantity
              );
            }
          } else {
            let [sourceEntry, destinationEntry] = await Promise.all([
              EntryService.findEntryByStoreAndProduct(manager,
                source,
                orderItem.product
              ),
              EntryService.findEntryByStoreAndProduct(manager,
                destination,
                orderItem.product
              ),
            ]);

            if (sourceEntry) {
              const sourceQuantity = sourceEntry.quantity - orderItem.quantity;
              if (sourceQuantity < 0) {
                throw new ApiError(`The product have no sufficient stock`);
              }
              sourceEntry = await EntryService.updateEntryQuantityTrans(manager,
                sourceEntry,
                sourceQuantity
              );
            } else {
              sourceEntry = await EntryService.addEntryTrans(manager,
                source,
                orderItem.product,
                orderItem.quantity
              );
            }

            if (destinationEntry) {
              const destinationQuantity =
                destinationEntry.quantity + orderItem.quantity;
              destinationEntry = await EntryService.updateEntryQuantityTrans(manager,
                destinationEntry,
                destinationQuantity
              );
            } else {
              destinationEntry = await EntryService.addEntryTrans(manager,
                destination,
                orderItem.product,
                orderItem.quantity
              );
            }
          }
        }

        return { order };
      });
      return res.status(200).json({
        message: "Successfully purchased",
        success: true,
        data: order,
      });
    } catch (error) {
      next(error);
    }
  };
}
