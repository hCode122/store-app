import axios from "axios";
import { instance } from "./axiosInstance";


export const getProducts = async (currPage: number) => {
    const response = await instance.get(`/products?page=${currPage}&per_page=8`)
    console.log(response.data.data)
    return response.data.data
}

export const removeProduct = async (id :string) => {
    const response = await instance.delete(`/products/${id}`,{
        headers: {
            'Accept': "application/json",
            'Content-Type': 'application/json'
        }
    })
       
}

export const getProduct = async (id: number) => {
    const response = await instance.get(`/products/${id}`)
    return response.data.data
}

      