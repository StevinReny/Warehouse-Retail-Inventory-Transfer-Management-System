import { AppDataSource } from "../config/data-source";
import { Product } from "../entities/Product.entity";

export class ProductService{
    private static productRepo=AppDataSource.getRepository(Product)

    static findByProductName=(productName:string)=>{
        const product=this.productRepo.findOne({where:{productName}})
        return product
    }

    static insertProduct=async(product:Partial<Product>)=>{
        const newProduct=this.productRepo.create(product);
        return await this.productRepo.save(newProduct)
    }

    static findProductById=async(productId:string)=>{
        const product=this.productRepo.findOne({where:{productId}})
        return product
    }
    static getAllProducts=async()=>{
        const product=this.productRepo.find()
        return product
    }
}
