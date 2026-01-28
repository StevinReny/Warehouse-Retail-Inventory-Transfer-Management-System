import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select'
import type { Dispatch, SetStateAction } from 'react';

export interface SelectStoreProp{
    label:string
    store:string|undefined,
    // destination:string,
    setStore:Dispatch<SetStateAction<string | undefined>>;
    // setDestnation:Dispatch<SetStateAction<string | undefined>>,
    stores:StoreProps[]
}

export interface StoreProps{
    storeId:string,
    storeName:string,
    storeType: string,
    location: string
}
const SelectStore = ({label,store,setStore,stores}:SelectStoreProp) => {


  return (
    <div className='space-y-2 p-3'>
        <Label className='capitalize'>{label}</Label>
        <Select value={store} onValueChange={setStore}>
            <SelectTrigger className='w-full '>
                <SelectValue placeholder={`Select the ${label}`}/>
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    <SelectLabel>Select Store</SelectLabel>
                    {stores && stores.length>0?(
                        stores.map((store)=>(
                            <SelectItem key={store.storeId} value={store.storeId}>{store.storeName}-{store.location}</SelectItem>
                        ))
                    ):(
                    <SelectItem value="no item" disabled/>)}
                </SelectGroup>
            </SelectContent>
        </Select>
    </div>
  )
}

export default SelectStore