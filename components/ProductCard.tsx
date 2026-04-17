import Link from 'next/link'
import { Product } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'
import StockBadge from './StockBadge'

export default function ProductCard({ product }: { product: Product }) {
  const productName = getMetafieldValue(product.metadata?.product_name) || product.title
  const price = product.metadata?.price
  const image = product.metadata?.featured_image
  const inventoryStatus = getMetafieldValue(product.metadata?.inventory_status)
  const stockQty = product.metadata?.stock_quantity
  const featured = product.metadata?.featured
  const category = product.metadata?.category

  return (
    <Link href={`/products/${product.slug}`} className="group">
      <div className="card h-full flex flex-col">
        <div className="relative aspect-square bg-background overflow-hidden">
          {image ? (
            <img
              src={`${image.imgix_url}?w=600&h=600&fit=crop&auto=format,compress`}
              alt={productName}
              width={300}
              height={300}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted">
              <span className="text-4xl">💻</span>
            </div>
          )}
          {featured && (
            <div className="absolute top-2 left-2 bg-accent text-white text-xs font-bold px-2 py-1 rounded">
              FEATURED
            </div>
          )}
        </div>

        <div className="p-4 flex-1 flex flex-col">
          {category && (
            <span className="text-xs text-primary font-medium mb-1">{category.title}</span>
          )}
          <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">
            {productName}
          </h3>
          
          <div className="mt-auto space-y-2">
            <StockBadge status={inventoryStatus} quantity={stockQty} compact />
            {price !== undefined && price !== null && (
              <div className="text-2xl font-bold text-primary">
                ${typeof price === 'number' ? price.toFixed(2) : price}
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}