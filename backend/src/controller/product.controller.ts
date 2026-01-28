import { NextFunction,Request,Response } from "express";
import { ProductService } from "../service/product.service";
import { ApiError } from "../utils/apiError";

export class ProductController{
    static addProduct=async(req:Request,res:Response,next:NextFunction)=>{
        try {
            const {productName,productPrice}=req.body;
            const product=await ProductService.findByProductName(productName)
            if(product){
                throw new ApiError("Product name already exist",409)
            }
            const newProduct=await ProductService.insertProduct({productName,productPrice})
            return res.status(200).json({message:"Successfully inserted",success:true,data:newProduct})
            
        } catch (error) {
            next(error)
        }
    }

    static getAllProducts=async(req:Request,res:Response,next:NextFunction)=>{
        try {
            const products=await ProductService.getAllProducts()
             return res.status(200).json({message:"Successfully inserted",success:true,data:products})
        } catch (error) {
            next(error)
        }
    }
}