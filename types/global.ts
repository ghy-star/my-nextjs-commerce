export type SortValue = 'latest' | 'low' | 'high'
export type Product = {
    id: number
    name: string
    price: number
    description: string
    image: string
    variant: string[]
}
export type ProductsAction = {
    status: number
    body: string
    data: Product[]
}
export type CartItem = {
    product: Product
    quantity: number
    selectedVariant: string
}
export type Address = {
    id: number
    name: string
    city: string
    phone: string
    address: string
    userid: number
}
export type NotAccountType = 'login' | 'register'