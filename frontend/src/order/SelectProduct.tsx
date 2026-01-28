import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select'
import type {   StoreProductsType } from '@/interface/interface';

import { type Dispatch, type SetStateAction } from 'react'


export interface SelectProductProp{
    label:string
    productId:string|undefined,
    // destination:string,
    setProductId:Dispatch<SetStateAction<string | undefined>>;
    // setDestnation:Dispatch<SetStateAction<string | undefined>>,
    products:StoreProductsType[]
}

const SelectProduct = ({label,productId,setProductId,products=[]}:SelectProductProp) => {
  return (
    <div className='space-y-2 p-3'>
    <Label>{label}</Label>
    <Select value={productId} onValueChange={setProductId}>
        <SelectTrigger>
            <SelectValue placeholder="Select the product"/>
        </SelectTrigger>
        <SelectContent className=''>
            <SelectGroup>
            <SelectLabel>Select the product</SelectLabel>
            
            {products && products.length>0?(products.map((product)=>(
                <SelectItem value={product.product.productId} key={product.product.productId}>
                    <div className='flex gap-2'>
                        <span>Product Name: {product.product.productName}</span>
                         <span>Price: {product.product.productPrice} </span>
                        <span>Quantity: {product.quantity}</span> 
                    </div>
                </SelectItem>
            ))):(
                
            <SelectItem value='no-product' disabled>No item found</SelectItem>

        )}
            </SelectGroup>
        </SelectContent>
    </Select>
    </div>
  )
}

export default SelectProduct