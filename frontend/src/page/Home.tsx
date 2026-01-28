
import { Button } from '@/components/ui/button'
import CustomModal from '@/customComponents/CustomModal'
import MakeOrder from '@/order/MakeOrder'
import InsertProduct from '@/product/InsertProduct'
import { useState } from 'react'

const Home = () => {
    const [purchaseOpen,setPurchaseOpen]=useState(false)
    const [productOpen,setProductOpen]=useState(false)

    const handleOpenChange=()=>{
        setPurchaseOpen(!purchaseOpen)
    }
    const handleOpenChangeProduct=()=>{
        setProductOpen(!productOpen)
    }
  return (
    <div className='w-full p-4'>
        <div className='w-full flex justify-end gap-2'>
            <div className='flex space-x-2'>
                <Button onClick={handleOpenChange}>Purchase</Button>
                <Button onClick={handleOpenChangeProduct}>Insert Product</Button>
            </div>
        </div>
        <CustomModal
        open={purchaseOpen}
        onOpenChange={handleOpenChange}
        // primaryLabel='Purchase'
        title='Make your order'
        description="Purchase your need as ease "
        >
        <MakeOrder handleOpenChange={handleOpenChange}/>


        </CustomModal>
        <CustomModal
        open={productOpen}
        onOpenChange={handleOpenChangeProduct}
        // primaryLabel='Purchase'
        title='Insert a new Product'
        description=""
        >
        <InsertProduct handleOpenChangeProduct={handleOpenChangeProduct}/>
        </CustomModal>
    </div>
  )
}

export default Home