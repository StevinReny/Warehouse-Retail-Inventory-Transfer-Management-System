import { createProduct } from '@/api/store.api'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@radix-ui/react-label'
import  { useState } from 'react'
import { toast } from 'sonner'

const InsertProduct = ({handleOpenChangeProduct}:{handleOpenChangeProduct:()=>void}) => {
    const [productName,setProductName]=useState<string>("")
    const [productPrice,setProductPrice]=useState<string>("")
    const [loading,setLoading]=useState(false)

    const handleSubmit=async()=>{
        try{
            
            if(productName.trim()==="" || productPrice.trim()===""){
                toast.error("Both field are required")
                return
            }
            setLoading(true)
            const response=await createProduct({productName,productPrice})
            console.log(response.data)
            toast.success("Successfully inserted")
            setLoading(false)
            handleOpenChangeProduct()
        }
        catch(error){
            console.log(error)
            toast.error("Some error happened")
            setLoading(false)
        }
    }

  return (
    <div>
        <div className='flex-col space-y-3 my-2'>
            <div>
            <Label>Product Name</Label>
            <Input value={productName} onChange={(e)=>setProductName(e.target.value)}/>
        </div>
        <div>
            <Label>Product Price</Label>
            <Input type="number" value={productPrice} onChange={(e)=>setProductPrice(e.target.value)}/>
        </div>
        </div>
        <Button onClick={handleSubmit} disabled={loading}>Insert</Button>
    </div>
  )
}

export default InsertProduct