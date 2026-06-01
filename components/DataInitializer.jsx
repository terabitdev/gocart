'use client'

import { useEffect } from "react"
import { useDispatch } from "react-redux"
import { apiGet } from "@/lib/api"
import { setProduct } from "@/lib/features/product/productSlice"
import { setAddresses } from "@/lib/features/address/addressSlice"

export default function DataInitializer() {
    const dispatch = useDispatch()

    useEffect(() => {
        const load = async () => {
            try {
                const [products, addresses] = await Promise.all([
                    apiGet("/api/products"),
                    apiGet("/api/address"),
                ])
                dispatch(setProduct(products))
                dispatch(setAddresses(addresses))
            } catch (err) {
                console.error("Failed to load data from API:", err)
            }
        }
        load()
    }, [dispatch])

    return null
}
