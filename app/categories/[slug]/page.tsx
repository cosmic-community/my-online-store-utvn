// app/categories/[slug]/page.tsx
import { getCategoryBySlug, getProductsByCategory, getMetafieldValue } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import ProductCard from '@/components/ProductCard'

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)

  if (!category) {
    notFound()
  }

  const products = await getProductsByCategory(category.id)
  const categoryName = getMetafieldValue(category.metadata?.name) || category.title
  const description = getMetafieldValue(category.metadata?.description)
  const image = category.metadata?.category_image

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <div className="relative bg-card border-b border-border">
        {image && (
          <div className="absolute inset-0 opacity-20">
            <img 
              src={`${image.imgix_url}?w=2400&h=600&fit=crop&auto=format,compress`}
              alt={categoryName}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        <div className="relative container mx-auto px-4 py-16">
          <nav className="mb-4 text-sm text-muted">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/categories" className="hover:text-primary">Categories</Link>
            <span className="mx-2">/</span>
            <span className="text-foreground">{categoryName}</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{categoryName}</h1>
          {description && (
            <p className="text-muted text-lg max-w-2xl">{description}</p>
          )}
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="mb-6">
          <p className="text-muted">{products.length} product{products.length !== 1 ? 's' : ''} found</p>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-muted text-lg">No products in this category yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}