import { productsAction } from "@/actions/products"
import Products from "@/components/Products"
import Sort from "@/components/Sort"

export default async function Page() {
  const res = await productsAction()
  return (
    <div className='container1 flex py-6'>
      <Sort/>
      <Products data={res.data}/>
    </div>
  )
}
