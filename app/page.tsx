import Link from 'next/link'
import { getFeaturedProducts, getAllCategories, getAllProducts } from '@/lib/cosmic'
import ProductCard from '@/components/ProductCard'
import CategoryCard from '@/components/CategoryCard'
import Hero from '@/components/Hero'

export default async function HomePage() {
  const [featuredProducts, categories, allProducts] = await Promise.all([
    getFeaturedProducts(),
    getAllCategories(),
    getAllProducts(),
  ])

  const displayFeatured = featuredProducts.length > 0 ? featuredProducts : allProducts.slice(0, 4)

  return (
    <div className="animate-fade-in">
      <Hero />

      {/* Categories Section */}
      {categories.length > 0 && (
        <section className="container mx-auto px-4 py-16">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold">Shop by Category</h2>
            <Link href="/categories" className="text-primary hover:text-primary-hover transition-colors">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </section>
      )}

      {/* Featured Products */}
      {displayFeatured.length > 0 && (
        <section className="container mx-auto px-4 py-16">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold">Featured Products</h2>
            <Link href="/products" className="text-primary hover:text-primary-hover transition-colors">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayFeatured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Build Your Dream PC</h2>
          <p className="text-lg text-muted mb-6 max-w-2xl mx-auto">
            Explore our premium collection of PC components and build the ultimate gaming rig
          </p>
          <Link href="/products" className="btn-primary inline-block">
            Browse All Products
          </Link>
        </div>
      </section>
    </div>
  )
}