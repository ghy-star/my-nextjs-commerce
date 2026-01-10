'use server'
import db from "@/lib/db";
import { Product, ProductsAction } from "@/types/global";

export async function productsAction(): Promise<ProductsAction> {
    const result = await db.query('SELECT * FROM products') as Product[]
    return {
        status: 200,
        body: 'get products success',
        data: result
    }
}
export async function productAction(id:number) {// 看id为string的情况下数据库能否查询的到？
    const result = await db.query('SELECT * FROM products WHERE id = $1', [id]) as Product[]
    return {
        status: 200,
        body: 'get product success',
        data: result[0]
    }
}