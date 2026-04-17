// app/products/[slug]/page.tsx
import { getProductBySlug, getReviewsByProduct, getMetafieldValue } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import ReviewCard from '@/components/ReviewCard'
import ProductGallery from '@/components/ProductGallery'
import StockBadge from '@/components/StockBadge'

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = await getProductBySlug(slug)

  if (!product) {
    notFound()
  }

  const reviews = await getReviewsByProduct(product.id)

  const productName = getMetafieldValue(product.metadata?.product_name) || product.title
  const description = getMetafieldValue(product.metadata?.description)
  const price = product.metadata?.price
  const stockQty = product.metadata?.stock_quantity
  const inventoryStatus = getMetafieldValue(product.metadata?.inventory_status)
  const specifications = product.metadata?.specifications
  const category = product.metadata?.category

  const images: Array<{ url: string; imgix_url: string }> = []
  if (product.metadata?.featured_image) {
    images.push(product.metadata.featured_image)
  }
  if (product.metadata?.gallery && Array.isArray(product.metadata.gallery)) {
    images.push(...product.metadata.gallery)
  }

  const avgRating = reviews.length > 0
    ? reviews.reduce((sum, r) => {
        const rating = typeof r.metadata?.rating === 'number' 
          ? r.metadata.rating 
          : parseInt(getMetafieldValue(r.metadata?.rating)) || 0
        return sum + rating
      }, 0) / reviews.length
    : 0

  return (
    <div className="container mx-auto px-4 py-12 animate-fade-in">
      {/* Breadcrumb */}
      <nav className="mb-8 text-sm text-muted">
        <Link href="/" className="hover:text-primary">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/products" className="hover:text-primary">Products</Link>
        {category && (
          <>
            <span className="mx-2">/</span>
            <Link href={`/categories/${category.slug}`} className="hover:text-primary">
              {category.title}
            </Link>
          </>
        )}
        <span className="mx-2">/</span>
        <span className="text-foreground">{productName}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Gallery */}
        <ProductGallery images={images} productName={productName} />

        {/* Product Info */}
        <div>
          {category && (
            <Link 
              href={`/categories/${category.slug}`}
              className="text-primary text-sm font-medium hover:underline"
            >
              {category.title}
            </Link>
          )}
          <h1 className="text-3xl md:text-4xl font-bold mt-2 mb-4">{productName}</h1>

          {avgRating > 0 && (
            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg
                    key={star}
                    className={`w-5 h-5 ${star <= avgRating ? 'text-warning' : 'text-border'}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-muted">({reviews.length} review{reviews.length !== 1 ? 's' : ''})</span>
            </div>
          )}

          {price !== undefined && price !== null && (
            <div className="text-4xl font-bold text-primary mb-6">
              ${typeof price === 'number' ? price.toFixed(2) : price}
            </div>
          )}

          <div className="mb-6">
            <StockBadge status={inventoryStatus} quantity={stockQty} />
          </div>

          {description && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2">Description</h3>
              <p className="text-muted leading-relaxed">{description}</p>
            </div>
          )}

          <button className="btn-primary w-full md:w-auto">
            Add to Cart
          </button>
        </div>
      </div>

      {/* Specifications */}
      {specifications && typeof specifications === 'object' && Object.keys(specifications).length > 0 && (
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Specifications</h2>
          <div className="card p-6">
            <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(specifications).map(([key, value]) => (
                <div key={key} className="flex justify-between border-b border-border pb-2">
                  <dt className="text-muted capitalize">{key.replace(/_/g, ' ')}</dt>
                  <dd className="font-medium">{String(value)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      )}

      {/* Reviews */}
      <div>
        <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
        {reviews.length === 0 ? (
          <p className="text-muted">No reviews yet for this product.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}