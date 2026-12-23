import { ProductScreen } from '@/dash/ProductForm'

export default async function Page({ params }: { params: Promise<{ productId: string }> }) {
  const { productId } = await params
  return <ProductScreen key={productId} id={productId === 'new' ? undefined : productId} />
}
