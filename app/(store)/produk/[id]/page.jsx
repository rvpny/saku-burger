import ProductDetail from '@/components/site/ProductDetail'
import { getProduct, products } from '@/lib/data'

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }))
}

export async function generateMetadata({ params }) {
  const { id } = await params
  const product = getProduct(id)
  return {
    title: product ? `${product.name} — Saku Burger` : 'Produk — Saku Burger',
    description: product?.desc,
  }
}

export default async function Page({ params }) {
  const { id } = await params
  return <ProductDetail id={id} />
}
