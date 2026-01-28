import type { ReactNode } from "react";

export interface CustomModalProps{
    open:boolean,
    onOpenChange:()=>void,
    title?:string,
    description?:string,
    children:ReactNode,
    primaryAction?:()=>void,
    primaryLabel?:string,
    primaryDisabled?:boolean,
    secondaryLabel?:string,
    secondaryAction?:()=>void,
    classname?:string
}
export interface StoreProductsType{
    entryId:string
    quantity: number,
    product: ProductType

}

export interface ProductType{
productId: string,
productName: string,
productPrice: number
            
}

export interface InputForOrderProduct{
    productId:string,
    quantity:number
}
