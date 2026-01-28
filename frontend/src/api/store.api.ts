import axiosInstance from "./axiosInstance"

// export class StoreApi{
    export const fetchStores=async()=>{
        const response=await axiosInstance.get("/store/all")
        return response.data
    }

    export const fetchStoreProducts=async(storeId:string)=>{
        const response=await axiosInstance.get(`/store/${storeId}`)
        return response.data
    }

    export const createOrder=async(payload:object)=>{
        const response=await axiosInstance.post("/store/order",payload)
        console.log(response.data)
        return response.data
    }

    export const createProduct=async(payload:object)=>{
        const response=await axiosInstance.post("/product/insert",payload)
        return response.data
    }

    export const fetchAllProducts=async()=>{
        const response=await axiosInstance.get("/product/all")
        return response.data
    }
// }